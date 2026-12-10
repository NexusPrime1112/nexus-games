(function () {
  var modal = document.getElementById("gta5-modal");
  var openBtn = document.getElementById("open-gta5-modal");
  var closeBtn = document.getElementById("close-gta5-modal");

  if (openBtn && modal) {
    openBtn.addEventListener("click", function () {
      modal.classList.add("open");
    });
  }
  if (closeBtn && modal) {
    closeBtn.addEventListener("click", function () {
      modal.classList.remove("open");
    });
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal) modal.classList.remove("open");
  });

  // Cinematic First-Visit Intro & Auto Guided Tour
  var overlay = document.getElementById("nx-intro-overlay");
  var skipBtn = document.getElementById("nx-intro-skip");
  var banner = document.getElementById("nx-tour-banner");
  var replayBtn = document.getElementById("nx-replay-intro");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".grid .card"));
  var timers = [];
  var running = false;

  if (!overlay || !skipBtn || !banner) return;

  var tourLabels = [
    "01 / 06 · 🔥 GTA V — WebGPU Next-Gen & Classic v1",
    "02 / 06 · 🗽 GTA IV — Liberty City in WebGPU",
    "03 / 06 · 🌴 NEW: GTA: San Andreas — Grove Street PS2 Web",
    "04 / 06 · 🌆 NEW: GTA: Vice City — 1980s Neon Classic",
    "05 / 06 · 🌉 NEW: Grand Theft Auto III — 3D Classic",
    "06 / 06 · ⏳ GTA VI — Coming Soon to Nexus Games"
  ];

  function clearAll() {
    timers.forEach(function (t) { clearTimeout(t); });
    timers = [];
    running = false;
    overlay.classList.remove("active");
    document.body.classList.remove("nx-tour-active");
    skipBtn.classList.remove("show");
    banner.classList.remove("show");
    cards.forEach(function (c) { c.classList.remove("nx-spotlight"); });
    try { localStorage.setItem("nx_hub_intro_seen", "1"); } catch (e) {}
  }

  function runIntro() {
    if (running) return;
    running = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    overlay.classList.add("active");
    skipBtn.classList.add("show");

    timers.push(setTimeout(function () {
      overlay.classList.remove("active");
      document.body.classList.add("nx-tour-active");
      banner.classList.add("show");

      cards.forEach(function (card, idx) {
        timers.push(setTimeout(function () {
          cards.forEach(function (c) { c.classList.remove("nx-spotlight"); });
          card.classList.add("nx-spotlight");
          banner.textContent = tourLabels[idx] || "";
          var rect = card.getBoundingClientRect();
          var targetY = window.scrollY + rect.top - (window.innerHeight / 2) + (rect.height / 2);
          window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
        }, idx * 750));
      });

      timers.push(setTimeout(function () {
        cards.forEach(function (c) { c.classList.remove("nx-spotlight"); });
        banner.textContent = "🚀 Ready — Choose any GTA to play!";
        window.scrollTo({ top: 0, behavior: "smooth" });
        timers.push(setTimeout(clearAll, 1400));
      }, cards.length * 750 + 300));
    }, 2300));
  }

  skipBtn.addEventListener("click", function () {
    clearAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      clearAll();
      runIntro();
    });
  }

  var forceIntro = /[?&]intro=1/.test(window.location.search);
  var seen = false;
  try { seen = localStorage.getItem("nx_hub_intro_seen") === "1"; } catch (e) {}
  if (forceIntro || !seen) {
    runIntro();
  }
})();
