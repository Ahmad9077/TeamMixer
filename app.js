// Rules, state, saved progress and sound. Everything that draws is in stage.js.
const pools = [
  { id: "poolA", title: "جلاد التنانين", accent: "#7c2d12", logo: "assets/dragon-slayer.jpg", beast: "dragon-slayer", players: ["جراغ", "الملا", "طروق"] },
  { id: "poolB", title: "التنانين", accent: "#b3403a", logo: "assets/dragon-red.jpg", beast: "dragon-red", players: ["حميد", "البريجي", "بوحمد"] },
  { id: "poolC", title: "الأسود", accent: "#b45309", logo: "assets/lion-yellow.jpg", beast: "lion-yellow", players: ["عليوي", "الخلف", "الهلالي"] },
  { id: "poolD", title: "الذئاب", accent: "#1d4ed8", logo: "assets/wolf-blue.jpg", beast: "wolf-blue", players: ["حمود", "مويس", "قرطبة"] },
  { id: "poolE", title: "البطاريق", accent: "#111827", logo: "assets/penguin-black.jpg", beast: "penguin-black", players: ["هشوم"] },
];

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const categories = [
  { id: "travel", title: "سياحة وسفر", image: "assets/categories/travel.jpg" },
  { id: "geography", title: "جغرافيا", image: "assets/categories/geography.jpg" },
  { id: "countries-capitals", title: "دول و عواصم", image: "assets/categories/countries-capitals.jpg" },
  { id: "cars", title: "سيارات", image: "assets/categories/cars.jpg" },
  { id: "kuwait", title: "الكويت", image: "assets/categories/kuwait.jpg" },
  { id: "general-info", title: "معلومات عامة", image: "assets/categories/general-info.jpg" },
  { id: "sports", title: "رياضة", image: "assets/categories/sports.jpg" },
  { id: "foreign-word", title: "ولا كلمة فن أجنبي", image: "assets/categories/foreign-word.jpg" },
  { id: "location", title: "لوكيشن", image: "assets/categories/location.jpg" },
  { id: "riddles", title: "ألغاز", image: "assets/categories/riddles.jpg" },
  { id: "world-logos", title: "شعارات عالمية", image: "assets/categories/world-logos.jpg" },
  { id: "technology", title: "تكنولوجيا", image: "assets/categories/technology.jpg" },
  { id: "no-word", title: "ولا كلمة", image: "assets/categories/no-word.jpg" },
  { id: "kuwait-malls", title: "مجمعات الكويت", image: "assets/categories/kuwait-malls.jpg" },
  { id: "moving-letters", title: "حروف متحركة", image: "assets/categories/moving-letters.jpg" },
  { id: "letters", title: "حروف", image: "assets/categories/letters.jpg" },
];

// Category wheel limit groups: once a group reaches max, remaining members are excluded.
const categoryLimitGroups = [
  { ids: new Set(["travel", "geography", "countries-capitals"]), max: 2 },
  { ids: new Set(["no-word", "foreign-word"]), max: 1 },
];
const legacyCategoryIds = new Map([["history", "sports"]]);
const preloadedAssetUrls = new Set();

const STORAGE_KEY = "seenjeem_state_v1";
const ROSTER_VERSION = 3;
const SCREENS = ["setup", "randomize", "results", "categories"];
const defaultPlayers = pools.map((pool) => [...pool.players]);
const defaultDrawMessage = "جاهزين لقرعة جديدة";
const defaultCategoryMessage = "اختر 6 فئات للعبة";

const state = {
  activeScreen: "setup",
  poolQueues: [],
  groupStartCounts: [],
  currentPoolIndex: 0,
  assigned: [],
  teams: {
    one: [],
    two: [],
  },
  nextTeam: "one",
  bonusTeam: null,
  bonusRemaining: 0,
  spinning: false,
  rotation: 0,
  lastResult: null,
  drawReady: false,
  categoryQueue: [],
  selectedCategories: [],
  categorySpinning: false,
  categoryRotation: 0,
  categoryLastResult: defaultCategoryMessage,
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const htmlEscapes = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}

function preloadImage(url) {
  if (!url || preloadedAssetUrls.has(url)) return;
  preloadedAssetUrls.add(url);
  const image = new Image();
  image.src = url;
}

