(() => {
  "use strict";

  /* ================= SMART YEAR ================= */
  const now = new Date();
  const targetYear = now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear();

  /* ================= 8 THEMES ================= */
  const THEMES = [
    {
      id: "midnight-gold",
      name: "Midnight Gold",
      swatch: "linear-gradient(135deg,#0d1224,#f3c969)",
      meta: "#080b16",
      balloons: ["#f3c969", "#ff8f6b", "#fde68a", "#60a5fa", "#ffffff"],
      canvas: ["#161d36", "#0d1224", "#231b15"],
      accent: "#f3c969",
      accent2: "#ff8f6b",
      text: "#fdf9ee",
      muted: "#d2c6a5",
      border: "#f3c969"
    },
    {
      id: "aurora-glass",
      name: "Aurora Glass",
      swatch: "linear-gradient(135deg,#0d2b45,#5eead4,#a78bfa)",
      meta: "#06101e",
      balloons: ["#5eead4", "#a78bfa", "#38bdf8", "#f472b6", "#e0f2fe"],
      canvas: ["#0d2b45", "#11183b", "#1d1542"],
      accent: "#5eead4",
      accent2: "#a78bfa",
      text: "#f0fdfa",
      muted: "#b5e3df",
      border: "#5eead4"
    },
    {
      id: "sunset-coral",
      name: "Sunset Coral",
      swatch: "linear-gradient(135deg,#4b1d3f,#ff9e6d,#ff5d8f)",
      meta: "#200e1c",
      balloons: ["#ff9e6d", "#ff5d8f", "#ffd166", "#ffb4a2", "#ffe5ec"],
      canvas: ["#4b1d3f", "#832741", "#b44f3c"],
      accent: "#ff9e6d",
      accent2: "#ff5d8f",
      text: "#fff9f2",
      muted: "#ffe0cc",
      border: "#ffce96"
    },
    {
      id: "emerald-royal",
      name: "Royal Emerald",
      swatch: "linear-gradient(135deg,#0b3328,#e8c468)",
      meta: "#071915",
      balloons: ["#e8c468", "#52d1a0", "#a7f3d0", "#fef08a", "#ffffff"],
      canvas: ["#0b3328", "#06211a", "#1d2b14"],
      accent: "#e8c468",
      accent2: "#52d1a0",
      text: "#f7f4e8",
      muted: "#c8d8be",
      border: "#e8c468"
    },
    {
      id: "rose-champagne",
      name: "Rose Champagne",
      swatch: "linear-gradient(135deg,#3c1e34,#f4b6c2,#f7d5a8)",
      meta: "#1e121e",
      balloons: ["#f4b6c2", "#f7d5a8", "#fda4af", "#fde68a", "#fff1f2"],
      canvas: ["#3c1e34", "#582942", "#412a24"],
      accent: "#f4b6c2",
      accent2: "#f7d5a8",
      text: "#fff5f7",
      muted: "#ebd0d5",
      border: "#f7d5a8"
    },
    {
      id: "retro-synth",
      name: "Retro Synth",
      swatch: "linear-gradient(135deg,#1b0a3d,#ff4fd8,#2de2e6)",
      meta: "#0f0724",
      balloons: ["#ff4fd8", "#2de2e6", "#a855f7", "#fde047", "#ffffff"],
      canvas: ["#1b0a3d", "#3a0f5c", "#0e2e5c"],
      accent: "#ff4fd8",
      accent2: "#2de2e6",
      text: "#fef5ff",
      muted: "#c7f0f5",
      border: "#2de2e6"
    },
    {
      id: "nordic-frost",
      name: "Nordic Frost",
      swatch: "linear-gradient(135deg,#eef4fa,#1d4ed8,#0ea5e9)",
      meta: "#eef4fa",
      balloons: ["#1d4ed8", "#0ea5e9", "#60a5fa", "#38bdf8", "#f59e0b"],
      canvas: ["#ffffff", "#edf4ff", "#dce8f5"],
      accent: "#1d4ed8",
      accent2: "#0ea5e9",
      text: "#0f172a",
      muted: "#475569",
      border: "#1d4ed8"
    },
    {
      id: "ember-velvet",
      name: "Ember Velvet",
      swatch: "linear-gradient(135deg,#3c0e12,#fbbf24,#ef4444)",
      meta: "#180909",
      balloons: ["#fbbf24", "#ef4444", "#fb923c", "#fde68a", "#fff7ed"],
      canvas: ["#3c0e12", "#5c1614", "#2e190b"],
      accent: "#fbbf24",
      accent2: "#ef4444",
      text: "#fff8ee",
      muted: "#f2cf9b",
      border: "#fbbf24"
    }
  ];

  /* ================= 76 UNIQUE MESSAGES ================= */
  const MESSAGES = [
    // Heartfelt (10)
    { cat: "Heartfelt", text: "May this new year bring you quiet mornings, loud laughter, good health, and people who make your heart feel safe." },
    { cat: "Heartfelt", text: "You survived things you didn't talk about this past year. I hope the new one rewards every bit of that strength." },
    { cat: "Heartfelt", text: "Wishing you twelve months of gentle days, unexpected grace, and dreams that finally decide to land." },
    { cat: "Heartfelt", text: "Thank you for being one of the brightest parts of my year. Here's to making even warmer memories ahead." },
    { cat: "Heartfelt", text: "May every door that closed softly turn out to be protecting you for something far better waiting this year." },
    { cat: "Heartfelt", text: "I hope this year feels lighter on your shoulders, kinder to your mind, and richer with real joy." },
    { cat: "Heartfelt", text: "Cheers to the conversations that healed us, the meals we shared, and every chance we still get to grow together." },
    { cat: "Heartfelt", text: "May peace be your default setting, curiosity your fuel, and love the thing that meets you at every turn." },
    { cat: "Heartfelt", text: "Sending you a pocket full of luck, a roof full of laughter, and a calendar packed with good news." },
    { cat: "Heartfelt", text: "No matter how fast the world moves, I'm grateful our paths keep crossing. Happy New Year to you and yours." },

    // Funny (10)
    { cat: "Funny", text: "May your Wi-Fi be strong, your coffee hotter than your drama, and your gym membership actually get used past January 14." },
    { cat: "Funny", text: "New year, same slightly chaotic legends, just with better snacks and fewer unread emails." },
    { cat: "Funny", text: "I'm not saying we'll fix our sleep schedules this year, but I'm rooting for us anyway. Happy New Year!" },
    { cat: "Funny", text: "May your bank account grow faster than your screen time report. Amen and cheers!" },
    { cat: "Funny", text: "Here's to making brand-new mistakes in 4K instead of replaying last year's greatest hits." },
    { cat: "Funny", text: "Wishing you zero awkward small talk, extra fries at the bottom of the bag, and green lights when you're late." },
    { cat: "Funny", text: "My resolution is to stay hydrated and mind my business. Sending you the exact same energy this year." },
    { cat: "Funny", text: "Hope this year treats you like your mom tells everyone you're doing: absolutely thriving." },
    { cat: "Funny", text: "May your phone battery hold 80% until bedtime and every group chat stay funny, not stressful." },
    { cat: "Funny", text: "Congratulations on unlocking the next level! Sadly there's no tutorial, so let's improvise brilliantly." },

    // Hype (10)
    { cat: "Hype", text: "This is your main-character year. Show up loudly, bet on yourself twice as hard, and collect every single win." },
    { cat: "Hype", text: "New chapter, clean slate, zero excuses. Let's make last year look like the warm-up trailer!" },
    { cat: "Hype", text: "May your boldest idea finally click, your momentum scare your doubts, and your victories stay unbothered." },
    { cat: "Hype", text: "Walking into this year with big energy, sharp focus, and zero space for shrinking. Watch what you build!" },
    { cat: "Hype", text: "Take the trip, launch the project, send the risky text, celebrate wildly. You've got this locked in." },
    { cat: "Hype", text: "Here's to booked calendars, big breakthroughs, upgraded rooms, and telling your friends 'I told you so' politely." },
    { cat: "Hype", text: "Don't ask for a tiny slice this year. Pull up a chair and order the whole menu. Happy New Year!" },
    { cat: "Hype", text: "Everything you planted in the dark is about to break the surface. Keep watering your vision!" },
    { cat: "Hype", text: "More action, less overthinking, louder applause for yourself. Let's run it up this year!" },
    { cat: "Hype", text: "May your courage outrun your comfort zone and bring back stories worth telling ten years from now." },

    // Short (10)
    { cat: "Short", text: "Fresh year. Full heart. Bright roads ahead." },
    { cat: "Short", text: "More joy, less noise. Happy New Year!" },
    { cat: "Short", text: "Cheers to health, wealth, and unforgettable nights." },
    { cat: "Short", text: "New calendar, same awesome you. Let's shine!" },
    { cat: "Short", text: "Wishing you peace that stays and wins that multiply." },
    { cat: "Short", text: "Out with the stress, in with the magic." },
    { cat: "Short", text: "Twelve clean months. Paint them gold." },
    { cat: "Short", text: "Good vibes, safe trips, big laughs. Cheers!" },
    { cat: "Short", text: "Here's to better days and bolder dreams." },
    { cat: "Short", text: "Stay healthy, stay curious, stay winning." },

    // Family (9)
    { cat: "Family", text: "To our favorite roof and loudest table: may this year keep everyone healthy, together, and smiling even brighter." },
    { cat: "Family", text: "No matter how far life takes us, home always sounds like you. Wishing you the sweetest, safest new year." },
    { cat: "Family", text: "Grateful for your prayers, patience, and honest advice all year long. May blessings overflow back onto you." },
    { cat: "Family", text: "May our family group chat be packed with happy announcements, travel pics, and zero worrying news this year." },
    { cat: "Family", text: "Here's to more Sunday meals, longer hugs, and celebrating every tiny milestone side by side." },
    { cat: "Family", text: "Thank you for holding the family down with so much love. Wishing you rest, laughter, and great health." },
    { cat: "Family", text: "May strength find your steps, peace fill the house, and joy surprise us every single season." },
    { cat: "Family", text: "Sending the biggest New Year hug from my heart to yours. May every wish we prayed for come true." },
    { cat: "Family", text: "We're lucky to share a story with people like you. Cheers to another unforgettable family chapter." },

    // Love (9)
    { cat: "Love", text: "Midnight hits different when I get to step into a brand-new year loving you. You're still my favorite place." },
    { cat: "Love", text: "Here's to stealing fries, holding hands through busy days, and laughing at inside jokes all year long." },
    { cat: "Love", text: "Every resolution I have somehow starts with spending more ordinary, magical time with you." },
    { cat: "Love", text: "You turned normal days into memories I want to frame. Happy New Year, my favorite human." },
    { cat: "Love", text: "May this year give us new cities to see, quiet evenings to slow down, and a love that only deepens." },
    { cat: "Love", text: "Thanks for choosing me on the easy days and the messy ones too. I'd pick you in every single year." },
    { cat: "Love", text: "If the fireworks look bright tonight, it's only because they're competing with your smile. Happy New Year!" },
    { cat: "Love", text: "Here's to another lap around the sun together: more adventures, better playlists, endless affection." },
    { cat: "Love", text: "Still falling for the way you laugh. Wishing us a gorgeous, gentle, joyful year ahead." },

    // Hustle (9)
    { cat: "Hustle", text: "May your invoices get paid early, your craft get sharper, and the right opportunities land right in your inbox." },
    { cat: "Hustle", text: "Wishing you smart work, brave bets, kind clients, and weekends where you actually log off guilt-free." },
    { cat: "Hustle", text: "Your consistency is quietly compounding. May this be the year everyone sees what you've been building." },
    { cat: "Hustle", text: "Cheers to fewer pointless meetings, stronger ideas, clean code, and breakthroughs that pay off big." },
    { cat: "Hustle", text: "May your side project become your proudest brag, and your main work feel lighter and better rewarded." },
    { cat: "Hustle", text: "Here's to upgrading your skills, protecting your energy, and pricing your talent like you mean it." },
    { cat: "Hustle", text: "Wishing you steady revenue, generous mentors, loyal customers, and room to breathe along the climb." },
    { cat: "Hustle", text: "Keep shipping, keep learning, keep resting. Big wins are built one steady week at a time." },
    { cat: "Hustle", text: "Grateful to collaborate and share a year with someone this sharp. Let's build something unforgettable." },

    // Calm (9)
    { cat: "Calm", text: "May this year teach you to breathe slower, worry softer, and savor ordinary sunlight without rushing." },
    { cat: "Calm", text: "Not every season has to be loud. Wishing you gentle progress, clear skies, and peaceful sleep." },
    { cat: "Calm", text: "Release what drained you; keep what made you steady. Enter this new year with uncluttered hands." },
    { cat: "Calm", text: "May you outgrow guilt for resting, find magic in small rituals, and move at your own honest pace." },
    { cat: "Calm", text: "Here's to soft music, honest books, clean air, and friendships that feel like a deep exhale." },
    { cat: "Calm", text: "You don't have to figure out all twelve months tonight. Just greet the first morning with hope." },
    { cat: "Calm", text: "Wishing you quiet confidence, the kind that doesn't need applause to know it's doing well." },
    { cat: "Calm", text: "May every storm pass quickly, leaving your mind clearer and your roots stronger than before." },
    { cat: "Calm", text: "Take good care of your body, protect your mornings, and let good things arrive without forcing them." }
  ];

  /* ================= SMART TEMPLATES ================= */
  const VIBE_WORDS = {
    friend:    { noun: "legend", warmth: "all the laughs and wild stories" },
    family:    { noun: "dear family", warmth: "all the prayers, care, and home-cooked love" },
    partner:   { noun: "my favorite person", warmth: "every cozy moment and shared smile" },
    colleague: { noun: "superstar", warmth: "all the sharp teamwork and calm under pressure" },
    mentor:    { noun: "inspiration", warmth: "every honest lesson and push to level up" },
    everyone:  { noun: "wonderful crew", warmth: "bringing real warmth and good energy" }
  };

  const TEMPLATES = {
    classic: (to, year, v) =>
      `Dear ${to}, thank you for ${v.warmth} this past year. Wishing you a radiant ${year} filled with good health, steady peace, and moments you'll smile about for years.`,
    hype: (to, year, v) =>
      `${to}! ${year} belongs to you, ${v.noun}. Step into it loudly, stack those wins, protect your joy, and let's make every single month unforgettable!`,
    funny: (to, year, v) =>
      `Happy ${year}, ${to}! May your bank alerts be louder than your alarm clock, your food stay hot, and your patience survive whatever this year tries. Stay iconic, ${v.noun}!`,
    gratitude: (to, year, v) =>
      `${to}, I just wanted to say I'm genuinely thankful for ${v.warmth}. Stepping into ${year} feels lighter knowing people like you are in my corner.`,
    short: (to, year, v) =>
      `Happy ${year}, ${to}! Wishing you bright mornings, bold breakthroughs, and zero unnecessary stress, ${v.noun}.`,
    manifest: (to, year, v) =>
      `Calling it right now for ${to}: ${year} is the year your biggest plan clicks, your health glows, and ${v.warmth} multiply tenfold. Keep climbing!`
  };

  /* ================= STORAGE & COOKIES ================= */
  const STATE_VERSION = 3;
  const LS_KEY_MODE = "igwe_ny_cookie_mode";
  const LS_KEY_DATA = "igwe_ny_data_v1";
  const SS_KEY_DATA = "igwe_ny_session_v1";
  const COOKIE_NAME = "igwe_ny_prefs";

  let cookieMode = "unset"; // 'unset' | 'real' | 'fun' | 'none'
  let memoryStore = null;

  function pickRandomTheme(excludeId = null) {
    const pool = excludeId ? THEMES.filter(t => t.id !== excludeId) : THEMES;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function pickRandomRawMessage(excludeText = null) {
    const pool = excludeText ? MESSAGES.filter(m => m.text !== excludeText) : MESSAGES;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const defaultState = () => ({
    v: STATE_VERSION,
    theme: pickRandomTheme().id,
    to: "My Favorite Human",
    from: "",
    year: targetYear,
    signoff: "With love & good vibes,",
    msg: pickRandomRawMessage().text,
    savedCards: [],
    poppedCount: 0,
    virtualCookies: 0,
    soundOn: false,
    motionOn: true
  });

  function migrateOldState(parsed) {
    if (!parsed || typeof parsed !== "object") return defaultState();
    const merged = { ...defaultState(), ...parsed };
    if (!parsed.v || parsed.v < STATE_VERSION) {
      if ((merged.from || "").trim().toLowerCase() === "igwe") {
        merged.from = "";
      }
      merged.v = STATE_VERSION;
    }
    return merged;
  }

  function setBrowserCookie(val, maxAgeSec) {
    try {
      document.cookie = `${COOKIE_NAME}=${encodeURIComponent(val)}; max-age=${maxAgeSec}; path=/; SameSite=Lax`;
    } catch {}
  }

  function getBrowserCookie(name) {
    try {
      const m = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
      return m ? decodeURIComponent(m[2]) : null;
    } catch { return null; }
  }

  function loadInitialState() {
    try {
      const savedMode = localStorage.getItem(LS_KEY_MODE) || (getBrowserCookie(COOKIE_NAME) === "real" ? "real" : null);
      if (savedMode === "real") {
        cookieMode = "real";
        const raw = localStorage.getItem(LS_KEY_DATA);
        if (raw) return { state: migrateOldState(JSON.parse(raw)), hadStored: true };
      } else {
        const tabMode = sessionStorage.getItem(LS_KEY_MODE);
        if (tabMode === "fun" || tabMode === "none") {
          cookieMode = tabMode;
          const raw = sessionStorage.getItem(SS_KEY_DATA);
          if (raw) return { state: migrateOldState(JSON.parse(raw)), hadStored: true };
        }
      }
    } catch {}
    return { state: defaultState(), hadStored: false };
  }

  const loaded = loadInitialState();
  let state = loaded.state;

  function persistState() {
    try {
      if (cookieMode === "real") {
        localStorage.setItem(LS_KEY_MODE, "real");
        localStorage.setItem(LS_KEY_DATA, JSON.stringify(state));
        setBrowserCookie("real", 60 * 60 * 24 * 365);
      } else if (cookieMode === "fun") {
        sessionStorage.setItem(LS_KEY_MODE, "fun");
        sessionStorage.setItem(SS_KEY_DATA, JSON.stringify(state));
      } else if (cookieMode === "none") {
        memoryStore = JSON.stringify(state);
      }
    } catch {}
  }

  function applyCookieMode(mode, announce = true) {
    cookieMode = mode;
    try {
      if (mode === "real") {
        localStorage.setItem(LS_KEY_MODE, "real");
        sessionStorage.removeItem(LS_KEY_MODE);
        persistState();
        if (announce) showToast("🍪 Real cookies on! Drafts & sent cards stay saved.");
      } else if (mode === "fun") {
        localStorage.removeItem(LS_KEY_MODE);
        localStorage.removeItem(LS_KEY_DATA);
        setBrowserCookie("", 0);
        sessionStorage.setItem(LS_KEY_MODE, "fun");
        state.virtualCookies = (state.virtualCookies || 0) + 1;
        persistState();
        burstConfetti(window.innerWidth / 2, window.innerHeight * 0.72, 48);
        if (announce) showToast("🎉 Fun cookies served! Kept only for this open tab.");
      } else {
        localStorage.removeItem(LS_KEY_MODE);
        localStorage.removeItem(LS_KEY_DATA);
        sessionStorage.removeItem(SS_KEY_DATA);
        sessionStorage.setItem(LS_KEY_MODE, "none");
        setBrowserCookie("", 0);
        memoryStore = JSON.stringify(state);
        if (announce) showToast("🚫 Cookie-free mode active. Nothing saved after refresh.");
      }
    } catch {}
    el.cookieBanner.classList.remove("show");
    updateCookieUI();
  }

  /* ================= DOM REFS ================= */
  const $ = (id) => document.getElementById(id);
  const el = {
    html: document.documentElement,
    metaTheme: $("metaThemeColor"),
    starsLayer: $("starsLayer"),
    balloonLayer: $("balloonLayer"),
    confettiCanvas: $("confettiCanvas"),
    themeScroll: $("themeScroll"),
    themeNameDisplay: $("themeNameDisplay"),
    cardThemeTag: $("cardThemeTag"),
    brandTitle: $("brandTitle"),
    countdownText: $("countdownText"),
    cardBadge: $("cardBadge"),
    cardYear: $("cardYear"),
    previewTo: $("previewTo"),
    previewMsg: $("previewMsg"),
    previewSignoff: $("previewSignoff"),
    previewFrom: $("previewFrom"),
    inputTo: $("inputTo"),
    inputFrom: $("inputFrom"),
    inputYear: $("inputYear"),
    inputSignoff: $("inputSignoff"),
    inputMsg: $("inputMsg"),
    charCount: $("charCount"),
    tplVibe: $("tplVibe"),
    tplStyle: $("tplStyle"),
    randCat: $("randCat"),
    poolInfo: $("poolInfo"),
    popCounter: $("popCounter"),
    cardCounterLabel: $("cardCounterLabel"),
    savedGrid: $("savedGrid"),
    storageBadge: $("storageBadge"),
    shelfSub: $("shelfSub"),
    cookieBanner: $("cookieBanner"),
    cookieNavLabel: $("cookieNavLabel"),
    cookieModal: $("cookieModal"),
    cookieStatusDesc: $("cookieStatusDesc"),
    virtualCookieStat: $("virtualCookieStat"),
    libraryModal: $("libraryModal"),
    libSearch: $("libSearch"),
    libCats: $("libCats"),
    libList: $("libList"),
    libCount: $("libCount"),
    receivedBanner: $("receivedBanner"),
    receivedTitle: $("receivedTitle"),
    receivedSub: $("receivedSub"),
    btnSound: $("btnSound"),
    btnMotion: $("btnMotion"),
    toast: $("toast"),
    footerYearNote: $("footerYearNote")
  };

  /* ================= HELPERS ================= */
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.remove("show"), 2700);
  }

  function getThemeObj(id) {
    return THEMES.find(t => t.id === id) || THEMES[0];
  }

  function cleanSenderName(name) {
    return (name || "").trim().replace(/^from\s+/i, "");
  }

  function formatSenderLine(name) {
    const cleaned = cleanSenderName(name);
    return `From ${cleaned || "A Friend"}`;
  }

  function encodeCard(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeCard(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
    const bin = atob(b64 + pad);
    const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function buildShareUrl() {
    const cleanTo = (state.to || "").trim() || "You";
    const cleanFrom = cleanSenderName(state.from) || "A Friend";
    const payload = {
      t: state.theme,
      to: cleanTo,
      fr: cleanFrom,
      y: state.year,
      s: state.signoff,
      m: state.msg
    };
    const params = new URLSearchParams({
      to: cleanTo,
      fr: cleanFrom,
      y: String(state.year),
      card: encodeCard(payload)
    });
    return `${window.location.origin}/c?${params.toString()}`;
  }

  function formatShortDate(ts) {
    try {
      return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch { return "Just now"; }
  }

  /* ================= AUDIO (OPT-IN WEB AUDIO) ================= */
  let audioCtx = null;
  function playPopSound() {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520 + Math.random() * 140, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch {}
  }

  function playChimeSound() {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        const start = audioCtx.currentTime + i * 0.07;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch {}
  }

  /* ================= CONFETTI ENGINE ================= */
  const ctx = el.confettiCanvas.getContext("2d");
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.confettiCanvas.width = window.innerWidth * dpr;
    el.confettiCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function burstConfetti(x, y, count = 60, customColors = null) {
    const colors = customColors || getThemeObj(state.theme).balloons;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.6 + Math.random() * 8.2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        g: 0.16 + Math.random() * 0.1,
        size: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? "circle" : "rect"
      });
    }
    if (!rafId) animateParticles();
  }

  function animateParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= 0.985;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > window.innerHeight + 40) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      ctx.restore();
    }
    if (particles.length > 0) {
      rafId = requestAnimationFrame(animateParticles);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ================= STARS & BALLOONS ================= */
  function initStars() {
    el.starsLayer.innerHTML = "";
    for (let i = 0; i < 42; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = 1.5 + Math.random() * 2.8;
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${Math.random() * 100}%`;
      s.style.top = `${Math.random() * 92}%`;
      s.style.setProperty("--dur", `${2.4 + Math.random() * 4.5}s`);
      s.style.setProperty("--delay", `${-Math.random() * 5}s`);
      el.starsLayer.appendChild(s);
    }
  }

  function spawnBalloon(customLeft = null) {
    if (!state.motionOn) return;
    if (el.balloonLayer.children.length > 14) return;
    const theme = getThemeObj(state.theme);
    const b = document.createElement("div");
    b.className = "balloon";
    const size = 40 + Math.random() * 34;
    const left = customLeft !== null ? customLeft : 3 + Math.random() * 90;
    const color = theme.balloons[Math.floor(Math.random() * theme.balloons.length)];
    const rise = 12 + Math.random() * 11;
    b.style.left = `${left}%`;
    b.style.setProperty("--size", `${size}px`);
    b.style.setProperty("--b-color", color);
    b.style.setProperty("--rise", `${rise}s`);
    b.style.setProperty("--sway", `${3.2 + Math.random() * 2.4}s`);
    b.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    b.style.setProperty("--alpha", `${0.76 + Math.random() * 0.2}`);
    b.title = "Pop me!";

    const popBalloon = (e) => {
      if (b.dataset.popped) return;
      b.dataset.popped = "1";
      e.stopPropagation();

      const rect = b.getBoundingClientRect();
      const cx = e.clientX || rect.left + rect.width / 2;
      const cy = e.clientY || rect.top + rect.height / 2;

      b.style.top = `${rect.top}px`;
      b.style.left = `${rect.left}px`;
      b.style.bottom = "auto";
      b.style.marginLeft = "0";
      b.style.transform = "none";
      b.classList.add("popped");

      state.poppedCount = (state.poppedCount || 0) + 1;
      el.popCounter.textContent = `Balloons popped: ${state.poppedCount}`;
      burstConfetti(cx, cy, 28, [color, "#ffffff", theme.accent]);
      playPopSound();
      persistState();
      setTimeout(() => b.remove(), 250);
    };

    b.addEventListener("pointerdown", popBalloon);
    b.addEventListener("click", popBalloon);

    el.balloonLayer.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, (rise + 1) * 1000);
  }

  function launchBalloonVolley(count = 7) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => spawnBalloon(5 + Math.random() * 88), i * 160);
    }
  }

  setInterval(() => spawnBalloon(), 2700);

  /* ================= COUNTDOWN ================= */
  function updateCountdown() {
    const current = new Date();
    const eveTarget = new Date(targetYear, 0, 1, 0, 0, 0);
    const diff = eveTarget - current;
    if (diff > 0) {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      el.countdownText.textContent = `${d > 0 ? d + "d " : ""}${pad(h)}h ${pad(m)}m ${pad(s)}s until ${targetYear}`;
    } else {
      el.countdownText.textContent = `🎉 Welcome to ${targetYear}! Make it unforgettable.`;
    }
  }

  /* ================= UI RENDERING ================= */
  function renderThemeChips() {
    el.themeScroll.innerHTML = "";
    THEMES.forEach(t => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-chip" + (state.theme === t.id ? " active" : "");
      btn.dataset.themeId = t.id;
      const sw = document.createElement("span");
      sw.className = "swatch";
      sw.style.background = t.swatch;
      btn.appendChild(sw);
      btn.appendChild(document.createTextNode(t.name));
      btn.addEventListener("click", () => setTheme(t.id, true));
      el.themeScroll.appendChild(btn);
    });
  }

  function setTheme(themeId, sparkle = false) {
    const t = getThemeObj(themeId);
    state.theme = t.id;
    el.html.setAttribute("data-theme", t.id);
    el.metaTheme.setAttribute("content", t.meta);
    el.themeNameDisplay.textContent = t.name;
    el.cardThemeTag.textContent = t.name;
    document.querySelectorAll(".theme-chip").forEach(c => {
      c.classList.toggle("active", c.dataset.themeId === t.id);
    });
    if (sparkle) {
      const rect = $("greetingCard").getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + 80, 26, t.balloons);
    }
    persistState();
  }

  function syncCardPreview() {
    el.cardYear.textContent = state.year;
    el.previewTo.textContent = state.to.trim() || "You";
    el.previewFrom.textContent = formatSenderLine(state.from);
    el.previewSignoff.textContent = state.signoff;
    el.previewMsg.textContent = state.msg.trim() || "Write your New Year wish or roll a random message ✨";
    el.charCount.textContent = `${state.msg.length} / 360`;
    el.popCounter.textContent = `Balloons popped: ${state.poppedCount || 0}`;
    el.brandTitle.textContent = `${state.year} Card Studio`;
  }

  function syncInputsFromState() {
    el.inputTo.value = state.to;
    el.inputFrom.value = state.from;
    el.inputYear.value = String(state.year);
    el.inputSignoff.value = state.signoff;
    el.inputMsg.value = state.msg;
    el.btnSound.innerHTML = state.soundOn ? `🔊 <span class="hide-xs">Sound</span>` : `🔇 <span class="hide-xs">Sound</span>`;
    el.btnMotion.innerHTML = state.motionOn ? `🎈 <span class="hide-xs">Balloons</span>` : `⏸️ <span class="hide-xs">Paused</span>`;
    document.body.classList.toggle("motion-off", !state.motionOn);
  }

  function updateCookieUI() {
    if (cookieMode === "real") {
      el.storageBadge.textContent = "🍪 Real Cookies Active";
      el.cookieNavLabel.textContent = "Saved";
      el.shelfSub.textContent = "Persisted in localStorage + local cookie on this browser.";
      el.cookieStatusDesc.textContent = "Real Cookies mode is ON: your saved cards, popped balloon count, and name stay saved even after you close the browser. Each refresh greets you with a fresh theme and wish.";
    } else if (cookieMode === "fun") {
      el.storageBadge.textContent = "🎉 Fun Mode (Tab Only)";
      el.cookieNavLabel.textContent = "Fun Mode";
      el.shelfSub.textContent = "Virtual cookies only, kept in sessionStorage until you close this tab.";
      el.cookieStatusDesc.textContent = "Just For Fun mode is ON: zero permanent cookies written. Everything clears gently when you close this tab.";
    } else if (cookieMode === "none") {
      el.storageBadge.textContent = "🚫 Cookie-Free";
      el.cookieNavLabel.textContent = "No Cookies";
      el.shelfSub.textContent = "Memory-only mode: cards won't persist after refresh.";
      el.cookieStatusDesc.textContent = "Cookie-Free mode is ON: zero browser cookies and zero localStorage used.";
    } else {
      el.storageBadge.textContent = "🍪 Choose Preference";
      el.cookieNavLabel.textContent = "Cookies";
      el.cookieStatusDesc.textContent = "Pick whether you'd like real browser persistence, playful tab-only cookies, or cookie-free mode.";
    }
    el.virtualCookieStat.textContent = `Virtual cookies served: ${state.virtualCookies || 0}`;
  }

  function renderSavedCards() {
    const list = state.savedCards || [];
    el.savedGrid.innerHTML = "";
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = "No cards saved yet. Hit \"Send & Save Card\" to keep a copy here!";
      el.savedGrid.appendChild(empty);
      return;
    }
    list.forEach((c, idx) => {
      const item = document.createElement("div");
      item.className = "saved-item";

      const meta = document.createElement("div");
      meta.className = "saved-meta";
      const who = document.createElement("span");
      who.textContent = `To ${c.to || "You"} (${c.year})`;
      const date = document.createElement("span");
      date.textContent = formatShortDate(c.at);
      meta.append(who, date);

      const msg = document.createElement("div");
      msg.className = "saved-msg";
      msg.textContent = c.msg;

      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "6px";

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "btn btn-secondary btn-sm";
      loadBtn.textContent = "Load";
      loadBtn.addEventListener("click", () => {
        state.theme = c.theme || "midnight-gold";
        state.to = c.to;
        state.from = cleanSenderName(c.from);
        state.year = c.year;
        state.signoff = c.signoff || state.signoff;
        state.msg = c.msg;
        setTheme(state.theme, true);
        syncInputsFromState();
        syncCardPreview();
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast("Card loaded into studio ✨");
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-secondary btn-sm";
      delBtn.textContent = "✕";
      delBtn.setAttribute("aria-label", "Delete saved card");
      delBtn.addEventListener("click", () => {
        state.savedCards.splice(idx, 1);
        persistState();
        renderSavedCards();
        showToast("Removed from saved cards");
      });

      actions.append(loadBtn, delBtn);
      item.append(meta, msg, actions);
      el.savedGrid.appendChild(item);
    });
  }

  /* ================= SMART SHUFFLE (NO REPEATS) ================= */
  const seenByCat = {};
  function getRandomMessage(cat = "All") {
    const pool = cat === "All" ? MESSAGES : MESSAGES.filter(m => m.cat === cat);
    if (!seenByCat[cat]) seenByCat[cat] = new Set();
    let remaining = pool.filter(m => !seenByCat[cat].has(m.text));
    if (remaining.length === 0) {
      seenByCat[cat].clear();
      remaining = pool;
    }
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    seenByCat[cat].add(pick.text);
    el.poolInfo.textContent = `${seenByCat[cat].size} of ${pool.length} seen in "${cat}" before reshuffle.`;
    return pick;
  }

  function populateCategories() {
    const cats = ["All", ...new Set(MESSAGES.map(m => m.cat))];
    el.randCat.innerHTML = "";
    cats.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      const cnt = c === "All" ? MESSAGES.length : MESSAGES.filter(m => m.cat === c).length;
      opt.textContent = `${c} (${cnt})`;
      el.randCat.appendChild(opt);
    });
    el.cardCounterLabel.textContent = `${MESSAGES.length} messages loaded`;
    el.libCount.textContent = String(MESSAGES.length);
  }

  /* ================= LIBRARY MODAL ================= */
  let activeLibCat = "All";
  function renderLibrary() {
    const cats = ["All", ...new Set(MESSAGES.map(m => m.cat))];
    el.libCats.innerHTML = "";
    cats.forEach(c => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (activeLibCat === c ? " active" : "");
      btn.textContent = c;
      btn.addEventListener("click", () => {
        activeLibCat = c;
        renderLibrary();
      });
      el.libCats.appendChild(btn);
    });

    const q = el.libSearch.value.trim().toLowerCase();
    const filtered = MESSAGES.filter(m =>
      (activeLibCat === "All" || m.cat === activeLibCat) &&
      (!q || m.text.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q))
    );
    el.libList.innerHTML = "";
    if (!filtered.length) {
      const p = document.createElement("p");
      p.style.color = "var(--muted)";
      p.style.textAlign = "center";
      p.textContent = "No matching messages. Try another word.";
      el.libList.appendChild(p);
      return;
    }
    filtered.forEach(m => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "msg-option";
      const sm = document.createElement("small");
      sm.textContent = m.cat;
      const sp = document.createElement("span");
      sp.textContent = m.text;
      btn.append(sm, sp);
      btn.addEventListener("click", () => {
        state.msg = m.text;
        el.inputMsg.value = m.text;
        syncCardPreview();
        persistState();
        el.libraryModal.classList.remove("open");
        burstConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 24);
        showToast(`Picked from ${m.cat}!`);
      });
      el.libList.appendChild(btn);
    });
  }

  /* ================= PNG CARD EXPORT (1080x1350) ================= */
  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const paragraphs = text.split("\n");
    let cy = y;
    for (const para of paragraphs) {
      const words = para.split(/\s+/);
      let line = "";
      for (let n = 0; n < words.length; n++) {
        const test = line ? line + " " + words[n] : words[n];
        if (context.measureText(test).width > maxWidth && line) {
          context.fillText(line, x, cy);
          line = words[n];
          cy += lineHeight;
        } else {
          line = test;
        }
      }
      context.fillText(line, x, cy);
      cy += lineHeight * 1.15;
    }
    return cy;
  }

  function drawMiniBalloon(c, x, y, r, color) {
    c.save();
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, r * 0.85, r, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.34)";
    c.beginPath();
    c.ellipse(x - r * 0.28, y - r * 0.3, r * 0.2, r * 0.32, -0.35, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.45)";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(x, y + r);
    c.quadraticCurveTo(x + 12, y + r + 35, x - 6, y + r + 72);
    c.stroke();
    c.restore();
  }

  function downloadCardPng() {
    const t = getThemeObj(state.theme);
    const cv = document.createElement("canvas");
    cv.width = 1080;
    cv.height = 1350;
    const c = cv.getContext("2d");

    const grad = c.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, t.canvas[0]);
    grad.addColorStop(0.55, t.canvas[1]);
    grad.addColorStop(1, t.canvas[2]);
    c.fillStyle = grad;
    c.fillRect(0, 0, 1080, 1350);

    const g1 = c.createRadialGradient(900, 180, 30, 900, 180, 420);
    g1.addColorStop(0, t.accent + "44");
    g1.addColorStop(1, "transparent");
    c.fillStyle = g1;
    c.fillRect(0, 0, 1080, 1350);

    c.strokeStyle = t.border;
    c.globalAlpha = 0.55;
    c.lineWidth = 3;
    c.strokeRect(52, 52, 976, 1246);
    c.globalAlpha = 0.28;
    c.lineWidth = 1.5;
    c.strokeRect(70, 70, 940, 1210);
    c.globalAlpha = 1;

    drawMiniBalloon(c, 900, 210, 44, t.balloons[0]);
    drawMiniBalloon(c, 965, 270, 32, t.balloons[1]);
    drawMiniBalloon(c, 845, 265, 28, t.balloons[2] || t.accent2);

    for (let i = 0; i < 40; i++) {
      c.fillStyle = i % 2 === 0 ? t.accent : t.text;
      c.globalAlpha = 0.25 + (i % 5) * 0.1;
      c.beginPath();
      c.arc((i * 197) % 1080, (i * 313) % 1350, (i % 3) + 1.5, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;

    c.fillStyle = t.accent;
    c.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText("✨ HAPPY NEW YEAR", 120, 185);

    c.fillStyle = t.accent;
    c.font = '800 132px Georgia, serif';
    c.fillText(String(state.year), 116, 330);

    c.fillStyle = t.muted;
    c.font = '600 34px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText(`To ${state.to.trim() || "You"},`, 120, 455);

    c.fillStyle = t.text;
    c.font = '600 46px Georgia, serif';
    wrapText(c, state.msg.trim() || MESSAGES[0].text, 120, 545, 840, 68);

    c.strokeStyle = t.border;
    c.globalAlpha = 0.35;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(120, 1080);
    c.lineTo(960, 1080);
    c.stroke();
    c.globalAlpha = 1;

    c.fillStyle = t.muted;
    c.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText(state.signoff.toUpperCase(), 120, 1138);

    c.fillStyle = t.text;
    c.font = '800 46px Georgia, serif';
    c.fillText(formatSenderLine(state.from), 120, 1196, 480);

    c.fillStyle = t.muted;
    c.globalAlpha = 0.9;
    c.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    c.textAlign = "right";
    c.fillText(`© ${state.year} Card Studio · Igwe`, 960, 1196, 340);
    c.globalAlpha = 1;
    c.textAlign = "left";

    const filename = `new-year-${state.year}-card.png`;
    if (cv.toBlob) {
      cv.toBlob((blob) => {
        if (!blob) return showToast("Couldn't generate PNG");
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast("Card image saved! 🖼️");
      }, "image/png");
    } else {
      const a = document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = filename;
      a.click();
      showToast("Card image saved! 🖼️");
    }
  }

  /* ================= SAVE & SHARED LINK CHECK ================= */
  function saveCurrentCardToShelf(label = null) {
    const entry = {
      theme: state.theme,
      to: state.to.trim() || "You",
      from: cleanSenderName(state.from) || "A Friend",
      year: state.year,
      signoff: state.signoff,
      msg: state.msg.trim() || MESSAGES[0].text,
      at: Date.now(),
      label
    };
    state.savedCards = [entry, ...(state.savedCards || [])].slice(0, 24);
    persistState();
    renderSavedCards();
  }

  function checkIncomingHash() {
    const params = new URLSearchParams(window.location.search);
    const queryCard = params.get("card");
    const hash = window.location.hash || "";
    const encoded = queryCard || (hash.startsWith("#card=") ? hash.slice(6) : "");
    if (!encoded) return false;
    try {
      const data = decodeCard(encoded);
      if (!data || !data.m) return false;
      state.theme = getThemeObj(data.t).id;
      state.to = String(data.to || "You").slice(0, 40);
      state.from = cleanSenderName(String(data.fr || "")).slice(0, 40) || "A Friend";
      state.year = Number(data.y) || targetYear;
      state.signoff = String(data.s || "With love & good vibes,").slice(0, 60);
      state.msg = String(data.m).slice(0, 360);

      el.receivedTitle.textContent = `🎁 ${state.from} sent a ${state.year} card for ${state.to}!`;
      el.receivedBanner.classList.add("show");
      setTimeout(() => {
        const cardEl = $("greetingCard");
        if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
        launchBalloonVolley(10);
        burstConfetti(window.innerWidth / 2, window.innerHeight * 0.32, 95);
      }, 350);
      return true;
    } catch {
      return false;
    }
  }

  /* ================= EVENT WIRING ================= */
  [targetYear, targetYear + 1, targetYear - 1].sort().forEach(y => {
    const opt = document.createElement("option");
    opt.value = String(y);
    opt.textContent = String(y);
    el.inputYear.appendChild(opt);
  });

  el.inputTo.addEventListener("input", () => { state.to = el.inputTo.value; syncCardPreview(); persistState(); });
  el.inputFrom.addEventListener("input", () => { state.from = el.inputFrom.value; syncCardPreview(); persistState(); });
  el.inputYear.addEventListener("change", () => { state.year = Number(el.inputYear.value); syncCardPreview(); persistState(); });
  el.inputSignoff.addEventListener("change", () => { state.signoff = el.inputSignoff.value; syncCardPreview(); persistState(); });
  el.inputMsg.addEventListener("input", () => { state.msg = el.inputMsg.value; syncCardPreview(); persistState(); });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      $("pane-" + btn.dataset.tab).classList.add("active");
    });
  });

  $("btnRandomTheme").addEventListener("click", () => {
    const pick = pickRandomTheme(state.theme);
    setTheme(pick.id, true);
    showToast(`Theme: ${pick.name} 🎨`);
  });

  $("btnCelebrate").addEventListener("click", () => {
    launchBalloonVolley(9);
    burstConfetti(window.innerWidth * 0.3, window.innerHeight * 0.45, 55);
    burstConfetti(window.innerWidth * 0.7, window.innerHeight * 0.45, 55);
    playChimeSound();
  });

  $("btnSurpriseAll").addEventListener("click", () => {
    const t = pickRandomTheme(state.theme);
    const m = getRandomMessage("All");
    state.msg = m.text;
    el.inputMsg.value = m.text;
    setTheme(t.id, true);
    syncCardPreview();
    launchBalloonVolley(6);
    showToast(`${t.name} + ${m.cat} wish! 🎲`);
  });

  $("btnQuickShuffle").addEventListener("click", () => {
    const m = getRandomMessage("All");
    state.msg = m.text;
    el.inputMsg.value = m.text;
    syncCardPreview();
    persistState();
    showToast(`Swapped in a ${m.cat} message ✨`);
  });

  $("btnClearMsg").addEventListener("click", () => {
    state.msg = "";
    el.inputMsg.value = "";
    syncCardPreview();
    el.inputMsg.focus();
  });

  $("btnGenerateTemplate").addEventListener("click", () => {
    const style = el.tplStyle.value;
    const vibe = VIBE_WORDS[el.tplVibe.value] || VIBE_WORDS.friend;
    const toName = state.to.trim() || "friend";
    const out = TEMPLATES[style](toName, state.year, vibe);
    state.msg = out;
    el.inputMsg.value = out;
    syncCardPreview();
    persistState();
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 34);
    showToast("Template generated! Edit freely in Write tab.");
  });

  $("btnRollMsg").addEventListener("click", () => {
    const m = getRandomMessage(el.randCat.value);
    state.msg = m.text;
    el.inputMsg.value = m.text;
    syncCardPreview();
    persistState();
    showToast(`Picked from ${m.cat}!`);
  });

  $("btnOpenLibrary").addEventListener("click", () => {
    renderLibrary();
    el.libraryModal.classList.add("open");
  });
  $("btnCloseLib").addEventListener("click", () => el.libraryModal.classList.remove("open"));
  el.libSearch.addEventListener("input", renderLibrary);

  $("btnSendCard").addEventListener("click", async () => {
    saveCurrentCardToShelf("sent");
    const url = buildShareUrl();
    try { await navigator.clipboard.writeText(url); } catch {}
    launchBalloonVolley(10);
    burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 95);
    playChimeSound();
    showToast("🚀 Card saved & share link copied!");
  });

  $("btnCopyLink").addEventListener("click", async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast("Share link copied! Paste in WhatsApp or DMs.");
    } catch {
      prompt("Copy your shareable New Year card link:", url);
    }
  });

  $("btnShareNative").addEventListener("click", async () => {
    const url = buildShareUrl();
    const sender = cleanSenderName(state.from) || "A Friend";
    const recipient = (state.to || "").trim() || "You";
        const text = `🎁 From ${sender} to ${recipient} — tap to open your ${state.year} card & pop the balloons ✨\n\n`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `From ${sender} to ${recipient} | ${state.year} Card`, text, url });
        saveCurrentCardToShelf("shared");
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(`${text}\n\n${url}`);
        showToast("Teaser + link copied!");
      } catch {
        prompt("Copy and send this:", `${text}\n${url}`);
      }
    }
  });

  $("btnDownloadPng").addEventListener("click", downloadCardPng);

  $("btnSendBack").addEventListener("click", () => {
    const oldFrom = cleanSenderName(state.from);
    state.to = oldFrom || "Friend";
    state.from = "";
    history.replaceState(null, "", window.location.origin + "/");
    el.receivedBanner.classList.remove("show");
    syncInputsFromState();
    syncCardPreview();
    el.inputFrom.focus();
    showToast("Now type your name & send one back! ↩️");
  });

  $("btnSaveReceived").addEventListener("click", () => {
    saveCurrentCardToShelf("received");
    downloadCardPng();
    showToast("Saved & downloading your card PNG! 🖼️");
  });

  el.btnSound.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    syncInputsFromState();
    if (state.soundOn) playChimeSound();
    persistState();
  });

  el.btnMotion.addEventListener("click", () => {
    state.motionOn = !state.motionOn;
    if (!state.motionOn) el.balloonLayer.innerHTML = "";
    else launchBalloonVolley(5);
    syncInputsFromState();
    persistState();
  });

  $("btnCookieReal").addEventListener("click", () => applyCookieMode("real"));
  $("btnCookieFun").addEventListener("click", () => applyCookieMode("fun"));
  $("btnCookieNone").addEventListener("click", () => applyCookieMode("none"));
  $("btnModalReal").addEventListener("click", () => { applyCookieMode("real"); el.cookieModal.classList.remove("open"); });
  $("btnModalFun").addEventListener("click", () => { applyCookieMode("fun"); el.cookieModal.classList.remove("open"); });
  $("btnModalNone").addEventListener("click", () => { applyCookieMode("none"); el.cookieModal.classList.remove("open"); });

  $("btnCookieJar").addEventListener("click", () => { updateCookieUI(); el.cookieModal.classList.add("open"); });
  $("btnCloseCookie").addEventListener("click", () => el.cookieModal.classList.remove("open"));
  $("btnBakeCookie").addEventListener("click", () => {
    state.virtualCookies = (state.virtualCookies || 0) + 1;
    updateCookieUI();
    persistState();
    burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 26, ["#d97706", "#fbbf24", "#78350f", "#fde68a"]);
    playPopSound();
    showToast(`🍪 Crunch! Virtual cookies served: ${state.virtualCookies}`);
  });

  $("btnWipeData").addEventListener("click", () => {
    try {
      localStorage.removeItem(LS_KEY_MODE);
      localStorage.removeItem(LS_KEY_DATA);
      sessionStorage.removeItem(LS_KEY_MODE);
      sessionStorage.removeItem(SS_KEY_DATA);
      setBrowserCookie("", 0);
    } catch {}
    state = defaultState();
    cookieMode = "unset";
    setTheme(state.theme, false);
    syncInputsFromState();
    syncCardPreview();
    renderSavedCards();
    updateCookieUI();
    el.cookieModal.classList.remove("open");
    el.cookieBanner.classList.add("show");
    showToast("Browser storage cleared & reset.");
  });

  [el.libraryModal, el.cookieModal].forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  });

  /* ================= INIT ================= */
  const isReceivedCard = checkIncomingHash();
  if (!isReceivedCard && loaded.hadStored) {
    state.theme = pickRandomTheme(state.theme).id;
    state.msg = pickRandomRawMessage(state.msg).text;
  }

  initStars();
  populateCategories();
  renderThemeChips();
  setTheme(state.theme, false);
  syncInputsFromState();
  syncCardPreview();
  renderSavedCards();
  updateCookieUI();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  el.footerYearNote.textContent = `Ringing in ${targetYear} • Zero trackers • Browser-only storage`;

  if (cookieMode === "unset") {
    setTimeout(() => el.cookieBanner.classList.add("show"), 900);
  }

  launchBalloonVolley(6);
})();
