# Hetras — Integrated Development History / 총체통합 개발기 / 統合開発記録

## S01 | C01,C02,C03,D01
### ko
#### 출발점 — 디자인을 보존하고 읽을 수 있게 만들기
2026-11-24 최초 Git 기록은 README 1개 파일이었다. 이후 원본 Figma의 Cover, Research, Moodboard, Wireframe, Design, Export, Assets, Archive, Page 1, 브랜드 상세 분석을 웹에 옮겼다. C02에서 360개 파일을 추가했다. catalog.json은 10개 페이지의 ID, 계층, 좌표와 텍스트를 연결한다. 원본의 실제 캔버스 순서와 레이어 순서를 구별한 것은 기록 보존과 탐색 UX를 동시에 고려한 결정이다. 이 작업은 공식 브랜드 사이트가 아닌 디자인 스터디다.
### en
#### Origin — preserving design as a readable artifact
The first Git record on 2026-11-24 contained only 1 README file. The next revision brought 10 Figma pages — Cover, Research, Moodboard, Wireframe, Design, Export, Assets, Archive, Page 1, and brand analysis — to the web; C02 added 360 files. catalog.json connects page IDs, hierarchy, geometry and text. Distinguishing canvas reading order from layer order supports both archival fidelity and navigation. This is a design study, not an official brand website.
### ja
#### 出発点 — デザインを保存し、読める形にする
2026-11-24の最初のGit記録はREADME 1ファイルだった。次の版ではCover、Research、Moodboard、Wireframe、Design、Export、Assets、Archive、Page 1、ブランド分析のFigmaの10ページをWebに移し、C02で360ファイルを追加した。catalog.jsonはページID、階層、座標、テキストを結び付ける。画面上の読む順序とレイヤー順序を区別し、保存の忠実性と閲覧性を両立する。公式ブランドサイトではなく、デザイン研究である。

## S02 | C02,C03,D01,K01,K02
### ko
#### 원본 아카이브 — 큰 자산, 읽기 순서, 접근성
기존 개발기는 약 100.8MB 리서치 SVG와 배포 파일 크기 제한 때문에 중복 사진을 별도 파일로 분리했다고 기록한다. viewer.js는 URL fragment와 페이지/레이어 메뉴, 좌표 합성, 숨김 항목 및 접근성 속성을 관리한다. download.js는 정해진 해시 이름의 JPG/PNG를 fetch한 뒤 data URL로 삽입하여 SVG 다운로드를 만들고 오류 시 상태와 버튼을 복구한다. 효과 복원과 다운로드 형식의 한계는 남는다. 과거 개발기에 있는 원본 비교 및 배포 성공은 당시의 기록이며 이번 재현 결과는 아니다.
### en
#### Archive — large assets, reading order and accessibility
The historical journal records separating duplicate images from an approximately 100.8 MB research SVG to accommodate deployment file limits. viewer.js manages URL fragments, page/layer menus, geometric bounds, hidden items and accessibility attributes. download.js embeds fetched JPG/PNG assets matching a specific hash-name pattern as data URLs, then restores the control on error. Effect fidelity and supported download formats remain limited. Historical comparisons and deployments are recorded observations, not newly reproduced results.
### ja
#### アーカイブ — 大容量資産、読む順序、アクセシビリティ
既存開発記録には、約100.8MBのリサーチSVGを配信ファイル上限に合わせるため、重複画像を分離した経緯がある。viewer.jsはURLフラグメント、ページ・レイヤーメニュー、座標、非表示項目とアクセシビリティ属性を管理する。download.jsは特定のハッシュ名のJPG/PNGを取得し、データURLとして埋め込み、失敗時は状態とボタンを復元する。効果の再現性と対応形式には限界がある。過去の比較・公開成功は当時の記録であり、今回の再現結果ではない。