function preloadAssets() {
  pools.forEach((pool) => preloadImage(`assets/beasts/${pool.beast}-head.webp`));
  categories.forEach((category) => preloadImage(category.image));
  try {
    if (ADMIN_SOUND_SETTINGS.enabled) fetchSpinClips();
  } catch {
    /* sound must never break the game */
  }
}

function randomInt(maxExclusive) {
  if (maxExclusive <= 1) return 0;
  const buffer = new Uint32Array(1);
  const limit = Math.floor(4294967296 / maxExclusive) * maxExclusive;
  let value;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % maxExclusive;
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Audio is controlled only here. There is intentionally no user-facing sound
// switch in the prototype UI.
const ADMIN_SOUND_SETTINGS = Object.freeze({
  enabled: true,
  masterVolume: 0.5,
  playerSounds: Object.freeze({
    "البريجي": "assets/sounds/player-breiji.mp3",
    "حميد": "assets/sounds/player-hameed.mp3?v=hameed-3",
    "الملا": "assets/sounds/player-almulla.mp3",
    "حمود": "assets/sounds/player-hamoud.mp3",
    "عليوي": "assets/sounds/player-alewi.mp3",
    "بوحمد": "assets/sounds/player-buhamad.mp3",
    "الخلف": "assets/sounds/player-alkhalaf.mp3",
    "قرطبة": "assets/sounds/player-qurtuba.mp3",
    "مويس": "assets/sounds/player-mousa.mp3",
    "طروق": "assets/sounds/player-tarouq.mp3",
    "جراغ": "assets/sounds/player-jaragh.mp3",
    "هشوم": "assets/sounds/player-hashoum.mp3",
  }),
});

let audioCtx = null;
let masterGain = null;
let soundMeter = null;
let voiceEndsAt = 0;

// Spinning voice clips are intentionally disabled. Player spins use only
// the synthesized whoosh and wheel ticks.
const spinClips = [];

// Random post-selection voice clips are intentionally disabled. Players
// without a dedicated clip use only synthesized celebration sounds.
const celebrationClips = [];

// Per-player clips, keyed by player name. Clip files can be replaced in-place
// without changing this registry when the player-to-path mapping stays the same.
// When that player is chosen, their
// clip plays after the selection and no other voice clip plays for them —
// neither during their spin nor as their celebration.
const playerClips = Object.fromEntries(
  Object.entries(ADMIN_SOUND_SETTINGS.playerSounds).map(([player, url]) => [player, { url, data: null, buffer: null }])
);

let spinClipUsed = false;

function allVoiceClips() {
  return [...spinClips, ...celebrationClips, ...Object.values(playerClips)];
}

function fetchSpinClips() {
  allVoiceClips().forEach((clip) => {
    if (clip.data || clip.buffer) return;
    fetch(clip.url)
      .then((response) => (response.ok ? response.arrayBuffer() : null))
      .then((data) => {
        clip.data = data;
        decodeSpinClips();
      })
      .catch(() => {});
  });
}

function decodeSpinClips() {
  if (!audioCtx) return;
  allVoiceClips().forEach((clip) => {
    if (!clip.data || clip.buffer) return;
    const data = clip.data;
    clip.data = null;
    audioCtx.decodeAudioData(data).then(
      (buffer) => {
        clip.buffer = buffer;
      },
      () => {}
    );
  });
}

function audio() {
  if (!ADMIN_SOUND_SETTINGS.enabled) return null;
  try {
    if (audioCtx && audioCtx.state === "closed") audioCtx = null;
    if (!audioCtx) {
      // iPhone: play through the media channel, so the ring/silent switch does not mute the clips.
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = ADMIN_SOUND_SETTINGS.masterVolume;
      masterGain.connect(audioCtx.destination);
      soundMeter = audioCtx.createAnalyser();
      soundMeter.fftSize = 1024;
      masterGain.connect(soundMeter);
      decodeSpinClips();
    }
    // "interrupted" is what iPhone reports after a call or a lock screen.
    if (audioCtx.state !== "running") audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

function tone({ freq, endFreq = 0, type = "sine", start = 0, dur = 0.2, peak = 0.25, attack = 0.01 }) {
  const ctx = audio();
  if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst({ start = 0, dur = 0.15, peak = 0.2, filterFreq = 1800, filterEndFreq = 0 }) {
  const ctx = audio();
  if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur) + 1, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 0.9;
  filter.frequency.setValueAtTime(filterFreq, t0);
  if (filterEndFreq) filter.frequency.exponentialRampToValueAtTime(filterEndFreq, t0 + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  source.connect(filter).connect(gain).connect(masterGain);
  source.start(t0);
  source.stop(t0 + dur + 0.05);
}

function sfxTada() {
  [523, 659, 784, 1047].forEach((freq, index) => tone({ freq, type: "triangle", start: index * 0.09, dur: 0.2, peak: 0.26 }));
  tone({ freq: 1047, type: "triangle", start: 0.38, dur: 0.55, peak: 0.3 });
  tone({ freq: 1319, type: "sine", start: 0.38, dur: 0.55, peak: 0.12 });
}

function sfxPartyHorn() {
  [0, 0.3].forEach((start) => {
    tone({ freq: 392, endFreq: 360, type: "sawtooth", start, dur: 0.24, peak: 0.2 });
    tone({ freq: 784, endFreq: 700, type: "square", start, dur: 0.24, peak: 0.05 });
  });
  tone({ freq: 392, endFreq: 470, type: "sawtooth", start: 0.62, dur: 0.34, peak: 0.22 });
}

function sfxSlideWhistle() {
  tone({ freq: 320, endFreq: 1300, type: "sine", dur: 0.45, peak: 0.3 });
  tone({ freq: 1300, endFreq: 980, type: "sine", start: 0.46, dur: 0.2, peak: 0.22 });
}

function sfxBoing() {
  tone({ freq: 540, endFreq: 130, type: "triangle", dur: 0.34, peak: 0.32 });
  tone({ freq: 400, endFreq: 120, type: "triangle", start: 0.32, dur: 0.28, peak: 0.2 });
}

function sfxSparkle() {
  [523, 587, 659, 784, 880, 1047].forEach((freq, index) => {
    tone({ freq, type: "triangle", start: index * 0.07, dur: 0.16, peak: 0.22 });
    tone({ freq: freq * 2, type: "sine", start: index * 0.07 + 0.02, dur: 0.1, peak: 0.07 });
  });
}

function sfxApplause(start = 0, claps = 26) {
  for (let i = 0; i < claps; i += 1) {
    noiseBurst({ start: start + i * 0.05 + Math.random() * 0.03, dur: 0.04 + Math.random() * 0.05, peak: 0.08 + Math.random() * 0.1, filterFreq: 1200 + Math.random() * 2200 });
  }
}

const celebrationSfx = [sfxTada, sfxPartyHorn, sfxSlideWhistle, sfxBoing, sfxSparkle];

function playPlayerClip(player) {
  try {
    const clip = playerClips[player.name];
    if (!clip || !audio()) return false;
    return playVoiceClip(clip);
  } catch {
    return false;
  }
}

function playCelebration(allowClips = false) {
  try {
    if (!audio()) return;
    // Celebration voice clips only join the pool when this player's spin
    // did not already use a voice clip (no two mp3 sounds per player).
    // When eligible, the clips get a 50/50 chance against the whole
    // synthesized pool so they are heard regularly.
    const readyClips = allowClips && !spinClipUsed ? celebrationClips.filter((clip) => clip.buffer) : [];
    spinClipUsed = false;
    if (readyClips.length && randomInt(2) === 0) {
      playVoiceClip(readyClips[randomInt(readyClips.length)]);
    } else {
      celebrationSfx[randomInt(celebrationSfx.length)]();
    }
  } catch {
    /* sound must never break the game */
  }
}

function playGrandFinale() {
  try {
    if (!audio()) return;
    sfxSlideWhistle();
    sfxTada();
    sfxApplause(0.35, 34);
  } catch {
    /* sound must never break the game */
  }
}

function playVoiceClip(clip) {
  const ctx = audio();
  if (!ctx || !clip.buffer) return false;
  // Clips always play to their natural end, even after the wheel lands.
  const t0 = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = clip.buffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(0.9, t0 + 0.06);
  source.connect(gain).connect(masterGain);
  source.start(t0);
  voiceEndsAt = t0 + clip.buffer.duration;
  return true;
}

// What the speakers are playing right now, for the live voice line on screen.
function voiceIsPlaying() {
  return Boolean(audioCtx) && audioCtx.state === "running" && audioCtx.currentTime < voiceEndsAt;
}

function readSoundWave(target) {
  if (!soundMeter) return 0;
  soundMeter.getFloatTimeDomainData(target);
  let sum = 0;
  for (let i = 0; i < target.length; i += 1) sum += target[i] * target[i];
  return Math.min(1, Math.sqrt(sum / target.length) * 6);
}

// One motion for the eye and the ear: the wheel follows this curve and the
// ticks are timed from it. progress 0..1 covers the whole 4.5 second spin.
const SPIN_SECONDS = 4.5;
const SPIN_CURVE = (() => {
  const steps = 900;
  const sums = [0];
  for (let i = 1; i <= steps; i += 1) {
    const u = (i - 0.5) / steps;
    const speed = u < 0.09 ? Math.sin((u / 0.09) * (Math.PI / 2)) ** 1.5 : (1 - (u - 0.09) / 0.91) ** 1.5;
    sums.push(sums[i - 1] + speed);
  }
  return sums.map((value) => value / sums[steps]);
})();
const SPIN_SETTLE_AT = 0.945;
const SPIN_OVERSHOOT = 1.3;

function wheelTravel(progress, totalDeg) {
  if (progress <= 0) return 0;
  if (progress >= 1) return totalDeg;
  if (progress < SPIN_SETTLE_AT) {
    const f = (progress / SPIN_SETTLE_AT) * (SPIN_CURVE.length - 1);
    const i = Math.floor(f);
    return (totalDeg + SPIN_OVERSHOOT) * (SPIN_CURVE[i] + (SPIN_CURVE[i + 1] - SPIN_CURVE[i]) * (f - i));
  }
  const s = (progress - SPIN_SETTLE_AT) / (1 - SPIN_SETTLE_AT);
  return totalDeg + SPIN_OVERSHOOT * (1 - s) * (1 + 5 * s) * Math.exp(-5 * s);
}

function wheelProgressAt(angle, totalDeg) {
  let low = 0;
  let high = SPIN_SETTLE_AT;
  for (let i = 0; i < 22; i += 1) {
    const middle = (low + high) / 2;
    if (wheelTravel(middle, totalDeg) < angle) low = middle;
    else high = middle;
  }
  return high;
}

// firstTickDeg/tickDeg are the real pegs on the rim, so every tick is a peg passing the pointer.
function playSpinSounds(totalDeg, firstTickDeg, tickDeg, allowClips = false) {
  try {
    if (!audio()) return;
    if (allowClips) {
      const readyClips = spinClips.filter((clip) => clip.buffer);
      // Random pick between the voice clips and the synthesized ticks:
      // each ready clip and the tick sound get an equal slot.
      const slot = randomInt(readyClips.length + 1);
      if (slot < readyClips.length && playVoiceClip(readyClips[slot])) {
        spinClipUsed = true;
        return;
      }
    }
    noiseBurst({ start: 0, dur: 0.5, peak: 0.14, filterFreq: 500, filterEndFreq: 1600 });
    let last = -1;
    for (let angle = firstTickDeg; angle < totalDeg; angle += tickDeg) {
      const time = wheelProgressAt(angle, totalDeg) * SPIN_SECONDS;
      const gap = time - last;
      if (gap < 0.028) continue;
      last = time;
      // Faster ticks are softer, the last slow ones are the loudest.
      const weight = Math.min(1, 0.45 + gap * 3.4);
      tone({ freq: 1750 + Math.random() * 420, type: "square", start: time, dur: 0.026, peak: 0.1 * weight, attack: 0.002 });
      tone({ freq: 420, endFreq: 210, type: "triangle", start: time, dur: 0.05, peak: 0.13 * weight, attack: 0.002 });
    }
  } catch {
    /* sound must never break the game */
  }
}

function otherTeam(team) {
  return team === "one" ? "two" : "one";
}

function teamLabel(team) {
  return team === "one" ? "الفريق الأول" : "الفريق الثاني";
}

function poolLevel(poolId) {
  const index = pools.findIndex((pool) => pool.id === poolId);
  return index === -1 ? 0 : pools.length - index;
}

function teamLevelTotal(players) {
  return players.reduce((total, player) => total + poolLevel(player.poolId), 0);
}

function playerFromPool(pool, name) {
  return { name, pool: pool.title, accent: pool.accent, logo: pool.logo, poolId: pool.id };
}

function allPlayers() {
  return pools.flatMap((pool) => pool.players.map((name) => playerFromPool(pool, name)));
}

function remainingPlayers() {
  return state.poolQueues.flat();
}

function currentQueue() {
  return state.poolQueues[state.currentPoolIndex] || [];
}

function currentPool() {
  return pools[state.currentPoolIndex] || null;
}

function advanceToNextAvailablePool() {
  while (state.currentPoolIndex < state.poolQueues.length && state.poolQueues[state.currentPoolIndex].length === 0) {
    state.currentPoolIndex += 1;
  }
}

function applyFreshDrawState(message = defaultDrawMessage) {
  frozenWheelItems = null;
  stopSpinTimer("draw");
  state.poolQueues = pools.map((pool) => shuffle(pool.players.map((name) => playerFromPool(pool, name))));
  state.groupStartCounts = pools.map((pool) => pool.players.length);
  state.currentPoolIndex = 0;
  state.assigned = [];
  state.teams.one = [];
  state.teams.two = [];
  state.nextTeam = "one";
  state.bonusTeam = null;
  state.bonusRemaining = 0;
  state.spinning = false;
  state.rotation = 0;
  state.lastResult = message;
  state.drawReady = true;
  advanceToNextAvailablePool();
}

// Returns the saved text, so that undo also works where the browser blocks storage.
function saveState() {
  let text = null;
  try {
    const payload = {
      version: 1,
      rosterVersion: ROSTER_VERSION,
      players: Object.fromEntries(pools.map((pool) => [pool.id, [...pool.players]])),
      draw: {
        poolQueues: state.poolQueues.map((queue) => queue.map((player) => player.name)),
        groupStartCounts: [...state.groupStartCounts],
        currentPoolIndex: state.currentPoolIndex,
        assigned: state.assigned.map((player) => ({ name: player.name, poolId: player.poolId, team: player.team })),
        teams: {
          one: state.teams.one.map((player) => ({ name: player.name, poolId: player.poolId })),
          two: state.teams.two.map((player) => ({ name: player.name, poolId: player.poolId })),
        },
        nextTeam: state.nextTeam,
        bonusTeam: state.bonusTeam,
        bonusRemaining: state.bonusRemaining,
        lastResult: state.lastResult,
        drawReady: state.drawReady,
      },
      categories: {
        queueIds: state.categoryQueue.map((category) => category.id),
        selectedIds: state.selectedCategories.map((category) => category.id),
        lastResult: state.categoryLastResult,
      },
      activeScreen: state.activeScreen,
    };
    text = JSON.stringify(payload);
    localStorage.setItem(STORAGE_KEY, text);
  } catch {
    /* storage unavailable; the app keeps working in-memory */
  }
  return text;
}

function clearStoredState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

function loadState(text = null) {
  let raw = text;
  try {
    raw ||= localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
  if (!raw) return false;

  try {
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) return false;

    const needsRosterMigration = data.rosterVersion !== ROSTER_VERSION;
    if (!needsRosterMigration) {
      pools.forEach((pool) => {
        const names = data.players?.[pool.id];
        if (Array.isArray(names)) pool.players = names.filter((name) => typeof name === "string" && name.trim());
      });
    }

    const poolById = new Map(pools.map((pool) => [pool.id, pool]));
    const revivePlayer = (entry) => {
      if (!entry || typeof entry.name !== "string") return null;
      const pool = poolById.get(entry.poolId);
      return pool ? playerFromPool(pool, entry.name) : null;
    };

    const draw = data.draw || {};
    if (needsRosterMigration) {
      applyFreshDrawState("تم تحديث التصنيف، ابدأ القرعة");
    } else {
      state.poolQueues = pools.map((pool, index) => {
        const names = Array.isArray(draw.poolQueues?.[index]) ? draw.poolQueues[index] : [];
        return names.filter((name) => typeof name === "string").map((name) => playerFromPool(pool, name));
      });
      state.groupStartCounts = pools.map((pool) => pool.players.length);
      state.currentPoolIndex = Number.isInteger(draw.currentPoolIndex) ? draw.currentPoolIndex : 0;
      state.teams.one = (Array.isArray(draw.teams?.one) ? draw.teams.one : []).map(revivePlayer).filter(Boolean);
      state.teams.two = (Array.isArray(draw.teams?.two) ? draw.teams.two : []).map(revivePlayer).filter(Boolean);
      state.assigned = (Array.isArray(draw.assigned) ? draw.assigned : [])
        .map((entry) => {
          const player = revivePlayer(entry);
          return player && (entry.team === "one" || entry.team === "two") ? { ...player, team: entry.team } : null;
        })
        .filter(Boolean);
      state.nextTeam = draw.nextTeam === "two" ? "two" : "one";
      state.bonusTeam = draw.bonusTeam === "one" || draw.bonusTeam === "two" ? draw.bonusTeam : null;
      state.bonusRemaining = Number.isInteger(draw.bonusRemaining) && draw.bonusRemaining > 0 ? draw.bonusRemaining : 0;
      state.lastResult = typeof draw.lastResult === "string" ? draw.lastResult : defaultDrawMessage;
      state.drawReady = Boolean(draw.drawReady);
      state.spinning = false;
      state.rotation = 0;
    }

    const categoryById = new Map(categories.map((category) => [category.id, category]));
    const storedCategories = data.categories || {};
    const reviveCategories = (ids) =>
      [...new Set(ids.filter((id) => typeof id === "string").map((id) => legacyCategoryIds.get(id) || id))]
        .map((id) => categoryById.get(id))
        .filter(Boolean);
    state.categoryQueue = reviveCategories(Array.isArray(storedCategories.queueIds) ? storedCategories.queueIds : []);
    state.selectedCategories = reviveCategories(Array.isArray(storedCategories.selectedIds) ? storedCategories.selectedIds : []);
    const selectedCategoryIds = new Set(state.selectedCategories.map((category) => category.id));
    state.categoryQueue = state.categoryQueue.filter((category) => !selectedCategoryIds.has(category.id));
    state.categoryLastResult = typeof storedCategories.lastResult === "string" ? storedCategories.lastResult : defaultCategoryMessage;
    state.categorySpinning = false;
    state.categoryRotation = 0;

    state.activeScreen = needsRosterMigration ? "setup" : SCREENS.includes(data.activeScreen) ? data.activeScreen : "setup";
    advanceToNextAvailablePool();
    return true;
  } catch {
    return false;
  }
}

function resetDraw(message = defaultDrawMessage) {
  applyFreshDrawState(message);
  render();
}

function resetCategories(message = defaultCategoryMessage) {
  stopSpinTimer("category");
  state.categoryQueue = shuffle(categories);
  state.selectedCategories = [];
  state.categorySpinning = false;
  state.categoryRotation = 0;
  state.categoryLastResult = message;
  render();
}

function startOver() {
  clearStoredState();
  pools.forEach((pool, index) => {
    pool.players = [...defaultPlayers[index]];
  });
  stopSpinTimer("category");
  state.categoryQueue = shuffle(categories);
  state.selectedCategories = [];
  state.categorySpinning = false;
  state.categoryRotation = 0;
  state.categoryLastResult = defaultCategoryMessage;
  resetDraw(defaultDrawMessage);
  navigateTo("setup");
}

function navigateTo(screen) {
  showScreen(screen);
  window.scrollTo({ top: 0, behavior: "auto" });
}

function addPlayer(poolId) {
  const input = $(`#input-${poolId}`);
  const value = input.value.trim();
  if (!value) return;
  const pool = pools.find((item) => item.id === poolId);
  pool.players.push(value);
  input.value = "";
  resetDraw("تمت إضافة اللاعب، ابدأ القرعة من جديد");
}

function removePlayer(poolId, index) {
  const pool = pools.find((item) => item.id === poolId);
  pool.players.splice(index, 1);
  resetDraw("تم حذف اللاعب، ابدأ القرعة من جديد");
}

// After a spin lands, the wheel keeps showing the segments it landed on
// (including the selected player) until the next spin starts.
let frozenWheelItems = null;

function wheelItems() {
  if (frozenWheelItems) return frozenWheelItems;
  return currentQueue().map((player) => ({ ...player, label: player.name }));
}

function categoryWheelItems() {
  const queue = availableCategoryQueue();
  if (queue.length) return queue;
  return categories.slice(0, 6);
}

function selectedCategoryLimitCount(limitGroup) {
  return state.selectedCategories.filter((category) => limitGroup.ids.has(category.id)).length;
}

function availableCategoryQueue() {
  return state.categoryQueue.filter((category) =>
    categoryLimitGroups.every((limitGroup) => selectedCategoryLimitCount(limitGroup) < limitGroup.max || !limitGroup.ids.has(category.id))
  );
}

function uprightWheelLabelRotation(angle) {
  let rotation = ((angle + 90 + 180) % 360) - 180;
  if (rotation > 90) rotation -= 180;
  if (rotation < -90) rotation += 180;
  return rotation;
}

function nextAssignedTeam() {
  return state.bonusRemaining > 0 ? state.bonusTeam : state.nextTeam;
}

function balancedTeam(preferredTeam) {
  const other = otherTeam(preferredTeam);
  const preferredCount = state.teams[preferredTeam].length;
  const otherCount = state.teams[other].length;
  return preferredCount + 1 - otherCount >= 2 ? other : preferredTeam;
}

function completeCurrentGroupIfNeeded() {
  const finishedPoolIndex = state.currentPoolIndex;
  if (currentQueue().length > 0) return;

  const wasOdd = state.groupStartCounts[finishedPoolIndex] % 2 === 1;
  const hasNextGroup = state.poolQueues.slice(finishedPoolIndex + 1).some((queue) => queue.length > 0);
  if (wasOdd && hasNextGroup) {
    state.bonusTeam = balancedTeam(state.nextTeam);
    state.bonusRemaining = 2;
    state.lastResult += ` ${teamLabel(state.bonusTeam)} ياخذ أول اختيارين من المجموعة الجاية.`;
  }

  state.currentPoolIndex += 1;
  advanceToNextAvailablePool();
}

// Read-only look ahead: which team gets the next picks if the draw goes on.
// Team choice never depends on the name, so the same rules can be replayed on counts.
function upcomingTeams(limit) {
  const counts = { one: state.teams.one.length, two: state.teams.two.length };
  const sizes = state.poolQueues.map((queue) => queue.length);
  const guard = (team) => (counts[team] + 1 - counts[otherTeam(team)] >= 2 ? otherTeam(team) : team);
  let { nextTeam, bonusTeam, bonusRemaining, currentPoolIndex: index } = state;
  const result = [];
  while (result.length < limit) {
    while (index < sizes.length && sizes[index] === 0) index += 1;
    if (index >= sizes.length) break;
    const team = guard(bonusRemaining > 0 ? bonusTeam : nextTeam);
    counts[team] += 1;
    sizes[index] -= 1;
    result.push(team);
    if (bonusRemaining > 0) {
      bonusRemaining -= 1;
      if (bonusRemaining === 0) nextTeam = otherTeam(team);
    } else {
      nextTeam = otherTeam(team);
    }
    if (sizes[index] === 0) {
      if (state.groupStartCounts[index] % 2 === 1 && sizes.slice(index + 1).some((size) => size > 0)) {
        bonusTeam = guard(nextTeam);
        bonusRemaining = 2;
      }
      index += 1;
    }
  }
  return result;
}

const spinTimers = { draw: 0, category: 0 };

function stopSpinTimer(kind) {
  window.clearTimeout(spinTimers[kind]);
  spinTimers[kind] = 0;
}

function assignSelectedPlayer(selectedIndex) {
  const queue = currentQueue();
  frozenWheelItems = wheelItems();
  const [assigned] = queue.splice(selectedIndex, 1);
  const preferredTeam = nextAssignedTeam();
  const team = balancedTeam(preferredTeam);
  state.teams[team].push(assigned);
  state.assigned.push({ ...assigned, team });

  if (state.bonusRemaining > 0) {
    state.bonusRemaining -= 1;
    if (state.bonusRemaining === 0) {
      state.nextTeam = otherTeam(team);
      state.bonusTeam = null;
    }
  } else {
    state.nextTeam = otherTeam(team);
  }

  state.spinning = false;
  state.lastResult = `${assigned.name} انضم إلى ${teamLabel(team)}`;
  completeCurrentGroupIfNeeded();
  const finished = !remainingPlayers().length;
  if (finished) {
    if (playPlayerClip(assigned)) {
      try {
        sfxApplause(0.3, 30);
      } catch {
        /* sound must never break the game */
      }
    } else {
      playGrandFinale();
    }
  } else if (playerClips[assigned.name]) {
    // Dedicated player clip; if it is not ready yet, fall back to the
    // synthesized celebrations only (no other voice clip for this player).
    if (!playPlayerClip(assigned)) playCelebration(false);
  } else {
    playCelebration(true);
  }
  // The stage shows the name, sends it to its team and, after the last one, opens the results.
  stagePlayerLanded({ player: assigned, team, index: selectedIndex, finished });
  render();
}

function spin() {
  if (state.spinning) return;
  spinClipUsed = false;
  frozenWheelItems = null;
  if (!state.drawReady) resetDraw("بدأت القرعة");
  advanceToNextAvailablePool();

  const queue = currentQueue();
  if (!queue.length) {
    state.lastResult = allPlayers().length ? "توزع كل اللاعبين" : "ضيف اللاعبين قبل ما تسحب";
    render();
    navigateTo(allPlayers().length ? "results" : "setup");
    return;
  }

  const selectedIndex = randomInt(queue.length);
  const selected = queue[selectedIndex];
  const segmentSize = 360 / queue.length;
  const segmentCenter = selectedIndex * segmentSize + segmentSize / 2;
  const desiredPointerAngle = 360 - segmentCenter;
  const currentNormalized = ((state.rotation % 360) + 360) % 360;
  const extraTurns = 4 + randomInt(3);
  const delta = extraTurns * 360 + ((desiredPointerAngle - currentNormalized + 360) % 360);

  state.spinning = true;
  state.rotation += delta;
  state.lastResult = `نسحب اسم من ${currentPool().title}...`;
  const pegs = stagePlayerSpin({ from: currentNormalized, delta, count: queue.length });
  playSpinSounds(delta, pegs.first, pegs.step, !playerClips[selected.name]);
  render();

  spinTimers.draw = window.setTimeout(() => {
    assignSelectedPlayer(selectedIndex);
  }, 4550);
}

function assignCategory(selectedIndex) {
  const category = availableCategoryQueue()[selectedIndex];
  if (!category) {
    state.categorySpinning = false;
    state.categoryLastResult = "ما فيه فئة متاحة حسب القوانين";
    render();
    return;
  }

  state.categoryQueue = state.categoryQueue.filter((item) => item.id !== category.id);
  state.selectedCategories.push(category);
  state.categorySpinning = false;
  state.categoryLastResult = state.selectedCategories.length === 6 ? "تم اختيار كل الفئات الست" : `تم اختيار ${category.title}`;
  if (state.selectedCategories.length === 6) {
    playGrandFinale();
  } else {
    playCelebration();
  }
  stageCategoryLanded({ category, index: selectedIndex });
  render();
}

function spinCategory() {
  if (state.categorySpinning || state.selectedCategories.length >= 6) return;
  if (!state.categoryQueue.length) resetCategories();

  const queue = availableCategoryQueue();
  if (!queue.length) {
    state.categoryLastResult = "ما فيه فئة متاحة حسب القوانين";
    render();
    return;
  }

  const selectedIndex = randomInt(queue.length);
  const segmentSize = 360 / queue.length;
  const segmentCenter = selectedIndex * segmentSize + segmentSize / 2;
  const desiredPointerAngle = 360 - segmentCenter;
  const currentNormalized = ((state.categoryRotation % 360) + 360) % 360;
  const extraTurns = 4 + randomInt(3);
  const delta = extraTurns * 360 + ((desiredPointerAngle - currentNormalized + 360) % 360);

  state.categorySpinning = true;
  state.categoryRotation += delta;
  state.categoryLastResult = "نسحب فئة...";
  const pegs = stageCategorySpin({ from: currentNormalized, delta, count: queue.length });
  playSpinSounds(delta, pegs.first, pegs.step);
  render();

  spinTimers.category = window.setTimeout(() => {
    assignCategory(selectedIndex);
  }, 4550);
}
