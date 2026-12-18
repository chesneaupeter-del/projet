// Mascotte : suit la souris (tilt 3D + regard), réagit au clic, peut être masquée.
(function () {
  var m = document.getElementById("mascotte");
  if (!m) return;
  try { if (sessionStorage.getItem("mascotte-off") === "1") { m.classList.add("is-hidden"); return; } } catch (e) {}

  var card = m.querySelector(".mascotte-card");
  var bubble = m.querySelector(".mascotte-bubble");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer;

  // SVG intégré (pas de fetch : fonctionne aussi en ouvrant le site directement depuis le disque)
  var SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><defs><radialGradient id="mc-skin" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="#f7d2b4"/><stop offset=".55" stop-color="#e9b690"/><stop offset="1" stop-color="#c58a66"/></radialGradient><linearGradient id="mc-shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9c3e4"/></linearGradient><radialGradient id="mc-hair" cx="35%" cy="18%" r="85%"><stop offset="0" stop-color="#70513f"/><stop offset=".5" stop-color="#402d25"/><stop offset="1" stop-color="#22160f"/></radialGradient><radialGradient id="mc-iris" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#8a5a38"/><stop offset="1" stop-color="#4a2c19"/></radialGradient></defs><ellipse class="mc-shadow" cx="100" cy="240" rx="54" ry="8" fill="rgba(0,0,0,.35)"/><g class="mc-body"><path d="M40 246 C42 198 62 177 100 175 C138 177 158 198 160 246 Z" fill="url(#mc-shirt)"/><path d="M40 246 C42 198 62 177 100 175 C100 200 96 226 92 246 Z" fill="rgba(80,60,140,.10)"/><path d="M44 206 C30 216 28 236 34 246 L54 246 C54 232 58 220 64 208 Z" fill="url(#mc-shirt)"/><path d="M84 150 L84 178 Q100 192 116 178 L116 150 Z" fill="url(#mc-skin)"/><ellipse cx="100" cy="166" rx="18" ry="9" fill="rgba(120,70,40,.25)"/><path d="M80 176 Q100 198 120 176" stroke="#b7b0d6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M76 173 Q100 212 124 173" stroke="#9aa1b0" stroke-width="2.6" fill="none" stroke-dasharray="3 2" stroke-linecap="round"/></g><g class="mc-arm" style="transform-origin:150px 200px"><path d="M150 200 C172 192 184 174 181 152" stroke="#d9d3ee" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M150 200 C172 192 184 174 181 152" stroke="url(#mc-shirt)" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="181" cy="141" r="12" fill="url(#mc-skin)"/><path d="M172 133 q-2 -9 2 -10 M179 130 q0 -10 4 -10 M186 131 q3 -8 6 -6" stroke="#d09a76" stroke-width="5" fill="none" stroke-linecap="round"/></g><g class="mc-head" style="transform-origin:100px 165px"><ellipse cx="48" cy="110" rx="9" ry="13" fill="#d99f7b"/><ellipse cx="152" cy="110" rx="9" ry="13" fill="#d99f7b"/><path d="M50 100 C50 56 74 40 100 40 C126 40 150 56 150 100 C150 132 130 160 100 165 C70 160 50 132 50 100 Z" fill="url(#mc-skin)"/><ellipse cx="68" cy="128" rx="11" ry="7" fill="#e07a6a" opacity=".22"/><ellipse cx="132" cy="128" rx="11" ry="7" fill="#e07a6a" opacity=".22"/><path d="M90 148 Q100 153 110 148 Q109 164 100 167 Q91 164 90 148 Z" fill="#6b4430"/><path d="M79 133 Q90 126 100 132 Q110 126 121 133 Q110 135 100 136 Q90 135 79 133 Z" fill="#5a3a2a"/><path d="M91 142 Q100 148 109 142" stroke="#9b5a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M98 112 Q93 124 100 127 Q107 124 102 112" stroke="rgba(140,80,50,.45)" stroke-width="2.4" fill="none" stroke-linecap="round"/><g class="mc-eyes" style="transform-origin:100px 108px"><ellipse cx="80" cy="108" rx="12" ry="10" fill="#fff"/><ellipse cx="120" cy="108" rx="12" ry="10" fill="#fff"/><g class="mc-pupils"><circle cx="81" cy="109" r="7" fill="url(#mc-iris)"/><circle cx="81" cy="109" r="3.2" fill="#1b0f09"/><circle cx="83.6" cy="106.2" r="2" fill="#fff"/><circle cx="121" cy="109" r="7" fill="url(#mc-iris)"/><circle cx="121" cy="109" r="3.2" fill="#1b0f09"/><circle cx="123.6" cy="106.2" r="2" fill="#fff"/></g><path d="M67 105 Q80 96 93 105" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M107 105 Q120 96 133 105" stroke="#2a1a12" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M63 93 Q80 83 96 91" stroke="#2e1f18" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M104 91 Q120 83 137 93" stroke="#2e1f18" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M44 106 C32 62 58 24 100 22 C146 22 170 62 156 108 C154 88 146 72 134 64 C126 74 104 78 92 70 C84 76 66 84 62 102 C58 95 52 97 44 106 Z" fill="url(#mc-hair)"/><path d="M66 40 Q70 22 86 18 Q80 28 84 38 Z" fill="#402d25"/><path d="M92 30 Q100 12 116 14 Q108 22 112 34 Z" fill="#402d25"/><path d="M118 32 Q130 18 146 26 Q136 30 138 42 Z" fill="#402d25"/><path d="M70 46 C86 34 108 32 126 42" stroke="rgba(255,255,255,.22)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M62 78 C72 82 82 80 92 72" stroke="#2c1d16" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="62" rx="14" ry="6" fill="#fff" opacity=".10"/></g></svg>`;
  card.innerHTML = SVG;
  card.querySelector("svg").setAttribute("role", "img");
  card.querySelector("svg").setAttribute("aria-label", "Mascotte de Peter qui salue");

  function say(text, ms) {
    bubble.textContent = text || m.dataset.msg;
    m.classList.add("show-bubble");
    clearTimeout(timer);
    timer = setTimeout(function () { m.classList.remove("show-bubble"); }, ms || 5500);
  }

  function start() {
    var pupils = card.querySelector(".mc-pupils");
    var head = card.querySelector(".mc-head");
    var raf = null, mx = 0, my = 0;

    function update() {
      raf = null;
      var r = m.getBoundingClientRect();
      var dx = Math.max(-1, Math.min(1, (mx - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      var dy = Math.max(-1, Math.min(1, (my - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      card.style.setProperty("--ry", (dx * 20).toFixed(1) + "deg");
      card.style.setProperty("--rx", (-dy * 12).toFixed(1) + "deg");
      pupils.style.transform = "translate(" + (dx * 3.2).toFixed(1) + "px," + (dy * 2.6).toFixed(1) + "px)";
      head.style.transform = "rotate(" + (dx * 3.5).toFixed(1) + "deg)";
    }

    if (!reduce) {
      document.addEventListener("pointermove", function (e) {
        mx = e.clientX; my = e.clientY;
        if (!raf) raf = requestAnimationFrame(update);
      }, { passive: true });
    }

    m.querySelector(".mascotte-stage").addEventListener("click", function () {
      m.classList.add("jump");
      setTimeout(function () { m.classList.remove("jump"); }, 750);
      say();
    });
    m.addEventListener("mouseenter", function () { say(null, 4000); });
    setTimeout(function () { say(); }, 1200);
  }

  start();

  m.querySelector(".mascotte-close").addEventListener("click", function () {
    m.classList.add("is-hidden");
    try { sessionStorage.setItem("mascotte-off", "1"); } catch (e) {}
  });
})();
