# Hetras · A Scent That Stays.

헤트라스 망고씨드버터 퍼퓸 핸드크림 상세페이지 디자인 스터디입니다. 첫 화면에서 **프로젝트 북**, **원본 아카이브**, 이호세의 **3분 발표자료**를 열 수 있습니다.

[사이트 열기](https://first.sangse.rhee.life/) · [프로젝트 북](https://first.sangse.rhee.life/project.html) · [3분 발표자료](https://first.sangse.rhee.life/presentation.html) · [최종 상세페이지](https://first.sangse.rhee.life/detail.html) · [Figma 원본](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2128-23)

## 화면 구성

| 화면 | 경로 | 내용 |
|---|---|---|
| 버전 선택 | `public/index.html` | 프로젝트 북과 원본 아카이브 선택, 발표자료와 최종 상세페이지 바로가기 |
| 프로젝트 북 | `public/project.html` | 제품 분석, 세 가지 무드보드, 다섯 브랜드의 레퍼런스, 최종안 연결 |
| 3분 발표자료 | `public/presentation.html` | Figma 발표 7장, 장별 발표 메모와 편집 원본 링크 |
| 최종 상세페이지 | `public/detail.html` | Figma 숫자 **3** 아래 `3203:594`를 실제 HTML 텍스트와 원본 이미지로 구현 |
| 원본 아카이브 | `public/archive.html` | 기존 Figma 전체 보드 탐색, 시안 비교, 원본 크기 및 SVG 저장 |

프로젝트 북은 **크림 아틀리에**를 선택안으로 보여주고, 향의 식물도감과 일상의 작은 선물은 탭으로 비교합니다. 제품 분석은 향 선택·사용감·선물 구성의 세 질문으로 정리했습니다. 수업 프롬프트, 복제 보드와 중간 시안은 원본 아카이브에서 열 수 있습니다.

최종 상세페이지는 표지 → 무화과 향 → 사용법 → 향 도감 → 크기 → 선물 → 상품정보 순서입니다. 향 도감은 열두 향과 무향을 모두 포함합니다. 긴 전성분은 향별로 펼쳐 읽습니다. 전체 페이지를 하나의 SVG나 스크린샷으로 넣지 않았습니다.

[GitHub에서 발표자료와 메모 읽기](docs/presentation.md) · [아카이브에서 발표 원본 보기](https://first.sangse.rhee.life/archive.html#page-3227-14)

발표자료는 [Figma 발표 표지](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3228-2)에서 시작합니다. 표지 → 개요 → 리서치·기획 → 레퍼런스 해부표 → 구성표와 와이어프레임 → Before / After → 최종 디자인 순서입니다. 개별 슬라이드는 [무화과 전후 비교](https://first.sangse.rhee.life/presentation.html#slide-05)처럼 바로 열 수 있습니다.

## 원본과 자산

- 최종 Figma 프레임: [`3203:594`](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=3203-594). 위의 숫자 3은 `3203:1213`입니다.
- 기존 아카이브의 SVG 74개, 미리보기 69개, 원본 미디어 213개를 보존합니다.
- 기존 `/#page-*`, `/#layer-*` 링크는 해시와 검색 파라미터를 보존해 아카이브로 연결합니다.
- 디자인의 제목, 향 이름·노트, 제품 정보, 전성분은 선택·검색 가능한 HTML입니다.
- Instrument Serif, Noto Serif KR, Pretendard Variable을 자체 호스팅합니다. 출처·OFL·글자 범위는 [`public/fonts/README.md`](public/fonts/README.md)에 기록했습니다.
- 이미지 원본·Figma 대응·SHA-256은 [프로젝트 자산](docs/curated-assets.json)과 [최종 상세 자산](docs/detail-assets.json)에 기록했습니다.
- 외부 브랜드 이미지는 레퍼런스로 표시하며 실제 헤트라스 제품 사진과 구별합니다.

## 실행과 배포

빌드 도구나 설치 과정이 없는 정적 HTML·CSS·JavaScript 사이트입니다.

```sh
python -m http.server --directory public 8000
```

`http://localhost:8000`에서 실행합니다. Cloudflare Pages가 `main` 브랜치의 `public` 디렉터리를 직접 배포합니다. GitHub Actions는 사용하지 않습니다.

프로젝트 북 본문과 최종 상세페이지는 JavaScript 없이도 읽을 수 있습니다. JavaScript가 꺼지면 세 무드보드를 모두 표시하며, 상품정보와 전성분 펼치기는 HTML 기본 동작을 사용합니다. 기존 원본 아카이브의 페이지 탐색에는 JavaScript가 필요합니다.

## 개발 기록

- [프로젝트 북 · 최종 3번 시안의 선별과 HTML 구현](docs/devlog/2026-11-24-curated-project-book.md)
- [원본 아카이브 · Figma 전체 페이지의 순서와 내보내기](docs/devlog/2026-11-24-figma-to-cloudflare.md)
