# 로제타의 생활 앱 (뮤즈에서 옮겨 온 앱 원본, 새 사용자판)

이 저장소는 로제타가 뮤즈(Muse)로 만들었던 생활 앱들의 "새 사용자판" 원본입니다.
GitHub Pages로 공개되어 누구나 자기 기록을 넣어 쓸 수 있습니다.

## 들어 있는 것
- index.html: 앱 모음 첫 화면
- 팔체질_식단.html: 뮤즈판 구성(홈 카드 01~05). 01 나의 팔체질 주치의(「Claude 주치의에게 물어보기」는 Claude 아티팩트 페이지 CLAUDE_DOCTOR_URL을 새 창으로 열고 주소 끝 #c-체질-k-몸체크-q-질문(UTF-8 16진수)으로 넘김. 그 페이지가 섭생표와 함께 Claude에게 물어 답함(보는 사람의 Claude 사용량). 「앱에서 바로 간단히 보기」는 AI 없는 규칙형 답), 02 식단 사진 판정(사진 글자 읽기 Tesseract.js), 03 급식 날짜별 보기(나이스 공개 급식 open.neis.go.kr, 인증키 없이 5건씩 / 한 달 식단표 사진 / 하루씩 입력), 04 음식 분류표 + 설명지 생활 안내, 05 내 몸 맞춤 식탁. 학교는 palchejil-school, 사진 판정 메뉴는 palchejil-photo-menu에 저장
- 관리_스탬프_달력.html: 관리 종류별 스탬프 달력
- 생활비_기록.html: 식비·뷰티·기타 지출 기록. 링크로 기록 넣기: 주소 끝 #add=<base64url(UTF-8 JSON)>, JSON은 {"id":"링크마다 다른 이름","items":[{"d":"YYYY-MM-DD","a":금액,"s":"분류key","m":"메모","st":"구매처","p":"결제수단","i":할부개월}]}. 열면 확인 화면 → 「넣기」로 저장, 같은 id는 한 번만(saenghwalbi-link-done-v1). 앱 맨 아래 「받은 링크로 기록 넣기」 칸에 붙여넣어도 됨. sync.js는 window.lifeSync.ready / "lifesync" 이벤트로 계정 기록을 다 불러왔는지 알려 줌
- sync.js: 구글 로그인과 기록 동기화(Firebase 프로젝트 rosetta-life-apps). 각 앱 맨 아래 <script src="sync.js" data-app=... data-keys=...>로 붙어 있음
- privacy.html: 개인정보 처리 안내
- 고전_카드.html: 고전 문장 따라 쓰기(뮤즈 React 번들). <head> 맨 위 연결부 스크립트가 뮤즈 서버(./actions) 대신 localStorage(gojeon-notes-v1, 손글씨는 gojeon-hand-v1)에 저장. 번들 본문은 고치지 말고 연결부와 theme.css로 고칩니다
- theme.css: 공통 디자인. 맨 아래 "v4" 부분이 현재 디자인(위쪽 v2는 바탕). 밝은 무채색 바탕 + 앱마다 차분한 색 카드 --hero 하나(2026-12-23 네온빛을 빼고 톤을 낮춤: 식단 #CBE2A1, 스탬프 #F5BFC8, 생활비 #F6BE95. 아이콘·index.html 카드 색도 같은 값) + 거의 검정 글씨·버튼(--ink) + 반투명 하단 메뉴. 옅은 글씨, 광택, 두꺼운 버튼 모서리 금지. 고친 뒤 각 html의 ?v= 숫자를 올릴 것
- shell.js: 모든 화면 공통 하단 메뉴
- press.js: 누르면 살짝 커지고 밝아졌다 튀며 돌아오는 효과(모든 앱 공통)
- assets/: 앱별 일러스트(SVG)
- manifest-*.webmanifest, assets/icon-*.png: 앱마다 따로 "홈 화면에 추가"되도록 하는 설정과 아이콘(hub=모음, palchejil, stamp, expense, gojeon). 각 html <title> 바로 아래에 manifest·apple-touch-icon 태그가 있음

## 고칠 때 지킬 것
- 로제타에게는 늘 한국어로, 쉬운 말로 답합니다.
- 지금 구성과 디자인(색, 글꼴, 배치)을 유지합니다. 부탁받은 곳만 고칩니다.
- 이 저장소는 공개입니다. 로제타 개인 기록(식단, 스탬프, 지출, 쓴 글, 학교·직장 이름)을 넣지 않습니다.
- 기록 방식: 앱은 localStorage에 저장하고, sync.js가 로그인한 사용자의 기록을 Firestore users/{uid}/apps/{앱}에 맞춥니다. 저장 키 이름을 바꾸면 sync.js 태그의 data-keys도 같이 바꿉니다. 새 앱을 만들면 같은 방식으로 sync.js를 붙입니다.
- Firebase 설정값(apiKey 등)은 공개해도 되는 웹 설정입니다. 보안은 Firestore 규칙(본인 uid만 읽기/쓰기)이 지킵니다.
- 앱마다 파일 하나로 열리게 둡니다(외부 서버, 로그인, 결제 없음). 주소는 상대 경로로 씁니다.
- 진단·치료·효과를 약속하는 문장을 쓰지 않습니다.

## 반영
- 고친 뒤 main 에 커밋하면 1~2분 뒤 GitHub Pages에 반영됩니다. 무엇을 바꿨는지 한두 줄로 로제타에게 알려 줍니다.
- 바탕화면 뮤즈앱_4개/2_새사용자판 폴더와 같은 내용을 유지합니다.

- 팔체질 등급 출처: 권도원 박사의 8체질의학에 근거한 「8체질 섭생표」(ecmed.org, 2023.10.11 개정). 2026-12-23에 전 항목 대조함. 등급을 임의로 바꾸지 말 것. 공개·판매에는 저작권자(Jesun ECM Acupuncture Clinic)의 승인이 필요하다고 원문에 적혀 있음
- assets/bgm-geomungo.m4a: 국립국악원 「거문고 정악 035~040」, 공공누리 제1유형(출처표시). 화면 아래 출처 문구를 지우지 말 것
