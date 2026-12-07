# MUSINSA RELOADED

남녀 성별 전환, AI 체형 기반 사이즈 추천, 의류 픽셀 리컬러링, 실시간 A/B 투표, 무드별 코디 조합, 스냅 리뷰, 가격대별 브랜드 큐레이션 및 공동 장바구니(투게더)를 제공하는 에디토리얼 패션 커머스 웹 애플리케이션입니다.

## 주요 기능

- **실시간 스타일 피드 & 핫스팟 룩북**: 성별/체형/실루엣 필터와 착장 아이템 퀵뷰, 좋아요·저장(마이페이지 연동)
- **AI 체형 핏 스튜디오 & 의류 컬러 프리뷰**: 키·몸무게·선호 핏(크롭/스탠다드/세미오버/오버핏) 기반 사이즈 추천 및 `Canvas` 기반 의류 영역 리컬러링
- **무드별 패션 조합 시뮬레이터**: 스트릿·캐주얼·미니멀·워크웨어·캠퍼스 무드별 아이템 구성, 개별 사이즈 선택 및 일괄 담기
- **가격대별 추천 브랜드**: 10만 원 이하부터 30만 원 이상까지 브랜드 추천 및 각 브랜드 공식 홈페이지 바로가기 링크
- **커뮤니티 스냅 리뷰 & 실시간 투표**: 핏 체감 필터(딱 맞음/크게 나옴/작게 나옴), 내 체형 매칭, 착장 사진 업로드 및 후기 작성
- **투게더(Co-Shopping) & 마이페이지**: 공동 장바구니·실시간 채팅, 개인 장바구니 컬러/사이즈 수정 및 `localStorage` 자동 저장

## 기술 스택

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React

## 로컬 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행 (http://localhost:3000)
npm run dev

# 3. 타입 검사 및 프로덕션 빌드
npm run lint
npm run build
```

## GitHub 업로드 및 GitHub Pages 배포 방법

이 저장소는 로컬 Git 초기화(`main` 브랜치)와 `.gitignore`, GitHub Actions CI 및 GitHub Pages 자동 배포 워크플로우(`.github/workflows/deploy.yml`)가 준비되어 있습니다.

1. GitHub에서 새 저장소를 만든 뒤 아래 명령으로 푸시합니다.

```bash
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

2. GitHub 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. 이후 `main` 브랜치에 푸시할 때마다 자동으로 빌드되어 `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/` 주소로 배포됩니다.

