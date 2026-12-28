/**
 * UI & Input wiring for Chrome Dino Runner & standalone variant pages.
 * - Header globe language button with live badge, keyboard navigation, and full UI chrome sync.
 * - Thumbnail switcher cards link to standalone pages (/, /night/, /color/, /batman/, /joker/, /dina/).
 * - Per-game local leaderboards ("5 highest scores of the day" & "Top 5 of all time").
 * - Embed snippet copy button on each game page.
 */

import { RetroAudio } from './audio.js?v=6';
import { DinoGame, VARIANTS } from './game.js?v=8';
import { LANG_CODES, SUPPORTED_LANGS, getTranslation } from './i18n.js?v=7';

const THEME_KEY = 'dino_theme';
const PLAYER_KEY = 'dino_player';
const ZOOM_KEY = 'dino_zoom';
const LANG_KEY = 'dino_lang';
const STATIC_LANG_PAGES = ['en', 'es', 'pt', 'fr', 'de', 'ja', 'ko'];

const ZOOM_LEVELS = [1, 1.5, 2];

const MAX_BOARD_ENTRIES = 5;

// Distinct, realistic seeded leaderboards per game mode.
// Today's Top 5 (~200–800) and All-Time Top 5 (~600–2,400) are kept separate.
const LEADERBOARD_SEEDS = {
  classic: {
    daily: [
      { name: 'Maya', score: 743 },
      { name: 'Liam', score: 618 },
      { name: 'Priya', score: 492 },
      { name: 'Owen', score: 376 },
      { name: 'Sofia', score: 284 },
      { name: 'Caleb', score: 219 },
    ],
    allTime: [
      { name: 'Hannah', score: 1847 },
      { name: 'Marcus', score: 1529 },
      { name: 'Tessa', score: 1264 },
      { name: 'Kenji', score: 983 },
      { name: 'Noah', score: 742 },
      { name: 'Elena', score: 615 },
    ],
  },
  night: {
    daily: [
      { name: 'Devon', score: 786 },
      { name: 'Aisha', score: 654 },
      { name: 'Lucas', score: 517 },
      { name: 'Mei', score: 389 },
      { name: 'Grant', score: 263 },
      { name: 'Nora', score: 204 },
    ],
    allTime: [
      { name: 'Victor', score: 2138 },
      { name: 'Zoe', score: 1765 },
      { name: 'Tariq', score: 1392 },
      { name: 'Claire', score: 1084 },
      { name: 'Julian', score: 867 },
      { name: 'Sora', score: 694 },
    ],
  },
  color: {
    daily: [
      { name: 'Chloe', score: 694 },
      { name: 'Mateo', score: 562 },
      { name: 'Ruby', score: 438 },
      { name: 'Gavin', score: 325 },
      { name: 'Anika', score: 247 },
      { name: 'Benji', score: 198 },
    ],
    allTime: [
      { name: 'Sienna', score: 1726 },
      { name: 'Diego', score: 1413 },
      { name: 'Freya', score: 1158 },
      { name: 'Rohan', score: 912 },
      { name: 'Mila', score: 729 },
      { name: 'Trevor', score: 608 },
    ],
  },
  batman: {
    daily: [
      { name: 'Logan', score: 792 },
      { name: 'Nadia', score: 641 },
      { name: 'Cole', score: 508 },
      { name: 'Kira', score: 394 },
      { name: 'Theo', score: 279 },
      { name: 'Jade', score: 216 },
    ],
    allTime: [
      { name: 'Damian', score: 2314 },
      { name: 'Selina', score: 1896 },
      { name: 'Bruce_K', score: 1473 },
      { name: 'Harper', score: 1127 },
      { name: 'Jace', score: 891 },
      { name: 'Renee', score: 706 },
    ],
  },
  joker: {
    daily: [
      { name: 'Rico', score: 728 },
      { name: 'Margo', score: 593 },
      { name: 'Felix', score: 467 },
      { name: 'Talia', score: 342 },
      { name: 'Dex', score: 251 },
      { name: 'Ivy', score: 208 },
    ],
    allTime: [
      { name: 'Arthur', score: 2046 },
      { name: 'Harley', score: 1682 },
      { name: 'Jasper', score: 1319 },
      { name: 'Vera', score: 968 },
      { name: 'Shane', score: 785 },
      { name: 'Gina', score: 643 },
    ],
  },
  dina: {
    daily: [
      { name: 'Layla', score: 681 },
      { name: 'Eva', score: 549 },
      { name: 'Hazel', score: 423 },
      { name: 'Samira', score: 318 },
      { name: 'Poppy', score: 236 },
      { name: 'Grace', score: 194 },
    ],
    allTime: [
      { name: 'Camila', score: 1693 },
      { name: 'Avery', score: 1378 },
      { name: 'Naomi', score: 1094 },
      { name: 'Isla', score: 876 },
      { name: 'Lydia', score: 718 },
      { name: 'Amara', score: 604 },
    ],
  },
  naruto: {
    daily: [
      { name: 'Ren', score: 774 },
      { name: 'Yuki', score: 629 },
      { name: 'Kaito', score: 512 },
      { name: 'Hana', score: 381 },
      { name: 'Riku', score: 268 },
      { name: 'Emi', score: 213 },
    ],
    allTime: [
      { name: 'Haruto', score: 2243 },
      { name: 'SakuraM', score: 1817 },
      { name: 'Daiki', score: 1456 },
      { name: 'Akari', score: 1109 },
      { name: 'Shota', score: 854 },
      { name: 'Mina', score: 687 },
    ],
  },
  squidgame: {
    daily: [
      { name: 'Jisoo', score: 761 },
      { name: 'Minho', score: 607 },
      { name: 'Hyun', score: 485 },
      { name: 'Seoyeon', score: 357 },
      { name: 'Tae', score: 274 },
      { name: 'Yuna', score: 211 },
    ],
    allTime: [
      { name: 'Sae_B', score: 1984 },
      { name: 'Junho', score: 1612 },
      { name: 'DaeHo', score: 1287 },
      { name: 'Eunji', score: 974 },
      { name: 'Sangwoo', score: 796 },
      { name: 'Bora', score: 639 },
    ],
  },
  wednesday: {
    daily: [
      { name: 'Raven', score: 719 },
      { name: 'Enid', score: 584 },
      { name: 'Silas', score: 453 },
      { name: 'Iris', score: 331 },
      { name: 'Bram', score: 242 },
      { name: 'Opal', score: 202 },
    ],
    allTime: [
      { name: 'Morticia', score: 1923 },
      { name: 'Dorian', score: 1564 },
      { name: 'Sabrina', score: 1248 },
      { name: 'Edgar', score: 952 },
      { name: 'Sylvia', score: 763 },
      { name: 'Rowan', score: 627 },
    ],
  },
  godzilla: {
    daily: [
      { name: 'Hiro', score: 796 },
      { name: 'Kendra', score: 662 },
      { name: 'Marco', score: 529 },
      { name: 'Toshi', score: 403 },
      { name: 'Sasha', score: 291 },
      { name: 'Eli', score: 224 },
    ],
    allTime: [
      { name: 'Takeshi', score: 2376 },
      { name: 'Mika', score: 1941 },
      { name: 'Gareth', score: 1534 },
      { name: 'Yumi', score: 1186 },
      { name: 'Dante', score: 924 },
      { name: 'Rina', score: 738 },
    ],
  },
  halloween: {
    daily: [
      { name: 'Salem', score: 734 },
      { name: 'Maddie', score: 598 },
      { name: 'Oscar', score: 471 },
      { name: 'Willow', score: 349 },
      { name: 'Jude', score: 256 },
      { name: 'Cleo', score: 207 },
    ],
    allTime: [
      { name: 'Corbin', score: 1872 },
      { name: 'Astrid', score: 1495 },
      { name: 'Malik', score: 1173 },
      { name: 'Faye', score: 936 },
      { name: 'Simon', score: 758 },
      { name: 'Briar', score: 621 },
    ],
  },
  santa: {
    daily: [
      { name: 'Holly', score: 688 },
      { name: 'Noel', score: 557 },
      { name: 'Jack', score: 432 },
      { name: 'Belle', score: 321 },
      { name: 'ArthurP', score: 239 },
      { name: 'Clara', score: 196 },
    ],
    allTime: [
      { name: 'Nick_C', score: 1764 },
      { name: 'ElsaM', score: 1438 },
      { name: 'Rudolf', score: 1142 },
      { name: 'Gwen', score: 894 },
      { name: 'Soren', score: 731 },
      { name: 'Toby', score: 612 },
    ],
  },
  mario: {
    daily: [
      { name: 'Marco_R', score: 768 },
      { name: 'TessaL', score: 634 },
      { name: 'LuigiFan', score: 504 },
      { name: 'Paolo', score: 386 },
      { name: 'GinaB', score: 277 },
      { name: 'Nico', score: 215 },
    ],
    allTime: [
      { name: 'Giovanni', score: 2289 },
      { name: 'PeachP', score: 1842 },
      { name: 'Lorenzo', score: 1468 },
      { name: 'Chiara', score: 1135 },
      { name: 'Matteo', score: 879 },
      { name: 'Bruno', score: 703 },
    ],
  },
};

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getBoardStorageKey(variant) {
  return `dino_leaderboard_v1_${variant}`;
}

