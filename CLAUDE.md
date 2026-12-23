# 로제타의 생활 앱 (뮤즈에서 옮겨 온 앱 원본, 새 사용자판)

이 저장소는 로제타가 뮤즈(Muse)로 만들었던 생활 앱들의 "새 사용자판" 원본입니다.
GitHub Pages로 공개되어 누구나 자기 기록을 넣어 쓸 수 있습니다.

## 들어 있는 것
- index.html: 앱 모음 첫 화면
- 팔체질_식단.html: 8체질 음식 검색, 음식 분류표, 직장 식단표(한 달치 입력·사진 글자 읽기 Tesseract.js), 내 몸 맞춤 식탁
- 관리_스탬프_달력.html: 관리 종류별 스탬프 달력
- 생활비_기록.html: 식비·뷰티 지출 기록
- sync.js: 구글 로그인과 기록 동기화(Firebase 프로젝트 rosetta-life-apps). 각 앱 맨 아래 <script src="sync.js" data-app=... data-keys=...>로 붙어 있음
- privacy.html: 개인정보 처리 안내
- 고전_카드.html: 고전 문장 따라 쓰기(뮤즈 React 번들). <head> 맨 위 연결부 스크립트가 뮤즈 서버(./actions) 대신 localStorage(gojeon-notes-v1, 손글씨는 gojeon-hand-v1)에 저장. 번들 본문은 고치지 말고 연결부와 theme.css로 고칩니다
- theme.css: 공통 디자인(글꼴 Pretendard·Gowun Batang, 아이보리 바탕, 앱별 색: 팔체질 세이지 #5E7D5B, 스탬프 라벤더 #8C6E9C, 생활비 테라코타 #B8694D). body class="life app-이름"
- assets/: 앱별 일러스트(SVG)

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
