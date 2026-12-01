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
