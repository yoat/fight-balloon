var fightBalloon = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/auto.js
  var auto_exports = {};
  __export(auto_exports, {
    _autoInit: () => _autoInit,
    default: () => auto_default,
    defaults: () => defaults,
    destroy: () => destroy,
    getConfig: () => getConfig,
    init: () => init,
    isActive: () => isActive,
    version: () => version
  });

  // src/audio.js
  var POW_DATA_URI = "data:audio/mpeg;base64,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DvSoQVCTTB4wLUAIcAAAABA0nUhMPNLIogBgQAAAAAAMSNuCOPNL9igYyLYxY94GmoSlFk6GnhAIRg2PIqmGCpqBgNUC2y7hCUV6nQSBn2as2rZeNNTFfRsTcFOY0xZ1H4a7AMLPgRBAfh9HIRRYvVCAVdhSRmMEnR6ePLYdp0pvgpGf0CqBtuyWweiuFIyIqpfU2Zq21B0q/XeWHOWg4KsYfYMLkkn2RQRCT6hp93/+7u//5dR/XxdR/lHQ+o+o5QtKhoYF3uukC5ys+R/7tNQ3ZJi29BilZhYxi0ZhAS5zBlgSFCBiJLB0NXJbqrStdHRLIvKooomsAnOiK+Lav8kOnzK3QLvOdATlSJ6mDOlPw1JGnR6jimS0FiYZFAFETZ4mkHwJIYKs7XWaaQ9MlSbYJoyjCmwY3ffK5roZWcxylmcxkgnr7sGzvg0PGgqMfEpEkWoJ0yRFIKipAJGivl0tYLrj8Zl3UbXildGrYnfQqmK3V2p6azSRMwjdclTR6O1Y/tSwj9i/dq0VAAYDPwDHnQyiZMEYISVBAv/7kmS/BvRsP1ErTBYgKCAIAAAiABF5BUJNJFiAsAAhwACMAMHTUBwpOZeaaiQSVpcovqshkai6oc7kA0T4OmABACsoI0ah4JASp6aEp7KPJ/p3TcNpiF/1hI3SxqKxeBcs8M9oUacegOBTTLzZo0UBHqqaliwsdDQ1hNk3DtXyOl5l3NWjk1+dJ+Lq0dGCiwjwsnxegGQIHAcrEQ00FgG13VzKx3bvAu37pgRkajrHofQfzU8hSW2I6aWMSh6VLtVSRWKZcUS09njnIuKrpjHVOad6EHKErAFHwCS/EqGarjI+2pVEWE9OVErdV40kDdgENAakaTYcIY4yzy4KXLAoAcNK1wn1RmVGii+EokU1NyG1S4ZYsZylQU8pjdaOrKVDTej00NLq+3mrT/1b5W5uGFBRJlVsyjGBuVjKxnK/o4UhQxxO6kAQQoqKwEDSwostzfy/V//5Zblyw/d7VHgardpV1u05KHSrlFXfU8ryoCPREudJagoexKVco9LP0aVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+5Jkxw70a0bIE0YekDLgCGAAAAAQAXsIJmRRCLIAX4AAiABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";

  // src/fight-balloon.js
  var version = "1.0.0";
  var DEFAULT_WORDS = [
    "KAPOW!",
    "ZOWIE!",
    "KER-PLOSH!",
    "WHOMP!",
    "STRUNK!",
    "PLAFOMP!",
    "HOK-NOOGIE!",
    "WHEYFIZZLE!",
    "UBBER-DOMP!",
    "THWOMP!",
    "GER-BLOWSH!",
    "POOH-HWANG!"
  ];
  var DEFAULT_FONTS = ['"Luckiest Guy"', '"Chewy"', '"Permanent Marker"'];
  var DEFAULT_PALETTES = [
    { bg: "#E4002B", fill: "#FFD800", stroke: "#14110F" },
    // red / yellow / ink
    { bg: "#008C45", fill: "#FF3CAC", stroke: "#FFFFFF" },
    // green / pink / white
    { bg: "#6A0DAD", fill: "#00E0A4", stroke: "#1A0A2E" },
    // purple / mint / ink
    { bg: "#FF6B00", fill: "#1565FF", stroke: "#FFF3D6" },
    // orange / blue / cream
    { bg: "#FF2D95", fill: "#00E5FF", stroke: "#20003A" },
    // magenta / cyan / ink
    { bg: "#FFD000", fill: "#E4002B", stroke: "#2B1A00" },
    // yellow / red / brown
    { bg: "#00B5D8", fill: "#FF3B00", stroke: "#00263A" },
    // cyan / red / navy
    { bg: "#2D2A8C", fill: "#FFE03A", stroke: "#FFFFFF" },
    // indigo / yellow / white
    { bg: "#16A34A", fill: "#FFE600", stroke: "#04210F" },
    // leaf / yellow / ink
    { bg: "#C2185B", fill: "#FFE15C", stroke: "#2A0014" },
    // raspberry / gold / ink
    { bg: "#7E2BFF", fill: "#FF7AC8", stroke: "#FFFFFF" },
    // violet / pink / white
    { bg: "#FF8A00", fill: "#4B0082", stroke: "#FFE9C7" }
    // amber / indigo / cream
  ];
  var GOODBYE_PALETTE = { bg: "#111111", fill: "#FFE800", stroke: "#000000" };
  var FONT_LINK_ID = "fight-balloon-font-link";
  var FONT_HREF = "https://fonts.googleapis.com/css2?family=Chewy&family=Luckiest+Guy&family=Permanent+Marker&display=swap";
  var DEFAULTS = {
    trigger: "na",
    triggerCount: 16,
    words: DEFAULT_WORDS,
    fonts: DEFAULT_FONTS,
    palettes: DEFAULT_PALETTES,
    volume: 0.7,
    pitchRange: [0.82, 1.18],
    maxAngle: 11,
    fadeStart: 0.5,
    zIndex: 2147483646,
    loadFonts: true,
    goodbye: "GOODBYE!",
    onActivate: null,
    onHit: null,
    onExit: null
  };
  function snapshot(cfg) {
    return Object.freeze({
      ...cfg,
      words: Object.freeze(cfg.words.slice()),
      fonts: Object.freeze(cfg.fonts.slice()),
      palettes: Object.freeze(cfg.palettes.map((p) => Object.freeze({ ...p }))),
      pitchRange: Object.freeze(cfg.pitchRange.slice())
    });
  }
  var defaults = snapshot(DEFAULTS);
  var rand = (min, max) => min + Math.random() * (max - min);
  var pick = (arr) => arr[Math.random() * arr.length | 0];
  var isBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";
  var current = null;
  function init(options = {}) {
    if (!isBrowser()) {
      return { destroy() {
      }, isActive: () => false, getConfig: () => defaults };
    }
    if (current) return current.handle;
    current = createInstance({ ...DEFAULTS, ...options });
    return current.handle;
  }
  function destroy() {
    if (current) {
      current.teardown();
      current = null;
    }
  }
  function isActive() {
    return !!current && current.handle.isActive();
  }
  function getConfig() {
    return current ? current.handle.getConfig() : defaults;
  }
  function createInstance(opts) {
    const cfg = normalize(opts);
    let active = false;
    let playing = false;
    let armProgress = "";
    const target = cfg.trigger.repeat(cfg.triggerCount).toLowerCase();
    let fadeTimer = 0;
    let endTimer = 0;
    let fading = false;
    let fontsAdded = false;
    const root = document.createElement("div");
    root.setAttribute("aria-hidden", "true");
    Object.assign(root.style, {
      position: "fixed",
      inset: "0",
      zIndex: String(cfg.zIndex),
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
      overflow: "hidden",
      margin: "0"
    });
    const bg = document.createElement("div");
    Object.assign(bg.style, { position: "absolute", inset: "0", opacity: "0" });
    const word = document.createElement("div");
    Object.assign(word.style, {
      position: "relative",
      textAlign: "center",
      lineHeight: "0.9",
      padding: "0 4vw",
      userSelect: "none",
      whiteSpace: "nowrap",
      fontWeight: "400",
      letterSpacing: "0.01em",
      paintOrder: "stroke fill",
      willChange: "transform"
    });
    root.appendChild(bg);
    root.appendChild(word);
    const audio = new Audio(POW_DATA_URI);
    audio.preload = "auto";
    setPreservesPitch(audio, false);
    function startHit(text, palette, { silent = false } = {}) {
      playing = true;
      fading = false;
      clearTimers();
      const angle = rand(-cfg.maxAngle, cfg.maxAngle);
      const font = pick(cfg.fonts);
      bg.style.transition = "none";
      bg.style.background = palette.bg;
      bg.style.opacity = "1";
      word.textContent = text;
      word.style.fontFamily = `${font}, system-ui, Impact, sans-serif`;
      word.style.color = palette.fill;
      word.style.webkitTextStroke = `0.055em ${palette.stroke}`;
      word.style.textShadow = `0.03em 0.05em 0 rgba(0,0,0,0.25)`;
      word.style.transform = `rotate(${angle}deg)`;
      root.style.display = "flex";
      fitText();
      word.animate(
        [
          { transform: `rotate(${angle}deg) scale(0.3)`, opacity: 0 },
          { transform: `rotate(${angle}deg) scale(1.12)`, opacity: 1, offset: 0.7 },
          { transform: `rotate(${angle}deg) scale(1)`, opacity: 1 }
        ],
        { duration: 200, easing: "cubic-bezier(.2,1.5,.4,1)", fill: "forwards" }
      );
      bg.animate(
        [{ background: "#FFFFFF" }, { background: palette.bg }],
        { duration: 90, easing: "ease-out" }
      );
      if (silent) return;
      try {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = cfg.volume;
        setPreservesPitch(audio, false);
        audio.playbackRate = rand(cfg.pitchRange[0], cfg.pitchRange[1]);
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(() => {
        });
      } catch (_) {
      }
      const guessMs = (audio.duration || 1.2) / audio.playbackRate * 1e3 + 400;
      endTimer = window.setTimeout(() => endHit(), guessMs);
    }
    function beginFade() {
      if (fading) return;
      const dur = audio.duration;
      if (!dur || !isFinite(dur)) return;
      fading = true;
      const remainMs = (dur - audio.currentTime) / audio.playbackRate * 1e3;
      bg.style.transition = `opacity ${Math.max(remainMs, 0)}ms linear`;
      bg.style.opacity = "0";
    }
    function endHit() {
      clearTimers();
      try {
        audio.pause();
      } catch (_) {
      }
      root.style.display = "none";
      bg.style.transition = "none";
      bg.style.opacity = "0";
      word.textContent = "";
      playing = false;
    }
    function clearTimers() {
      if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = 0;
      }
      if (endTimer) {
        clearTimeout(endTimer);
        endTimer = 0;
      }
    }
    function fitText() {
      const max = Math.min(window.innerWidth, window.innerHeight);
      let size = Math.min(window.innerWidth * 0.18, max * 0.34, 260);
      word.style.fontSize = size + "px";
      let guard = 0;
      while (word.scrollWidth > window.innerWidth * 0.94 && size > 28 && guard++ < 40) {
        size *= 0.92;
        word.style.fontSize = size + "px";
      }
    }
    function fireHit(text) {
      startHit(text || pick(cfg.words), pick(cfg.palettes));
      if (cfg.onHit) {
        try {
          cfg.onHit(word.textContent);
        } catch (_) {
        }
      }
    }
    function activate(fire = true) {
      active = true;
      armProgress = "";
      ensureFonts();
      if (cfg.onActivate) {
        try {
          cfg.onActivate();
        } catch (_) {
        }
      }
      if (fire) fireHit();
    }
    function goodbyeExit() {
      endHit();
      startHit(cfg.goodbye, GOODBYE_PALETTE, { silent: true });
      endTimer = window.setTimeout(() => {
        endHit();
        active = cfg.triggerCount === 0;
        armProgress = "";
        if (cfg.onExit) {
          try {
            cfg.onExit();
          } catch (_) {
          }
        }
      }, 800);
    }
    function onKeyDown(e) {
      if (active) {
        if (e.key === "Escape") {
          goodbyeExit();
          return;
        }
        if (playing) return;
        if (isModifierKey(e.key)) return;
        fireHit();
        return;
      }
      if (isModifierKey(e.key)) return;
      if (e.key.length === 1) {
        armProgress = (armProgress + e.key.toLowerCase()).slice(-target.length);
      } else {
        armProgress = "";
        return;
      }
      if (armProgress === target) activate();
    }
    function audioTimeUpdate() {
      if (playing && audio.currentTime >= audio.duration * cfg.fadeStart) {
        beginFade();
      }
    }
    function audioEnded() {
      if (playing) endHit();
    }
    function ensureFonts() {
      if (!cfg.loadFonts || fontsAdded) return;
      if (document.getElementById(FONT_LINK_ID)) {
        fontsAdded = true;
        return;
      }
      const link = document.createElement("link");
      link.id = FONT_LINK_ID;
      link.rel = "stylesheet";
      link.href = FONT_HREF;
      document.head.appendChild(link);
      fontsAdded = true;
    }
    window.addEventListener("keydown", onKeyDown, true);
    audio.addEventListener("timeupdate", audioTimeUpdate);
    audio.addEventListener("ended", audioEnded);
    document.body.appendChild(root);
    if (cfg.triggerCount === 0) activate(false);
    function teardown() {
      window.removeEventListener("keydown", onKeyDown, true);
      audio.removeEventListener("timeupdate", audioTimeUpdate);
      audio.removeEventListener("ended", audioEnded);
      clearTimers();
      try {
        audio.pause();
      } catch (_) {
      }
      root.remove();
      if (fontsAdded) {
        const link = document.getElementById(FONT_LINK_ID);
        if (link) link.remove();
      }
    }
    const handle = {
      destroy,
      isActive: () => active,
      getConfig: () => snapshot(cfg)
    };
    return { handle, teardown };
  }
  function normalize(opts) {
    const cfg = { ...opts };
    cfg.trigger = String(cfg.trigger || "na").toLowerCase();
    cfg.triggerCount = Math.max(0, cfg.triggerCount | 0);
    if (!Array.isArray(cfg.words) || !cfg.words.length) cfg.words = DEFAULT_WORDS;
    if (!Array.isArray(cfg.fonts) || !cfg.fonts.length) cfg.fonts = DEFAULT_FONTS;
    if (!Array.isArray(cfg.palettes) || !cfg.palettes.length) cfg.palettes = DEFAULT_PALETTES;
    cfg.volume = clamp(cfg.volume, 0, 1);
    cfg.fadeStart = clamp(cfg.fadeStart, 0, 0.99);
    cfg.maxAngle = Math.abs(cfg.maxAngle || 0);
    if (!Array.isArray(cfg.pitchRange) || cfg.pitchRange.length !== 2) {
      cfg.pitchRange = DEFAULTS.pitchRange;
    }
    return cfg;
  }
  var clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));
  function isModifierKey(key) {
    return key === "Shift" || key === "Control" || key === "Alt" || key === "Meta";
  }
  function setPreservesPitch(el, value) {
    if ("preservesPitch" in el) el.preservesPitch = value;
    if ("mozPreservesPitch" in el) el.mozPreservesPitch = value;
    if ("webkitPreservesPitch" in el) el.webkitPreservesPitch = value;
  }
  function _autoInit() {
    if (!isBrowser()) return;
    const s = document.currentScript;
    if (!s || !s.hasAttribute("data-fight-balloon")) return;
    const d = s.dataset;
    const o = {};
    if (d.fightBalloonTrigger) o.trigger = d.fightBalloonTrigger;
    if (d.fightBalloonCount) o.triggerCount = parseInt(d.fightBalloonCount, 10);
    if (d.fightBalloonVolume) o.volume = parseFloat(d.fightBalloonVolume);
    if (d.fightBalloonNoFonts != null) o.loadFonts = false;
    const start = () => init(o);
    if (document.body) start();
    else window.addEventListener("DOMContentLoaded", start, { once: true });
  }
  var fight_balloon_default = { init, destroy, isActive, getConfig, version, defaults };

  // src/auto.js
  var auto_default = fight_balloon_default;
  _autoInit();
  return __toCommonJS(auto_exports);
})();
