/* 누르면 살짝 커지고 밝아졌다가 통통 튀며 돌아오는 효과. 모든 앱 공통.
   scale 속성만 움직여서 원래 기울기·위치(transform)는 건드리지 않아요. */
(function () {
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
  var PICK = "button, a.w, #lifeNav a, #lifeSyncBar a, [role=button]";
  var held = null, size = 1, downAt = 0;
  function target(e) {
    var el = e.target && e.target.closest ? e.target.closest(PICK) : null;
    if (!el || el.disabled) return null;
    return el.getBoundingClientRect().height > 340 ? null : el; // 화면만 한 고전 카드는 제외
  }
  function amount(el) { return 1 + Math.min(0.1, Math.max(0.03, 12 / (el.offsetWidth || 200))); }
  function play(el, frames, opt) { if (el && el.animate) return el.animate(frames, opt); }
  function bounce(el, s) {
    play(el, [
      { scale: String(s), filter: "brightness(1.1)" },
      { scale: String(1 - (s - 1) * 0.35), filter: "brightness(1)", offset: 0.45 },
      { scale: String(1 + (s - 1) * 0.25), offset: 0.75 },
      { scale: "1", filter: "none" }
    ], { duration: 320, easing: "ease-out" });
  }
  function clear(el) { el.getAnimations && el.getAnimations().forEach(function (a) { if (a.id === "press") a.cancel(); }); }
  function twin(el) { // 누른 뒤 화면이 다시 그려져 버튼이 새것으로 바뀐 경우, 같은 버튼을 찾음
    if (el.isConnected) return el;
    if (el.id) return document.getElementById(el.id);
    var q = Array.prototype.filter.call(el.attributes, function (a) { return a.name.indexOf("data-") === 0; })
      .map(function (a) { return "[" + a.name + '="' + CSS.escape(a.value) + '"]'; }).join("");
    return q ? document.querySelector(el.tagName.toLowerCase() + q) : null;
  }
  function release(ok) {
    if (!held) return;
    var el = held, s = size, wait = ok ? Math.max(0, 90 - (Date.now() - downAt)) : 0; held = null;
    setTimeout(function () { clear(el); var t = twin(el); if (t) bounce(t, s); }, wait);
  }
  document.addEventListener("pointerdown", function (e) {
    if (calm && calm.matches) return;
    var el = target(e); if (!el) return;
    held = el; size = amount(el); downAt = Date.now();
    var a = play(el, [{ scale: "1", filter: "brightness(1)" }, { scale: String(size), filter: "brightness(1.1)" }], { duration: 90, easing: "ease-out", fill: "forwards" });
    if (a) a.id = "press";
  }, { passive: true });
  document.addEventListener("pointerup", function () { release(true); }, { passive: true });
  document.addEventListener("pointercancel", function () { release(false); }, { passive: true });
})();
