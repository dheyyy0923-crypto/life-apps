/* 로제타의 생활 앱 - 구글 로그인과 기록 동기화
   사용법: 앱 html 맨 아래에 <script src="sync.js" data-app="앱이름" data-keys="저장키1,저장키2"></script>
   앱은 그대로 localStorage에 저장하고, 로그인하면 이 파일이 그 기록을 내 계정(Firestore users/{uid}/apps/{앱이름})에 맞춰 줍니다. */
(function () {
  var me = document.currentScript;
  var APP = me.getAttribute("data-app");
  var KEYS = (me.getAttribute("data-keys") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  var CONFIG = {  apiKey: "AIzaSyD6FCnYKvBg00BQR7mKfVRM0Kq4UIdNHtE",  authDomain: "rosetta-life-apps.firebaseapp.com",  projectId: "rosetta-life-apps",  storageBucket: "rosetta-life-apps.firebasestorage.app",  messagingSenderId: "777428986874",  appId: "1:777428986874:web:389f74df31b10ca5a45243"};
  var V = "10.12.2";
  var SDK = ["app", "auth", "firestore"].map(function (n) { return "https://www.gstatic.com/firebasejs/" + V + "/firebase-" + n + "-compat.js"; });

  var bar = document.createElement("div");
  bar.id = "lifeSyncBar";
  bar.innerHTML = '<div class="in"><a href="index.html">생활 앱</a><span id="lifeSyncMsg" aria-live="polite"></span><button id="lifeSyncBtn" type="button">구글로 로그인</button></div>';
  function mount() { if (!document.getElementById("lifeSyncBar")) document.body.insertBefore(bar, document.body.firstChild); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  function msg(t) { var m = document.getElementById("lifeSyncMsg") || bar.querySelector("#lifeSyncMsg"); if (m) m.textContent = t; }
  function btn(t, fn) { var b = bar.querySelector("#lifeSyncBtn"); b.textContent = t; b.onclick = fn; }

  function load(i, done) {
    if (i >= SDK.length) return done();
    var s = document.createElement("script"); s.src = SDK[i];
    s.onload = function () { load(i + 1, done); };
    s.onerror = function () { msg("오프라인"); ready(false); };
    document.head.appendChild(s);
  }

  var user = null, ref = null, timer = null, applying = false;
  /* 앱이 "기록을 다 불러왔는지" 알 수 있게: window.lifeSync.ready 가 true 가 되면 document 에 "lifesync" 이벤트를 보냄 */
  window.lifeSync = { ready: false, signedIn: false };
  function ready(signedIn, failed) {
    window.lifeSync.ready = true; window.lifeSync.signedIn = !!signedIn; window.lifeSync.failed = !!failed;
    try { document.dispatchEvent(new CustomEvent("lifesync", { detail: window.lifeSync })); } catch (e) {}
  }
  var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  function snapshotLocal() { var o = {}; KEYS.forEach(function (k) { var v = localStorage.getItem(k); if (v != null) o[k] = v; }); return o; }
  function push() {
    if (!ref) return;
    clearTimeout(timer);
    timer = setTimeout(function () {
      msg("저장 중…");
      ref.set({ data: snapshotLocal(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
        .then(function () { msg("✓ 저장됨"); })
        .catch(function () { msg("저장 실패 · 다시 시도해 주세요"); });
    }, 600);
  }
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === localStorage && !applying && KEYS.indexOf(k) >= 0) push(); };
  Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === localStorage && !applying && KEYS.indexOf(k) >= 0) push(); };
  function name() { return user ? (user.displayName || user.email || "내 계정") : ""; }

  load(0, function () {
    firebase.initializeApp(CONFIG);
    var auth = firebase.auth(), db = firebase.firestore();
    function login() {
      var p = new firebase.auth.GoogleAuthProvider();
      auth.signInWithPopup(p).catch(function (e) {
        if (e && /popup/.test(e.code || "")) return auth.signInWithRedirect(p);
        msg("로그인하지 못했어요");
      });
    }
    function logout() {
      auth.signOut().then(function () {
        applying = true; KEYS.forEach(function (k) { rawRemove.call(localStorage, k); }); applying = false;
        sessionStorage.removeItem("lifeSyncApplied:" + APP);
        location.reload();
      });
    }
    auth.onAuthStateChanged(function (u) {
      user = u;
      if (!u) { ref = null; msg(""); btn("구글로 로그인", login); ready(false); return; }
      btn("로그아웃", logout);
      msg("불러오는 중…");
      ref = db.collection("users").doc(u.uid).collection("apps").doc(APP);
      ref.get().then(function (d) {
        var remote = d.exists ? (d.data().data || {}) : null;
        if (!remote) { push(); ready(true); return; }
        var local = snapshotLocal(), changed = false;
        applying = true;
        KEYS.forEach(function (k) {
          if (remote[k] != null && remote[k] !== local[k]) { rawSet.call(localStorage, k, remote[k]); changed = true; }
          if (remote[k] == null && local[k] != null) { rawRemove.call(localStorage, k); changed = true; }
        });
        applying = false;
        var flag = "lifeSyncApplied:" + APP;
        if (changed && !sessionStorage.getItem(flag)) { sessionStorage.setItem(flag, "1"); location.reload(); return; }
        sessionStorage.removeItem(flag);
        msg("✓ 저장됨");
        ready(true);
      }).catch(function () { msg("기록을 불러오지 못했어요"); ready(true, true); });
    });
  });
})();
