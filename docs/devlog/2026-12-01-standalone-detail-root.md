# 2026.12.01. 최종 상세페이지만 남기는 공개 구조 개편

## 1. 변경 배경과 요청
강사 피드백에서 인덱스 → 프로젝트 북·원본 아카이브 → 최종 상세페이지라는 중복된 진입 경로와 결과물의 신뢰도 문제가 지적되었다. 사용자는 최종 상세페이지(/detail)를 곧 루트(/)로 만들고 나머지를 정리하도록 요청했다. 이번 작업은 디자인 원본의 재제작이나 AI 사용 여부에 대한 판단이 아니라, 평가자가 최종 결과물부터 볼 수 있도록 공개 정보 구조를 줄이는 작업이다.

## 2. 저장소 및 배포 조사
GitHub에서 소유자 hslcrb와 sangse를 검색해 공개 저장소 hifive-himedia-sangse와 별도 비공개 저장소를 찾았다. 공개 저장소 README에 first.sangse.rhee.life와 Cloudflare Pages의 main/public 직접 배포가 명시되어 대상 저장소로 확정했다. 작업 전 main은 85598d17523a47e8d12673bf3f4126a3514411df였다. 비공개 저장소는 변경하지 않았다.

## 3. 수정 전후
- 이전: / → 버전 선택 → /project 또는 /archive → /detail.
- 이후: / → 최종 상세 본문을 즉시 표시. /detail 및 /detail.html은 루트로 301 이동하도록 설정.
- /project, /archive, /presentation 및 각 .html 경로는 루트로 302 이동하도록 설정. 발표자료, 프로젝트 북과 아카이브의 기존 소스 및 자산은 복구와 작업 이력 보존을 위해 저장소에 남긴다. 공개 경로 정리이지 원본의 보안상 비공개 전환은 아니다.

## 4. HTML 구현
public/detail.html의 HTML을 public/index.html로 복제한 뒤, head의 title과 canonical URL을 단일 공개 페이지에 맞추고 OG 제목·설명·이미지를 추가했다. 상단의 프로젝트 북, 버전 선택, 아카이브, GitHub 메뉴를 제품 브랜드와 제품 유형 표기로 대체했다. 하단 관련 프로젝트 자료 링크를 삭제하고 맨 위로 이동 링크만 유지했다. 상세페이지 목차와 향 계열 내부 링크, 키보드용 skip link는 그대로 유지했다.

최종 Figma 프레임 3203:594의 main 전체가 변경 전 detail.html과 문자열 단위로 일치하는지 확인한 후 저장했다. 표지, 무화과 향, 사용법, 향 도감, 크기, 선물, 상품정보와 원본 이미지 경로는 그대로다. 기존 detail.css, fonts.css, detail.js를 재사용하여 별도 빌드나 의존성 추가가 없으며, detail.js가 사용하는 .detail-sections 및 섹션 id를 보존했다.

## 5. 커밋 및 경로 설정
- [3c845d1](https://github.com/hslcrb/hifive-himedia-sangse/commit/3c845d10d95594f15165de2cfb73424d02bd8ee0): 최종 상세를 index.html로 교체, 메타데이터와 상하단 동선 정리.
- [f9a9261](https://github.com/hslcrb/hifive-himedia-sangse/commit/f9a9261490222257d34120b3b0a68c11c3e84078): Cloudflare Pages public/_redirects 추가. 상세 경로는 영구 이동, 기존 보조 경로는 복구 가능성을 고려해 임시 이동으로 구분.
- 이번 문서와 README는 새 공개 구조를 설명한다. 이전 개발기는 당시 구현의 기록이므로 수정하지 않는다.

## 6. 검증 및 제한
커밋 API 성공 응답, 원본 main 본문 일치, 루트에서 보조 HTML 링크가 제거되었음을 확인했다. 스타일시트 및 스크립트 자체는 변경하지 않았다. 실제 Cloudflare 배포 완료와 모바일 렌더링·HTTP 리다이렉트 검증은 커밋 자체와 별개이며 이 문서 작성 시점에는 확인되지 않았다. 기존 소스를 삭제하지 않았으므로 원본 자료를 비공개로 전환한 것은 아니다. 외부 포트폴리오 인덱스는 이 저장소의 루트 주소를 연결하면 최종 상세로 바로 진입할 수 있다.

## 7. 복구
필요 시 public/_redirects 규칙을 제거하고 작업 전 커밋의 public/index.html을 복원한다. GitHub Actions는 추가하거나 실행하지 않았다.
