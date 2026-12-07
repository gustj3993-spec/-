import { useEffect, useState } from 'react';
import {
  GarmentMaskSpec,
  GarmentPixelMode,
  ProductColorVariant,
  ProductItem,
  resolveAssetUrl,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface GarmentColorCanvasProps {
  product: ProductItem;
  activeColor: ProductColorVariant;
  isOriginalColor: boolean;
  alt: string;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [32, 32, 36];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hue2rgb(p: number, q: number, t: number): number {
  let tn = t;
  if (tn < 0) tn += 1;
  if (tn > 1) tn -= 1;
  if (tn < 1 / 6) return p + (q - p) * 6 * tn;
  if (tn < 1 / 2) return q;
  if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
  return p;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

function pointInPolygon(x: number, y: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToPolygonEdge(x: number, y: number, poly: [number, number][]): number {
  let minDistSq = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = poly[j][0];
    const ay = poly[j][1];
    const bx = poly[i][0];
    const by = poly[i][1];
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy + 1e-9;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lenSq));
    const px = ax + t * dx;
    const py = ay + t * dy;
    const dSq = (x - px) * (x - px) + (y - py) * (y - py);
    if (dSq < minDistSq) minDistSq = dSq;
  }
  return Math.sqrt(minDistSq);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function getPixelGarmentWeight(
  r: number,
  g: number,
  b: number,
  mode: GarmentPixelMode,
  bgLuma: number,
): number {
  // 피부 톤 보호 (다양한 피부 톤)
  const isSkin = r > 48 && r > g + 5 && r - b > 12 && g >= b - 3;
  if (isSkin) return 0;

  const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const blueExcess = b - r;
  const greenBias = g - b;

  switch (mode) {
    case 'dark-fabric': {
      if (bgLuma > 0.16) {
        const strictCutoff = bgLuma - 0.022;
        if (luma >= strictCutoff) return 0;
        return 1 - smoothstep(strictCutoff - 0.04, strictCutoff, luma);
      }
      if (luma > 0.24) return 0;
      const lumaWeight = 1 - smoothstep(0.13, 0.22, luma);
      const concretePenalty = greenBias > 3 && luma > 0.09 ? 0.08 : 1;
      return lumaWeight * concretePenalty;
    }
    case 'blue-denim': {
      if (luma > 0.54) return 0;
      return smoothstep(2, 13, blueExcess);
    }
    case 'light-neutral': {
      if (Math.abs(blueExcess) > 18) return 0;
      return smoothstep(0.28, 0.4, luma);
    }
    case 'medium-wool': {
      if (luma > 0.65 || blueExcess > 18) return 0;
      const wallMin = bgLuma > 0.16 ? bgLuma + 0.025 : 0.22;
      const lowRamp = smoothstep(wallMin, wallMin + 0.06, luma);
      const highRamp = 1 - smoothstep(0.56, 0.65, luma);
      return lowRamp * highRamp;
    }
    case 'slate-pants': {
      if (luma > 0.62) return 0;
      if (greenBias > 5 && luma > 0.14) return 0.08;
      const wallDrop = bgLuma > 0.16 && Math.abs(luma - bgLuma) < 0.025 && blueExcess < 3 ? 0 : 1;
      return (1 - smoothstep(0.45, 0.62, luma)) * wallDrop;
    }
    case 'leather-jacket': {
      if (luma > 0.48) return 0;
      const strictCutoff = bgLuma > 0.15 ? bgLuma - 0.018 : 0.18;
      if (luma >= strictCutoff) return 0;
      return 1 - smoothstep(strictCutoff - 0.035, strictCutoff, luma);
    }
    default:
      return 1;
  }
}

function getBaseLumaForMode(mode: GarmentPixelMode): number {
  switch (mode) {
    case 'light-neutral':
      return 0.52;
    case 'medium-wool':
      return 0.35;
    case 'slate-pants':
      return 0.24;
    case 'blue-denim':
      return 0.16;
    case 'leather-jacket':
      return 0.13;
    default:
      return 0.11;
  }
}

/**
 * 2-패스 분리형 박스 블러로 마스크 경계와 노이즈를 부드럽게 페더링
 */
function blurMaskRegion(
  src: Float32Array,
  width: number,
  height: number,
  startX: number,
  endX: number,
  startY: number,
  endY: number,
  radius: number,
): Float32Array {
  const tmp = new Float32Array(width * height);
  const dst = new Float32Array(width * height);
  const span = radius * 2 + 1;

  for (let y = startY; y <= endY; y++) {
    const rowOff = y * width;
    for (let x = startX; x <= endX; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const sx = Math.max(startX, Math.min(endX, x + k));
        sum += src[rowOff + sx];
      }
      tmp[rowOff + x] = sum / span;
    }
  }

  for (let y = startY; y <= endY; y++) {
    const rowOff = y * width;
    for (let x = startX; x <= endX; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        const sy = Math.max(startY, Math.min(endY, y + k));
        sum += tmp[sy * width + x];
      }
      dst[rowOff + x] = sum / span;
    }
  }

  return dst;
}

