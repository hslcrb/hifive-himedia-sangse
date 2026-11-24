# 상세페이지 분석

헤트라스 망고씨드버터 퍼퓸 핸드크림 상세페이지 디자인을 피그마 파일의 페이지 순서대로 볼 수 있습니다. 첫 화면은 1920 × 1080 표지 **A Scent That Stays.** 입니다.

[웹에서 보기](https://first.sangse.rhee.life/) · [피그마 원본](https://www.figma.com/design/01BomXur70DtiulVWCT0mE/?node-id=2128-27)

상단의 페이지 이름을 누르면 리서치, 무드보드, 와이어프레임, 최종 디자인과 아카이브를 열 수 있습니다. 전체 보기에서 작품을 선택하면 개별 레이어로 이동합니다. **SVG 저장**을 누르면 그 작품의 사진까지 내장한 파일을 내려받습니다.

원본에 표시되는 최상위 레이어 69개는 피그마의 SVG 내보내기를 사용했습니다. 디자인 페이지에서 숨긴 레이어 5개는 레이어 메뉴에서 따로 열 수 있습니다. 그중 무향 카드의 유리 굴절 효과는 정적 SVG에서 다르게 보일 수 있습니다.

[개발기 · 표지부터 마지막 보드까지 옮긴 과정과 전체 레이어 순서](docs/devlog/2026-11-24-figma-to-cloudflare.md)

## 실행과 배포

저장소 루트에서 `python -m http.server --directory public 8000`을 실행한 뒤 `http://localhost:8000`을 엽니다.

Cloudflare Pages가 GitHub의 `main` 브랜치를 구독하고 `public` 디렉터리를 직접 배포합니다. 마크업은 [림스플렉스 익스텐디드](https://github.com/hslcrb/limsflex-exs) 예제에서 참조하는 림스플렉스 규약을 따릅니다.
