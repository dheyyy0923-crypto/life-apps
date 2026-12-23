/* 모든 화면 공통 하단 메뉴. 아래로 내리면 숨고, 올리면 다시 나와요. 글을 쓰는 동안에도 숨어요. */
(function () {
  var I = {
    home: '<path d="M4 10.5 12 4l8 6.500V19a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.500V14h5v6.5"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-6 8.500h-6A9 9 0 0 1 3 11z"/><path d="M8 7.500c-1-1.5 1-2.5 0-4M13 7.500c-1-1.5 1-2.5 0-4"/>',
    stamp: '<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M8.5 3v4M15.5 3v4M8.5 13.500l2.5 2.5 4.5-5"/>',
    money: '<path d="M6 3.500h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9.5 8.500h5M9.5 12.500h5"/>',
    book: '<path d="M12 6.500C10 5 7 4.5 3.5 5v13.500c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.500V5C17 4.5 14 5 12 6.500zM12 6.500V20"/>'
  };
  var T = [["index", "홈", "home"], ["팔체질_식단", "식단", "bowl"], ["관리_스탬프_달력", "스탬프", "stamp"], ["생활비_기록", "생활비", "money"], ["고전_카드", "고전", "book"]];
  var here = decodeURIComponent(location.pathname.split("/").pop() || "index.html").normalize("NFC").replace(/\.html$/, "");
  var nav = document.createElement("nav"); nav.id = "lifeNav"; nav.setAttribute("aria-label", "앱 이동");
  nav.innerHTML = T.map(function (t) { return '<a href="' + t[0] + '.html"' + (t[0] === here ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" aria-hidden="true">' + I[t[2]] + "</svg>" + t[1] + "</a>"; }).join("");
  document.body.appendChild(nav);
  var last = new WeakMap();
  document.addEventListener("scroll", function (e) {
    var el = e.target === document ? document.scrollingElement : e.target;
    if (!el || el.clientHeight < innerHeight * 0.7) return;
    var y = el.scrollTop, p = last.get(el) || 0;
    if (Math.abs(y - p) < 8) return;
    last.set(el, y); nav.classList.toggle("away", y > p && y > 120 && y + el.clientHeight < el.scrollHeight - 40);
  }, { capture: true, passive: true });
  function typing(e) { return /^(TEXTAREA|SELECT)$/.test(e.target.tagName) || (e.target.tagName === "INPUT" && !/file|checkbox|radio/.test(e.target.type)); }
  document.addEventListener("focusin", function (e) { if (typing(e)) nav.classList.add("away"); });
  document.addEventListener("focusout", function (e) { if (typing(e)) nav.classList.remove("away"); });
})();