function applyGarmentColorToCanvas(
  img: HTMLImageElement,
  mask: GarmentMaskSpec,
  targetHex: string,
): string {
  const maxWidth = 720;
  const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // 좌우 상단 배경 평균 휘도 측정
  const samplePoints = [
    [Math.floor(width * 0.08), Math.floor(height * 0.25)],
    [Math.floor(width * 0.92), Math.floor(height * 0.25)],
  ];
  let bgLumaSum = 0;
  for (const [sx, sy] of samplePoints) {
    const idx = (sy * width + sx) * 4;
    bgLumaSum += (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
  }
  const bgLuma = bgLumaSum / samplePoints.length;

  let minX = 1;
  let minY = 1;
  let maxX = 0;
  let maxY = 0;
  for (const [px, py] of mask.polygon) {
    if (px < minX) minX = px;
    if (py < minY) minY = py;
    if (px > maxX) maxX = px;
    if (py > maxY) maxY = py;
  }

  const pad = 6;
  const startX = Math.max(0, Math.floor(minX * width) - pad);
  const endX = Math.min(width - 1, Math.ceil(maxX * width) + pad);
  const startY = Math.max(0, Math.floor(minY * height) - pad);
  const endY = Math.min(height - 1, Math.ceil(maxY * height) + pad);

  // 1) 의류 마스크 알파 계산 (폴리곤 경계 소프트 페더링 포함)
  const rawMask = new Float32Array(width * height);
  for (let y = startY; y <= endY; y++) {
    const ny = y / height;
    for (let x = startX; x <= endX; x++) {
      const nx = x / width;
      if (!pointInPolygon(nx, ny, mask.polygon)) continue;
      if (mask.excludePolygons?.some((excl) => pointInPolygon(nx, ny, excl))) continue;

      const edgeDist = distToPolygonEdge(nx, ny, mask.polygon);
      const edgeFeather = smoothstep(0.0, 0.025, edgeDist);
      if (edgeFeather <= 0.01) continue;

      const idx = (y * width + x) * 4;
      const pxWeight = getPixelGarmentWeight(
        data[idx],
        data[idx + 1],
        data[idx + 2],
        mask.mode,
        bgLuma,
      );
      rawMask[y * width + x] = pxWeight * edgeFeather;
    }
  }

  // 2) 마스크 경계/노이즈 4px 가우시안형 스무딩 (원본 사진 디테일은 유지)
  const smoothMask = blurMaskRegion(rawMask, width, height, startX, endX, startY, endY, 3);

  // 3) 자연스러운 스튜디오 텍스타일 HSL 염색 커브 계산
  const [tr, tg, tb] = hexToRgb(targetHex);
  const [targetHue, targetSat, targetLuma] = rgbToHsl(tr, tg, tb);
  const baseLuma = getBaseLumaForMode(mask.mode);

  // 검은 그림자(0)는 고정하고 중간톤만 목표 밝기로 부드럽게 이동하는 감마 지수
  const desiredMid = Math.max(0.09, Math.min(0.42, baseLuma * 0.4 + targetLuma * 0.6));
  const gamma = Math.max(0.58, Math.min(1.85, Math.log(desiredMid) / Math.log(baseLuma)));

  // 원단 질감에 어울리는 자연스러운 채도 상한 (인조 네온 톤 방지)
  const naturalSatCap = mask.mode === 'leather-jacket' ? 0.34 : 0.44;
  const clampedTargetSat = Math.min(targetSat, naturalSatCap);

  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // 픽셀 자체 의류 적합도와 블러 마스크의 곱으로 경계 외번짐 차단
      const selfWeight = getPixelGarmentWeight(r, g, b, mask.mode, bgLuma);
      const maskVal = Math.min(smoothMask[y * width + x], Math.max(smoothMask[y * width + x] * 0.5, selfWeight));
      if (maskVal <= 0.02) continue;

      const origLuma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // 깊은 그림자/봉제선(0~0.08)은 원본 명암을 유지하고 중간톤만 자연스럽게 염색
      const shadowPreserve = smoothstep(0.015, 0.12, origLuma);
      const rawMapped = Math.pow(origLuma, gamma);
      const mappedLuma = Math.min(
        0.84,
        origLuma * (1 - shadowPreserve) + rawMapped * shadowPreserve,
      );

      // 하이라이트 반사광에서는 채도를 자연스럽게 낮춰 실제 원단 광택처럼 연출
      const highlightDesat = 1 - smoothstep(0.28, 0.64, mappedLuma) * 0.68;
      const effectiveSat = clampedTargetSat * shadowPreserve * highlightDesat;

      const [dyedR, dyedG, dyedB] = hslToRgb(targetHue, effectiveSat, mappedLuma);

      const alpha = Math.min(0.88, maskVal * 0.86);
      data[idx] = Math.round(r * (1 - alpha) + dyedR * alpha);
      data[idx + 1] = Math.round(g * (1 - alpha) + dyedG * alpha);
      data[idx + 2] = Math.round(b * (1 - alpha) + dyedB * alpha);
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.92);
}

