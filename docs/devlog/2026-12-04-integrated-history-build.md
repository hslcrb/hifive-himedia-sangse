# 2026-12-04 · 한영일 통합 개발기와 독립 TSX 빌드

## 작업 배경 및 범위

기존 상세페이지의 UX를 보존하면서 프로젝트가 처음 시작한 시점부터 최종 공개 구조 및 발표 원고까지의 기술적 판단을 추적 가능한 기록으로 편집한다. 원본 2026-12-02 main 4b328abd728b908f929ac222d278a63036595beb에서 분기하였다. 사용자 승인에 따라 독립 문서 구축을 진행하되 기존 main·운영 배포는 별도 승인 대상이다.

## 조사 결과

- 원본 커밋 22개, parent edge 21개, 전체 tree 대조. 453개 파일 추가, 31개 수정, 삭제 없음. 총 484개 변경 발생.
- 문서·코드·JSON·CSS·라이선스 등 비시각 텍스트의 변경 65건(64개 고유 이후 blob)에서 전후 원문과 tree byte 수를 대조했다. 공통 앞뒤 행으로 변경 구간을 식별했다. 전체 내용을 기계적으로 읽은 것과 모든 행의 의미를 개별 심층 검토한 것은 구별한다.
- 시각 자산 SVG 99개와 래스터·폰트 320개를 tree의 경로·크기·객체 SHA로 식별했다. catalog 101/101 경로, 상세 자산 34/34 및 무드보드 자산 15/15 경로·크기 일치, fonts.css 17/17 로컬 참조 확인.
- 원본 스냅샷에는 확인 가능한 PR·이슈·release·tag가 없었다. 역사상 삭제된 외부 기록의 존재는 단정하지 않는다. Figma 실시간 원본 및 모든 이미지의 독립적 시각 재현·권리 확인은 수행하지 않았다.
- [통합 원천](integrated-history.md)은 9개 대응 주제, 27개 언어별 본문, 37개 고정 근거(커밋 22, 기존 개발기·코드 15)를 사용한다. 당시 기록의 관찰과 이번 직접 검증을 구별한다.

## 구현

Markdown → 엄격한 구조 파서(한영일 누락·중복, 근거 링크/ID, 수량·날짜 parity, 위험한 raw markup 차단) → 생성 TSX → TypeScript 5.8.3의 JSX factory로 컴파일 → HTML 세 페이지. 본문 중복 저장을 방지한다. React를 신규 도입하지 않고 기존 정적 제품 구조를 유지한다. 파서는 제목·평문 문단·근거 목록만 지원하는 제한된 Markdown 문법을 명시한다.

기존 public/css/detail.css의 :root 토큰을 빌드 때 읽고 기존 로컬 서체 경로를 연결한다. 860px 읽기 폭, 크림색 지면, 언어 탐색 및 목차, focus-visible과 본문 바로가기 등을 갖춘 별도 문서 페이지다. 일본어 서체는 시스템 fallback을 사용한다. 원본 제품 파일·자산·리다이렉트는 변경하지 않는다. 생성물은 gitignore로 분리하며 staging에서 컴파일과 렌더가 성공한 뒤에만 기존 생성 결과를 교체한다.

## 실제 수행한 검증

연결된 GitHub에서 새 소스를 읽고, 로컬 Node 22.16.0/npm 10.9.2/TypeScript 5.8.3 환경에서 동일한 Git blob hash로 수동 미러를 구성했다. 직접 git clone은 DNS 실패로 불가능했으므로 전체 clone 검증이라고 주장하지 않는다. 기존 detail.css는 빌드가 읽는 원래 :root 블록을 그대로 사용한 부분 미러이며 전체 제품 파일과 실제 폰트 바이너리는 미러링하지 않았다.