## S03 | C04,C05,C06,D02,K03,K04
### ko
#### 기획에서 편집으로 — 분석·무드보드·레퍼런스
11-24 C04는 파일 35개를 추가하고 2개를 수정하여 프로젝트 북과 최종 상세를 도입했다. 기존 개발기는 방문자의 향 비교와 사용감·포장 관련 질문에서 정보 위계를 정하고, 세 무드보드 중 A를 선택안으로, B와 C의 비교·구성 규칙을 보완재로 삼았다고 기록한다. 다섯 브랜드 레퍼런스는 향의 비교, 이름·사진의 대응, 사용 장면과 정보 순서의 근거였다. 구매 전환율이나 사용자 만족도 실험을 실시했다는 근거는 없다. C05와 C06은 구현 자체를 바꾸지 않고 배포·검증 및 개발 판단 기록을 확장했다.
### en
#### From research to editorial hierarchy
On 11-24, C04 added 35 files and modified 2 to introduce the project book and final detail page. The historical journal describes organizing information around fragrance comparison, usage and packaging questions, selecting moodboard A and borrowing comparison and composition rules from B and C. Five brand references informed the correspondence between names, photos, usage scenes and information order. There is no evidence of a conversion-rate or user-satisfaction experiment. C05 and C06 expanded deployment, verification and decision records without changing the implementation itself.
### ja
#### 調査から編集へ — 分析・ムードボード・参考事例
11-24のC04では35ファイルを追加し、2ファイルを変更してプロジェクトブックと最終詳細ページを導入した。既存記録には香りの比較、使用感、包装への疑問から情報の優先順位を整理し、ムードボードAを採用、BとCの比較・構成規則を補助にした経緯がある。五つのブランド事例は名称、写真、使用場面、情報順序の判断材料となった。購入転換率や満足度の実験を行った根拠はない。C05とC06では実装を変えず、公開・検証・判断の記録を拡充した。

## S04 | C04,C06,C12,D02,K05,K06,K07
### ko
#### Figma에서 반응형 HTML로 — 시각과 실용성
최종 프레임 3203:594의 표시된 7개 구획은 표지, 무화과 향, 사용법, 향 도감, 크기, 선물, 상품정보였다. 숨긴 구획과 초기 기획은 원본에 보존한다. detail.css는 860px를 비례 기준으로 삼고 container units, clamp, 미디어 쿼리를 활용한다. Instrument Serif, Noto Serif KR, Pretendard의 역할을 유지하며 자체 호스팅 폰트와 라이선스를 보존했다. 기존 기록의 프로젝트 북 15개 자산과 상세 래스터 34개는 확인 방법이 서로 다르다. C12에서는 실제 상품 고시·전성분 표시 및 관련 글꼴 파일을 개선했다. 정적 쇼케이스이며 주문·결제 기능이 아니다.
### en
#### Figma to responsive HTML — visual expression and usability
The 7 visible sections of final frame 3203:594 were cover, fig fragrance, application, fragrance catalog, size, gift and product information. Hidden sections and early plans remain in the archive. detail.css uses 860px as a proportional reference, container units, clamp and media queries. Instrument Serif, Noto Serif KR and Pretendard retain their roles, with self-hosted fonts and licenses. The historical asset checks for 15 project-book assets and 34 detail rasters used different methods. C12 improved product disclosure and ingredients along with the related fonts. This is a static showcase, not an ordering or payment system.
### ja
#### FigmaからレスポンシブHTMLへ — 表現と実用性
最終フレーム3203:594の表示対象7区画は表紙、イチジクの香り、使い方、香り一覧、サイズ、ギフト、商品情報だった。非表示区画と初期案は原本に保存する。detail.cssは860pxを比率の基準とし、コンテナ単位、clamp、メディアクエリを使う。Instrument Serif、Noto Serif KR、Pretendardの役割を維持し、自己ホストのフォントとライセンスを保存した。過去のプロジェクトブック15資産と詳細ラスター34資産は検証方法が異なる。C12では商品表示と全成分、関連フォントを改善した。注文・決済ではなく静的展示である。

