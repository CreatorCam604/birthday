/* ============================================================
   Lovebug — Birthday Website
   Firefly system, scroll reveals, and the secret interaction.
   ============================================================ */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ----------------------------------------------------------
     1. Firefly ambient system
     15-25 fireflies on desktop, 8-10 on small screens.
  ---------------------------------------------------------- */
  function createFireflies() {
    var container = document.getElementById("fireflies");
    if (!container) return;

    var isMobile = window.innerWidth < 720;
    var count = isMobile ? 9 : 20;

    var frag = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
      var fly = document.createElement("div");
      fly.className = "firefly";

      var size = rand(3, 6);
      var duration = rand(14, 26);
      var delay = rand(0, 22);
      var x = rand(0, 100);
      var sway = rand(-40, 40);
      var flicker = rand(2.5, 5);

      fly.style.setProperty("--size", size.toFixed(1) + "px");
      fly.style.setProperty("--duration", duration.toFixed(1) + "s");
      fly.style.setProperty("--delay", "-" + delay.toFixed(1) + "s");
      fly.style.setProperty("--x", x.toFixed(2) + "vw");
      fly.style.setProperty("--sway", sway.toFixed(0) + "px");
      fly.style.setProperty("--flicker", flicker.toFixed(1) + "s");
      // Static position used only under reduced motion
      fly.style.setProperty("--static-y", rand(15, 80).toFixed(0) + "%");

      frag.appendChild(fly);
    }

    container.appendChild(frag);
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  /* ----------------------------------------------------------
     2. Scroll reveals via IntersectionObserver
  ---------------------------------------------------------- */
  function setupReveals() {
    var reveals = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ----------------------------------------------------------
     3. Staggered reveal for the "why I love you" list
  ---------------------------------------------------------- */
  function setupWhyStagger() {
    var items = document.querySelectorAll(".why__item");
    items.forEach(function (item, index) {
      item.style.transitionDelay = index * 0.18 + "s";
    });
  }

  /* ----------------------------------------------------------
     4. Firefly gather moment at the Letter
     When the card scrolls into view, a handful of fireflies fly
     in from outside, settle around the card's edges with a soft
     pulse, then drift up and fade. Plays once.
  ---------------------------------------------------------- */
  function setupLetterGather() {
    var stage = document.getElementById("letterStage");
    var container = document.getElementById("letterFireflies");
    if (!stage || !container) return;

    // Reduced motion: no fly-in. Leave the area calm.
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    var played = false;

    function build() {
      var isMobile = window.innerWidth < 720;
      var count = isMobile ? 7 : 11;
      var frag = document.createDocumentFragment();

      for (var i = 0; i < count; i++) {
        var fly = document.createElement("div");
        fly.className = "gather-firefly";

        // Settle target: distributed around an oval hugging the
        // card's edges, with a little jitter so it feels organic.
        var angle = (i / count) * Math.PI * 2 + rand(-0.25, 0.25);
        var tx = 50 + Math.cos(angle) * rand(44, 52);
        var ty = 50 + Math.sin(angle) * rand(46, 56);

        // Fly-in origin: further out along the same direction.
        var reach = rand(120, 240);
        var fx = Math.cos(angle) * reach;
        var fy = Math.sin(angle) * reach;

        var size = rand(3.5, 6);
        var delay = rand(0, 1.4);
        var flicker = rand(2.4, 4.5);

        fly.style.setProperty("--tx", tx.toFixed(2) + "%");
        fly.style.setProperty("--ty", ty.toFixed(2) + "%");
        fly.style.setProperty("--fx", fx.toFixed(0) + "px");
        fly.style.setProperty("--fy", fy.toFixed(0) + "px");
        fly.style.setProperty("--dx", rand(-24, 24).toFixed(0) + "px");
        fly.style.setProperty("--size", size.toFixed(1) + "px");
        fly.style.setProperty("--flicker", flicker.toFixed(1) + "s");
        fly.style.animationDelay = delay.toFixed(2) + "s, " + delay.toFixed(2) + "s";

        frag.appendChild(fly);
      }

      container.appendChild(frag);

      // Clean up after the one-shot sequence finishes.
      window.setTimeout(function () {
        container.innerHTML = "";
      }, 7200);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !played) {
            played = true;
            build();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(stage);
  }

  /* ----------------------------------------------------------
     5. The secret interaction
     A special, bigger firefly lives in the prompt. Tapping it
     blooms into gold light and reveals the hidden photo.
  ---------------------------------------------------------- */
  function setupSecret() {
    var prompt = document.getElementById("secretPrompt");
    var reveal = document.getElementById("secretReveal");
    if (!prompt || !reveal) return;

    var special = document.createElement("button");
    special.className = "firefly firefly--special";
    special.type = "button";
    special.setAttribute("aria-label", "Catch the lovebug to reveal a surprise");
    prompt.appendChild(special);

    var triggered = false;

    function trigger() {
      if (triggered) return;
      triggered = true;

      if (prefersReducedMotion) {
        special.style.display = "none";
        prompt.classList.add("dismissed");
        showReveal();
        return;
      }

      special.classList.add("bloom");

      window.setTimeout(function () {
        prompt.classList.add("dismissed");
      }, 500);

      window.setTimeout(function () {
        special.style.display = "none";
        showReveal();
      }, 850);
    }

    function showReveal() {
      reveal.setAttribute("aria-hidden", "false");
      reveal.classList.add("shown");
      // Bring the surprise into view gently
      if (!prefersReducedMotion && reveal.scrollIntoView) {
        window.setTimeout(function () {
          reveal.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 300);
      }
    }

    special.addEventListener("click", trigger);
    special.addEventListener(
      "touchstart",
      function (e) {
        e.preventDefault();
        trigger();
      },
      { passive: false }
    );
  }

  /* ----------------------------------------------------------
     6. The gift box finale
     Tap the box: lid flies off, a bright light blooms, and the
     final message crossfades in. One tap, click or touch.
  ---------------------------------------------------------- */
  function setupGift() {
    var box = document.getElementById("giftBox");
    var hint = document.getElementById("giftHint");
    var message = document.getElementById("giftMessage");
    if (!box || !message) return;

    var opened = false;

    function open() {
      if (opened) return;
      opened = true;

      box.classList.add("is-open");
      box.setAttribute("aria-label", "Present opened");
      if (hint) hint.classList.add("dismissed");
      message.setAttribute("aria-hidden", "false");

      if (prefersReducedMotion) {
        message.classList.add("shown");
        return;
      }

      // The lid, base, and bloom animate themselves away; just
      // stop further taps once it is opening.
      box.style.pointerEvents = "none";

      // Reveal the message as the bloom peaks.
      window.setTimeout(function () {
        message.classList.add("shown");
      }, 500);
    }

    box.addEventListener("click", open);
    box.addEventListener(
      "touchstart",
      function (e) {
        e.preventDefault();
        open();
      },
      { passive: false }
    );
  }

  /* ----------------------------------------------------------
     Init
  ---------------------------------------------------------- */
  function init() {
    createFireflies();
    setupReveals();
    setupWhyStagger();
    setupLetterGather();
    setupSecret();
    setupGift();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