| 테스트 | 실제 결과 |
|---|---|
| npm ci --offline --ignore-scripts | 성공(추가 npm 의존성 없음; TypeScript CLI는 별도 사전 설치) |
| npm test | 최초 4/5, escape fixture의 숫자 누락으로 실패; 7dbba0c에서 수정, 이후 5/5 성공 |
| npm run build | 성공. 9개 섹션·37개 근거·3개 TSX 기반 HTML |
| 실제 Markdown 문장 변경 후 재빌드 | exit 0, 영어 HTML에 변경 반영 |
| 숫자 불일치 입력 | exit 1, 직전 HTML 유지 |
| 원문 복원 후 재빌드 | exit 0, 영어 HTML SHA-256 동일 |
| 생성 HTML 구조 | 언어 속성, 섹션·목차 9개, 고유 근거 37개, 내부 앵커·언어 링크 대상 확인 |
| 오프라인 Chromium 3언어 × 320/390/1440px | 9/9 가로 넘침 없음 및 첫 Tab/Enter 본문 포커스 확인; page error 0 |

로컬 HTTP 탐색은 ERR_BLOCKED_BY_ADMINISTRATOR로 차단되었다. 따라서 Chromium에는 직접 생성한 문서와 생성 CSS를 인라인한 독립 오프라인 fixture를 사용했다. 원래 폰트 파일은 포함하지 않았으며 실제 URL 탐색, 배포된 사이트, 실제 폰트의 시각 일치 및 스크린리더 검증은 미확인이다. 최초 오프라인 시험의 페이지 재사용으로 포커스 assertion이 실패하여 독립 페이지마다 시험하도록 고친 후 9/9 성공했다.

### 검증한 원문 blob

- integrated-history.md: 79b76a619643e93196326a3eeed7fab081f8285e
- history.mjs: e3373b0d777065c5d3a9cd126d93eeb4de09b4ae
- runtime.ts: a505809c64d224ed2ec3a66b63518e9f5f6e241e
- build.mjs: b5dbb8469fb7f2e1b088c8adeced90b7e22362a4
- history.css: 3d5f2009b50e6edfe0505100799b150221d3a694
- test.mjs: 3c07b60837f7e15e00204bb83e8eea1ded245a04
- package.json: 060910b0e60029f2969b065a4c9e00a87bab0092
- package-lock.json: 512126bb45006405ea88ca8a034768ee3eba446e

### 최종 생성 HTML SHA-256

- KO: e725c6d7c593757ed9c7565e0b5ba6201922b6b0213b67c5e80804ed75c06a1a
- EN: ff7be33912d99730fd3b10bab330f97e192fcf1543b33041af86fea568ce9e55
- JA: 37d663930d3e83e1f9d1fb6b6a0330a6a5943b4c05e2276f74341c5b2ef24294

## 운영 및 잔여 제한

2026-12-05 수정 기준 배포 절차: 저장소 루트에서 `npm ci --ignore-scripts`를 선행하여 devDependency TypeScript 5.8.3을 설치한다. `node_modules/typescript/bin/tsc`가 필요하며 전역 CLI로 대체하지 않는다. devDependencies를 생략하지 않고 `npm test`, `npm run build` 순서로 실행한 뒤 `public`을 배포한다. 기존 Cloudflare Pages 설정 변경 및 실제 배포는 별도 승인 대상이다. 위 검증 표는 당시 실행 기록으로, 이번 수정에서 재실행했다는 뜻이 아니다.

복구·재검증·증거 개발기는 명령 출력과 기술 증거의 일관성을 유지하고 번역 중복을 피하기 위해 영어 단일 언어로 관리하며, 공개용 통합 개발기는 한영일을 유지한다.

새 파일에는 원본 공개 저장소의 고정 링크만 포함하고 비공개 취업준비 기록과 신규 이미지·폰트 복제는 포함하지 않는다. 공개 저장소의 기존 권리 및 실제 브랜드 자산 라이선스 전체를 새로 입증하지는 않는다. 기존 Cloudflare Pages의 public 직접 배포는 변경하지 않았다. 문서 빌드 명령을 승인된 운영 환경에 연결하기 전에는 /development-history/가 실제 운영 서비스에 배포됐다고 말하지 않는다. React 런타임 없이 고정된 로컬 TypeScript CLI를 사용하는 방식, 독립 경로 및 제한된 Markdown 문법은 기존 정적 제품 구조를 유지하기 위해 선택했다. 개발기와 생성기는 격리 브랜치에 보존하며 운영 변경은 별도 승인에 따른다.