## S05 | C04,C06,C07,D02,K08,K09
### ko
#### 인터랙션과 회귀 — 정보의 위치가 먼저다
project.js는 무드보드 탭의 aria-selected, tabIndex와 패널 표시를 함께 변경하며 방향키·Home·End를 지원한다. detail.js는 고정 내비게이션과 scroll-padding을 반영한 읽기 기준선을 사용하고 requestAnimationFrame으로 이벤트 갱신을 조절한다. 기존 개발기는 목차 강조 오류, 앵커 중복 여백, 사진 설명 및 모바일 탭 줄바꿈을 발견하고 수정한 과정을 남겼다. C07은 4개 HTML 파일의 GitHub 링크를 정리했다. 접근성 속성이 실제 존재하지만 이것만으로 보조기기 호환이나 WCAG 적합성을 확정할 수 없다.
### en
#### Interaction and regression — locating information first
project.js updates aria-selected, tabIndex and panel visibility together and supports arrow keys, Home and End. detail.js uses a reading threshold based on the sticky navigation and scroll-padding, with requestAnimationFrame to schedule updates. The historical journal documents corrections to active section highlighting, duplicate anchor spacing, image explanations and mobile tab wrapping. C07 revised GitHub links in 4 HTML files. Accessibility attributes are present, but do not alone establish assistive-technology compatibility or WCAG conformity.
### ja
#### インタラクションと回帰 — 情報の位置を優先する
project.jsはaria-selected、tabIndex、パネル表示を連動させ、矢印キー、Home、Endを支援する。detail.jsは固定ナビゲーションとscroll-paddingを考慮した読取基準線を使い、requestAnimationFrameで更新を調整する。過去の記録には目次強調、アンカー余白の重複、写真説明、モバイルのタブ改行を修正した経緯がある。C07は4つのHTMLのGitHubリンクを整理した。属性の存在だけで支援技術との互換性やWCAG適合を断定できない。

## S06 | C08,C09,C10,C11,C13,C14,C15,D03
### ko
#### 발표라는 또 하나의 사용자 경험
11-25 C08은 발표 화면·원본 자료 등 46개 파일을 추가하고 8개를 수정했다. C09와 C10에서 발표 원고와 말투를 다듬고 C11에서 최종 디자인 장을 HTML 발표 보기에서 제외했다. 11-26 C13~C15는 세종문화회관과 헤트라스 두 프로젝트의 발표 전개, 강조·문장부호·존댓말, 5분 콘티와 시연 대사를 정리했다. 문서 자체의 변경은 제품 기능 변경이나 실제 발표 평가 결과와 구별한다.
### en
#### Presentation as another user experience
On 11-25, C08 added 46 files and modified 8, including presentation screens and source materials. C09 and C10 refined the script and register, and C11 excluded the final design slide from the HTML presentation. On 11-26, C13–C15 refined the presentation order, emphasis, punctuation, polite speech and 5-minute storyboard for the Hetras and Sejong projects. Document changes are distinct from product functionality and actual presentation evaluation.
### ja
#### 発表も一つのユーザー体験
11-25のC08は発表画面・原本資料など46ファイルを追加し、8ファイルを変更した。C09、C10で原稿と話し方を調整し、C11で最終デザインのスライドをHTML発表画面から除外した。11-26のC13〜C15ではヘトラスと世宗文化会館の発表順序、強調、句読点、敬語、5分の構成とデモ台詞を整理した。文書変更と製品機能、実際の発表評価は区別する。

