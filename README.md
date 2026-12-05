# Hetras · Mango Seed Butter

헤트라스 망고씨드버터 퍼퓸 핸드크림 상세페이지 디자인 스터디.

**[최종 상세페이지 열기](https://first.sangse.rhee.life/)**

2026년 12월 1일 강사 피드백을 반영하여 공개 사이트의 첫 화면을 최종 상세페이지로 변경했습니다. 버전 선택, 프로젝트 북, 원본 아카이브와 발표자료를 공개 진입 동선에서 제외했습니다.

## 공개 구조

- `public/index.html`: 최종 Figma 3번 시안(3203:594) 기반의 독립 상세페이지.
- `public/_redirects`: /detail 및 /detail.html을 루트로 영구 이동. 이전 프로젝트 북·아카이브·발표 경로는 루트로 임시 이동.
- 기존 소스와 디자인 자산은 개발 이력 및 복구용으로 저장소에 보존합니다. 공개 저장소 자체를 비공개로 변경한 것은 아닙니다.

최종 상세페이지는 표지 → 무화과 향 → 사용법 → 향 도감 → 크기 → 선물 → 상품정보 순서입니다. 열두 향과 무향을 포함하며 본문은 HTML과 원본 이미지로 구현했습니다.

## 원본 및 실행

- [Figma 최종 시안](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594)
- [최종 상세 자산 기록](docs/detail-assets.json)
- [폰트 출처](public/fonts/README.md)
- Cloudflare Pages: main 브랜치의 public 디렉터리 직접 배포. GitHub Actions 미사용.

로컬 실행: `python -m http.server --directory public 8000` (Cloudflare 리다이렉트는 로컬 Python 서버에서 적용되지 않습니다.)

## 개발 기록

- [2026-12-01 · 최종 상세페이지 루트 전환](docs/devlog/2026-12-01-standalone-detail-root.md)
- [2026-11-24 · 프로젝트 북과 최종 3번 시안 구현](docs/devlog/2026-11-24-curated-project-book.md)
- [2026-11-24 · Figma 원본 아카이브](docs/devlog/2026-11-24-figma-to-cloudflare.md)

## 총체통합 개발기 · Integrated history · 統合開発記録

- [한영일 Markdown 단일 원천](docs/devlog/integrated-history.md): 원본 22개 커밋과 관련 근거를 연결한 통합 기록.
- [빌드 및 개발기 작업 기록](docs/devlog/2026-12-04-integrated-history-build.md): 생성 구조, 검증 범위와 한계.
- 복구·재검증·증거 개발기는 명령 출력과 기술 증거의 일관성을 유지하고 번역 중복을 피하기 위해 영어 단일 언어로 관리한다. 공개용 통합 개발기 본문은 한영일을 유지한다.

Node.js 22 환경에서 반드시 `npm ci`를 먼저 실행한다(아래 `--ignore-scripts` 옵션 사용 가능). 프로젝트에 고정된 devDependency TypeScript 5.8.3을 설치해야 하며, 빌드는 전역 `tsc`가 아닌 `node_modules/typescript/bin/tsc`를 Node.js로 실행하고 정확한 버전을 검사한다.

~~~sh
npm ci --ignore-scripts
npm test
npm run build
python -m http.server --directory public 8000
~~~

Markdown 변경은 다음 빌드 때 `docs/history-site/.generated/history.tsx`와 `public/development-history/`의 한국어·영어·일본어 정적 페이지에 자동 반영된다. 생성물을 직접 편집하거나 Git에 중복 등록하지 않는다. 빌드에서 원본 CSS 토큰을 읽고 기존 서체 경로를 재사용한다. 정적 렌더에는 React 런타임 대신 TypeScript의 JSX factory를 사용한다. 개발기 페이지는 기존 상세 루트의 제품 탐색 동선에 강제로 삽입하지 않는다. 기존 Cloudflare Pages 운영 설정은 변경하지 않았다. 향후 문서까지 배포하려면 별도 승인 후 저장소 루트에서 `npm ci --ignore-scripts`(devDependencies 포함) → `npm run build` 순서로 실행하고 `public`을 배포 대상으로 지정한 뒤 실제 배포를 검증해야 한다.

- [파일럿 회고 및 잔여 완결 검증](docs/devlog/2026-12-04-integrated-history-retrospective.md): 부분 검증의 한계, 원인, R01~R04 수용 기준. 구현 및 병합과 100% 검증을 구분한다.