function normalizeName(name) {
  return String(name || '').trim().toLowerCase();
}

function buildSeedEntries(variant, bucket) {
  const modeSeeds = LEADERBOARD_SEEDS[variant] || LEADERBOARD_SEEDS.classic;
  const raw = Array.isArray(modeSeeds[bucket]) ? modeSeeds[bucket] : [];
  return raw.map((item, idx) => ({
    id: `seed-${variant}-${bucket}-${idx}`,
    name: item.name.trim().slice(0, 16),
    score: Math.floor(Number(item.score)),
    ts: 0,
    seed: true,
  }));
}

/**
 * Deduplicate leaderboard entries by normalized username, keeping only each
 * player's strictly highest numeric score, sorted descending, capped at Top 5.
 */
function sanitizeEntries(arr) {
  if (!Array.isArray(arr)) return [];
  const bestByPlayer = new Map();
  for (const e of arr) {
    if (!e || typeof e.name !== 'string') continue;
    const cleanName = e.name.trim().slice(0, 16);
    if (!cleanName) continue;
    const score = Math.floor(Number(e.score));
    if (!Number.isFinite(score) || score <= 0) continue;
    const ts = Number.isFinite(Number(e.ts)) ? Number(e.ts) : 0;
    const key = normalizeName(cleanName);
    const existing = bestByPlayer.get(key);
    if (!existing || score > existing.score) {
      bestByPlayer.set(key, {
        id:
          typeof e.id === 'string' && e.id
            ? e.id
            : `${ts || Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: cleanName,
        score,
        ts,
        ...(e.seed ? { seed: true } : {}),
      });
    }
  }
  return Array.from(bestByPlayer.values())
    .sort((a, b) => Number(b.score) - Number(a.score) || Number(b.ts) - Number(a.ts))
    .slice(0, MAX_BOARD_ENTRIES);
}

/**
 * Fill missing slots with mode-specific seeds without ever overwriting
 * existing higher scores recorded by real users.
 */
function mergeWithSeeds(entries, variant, bucket) {
  const cleaned = sanitizeEntries(entries);
  if (cleaned.length >= MAX_BOARD_ENTRIES) return cleaned;
  const seeds = buildSeedEntries(variant, bucket);
  return sanitizeEntries([...cleaned, ...seeds]);
}

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, val) {
  try {
    if (val === null) localStorage.removeItem(key);
    else localStorage.setItem(key, val);
  } catch {
    // Ignore storage errors
  }
}

function getStoredTheme() {
  const forceDark = document.body?.dataset?.pageTheme === 'black';
  if (forceDark) return 'dark';
  const saved = readStorage(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getStoredZoom() {
  const saved = readStorage(ZOOM_KEY);
  if (saved !== null) {
    const raw = parseFloat(saved);
    if (ZOOM_LEVELS.includes(raw)) return raw;
  }
  return 2;
}

function getStoredPlayer() {
  const raw = (readStorage(PLAYER_KEY) || '').trim().slice(0, 16);
  return raw || 'Guest';
}

function detectInitialVariant() {
  const attr = document.body?.dataset?.variant;
  if (VARIANTS.includes(attr)) return attr;
  return 'classic';
}

function detectInitialLang() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && LANG_CODES.includes(urlLang)) {
      writeStorage(LANG_KEY, urlLang);
      return urlLang;
    }
  } catch {
    // Ignore malformed URLs
  }
  const pageLang = document.body?.dataset?.pageLang;
  if (pageLang && LANG_CODES.includes(pageLang)) return pageLang;
  const saved = readStorage(LANG_KEY);
  if (saved && LANG_CODES.includes(saved)) return saved;
  return 'en';
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && typeof val === 'string') el.textContent = val;
}

function setKeyHint(el, t) {
  if (!el) return;
  const frag = document.createDocumentFragment();
  const makeKbd = (txt) => {
    const k = document.createElement('kbd');
    k.textContent = txt;
    return k;
  };
  frag.append(
    makeKbd('Space'),
    ' / ',
    makeKbd('↑'),
    ` ${t.hintJump} · `,
    makeKbd('↓'),
    ` ${t.hintDuck} · `,
    makeKbd('M'),
    ` ${t.hintMute}`
  );
  el.replaceChildren(frag);
}

function loadLocalBest(variant) {
  const key = variant === 'classic' ? 'dino_highscore' : `dino_highscore_${variant}`;
  const val = parseInt(readStorage(key) || '0', 10);
  return Number.isFinite(val) && val > 0 ? val : 0;
}

function init() {
  const canvas = document.getElementById('game-canvas');
  const stage = document.getElementById('game-stage');
  const stageShell = document.getElementById('stage-shell');
  const muteBtn = document.getElementById('btn-mute');
  const muteLabel = document.getElementById('mute-label');
  const themeBtn = document.getElementById('btn-theme');
  const fsBtn = document.getElementById('btn-fullscreen');
  const fsExitBtn = document.getElementById('btn-fs-exit');
  const duckBtn = document.getElementById('btn-duck');
  const zoomBtn = document.getElementById('btn-zoom');
  const zoomLabel = document.getElementById('zoom-label');
  const shotBtn = document.getElementById('btn-screenshot');
  const shareBtn = document.getElementById('btn-share');
  const sharePopover = document.getElementById('share-popover');
  const shareCloseBtn = document.getElementById('btn-share-close');
  const shareCopyBtn = document.getElementById('btn-share-copy');
  const shareMsgEl = document.getElementById('share-msg');
  const playerBtn = document.getElementById('btn-player');
  const playerLabel = document.getElementById('player-label');
  const playerPopover = document.getElementById('player-popover');
  const playerForm = document.getElementById('player-form');
  const playerInput = document.getElementById('player-input');
  const playerReset = document.getElementById('player-reset');
  const langBtn = document.getElementById('btn-lang');
  const langBadge = document.getElementById('lang-badge');
  const langMenu = document.getElementById('lang-menu');
  const navMoreBtn = document.getElementById('btn-nav-more');
  const navMoreMenu = document.getElementById('nav-more-menu');
  const liveCountEl = document.getElementById('live-count');
  const announcer = document.getElementById('sr-status');
  const copyEmbedBtn = document.getElementById('btn-copy-embed');
  const embedCodeEl = document.getElementById('embed-code');
  const dailyListEl = document.getElementById('board-daily');
  const allTimeListEl = document.getElementById('board-alltime');

  if (!canvas || !stage) return;

  const isForcedBlack = document.body?.dataset?.pageTheme === 'black';
  let currentTheme = isForcedBlack ? 'dark' : document.documentElement.dataset.theme || getStoredTheme();
  const currentVariant = detectInitialVariant();
  let currentZoom = getStoredZoom();
  let currentPlayer = getStoredPlayer();
  let currentLang = detectInitialLang();
  let game = null;
  let copyTimer = null;
  let shareCopyTimer = null;

  const audio = new RetroAudio();

  // Warm up AudioContext on the very first interaction anywhere on the page
  // so mobile Safari and Chrome never drop the opening jump cue.
  const unlockOnce = () => {
    audio.unlock();
    window.removeEventListener('pointerdown', unlockOnce, true);
    window.removeEventListener('touchstart', unlockOnce, true);
    window.removeEventListener('keydown', unlockOnce, true);
  };
  window.addEventListener('pointerdown', unlockOnce, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockOnce, { capture: true, passive: true });
  window.addEventListener('keydown', unlockOnce, { capture: true, passive: true });

  const announce = (msg) => {
    if (announcer) announcer.textContent = msg;
  };

  // --- Mute / Sound UI helper ---
  function syncMuteUI() {
    const muted = audio.isMuted();
    const t = getTranslation(currentLang);
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(muted));
      muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
      muteBtn.title = muted ? 'Unmute sound (M)' : 'Mute sound (M)';
      muteBtn.dataset.muted = String(muted);
    }
    if (muteLabel) muteLabel.textContent = muted ? t.muted : t.sound;
  }

  // --- Zoom UI helper ---
  function syncZoomUI() {
    const label = `${currentZoom}x`;
    if (zoomLabel) zoomLabel.textContent = label;
    if (zoomBtn) {
      zoomBtn.dataset.zoom = String(currentZoom);
      zoomBtn.setAttribute('aria-label', `Zoom ${currentZoom}x. Click to cycle 1x, 1.5x, 2x.`);
      zoomBtn.title = `Zoom scale: ${currentZoom}x`;
    }
    if (stageShell) stageShell.dataset.zoom = String(currentZoom);
    if (game) {
      requestAnimationFrame(() => game.resize());
    }
  }

  // --- Language menu helpers ---
  function closePlayerPopover() {
    if (!playerPopover || !playerBtn) return;
    playerPopover.hidden = true;
    playerBtn.setAttribute('aria-expanded', 'false');
  }

  function closeSharePopover() {
    if (!sharePopover || !shareBtn) return;
    sharePopover.hidden = true;
    shareBtn.setAttribute('aria-expanded', 'false');
  }

  function closeLangMenu() {
    if (!langMenu || !langBtn) return;
    langMenu.hidden = true;
    langBtn.setAttribute('aria-expanded', 'false');
  }

  function closeNavMore() {
    if (!navMoreMenu || !navMoreBtn) return;
    navMoreMenu.hidden = true;
    navMoreBtn.setAttribute('aria-expanded', 'false');
  }

  if (navMoreBtn && navMoreMenu) {
    navMoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = navMoreMenu.hidden;
      closeLangMenu();
      closePlayerPopover();
      closeSharePopover();
      navMoreMenu.hidden = !willOpen;
      navMoreBtn.setAttribute('aria-expanded', String(willOpen));
    });
    navMoreMenu.addEventListener('click', (e) => e.stopPropagation());
    navMoreMenu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeNavMore();
        navMoreBtn.focus();
      }
    });
  }

  function updateLangMenuChecks() {
    if (!langMenu) return;
    langMenu.querySelectorAll('.lang-option').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.setAttribute('aria-checked', String(active));
      const check = btn.querySelector('.lang-check');
      if (check) check.textContent = active ? '✓' : '';
    });
  }

  function buildLangMenu() {
    if (!langMenu) return;
    const frag = document.createDocumentFragment();
    for (const lang of SUPPORTED_LANGS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-option';
      btn.setAttribute('role', 'menuitemradio');
      btn.setAttribute('aria-checked', String(lang.code === currentLang));
      btn.dataset.lang = lang.code;

      const codeSpan = document.createElement('span');
      codeSpan.className = 'lang-code';
      codeSpan.textContent = lang.label;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'lang-name';
      nameSpan.textContent = lang.name;

      const checkSpan = document.createElement('span');
      checkSpan.className = 'lang-check';
      checkSpan.setAttribute('aria-hidden', 'true');
      checkSpan.textContent = lang.code === currentLang ? '✓' : '';

      btn.append(codeSpan, nameSpan, checkSpan);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        writeStorage(LANG_KEY, lang.code);
        const pageLang = document.body?.dataset?.pageLang;
        if (
          currentVariant === 'classic' &&
          pageLang &&
          STATIC_LANG_PAGES.includes(lang.code) &&
          window.location.protocol.startsWith('http')
        ) {
          const targetPath = lang.code === 'en' ? '/' : `/${lang.code}/`;
          if (window.location.pathname !== targetPath) {
            window.location.href = targetPath;
            return;
          }
        }
        applyLanguage(lang.code, true);
        closeLangMenu();
        announce(`Language changed to ${lang.name}.`);
        if (langBtn) langBtn.focus();
      });
      frag.appendChild(btn);
    }
    langMenu.replaceChildren(frag);
  }

  function openLangMenu() {
    if (!langMenu || !langBtn) return;
    closePlayerPopover();
    closeSharePopover();
    updateLangMenuChecks();
    langMenu.hidden = false;
    langBtn.setAttribute('aria-expanded', 'true');
    const currentBtn = langMenu.querySelector(`[data-lang="${currentLang}"]`) || langMenu.querySelector('.lang-option');
    if (currentBtn) {
      requestAnimationFrame(() => currentBtn.focus());
    }
  }

  function applyLanguage(lang, updateUrl = false) {
    const safeLang = LANG_CODES.includes(lang) ? lang : 'en';
    currentLang = safeLang;
    const t = getTranslation(safeLang);
    const meta = SUPPORTED_LANGS.find((l) => l.code === safeLang) || SUPPORTED_LANGS[0];

    document.documentElement.lang = safeLang;
    if (langBadge) langBadge.textContent = meta.label;
    if (langBtn) {
      langBtn.setAttribute('aria-label', `${t.chooseLang}: ${meta.name}`);
      langBtn.title = `${t.chooseLang} (${meta.name})`;
    }

    setText('brand-text', t.brand);
    setText('shot-label', t.screenshot);
    setText('share-label', t.shareBtn);
    setText('share-pop-title', t.shareTitle);
    setText('live-prefix', t.playingNow);
    setText('hint-tap', t.hintTap);
    setText('lb-daily-title', t.dailyTitle);
    setText('lb-alltime-title', t.allTimeTitle);
    setText('other-games-title', t.otherGamesTitle);
    setText('research-eyebrow-text', t.researchEyebrow);
    setText('research-title-text', t.researchTitle);
    setText('research-desc-text', t.researchDesc);
    setText('research-stat1-lbl', t.researchStat1Label);
    setText('research-stat2-lbl', t.researchStat2Label);
    setText('research-stat3-lbl', t.researchStat3Label);
    setText('research-cta-text', t.researchCta);
    setText('player-pop-label', t.nicknameLabel);
    setText('player-save-btn', t.save);
    setText('player-reset', t.guestName || 'Guest');
    setText('fs-exit-label', t.exit);
    setText('footer-tag', t.footerTag);

    if (shareCloseBtn && t.shareClose) shareCloseBtn.setAttribute('aria-label', t.shareClose);
    if (shareCopyBtn && !shareCopyTimer) shareCopyBtn.textContent = t.shareCopy;
    if (shareBtn && t.shareBtn) {
      shareBtn.setAttribute('aria-label', t.shareTitle || t.shareBtn);
      shareBtn.title = t.shareTitle || t.shareBtn;
    }
    if (duckBtn) duckBtn.textContent = t.duckBtn;

    // Update header nav labels
    document.querySelectorAll('[data-nav-label]').forEach((el) => {
      const key = el.getAttribute('data-nav-label');
      if (key === 'research' && t.footerLinks?.research) {
        el.textContent = t.footerLinks.research;
      } else if (key && t.variants[key]) {
        el.textContent = t.variants[key];
      }
    });

    const embedTitleEl = document.getElementById('embed-title');
    if (embedTitleEl && t.embedTitle) {
      const gameName = (t.gameNames && t.gameNames[currentVariant]) || 'Rex Runner';
      embedTitleEl.textContent = t.embedTitle.replace('{game}', gameName);
    }

    if (copyEmbedBtn && !copyTimer) {
      copyEmbedBtn.textContent = t.copyEmbed;
    }

    const heroCopy = t.heroes && t.heroes[currentVariant];
    if (heroCopy) {
      setText('hero-h1', heroCopy.h1);
      setText('hero-subtitle', heroCopy.sub);
    }

    setKeyHint(document.getElementById('hint-desktop'), t);

    // Update thumbnail labels
    document.querySelectorAll('[data-thumb-label]').forEach((el) => {
      const key = el.getAttribute('data-thumb-label');
      if (key && t.variants[key]) el.textContent = t.variants[key];
    });

    // Update footer links
    if (t.footerLinks) {
      document.querySelectorAll('[data-foot-key]').forEach((el) => {
        const key = el.getAttribute('data-foot-key');
        if (key && t.footerLinks[key]) el.textContent = t.footerLinks[key];
      });
    }

    // Update theme & fullscreen button labels
    if (themeBtn && !isForcedBlack) {
      const isDark = currentTheme === 'dark';
      const label = isDark ? t.themeToLight : t.themeToDark;
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
    if (fsBtn) {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      const label = isFs ? t.fsExit : t.fsEnter;
      fsBtn.setAttribute('aria-label', label);
      fsBtn.title = isFs ? `${label} (Esc)` : label;
    }

    updateLangMenuChecks();
    if (game) game.setStartPrompt(t.startPrompt);
    syncMuteUI();
    syncZoomUI();

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        if (safeLang === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', safeLang);
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      } catch {
        // Ignore history errors on restricted origins
      }
    }
  }

  // Wire language button immediately before game initialization
  if (langBtn && langMenu) {
    buildLangMenu();
    langBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (langMenu.hidden) openLangMenu();
      else closeLangMenu();
    });
    langMenu.addEventListener('click', (e) => e.stopPropagation());
    langMenu.addEventListener('keydown', (e) => {
      const items = Array.from(langMenu.querySelectorAll('.lang-option'));
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeLangMenu();
        langBtn.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length) items[(idx + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length) items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (items.length) items[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        if (items.length) items[items.length - 1].focus();
      }
    });
  }

  // --- Real player leaderboard storage & renderer ---
  let lastRunEntryId = null;
  let lastRunScore = 0;

  const leaderboardsSection = dailyListEl?.closest('.leaderboards') || allTimeListEl?.closest('.leaderboards') || null;
  let claimBannerEl = null;
  let claimInputEl = null;
  let claimTitleEl = null;

  const ensureClaimBanner = () => {
    if (claimBannerEl || !leaderboardsSection) return claimBannerEl;
    const banner = document.createElement('form');
    banner.className = 'lb-claim';
    banner.hidden = true;
    banner.setAttribute('aria-label', 'Save your high score name');

    const title = document.createElement('span');
    title.className = 'lb-claim-title';
    title.textContent = 'New top score! Save your name:';

    const controls = document.createElement('div');
    controls.className = 'lb-claim-controls';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'lb-claim-input';
    input.maxLength = 16;
    input.placeholder = 'Your name';
    input.setAttribute('aria-label', 'Your name for the leaderboard');

    const btn = document.createElement('button');
    btn.type = 'submit';
    btn.className = 'lb-claim-btn';
    btn.textContent = 'Save';

    controls.append(input, btn);
    banner.append(title, controls);

    banner.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim().slice(0, 16);
      if (!val) return;
      currentPlayer = val;
      writeStorage(PLAYER_KEY, currentPlayer);
      syncPlayerUI();
      if (lastRunEntryId) {
        updateEntryName(lastRunEntryId, currentPlayer);
      }
      banner.hidden = true;
      renderLeaderboards();
      announce(`Saved score under ${currentPlayer}.`);
    });

    leaderboardsSection.appendChild(banner);
    claimBannerEl = banner;
    claimInputEl = input;
    claimTitleEl = title;
    return banner;
  };

  const loadBoard = () => {
    const today = getTodayKey();
    const key = getBoardStorageKey(currentVariant);
    let data = null;
    try {
      const raw = readStorage(key);
      if (raw) data = JSON.parse(raw);
    } catch {
      data = null;
    }

    const dailyDate = data && typeof data.dailyDate === 'string' ? data.dailyDate : '';
    const rawDaily = dailyDate === today && Array.isArray(data?.daily) ? data.daily : [];
    const rawAllTime = Array.isArray(data?.allTime) ? data.allTime : [];

    let daily = sanitizeEntries(rawDaily);
    let allTime = sanitizeEntries(rawAllTime);

    // Preserve an existing real personal best if no non-seed entry exists yet
    const hasRealAllTime = allTime.some((e) => !e.seed);
    if (!hasRealAllTime) {
      const prevBest = loadLocalBest(currentVariant);
      if (prevBest > 0) {
        allTime = sanitizeEntries([
          ...allTime,
          {
            id: `legacy-${currentVariant}-${prevBest}`,
            name: currentPlayer,
            score: prevBest,
            ts: Date.now(),
          },
        ]);
      }
    }

    // Seed missing entries for this game mode without overwriting higher real scores
    const seededDaily = mergeWithSeeds(daily, currentVariant, 'daily');
    const seededAllTime = mergeWithSeeds(allTime, currentVariant, 'allTime');

    const board = {
      dailyDate: today,
      daily: seededDaily,
      allTime: seededAllTime,
    };

    const needsPersist =
      dailyDate !== today ||
      !data ||
      JSON.stringify(rawDaily) !== JSON.stringify(seededDaily) ||
      JSON.stringify(rawAllTime) !== JSON.stringify(seededAllTime);
    if (needsPersist) {
      saveBoard(board);
    }

    return board;
  };

  const saveBoard = (board) => {
    try {
      writeStorage(getBoardStorageKey(currentVariant), JSON.stringify(board));
    } catch {
      // Ignore storage errors
    }
  };

  const updateEntryName = (entryId, newName) => {
    const cleanName = String(newName || '').trim().slice(0, 16);
    if (!cleanName) return;
    const board = loadBoard();
    let changed = false;
    for (const list of [board.daily, board.allTime]) {
      for (const entry of list) {
        if (entry.id === entryId) {
          entry.name = cleanName;
          delete entry.seed;
          changed = true;
        }
      }
    }
    if (changed) {
      board.daily = mergeWithSeeds(board.daily, currentVariant, 'daily');
      board.allTime = mergeWithSeeds(board.allTime, currentVariant, 'allTime');
      saveBoard(board);
    }
  };

  const upsertScore = (list, playerName, newScore, entryId, nowTs) => {
    const key = normalizeName(playerName);
    const cleaned = sanitizeEntries(list);
    const existing = cleaned.find((e) => normalizeName(e.name) === key);

    if (existing) {
      if (newScore <= Number(existing.score)) {
        return { list: cleaned, updated: false };
      }
      const next = cleaned.map((e) =>
        normalizeName(e.name) === key
          ? { id: entryId, name: playerName, score: newScore, ts: nowTs }
          : e
      );
      return {
        list: sanitizeEntries(next),
        updated: true,
      };
    }

    const next = sanitizeEntries([
      ...cleaned,
      { id: entryId, name: playerName, score: newScore, ts: nowTs },
    ]);
    return {
      list: next,
      updated: next.some((e) => e.id === entryId),
    };
  };

  const recordRealScore = (runScore) => {
    const score = Math.floor(Number(runScore));
    if (!Number.isFinite(score) || score <= 0) return { placed: false, entryId: null };

    const board = loadBoard();
    const cleanPlayer = String(currentPlayer || 'Guest').trim().slice(0, 16) || 'Guest';
    const nowTs = Date.now();
    const entryId = `${nowTs}-${Math.random().toString(36).slice(2, 7)}`;

    const dailyRes = upsertScore(board.daily, cleanPlayer, score, entryId, nowTs);
    const allTimeRes = upsertScore(board.allTime, cleanPlayer, score, entryId, nowTs);

    board.daily = dailyRes.list;
    board.allTime = allTimeRes.list;
    saveBoard(board);

    if (dailyRes.updated || allTimeRes.updated) {
      lastRunEntryId = entryId;
      lastRunScore = score;
      return {
        placed: true,
        entryId,
        inAllTime: allTimeRes.updated,
        inDaily: dailyRes.updated,
      };
    }
    lastRunEntryId = null;
    lastRunScore = score;
    return { placed: false, entryId: null };
  };

  const renderLeaderboards = () => {
    if (!dailyListEl && !allTimeListEl) return;
    const board = loadBoard();

    const buildRows = (listEl, entries) => {
      if (!listEl) return;
      const frag = document.createDocumentFragment();
      if (!entries.length) {
        const li = document.createElement('li');
        li.className = 'lb-empty';
        li.textContent = 'No scores yet — play to claim #1!';
        frag.appendChild(li);
        listEl.replaceChildren(frag);
        return;
      }
      entries.forEach((row, idx) => {
        const li = document.createElement('li');
        const isCurrentRun = lastRunEntryId && row.id === lastRunEntryId;
        if (isCurrentRun) li.className = 'is-you';

        const rankSpan = document.createElement('span');
        rankSpan.className = 'lb-rank';
        rankSpan.textContent = `${idx + 1}.`;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'lb-name';
        nameSpan.textContent = row.name;

        const scoreSpan = document.createElement('span');
        scoreSpan.className = 'lb-score';
        scoreSpan.textContent = String(row.score);

        li.append(rankSpan, nameSpan, scoreSpan);
        frag.appendChild(li);
      });
      listEl.replaceChildren(frag);
    };

    buildRows(dailyListEl, board.daily);
    buildRows(allTimeListEl, board.allTime);
  };

  // --- Initialize Game Engine ---
  game = new DinoGame(canvas, audio, {
    initialTheme: currentTheme,
    initialVariant: currentVariant,
    startPrompt: getTranslation(currentLang).startPrompt,
    onStateChange(state, data) {
      stage.dataset.state = state;
      if (state === 'playing') {
        if (claimBannerEl) claimBannerEl.hidden = true;
        announce('Game started.');
      } else if (state === 'gameover') {
        const res = recordRealScore(data.score);
        renderLeaderboards();
        if (res.placed && currentPlayer === 'Guest') {
          const banner = ensureClaimBanner();
          if (banner && claimTitleEl && claimInputEl) {
            claimTitleEl.textContent = `New top score: ${data.score}! Enter your name:`;
            claimInputEl.value = '';
            banner.hidden = false;
          }
        }
        announce(`Game over. Score ${data.score}. High score ${data.highScore}.`);
      }
    },
    onScoreMilestone(score) {
      announce(`Reached ${score} points.`);
    },
  });

  window.__dinoGame = game;

  // --- Player nickname / Guest pill ---
  const syncPlayerUI = () => {
    if (playerLabel) playerLabel.textContent = currentPlayer;
    if (playerBtn) {
      playerBtn.setAttribute('aria-label', `Player name: ${currentPlayer}. Click to change.`);
      playerBtn.title = `Player: ${currentPlayer} (click to edit)`;
    }
  };
  syncPlayerUI();

  function openPlayerPopover() {
    if (!playerPopover || !playerBtn || !playerInput) return;
    closeLangMenu();
    closeSharePopover();
    playerPopover.hidden = false;
    playerBtn.setAttribute('aria-expanded', 'true');
    playerInput.value = (currentPlayer === 'Guest' || currentPlayer === 'Anonym') ? '' : currentPlayer;
    playerInput.focus();
    playerInput.select();
  }

  if (playerBtn && playerPopover) {
    playerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (playerPopover.hidden) openPlayerPopover();
      else closePlayerPopover();
    });
    playerPopover.addEventListener('click', (e) => e.stopPropagation());
    playerPopover.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closePlayerPopover();
        playerBtn.focus();
      }
    });
  }

  // --- Share to Friends helper (Web Share API + clean desktop popover) ---
  function getSharePayload() {
    const t = getTranslation(currentLang);
    const gameName = (t.gameNames && t.gameNames[currentVariant]) || 'Rex Runner';
    const best = loadLocalBest(currentVariant);
    const scoreNow = game ? Math.max(game.score || 0, best) : best;
    const text = scoreNow > 0
      ? (t.shareScoreText || 'I scored {score} in {game}! Can you beat my high score?')
          .replace('{score}', String(scoreNow))
          .replace('{game}', gameName)
      : (t.shareText || 'Play {game} free online — crisp retro sound, dark mode & zero ads!')
          .replace('{game}', gameName);
    let url = window.location.href;
    try {
      const u = new URL(window.location.href);
      u.hash = '';
      url = u.toString();
    } catch {
      // Keep raw location.href
    }
    return { title: document.title, text, url };
  }

  function updateShareLinks() {
    if (!sharePopover) return;
    const { text, url } = getSharePayload();
    if (shareMsgEl) shareMsgEl.textContent = text;
    const fullMsg = `${text} ${url}`;
    const map = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(fullMsg)}`,
      x: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
    };
    sharePopover.querySelectorAll('[data-share-net]').forEach((a) => {
      const net = a.getAttribute('data-share-net');
      if (net && map[net]) a.setAttribute('href', map[net]);
    });
  }

  function openSharePopover() {
    if (!sharePopover || !shareBtn) return;
    closeLangMenu();
    closePlayerPopover();
    updateShareLinks();
    sharePopover.hidden = false;
    shareBtn.setAttribute('aria-expanded', 'true');
    if (shareCopyBtn) shareCopyBtn.focus();
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const payload = getSharePayload();
      // Prefer native OS share sheet on touch/mobile devices when available
      const preferNative =
        typeof navigator.share === 'function' &&
        (window.matchMedia?.('(pointer: coarse)').matches || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent));
      if (preferNative) {
        try {
          await navigator.share(payload);
          announce('Share menu opened.');
          shareBtn.blur();
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          // Fall through to inline share popover
        }
      }
      if (sharePopover) {
        if (sharePopover.hidden) openSharePopover();
        else closeSharePopover();
      }
    });
  }

  if (sharePopover) {
    sharePopover.addEventListener('click', (e) => e.stopPropagation());
    sharePopover.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeSharePopover();
        if (shareBtn) shareBtn.focus();
      }
    });
  }

  if (shareCloseBtn) {
    shareCloseBtn.addEventListener('click', () => {
      closeSharePopover();
      if (shareBtn) shareBtn.focus();
    });
  }

  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', async () => {
      const { text, url } = getSharePayload();
      const copyStr = `${text} ${url}`;
      const t = getTranslation(currentLang);
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(copyStr);
          ok = true;
        }
      } catch {
        ok = false;
      }
      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = copyStr;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          ta.remove();
        } catch {
          ok = false;
        }
      }
      if (ok) {
        if (shareCopyTimer) clearTimeout(shareCopyTimer);
        shareCopyBtn.textContent = t.shareCopied || 'Link copied!';
        announce(t.shareCopied || 'Link copied!');
        shareCopyTimer = setTimeout(() => {
          shareCopyTimer = null;
          shareCopyBtn.textContent = getTranslation(currentLang).shareCopy || 'Copy link';
        }, 1800);
      }
    });
  }

  document.addEventListener('click', () => {
    if (playerPopover && !playerPopover.hidden) closePlayerPopover();
    if (sharePopover && !sharePopover.hidden) closeSharePopover();
    if (langMenu && !langMenu.hidden) closeLangMenu();
    if (navMoreMenu && !navMoreMenu.hidden) closeNavMore();
  });

  if (playerForm && playerInput) {
    playerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = playerInput.value.trim().slice(0, 16);
      currentPlayer = val || 'Guest';
      writeStorage(PLAYER_KEY, currentPlayer === 'Guest' ? null : currentPlayer);
      if (lastRunEntryId && currentPlayer !== 'Guest') {
        updateEntryName(lastRunEntryId, currentPlayer);
      }
      if (claimBannerEl && currentPlayer !== 'Guest') {
        claimBannerEl.hidden = true;
      }
      syncPlayerUI();
      renderLeaderboards();
      closePlayerPopover();
      announce(`Player name set to ${currentPlayer}.`);
    });
  }

  if (playerReset) {
    playerReset.addEventListener('click', () => {
      currentPlayer = 'Guest';
      writeStorage(PLAYER_KEY, null);
      syncPlayerUI();
      renderLeaderboards();
      closePlayerPopover();
      announce('Reset player name to Guest.');
    });
  }

  // --- Mute / Sound toggle ---
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      audio.toggleMute();
      syncMuteUI();
      muteBtn.blur();
    });
  }

  // --- Zoom toggle (1x / 1.5x / 2x) ---
  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      const idx = ZOOM_LEVELS.indexOf(currentZoom);
      currentZoom = ZOOM_LEVELS[(idx + 1) % ZOOM_LEVELS.length];
      writeStorage(ZOOM_KEY, String(currentZoom));
      syncZoomUI();
      announce(`Zoom set to ${currentZoom}x.`);
      zoomBtn.blur();
    });
  }

  // --- Client-side Screenshot button ---
  if (shotBtn) {
    shotBtn.addEventListener('click', () => {
      try {
        const { dataUrl, score } = game.captureScreenshot(currentPlayer);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `dino-${currentVariant}-${score}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        announce(`Screenshot saved for score ${score}.`);
      } catch {
        announce('Unable to capture screenshot.');
      }
      shotBtn.blur();
    });
  }

  // --- Copy Embed Code button ---
  if (copyEmbedBtn && embedCodeEl) {
    copyEmbedBtn.addEventListener('click', async () => {
      const code = embedCodeEl.value || embedCodeEl.textContent || '';
      const t = getTranslation(currentLang);
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(code);
          ok = true;
        }
      } catch {
        ok = false;
      }
      if (!ok) {
        try {
          embedCodeEl.focus();
          embedCodeEl.select();
          ok = document.execCommand('copy');
        } catch {
          ok = false;
        }
      }
      if (ok) {
        if (copyTimer) clearTimeout(copyTimer);
        copyEmbedBtn.textContent = t.copiedEmbed;
        copyTimer = setTimeout(() => {
          copyTimer = null;
          copyEmbedBtn.textContent = getTranslation(currentLang).copyEmbed;
        }, 1600);
      }
    });
  }

  // --- Simulated live player counter ---
  if (liveCountEl) {
    let count = 780 + Math.floor(Math.random() * 90);
    liveCountEl.textContent = String(count);
    const tickCounter = () => {
      const delta = Math.floor(Math.random() * 13) - 6;
      count = Math.min(980, Math.max(650, count + delta));
      liveCountEl.textContent = String(count);
      setTimeout(tickCounter, 3500 + Math.floor(Math.random() * 3500));
    };
    setTimeout(tickCounter, 4000);
  }

  // --- Theme toggle ---
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const syncThemeUI = (theme) => {
    currentTheme = isForcedBlack ? 'dark' : theme;
    document.documentElement.dataset.theme = currentTheme;
    const isDark = currentTheme === 'dark';
    const t = getTranslation(currentLang);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isForcedBlack ? '#000000' : isDark ? '#18191c' : '#f7f7f7');
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(isDark));
      const label = isDark ? t.themeToLight : t.themeToDark;
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
    if (game) game.setTheme(currentTheme);
  };
  syncThemeUI(currentTheme);

  if (themeBtn && !isForcedBlack) {
    themeBtn.addEventListener('click', () => {
      const next = currentTheme === 'dark' ? 'light' : 'dark';
      writeStorage(THEME_KEY, next);
      syncThemeUI(next);
      themeBtn.blur();
    });
  }

  // --- Fullscreen ---
  const getFullscreenEl = () =>
    document.fullscreenElement || document.webkitFullscreenElement || null;

  const syncFullscreenUI = () => {
    const active = Boolean(getFullscreenEl());
    const t = getTranslation(currentLang);
    stage.dataset.fullscreen = active ? 'true' : 'false';
    if (fsBtn) {
      fsBtn.setAttribute('aria-pressed', String(active));
      const label = active ? t.fsExit : t.fsEnter;
      fsBtn.setAttribute('aria-label', label);
      fsBtn.title = active ? `${label} (Esc)` : label;
    }
  };

  if (document.fullscreenEnabled === false && document.webkitFullscreenEnabled === false) {
    if (fsBtn) fsBtn.hidden = true;
  } else {
    if (fsBtn) {
      fsBtn.addEventListener('click', async () => {
        try {
          if (getFullscreenEl()) {
            await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
          } else {
            await (stage.requestFullscreen?.() || stage.webkitRequestFullscreen?.());
          }
        } catch {
          // Ignore denied fullscreen requests
        }
        fsBtn.blur();
      });
    }
    if (fsExitBtn) {
      fsExitBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        try {
          if (getFullscreenEl()) {
            await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
          }
        } catch {
          // Ignore exit errors
        }
        fsExitBtn.blur();
      });
    }
    const onFsChange = () => {
      syncFullscreenUI();
      requestAnimationFrame(() => game.resize());
      setTimeout(() => game.resize(), 180);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
  }

  // --- Keyboard Controls ---
  const isInteractiveEl = (el) => {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toLowerCase();
    return ['input', 'textarea', 'select', 'summary', 'button', 'a'].includes(tag);
  };

  const isTypingField = (el) => {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select';
  };

  const activeKeys = new Set();

  window.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const code = e.code;
      const focused = document.activeElement;
      if (isTypingField(focused)) return;
      if (langMenu && !langMenu.hidden && langMenu.contains(focused)) return;

      if (code === 'KeyM' && !isInteractiveEl(focused)) {
        audio.toggleMute();
        syncMuteUI();
        return;
      }

      const isJump = code === 'Space' || code === 'ArrowUp' || code === 'KeyW';
      const isDuck = code === 'ArrowDown' || code === 'KeyS';

      if (isJump || isDuck) {
        if (isInteractiveEl(focused) && code === 'Space') {
          if (game.state === 'playing') focused.blur();
          else return;
        }
        e.preventDefault();
      }

      if (activeKeys.has(code)) return;
      activeKeys.add(code);

      if (isJump) game.handleJumpStart();
      else if (isDuck) game.handleDuck(true);
    },
    { passive: false }
  );

  window.addEventListener('keyup', (e) => {
    const code = e.code;
    activeKeys.delete(code);
    if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') game.handleJumpEnd();
    else if (code === 'ArrowDown' || code === 'KeyS') game.handleDuck(false);
  });

  window.addEventListener('blur', () => {
    activeKeys.clear();
    game.handleJumpEnd();
    game.handleDuck(false);
  });

  // --- Touch & Pointer ---
  let touchStartY = null;
  let swipeDucking = false;
  const isStageButton = (target) =>
    Boolean(target && typeof target.closest === 'function' && target.closest('button'));

  stage.addEventListener('pointerdown', (e) => {
    if (isStageButton(e.target)) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    game.handleCanvasPointerDown();
  });

  stage.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') return;
    game.handleJumpEnd();
  });

  stage.addEventListener(
    'touchstart',
    (e) => {
      if (isStageButton(e.target)) return;
      if (e.touches.length !== 1) return;
      e.preventDefault();
      touchStartY = e.touches[0].clientY;
      swipeDucking = false;
      game.handleCanvasPointerDown();
    },
    { passive: false }
  );

  stage.addEventListener(
    'touchmove',
    (e) => {
      if (getFullscreenEl()) e.preventDefault();
      if (touchStartY === null || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - touchStartY;
      if (dy > 22 && !swipeDucking) {
        swipeDucking = true;
        game.handleJumpEnd();
        game.handleDuck(true);
      } else if (dy < 6 && swipeDucking) {
        swipeDucking = false;
        game.handleDuck(false);
      }
    },
    { passive: false }
  );

  const endTouch = () => {
    touchStartY = null;
    if (swipeDucking) {
      swipeDucking = false;
      game.handleDuck(false);
    }
    game.handleJumpEnd();
  };
  stage.addEventListener('touchend', endTouch, { passive: true });
  stage.addEventListener('touchcancel', endTouch, { passive: true });

  if (duckBtn) {
    const startDuck = (e) => {
      e.preventDefault();
      e.stopPropagation();
      duckBtn.setAttribute('aria-pressed', 'true');
      game.handleDuck(true);
    };
    const stopDuck = (e) => {
      e.preventDefault();
      e.stopPropagation();
      duckBtn.setAttribute('aria-pressed', 'false');
      game.handleDuck(false);
    };
    duckBtn.addEventListener('pointerdown', startDuck);
    duckBtn.addEventListener('pointerup', stopDuck);
    duckBtn.addEventListener('pointercancel', stopDuck);
    duckBtn.addEventListener('pointerleave', stopDuck);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      game.setPaused(true);
      activeKeys.clear();
      game.handleDuck(false);
    } else {
      game.setPaused(false);
    }
  });

  renderLeaderboards();
  applyLanguage(currentLang, false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