## S07 | C16,C17,C18,C19,D04,K10,K11
### ko
#### 비판을 받아들이기 — 최종 결과를 먼저 보여주다
12-01 기존 개발기에 기록된 강사 피드백과 사용자 요청에 따라, 버전 선택 입구보다 최종 상세페이지를 먼저 보여주는 구조로 바뀌었다. C16은 index.html 하나를 수정해 detail.css와 detail.js를 사용하고 상하단 보조 진입 링크를 제거했다. C17은 /detail 및 /detail.html을 301, 프로젝트 북·아카이브·발표 경로를 302로 루트에 연결했다. C18, C19는 개발기와 README를 갱신했다. 원본 파일 삭제는 없었다. 시각적 화려함을 더하는 것만이 개선은 아니며, 읽는 목적에 맞추어 정보의 진입 비용을 줄이는 판단도 설계 역량이다.
### en
#### Accepting criticism — showing the outcome first
On 12-01, following instructor feedback and the user request recorded in the historical journal, the entry page changed from a version chooser to the final detail. C16 modified only index.html, using detail.css and detail.js and removing auxiliary entry links. C17 added 301 redirects from the detail paths and 302 redirects from the project book, archive and presentation paths. C18 and C19 updated the journal and README. No original files were deleted. Design improvement can mean reducing the cost of reaching the intended information rather than adding visual flourish.
### ja
#### 批評を受け止める — 完成結果を先に見せる
12-01、既存記録にある講師の指摘とユーザーの要請により、版選択の入口を最終詳細ページへ変更した。C16はindex.htmlのみを修正し、detail.cssとdetail.jsを使い補助入口を削除した。C17は詳細パスを301、プロジェクトブック、アーカイブ、発表パスを302でルートへ移動させた。C18、C19は開発記録とREADMEを更新した。原本ファイルの削除はない。改善とは装飾の追加だけでなく、目的の情報へ到達する負担を減らす判断でもある。

## S08 | C20,C21,C22,C01,C12,D04
### ko
#### 기록과 검증의 경계
12-02 3개 커밋의 실제 변화는 script.md의 추가와 수정이다. C20과 C22의 tree는 동일하며, 메시지에 두 사이트 재설계가 적혀 있어도 해당 커밋에서 제품 UI가 다시 바뀌었다고 해석하지 않는다. 원본 조사 기준 main 4b328abd728b908f929ac222d278a63036595beb까지 접근 가능한 커밋 22개, 부모 관계 21개, 파일 추가 453건, 수정 31건, 삭제 0건을 확인했다. 조사 시점 태그·PR·이슈·release의 확인 가능한 기록은 없었다. 삭제된 외부 기록, Figma 실시간 상태 및 과거 실제 브라우저 화면을 이번 조사로 전부 재현한 것은 아니다.
후속 원본 검사에서 C21은 script.md 제목 끝 공백을 추가했고 C22는 그 공백을 제거했다. 내용상 새로운 UI 구현이 아니라 되돌린 문서 공백 변경이다. C17의 리디렉션은 기존 보조 경로를 루트로 안내하는 명시적 규칙이며 실제 운영 응답 확인과 구별한다.

### en
#### Boundaries of records and verification
The 3 commits on 12-02 add and modify script.md. C20 and C22 have identical trees; their messages mention two redesigns, but the actual commits do not establish a new UI change. Up to original main 4b328abd728b908f929ac222d278a63036595beb, the accessible history contains 22 commits, 21 parent edges, 453 file additions, 31 modifications and 0 deletions. No accessible tags, PRs, issues or releases were found at the investigation snapshot. Deleted external records, live Figma state and every historical browser view were not reproduced.
A subsequent source review found that C21 added a trailing space to the script.md heading and C22 removed it. This is a reverted document whitespace change, not a new UI implementation. The C17 redirects are explicit rules directing auxiliary routes to the root; their presence is distinct from verifying live responses.