export function GarmentColorCanvas({
  product,
  activeColor,
  isOriginalColor,
  alt,
  className = '',
}: GarmentColorCanvasProps) {
  const [recoloredState, setRecoloredState] = useState<{
    key: string;
    url: string;
  } | null>(null);

  const currentKey = `${product.id}:${activeColor.hex}`;

  useEffect(() => {
    if (isOriginalColor) {
      setRecoloredState(null);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = resolveAssetUrl(product.image);

    img.onload = () => {
      if (cancelled) return;
      try {
        const resultUrl = applyGarmentColorToCanvas(img, product.garmentMask, activeColor.hex);
        if (!cancelled && resultUrl) {
          setRecoloredState({ key: `${product.id}:${activeColor.hex}`, url: resultUrl });
        }
      } catch {
        if (!cancelled) setRecoloredState(null);
      }
    };

    return () => {
      cancelled = true;
    };
  }, [product.id, product.image, product.garmentMask, activeColor.hex, isOriginalColor]);

  const activeUrl =
    !isOriginalColor && recoloredState && recoloredState.key.startsWith(`${product.id}:`)
      ? recoloredState.url
      : null;

  if (isOriginalColor || !activeUrl) {
    return (
      <ResilientImage
        src={product.image}
        alt={alt}
        titleFallback={product.name}
        className={className}
      />
    );
  }

  return (
    <img
      key={currentKey}
      src={activeUrl}
      alt={alt}
      className={`${className} transition-opacity duration-200`}
    />
  );
}