### ja
#### 記録と検証の境界
12-02の3コミットはscript.mdの追加と修正である。C20とC22のtreeは同じで、メッセージが二サイトの再設計に言及しても新しいUI変更とは解釈しない。原本main 4b328abd728b908f929ac222d278a63036595bebまで、閲覧可能な22コミット、21の親関係、453件の追加、31件の修正、削除0件を確認した。調査時点で確認可能なタグ、PR、Issue、Releaseはなかった。削除された外部記録、Figmaの現時点の状態、すべての過去画面を再現したわけではない。
後続の原本調査ではC21がscript.mdの見出し末尾に空白を追加し、C22がその空白を削除した。新しいUI実装ではなく、元に戻された文書の空白変更である。C17のリダイレクトは補助経路をルートへ案内する明示的な規則であり、実際の公開応答の確認とは区別する。


## S09 | C02,C04,C06,C16,C17,D01,D02,D04
### ko
#### 배운 점과 다음 검증
원본을 보존하는 기술, 정보 구조를 편집하는 디자인, 비판에 응답하는 개선을 한 역사에서 연결할 수 있다. 이 해석은 코드와 기록에 기반한 분석이지 개인의 모든 기여를 단독 구현으로 판정하는 말이 아니다. 사용자 결정, AI 보조, 외부 디자인·브랜드 자산의 권리는 분리한다. 다음 검증 과제는 실제 공개 페이지의 모바일·키보드·보조기기 경험, 최신 자산의 권리와 성능, 문서 빌드와 배포를 구별한 검증이다. 현재 최종 상세 루트를 유지하면서 통합 개발기 자체를 독립 Markdown 원천과 자동 생성 문서로 관리한다.
2026-12-04 후속 검사에서 시각·서체 경로 419개, 고유 blob 418개 중 SVG 5개의 원본 해시 일치와 실제 렌더를 확인했다. 나머지 413개 고유 자산의 실물 검증은 미완료다. Git checkout, 깨끗한 compiler 설치, 브라우저 HTTP 접근은 실행환경에서 차단되었다. 폰트 라이선스 문서의 존재와 실제 글리프 및 외부 권리 검증은 구별한다. 운영 배포는 실시하지 않았다.

### en
#### Lessons and next verification
This history connects preservation, editorial information design and improvement in response to criticism. That is an evidence-based interpretation, not a claim that every contribution was implemented individually. User decisions, AI assistance and external design/brand asset rights must remain distinct. Next checks include the live site's mobile, keyboard and assistive-technology experience, current asset rights and performance, and separate documentation build and deployment verification. Maintain the final product entry while managing this history as a single Markdown source and generated documentation.
On 2026-12-04, the recovery review identified 419 visual and font paths and 418 unique blobs; 5 SVG originals matched their Git hashes and rendered successfully. Physical verification of the remaining 413 unique assets is incomplete. Git checkout, clean compiler installation and browser HTTP access were blocked by the execution environment. Font license documentation is distinct from verification of glyphs and external rights. No production deployment was performed.

### ja
#### 学びと次の検証
この歴史は原本の保存、情報構造の編集、批評に応じる改善を結び付ける。根拠に基づく分析であり、全貢献を一人で実装したという主張ではない。ユーザーの判断、AIの支援、外部デザイン・ブランド資産の権利を区別する。今後は公開画面のモバイル、キーボード、支援技術での体験、資産の権利と性能、文書ビルドと公開の別個の検証が必要である。最終詳細ページの入口を維持しながら、この記録を単一のMarkdownと自動生成文書として管理する。
2026-12-04の復旧調査で視覚・フォント資産419経路、固有blob 418個を確認し、そのうちSVG 5個は原本のGitハッシュ一致と実際の描画を確認した。残る固有資産413個の実物検証は未完了である。Git checkout、クリーンなcompilerの導入、ブラウザHTTPアクセスは実行環境で遮断された。フォントのライセンス文書と実際のグリフ・外部権利の検証は区別する。運用公開は実施していない。


## Evidence
- C01 https://github.com/hslcrb/hifive-himedia-sangse/commit/e16688442a0a402280d0b9247616138855fbe44a
- C02 https://github.com/hslcrb/hifive-himedia-sangse/commit/6e6c95210e3037f9d18062c92e48ae984c35e345
- C03 https://github.com/hslcrb/hifive-himedia-sangse/commit/de9b98d2b1d9c16e1ea3f58fb8284dbb62e2c6fd
- C04 https://github.com/hslcrb/hifive-himedia-sangse/commit/4804e5b815f9875adc758b9eab75ce5ab28ab7ec
- C05 https://github.com/hslcrb/hifive-himedia-sangse/commit/2c63b5363cb13626e2a8f0ea4c030277ecc3f0e6
- C06 https://github.com/hslcrb/hifive-himedia-sangse/commit/b4b2b94be219dd62ba2aaef6ca0e93e9e91419a1
- C07 https://github.com/hslcrb/hifive-himedia-sangse/commit/cb8cd9867ef1317c73b0b2053485829e02c7d30d
- C08 https://github.com/hslcrb/hifive-himedia-sangse/commit/57a0c8b6a84c638a39b4a3c23b08c74514beb2b6
- C09 https://github.com/hslcrb/hifive-himedia-sangse/commit/3a84dcdfa1495a38da7a3cb958e15cd9ca5e46c1
- C10 https://github.com/hslcrb/hifive-himedia-sangse/commit/ae4a84ea80db7708e789ce8b4c755a4edff8e116
- C11 https://github.com/hslcrb/hifive-himedia-sangse/commit/461c37b42663ff21ed938f77cda635642eee005e
- C12 https://github.com/hslcrb/hifive-himedia-sangse/commit/108c9014a5847e2293dc3c095e06b8279723b812
- C13 https://github.com/hslcrb/hifive-himedia-sangse/commit/c1b871bd0667894380652ddc8982b70e115423fd
- C14 https://github.com/hslcrb/hifive-himedia-sangse/commit/b050b5b50bda03e4ae0f75dbdedcd386f7f67d3c
- C15 https://github.com/hslcrb/hifive-himedia-sangse/commit/85598d17523a47e8d12673bf3f4126a3514411df
- C16 https://github.com/hslcrb/hifive-himedia-sangse/commit/3c845d10d95594f15165de2cfb73424d02bd8ee0
- C17 https://github.com/hslcrb/hifive-himedia-sangse/commit/f9a9261490222257d34120b3b0a68c11c3e84078
- C18 https://github.com/hslcrb/hifive-himedia-sangse/commit/46cadee41392ce090b309fa8cc179943b31fa17b
- C19 https://github.com/hslcrb/hifive-himedia-sangse/commit/70671291a7729d641dc8f575df71159411ed30cc
- C20 https://github.com/hslcrb/hifive-himedia-sangse/commit/9c7a4aea296511d1f035dc2e2e14f37171d6f862
- C21 https://github.com/hslcrb/hifive-himedia-sangse/commit/e3ae43d5cfba8ac95e63ca40a2456362a8c8cc33
- C22 https://github.com/hslcrb/hifive-himedia-sangse/commit/4b328abd728b908f929ac222d278a63036595beb
- D01 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/devlog/2026-11-24-figma-to-cloudflare.md
- D02 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/devlog/2026-11-24-curated-project-book.md
- D03 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/presentation-flow.md
- D04 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/devlog/2026-12-01-standalone-detail-root.md
- K01 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/js/viewer.js
- K02 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/js/download.js
- K03 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/curated-assets.json
- K04 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/project.html
- K05 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/css/detail.css
- K06 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/docs/detail-assets.json
- K07 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/fonts/README.md
- K08 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/js/project.js
- K09 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/js/detail.js
- K10 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/index.html
- K11 https://github.com/hslcrb/hifive-himedia-sangse/blob/4b328abd728b908f929ac222d278a63036595beb/public/_redirects
