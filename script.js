/**
 * VITA: 55 испытаний
 * Интерактивный стенд испытаний манекена (краш-тест).
 * - 55 инструментов
 * - вид спереди, удары по манекену
 * - эффекты: красная охлаждающая жидкость (coolant) + искры
 * - шкала прочности, журнал, сброс
 */

(() => {
  'use strict';

  // --------------------------------------------------
  // DATA: 55 инструментов
  // --------------------------------------------------
  const TOOLS = [
    // Ударные (melee) - 12
    { id: 1,  name: 'Кулак',              icon: '👊',  cat: 'melee',  catName: 'Ударное',  dmg: 2,  power: 0.6, type: 'blunt' },
    { id: 2,  name: 'Палка',              icon: '🥢',  cat: 'melee',  catName: 'Ударное',  dmg: 4,  power: 0.8, type: 'blunt' },
    { id: 3,  name: 'Бита',               icon: '🏏',  cat: 'melee',  catName: 'Ударное',  dmg: 6,  power: 1.0, type: 'blunt' },
    { id: 4,  name: 'Молоток',            icon: '🔨',  cat: 'melee',  catName: 'Ударное',  dmg: 7,  power: 1.05, type: 'blunt' },
    { id: 5,  name: 'Гаечный ключ',       icon: '🔧',  cat: 'melee',  catName: 'Ударное',  dmg: 6,  power: 1.0, type: 'blunt' },
    { id: 6,  name: 'Монтировка',         icon: '🪛',  cat: 'melee',  catName: 'Ударное',  dmg: 8,  power: 1.15, type: 'blunt' },
    { id: 7,  name: 'Кувалда',            icon: '⚒️',  cat: 'melee',  catName: 'Ударное',  dmg: 12, power: 1.5, type: 'heavy' },
    { id: 8,  name: 'Труба',              icon: '🧱',  cat: 'melee',  catName: 'Ударное',  dmg: 7,  power: 1.1, type: 'blunt' },
    { id: 9,  name: 'Сковорода',          icon: '🍳',  cat: 'melee',  catName: 'Ударное',  dmg: 5,  power: 0.9, type: 'blunt' },
    { id: 10, name: 'Кирка',              icon: '⛏️',  cat: 'melee',  catName: 'Ударное',  dmg: 10, power: 1.3, type: 'sharp' },
    { id: 11, name: 'Цепь',               icon: '⛓️',  cat: 'melee',  catName: 'Ударное',  dmg: 7,  power: 1.05, type: 'blunt' },
    { id: 12, name: 'Полицейская дубинка',icon: '🪵',  cat: 'melee',  catName: 'Ударное',  dmg: 6,  power: 1.0, type: 'blunt' },

    // Режущие / колющие (sharp) - 10
    { id: 13, name: 'Нож',                icon: '🔪',  cat: 'sharp',  catName: 'Режущее',  dmg: 6,  power: 0.9, type: 'sharp' },
    { id: 14, name: 'Топор',              icon: '🪓',  cat: 'sharp',  catName: 'Режущее',  dmg: 11, power: 1.35, type: 'sharp' },
    { id: 15, name: 'Мачете',             icon: '🗡️',  cat: 'sharp',  catName: 'Режущее',  dmg: 9,  power: 1.15, type: 'sharp' },
    { id: 16, name: 'Катана',             icon: '⚔️',  cat: 'sharp',  catName: 'Режущее',  dmg: 12, power: 1.4, type: 'sharp' },
    { id: 17, name: 'Копьё',              icon: '🔱',  cat: 'sharp',  catName: 'Режущее',  dmg: 10, power: 1.25, type: 'sharp' },
    { id: 18, name: 'Стамеска',           icon: '🪚',  cat: 'sharp',  catName: 'Режущее',  dmg: 5,  power: 0.85, type: 'sharp' },
    { id: 19, name: 'Коса',               icon: '⚔️',  cat: 'sharp',  catName: 'Режущее',  dmg: 10, power: 1.25, type: 'sharp' },
    { id: 20, name: 'Ледоруб',            icon: '⛏️',  cat: 'sharp',  catName: 'Режущее',  dmg: 9,  power: 1.2, type: 'sharp' },
    { id: 21, name: 'Кукри',              icon: '🔪',  cat: 'sharp',  catName: 'Режущее',  dmg: 10, power: 1.25, type: 'sharp' },
    { id: 22, name: 'Гвоздодёр',          icon: '🔧',  cat: 'sharp',  catName: 'Режущее',  dmg: 7,  power: 1.0, type: 'sharp' },

    // Силовые / инструменты (power) - 12
    { id: 23, name: 'Дрель',              icon: '🛠️',  cat: 'power',  catName: 'Силовое',  dmg: 8,  power: 1.1, type: 'power' },
    { id: 24, name: 'Перфоратор',         icon: '🔩',  cat: 'power',  catName: 'Силовое',  dmg: 12, power: 1.4, type: 'power' },
    { id: 25, name: 'Болгарка',           icon: '💿',  cat: 'power',  catName: 'Силовое',  dmg: 13, power: 1.45, type: 'power' },
    { id: 26, name: 'Циркулярная пила',   icon: '🪚',  cat: 'power',  catName: 'Силовое',  dmg: 14, power: 1.5, type: 'power' },
    { id: 27, name: 'Электролобзик',      icon: '🪚',  cat: 'power',  catName: 'Силовое',  dmg: 9,  power: 1.15, type: 'power' },
    { id: 28, name: 'Отбойный молоток',   icon: '🔨',  cat: 'power',  catName: 'Силовое',  dmg: 16, power: 1.7, type: 'heavy' },
    { id: 29, name: 'Гвоздезабиватель',   icon: '📌',  cat: 'power',  catName: 'Силовое',  dmg: 11, power: 1.3, type: 'power' },
    { id: 30, name: 'Сварочный аппарат',  icon: '🔥',  cat: 'power',  catName: 'Силовое',  dmg: 10, power: 1.2, type: 'energy' },
    { id: 31, name: 'Гайковёрт',          icon: '🔧',  cat: 'power',  catName: 'Силовое',  dmg: 8,  power: 1.1, type: 'power' },
    { id: 32, name: 'Бензопила',          icon: '🪚',  cat: 'power',  catName: 'Силовое',  dmg: 17, power: 1.75, type: 'power' },
    { id: 33, name: 'Кусторез',           icon: '✂️',  cat: 'power',  catName: 'Силовое',  dmg: 9,  power: 1.15, type: 'sharp' },
    { id: 34, name: 'Пневмозубило',       icon: '🔩',  cat: 'power',  catName: 'Силовое',  dmg: 13, power: 1.45, type: 'power' },

    // Энергетическое (energy) - 11
    { id: 35, name: 'Электрошокер',       icon: '⚡',  cat: 'energy', catName: 'Энергия',  dmg: 8,  power: 1.1, type: 'energy' },
    { id: 36, name: 'Тазер',              icon: '⚡',  cat: 'energy', catName: 'Энергия',  dmg: 10, power: 1.2, type: 'energy' },
    { id: 37, name: 'Лазерный резак',     icon: '🔴',  cat: 'energy', catName: 'Энергия',  dmg: 14, power: 1.5, type: 'energy' },
    { id: 38, name: 'Плазменная горелка', icon: '🔵',  cat: 'energy', catName: 'Энергия',  dmg: 16, power: 1.65, type: 'energy' },
    { id: 39, name: 'Импульсная пушка',   icon: '🔷',  cat: 'energy', catName: 'Энергия',  dmg: 15, power: 1.55, type: 'energy' },
    { id: 40, name: 'Катушка Теслы',      icon: '🌩️',  cat: 'energy', catName: 'Энергия',  dmg: 13, power: 1.45, type: 'energy' },
    { id: 41, name: 'Звуковой излучатель',icon: '📢',  cat: 'energy', catName: 'Энергия',  dmg: 9,  power: 1.15, type: 'energy' },
    { id: 42, name: 'Микроволновый луч',  icon: '📡',  cat: 'energy', catName: 'Энергия',  dmg: 12, power: 1.35, type: 'energy' },
    { id: 43, name: 'Крио-бластер',       icon: '❄️',  cat: 'energy', catName: 'Энергия',  dmg: 11, power: 1.25, type: 'energy' },
    { id: 44, name: 'ЭМИ-заряд',          icon: '💠',  cat: 'energy', catName: 'Энергия',  dmg: 13, power: 1.4, type: 'energy' },
    { id: 45, name: 'Ионный резак',       icon: '🟦',  cat: 'energy', catName: 'Энергия',  dmg: 15, power: 1.55, type: 'energy' },

    // Тяжёлое / баллистика (heavy) - 10
    { id: 46, name: 'Пневматическая пушка',icon:'💨', cat: 'heavy',  catName: 'Тяжёлое',  dmg: 10, power: 1.25, type: 'heavy' },
    { id: 47, name: 'Гарпун',             icon: '🎯',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 12, power: 1.4, type: 'sharp' },
    { id: 48, name: 'Арбалет',            icon: '🏹',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 11, power: 1.3, type: 'sharp' },
    { id: 49, name: 'Дробовик',           icon: '🔫',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 18, power: 1.8, type: 'heavy' },
    { id: 50, name: 'Гранатомёт',         icon: '🚀',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 22, power: 2.0, type: 'blast' },
    { id: 51, name: 'Взрывной заряд',     icon: '💣',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 24, power: 2.1, type: 'blast' },
    { id: 52, name: 'Рельсотрон',         icon: '🧲',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 20, power: 1.9, type: 'energy' },
    { id: 53, name: 'Гидравлический пресс',icon:'🗜️', cat: 'heavy',  catName: 'Тяжёлое',  dmg: 25, power: 2.2, type: 'heavy' },
    { id: 54, name: 'Таранный молот',     icon: '🔨',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 20, power: 1.9, type: 'heavy' },
    { id: 55, name: 'Прототип X-55',      icon: '☢️',  cat: 'heavy',  catName: 'Тяжёлое',  dmg: 30, power: 2.4, type: 'blast' },
  ];

  // --------------------------------------------------
  // STATE
  // --------------------------------------------------
  const MAX_DURABILITY = 100;
  const state = {
    durability: MAX_DURABILITY,
    hits: 0,
    totalDamage: 0,
    selectedToolId: 3, // бита по умолчанию
    filter: 'all',
    broken: false,
    soundOn: true,
  };

  // Movement / recoil state
  // baseX/baseY is Vita's "standing spot" on the arena floor: each hit knocks
  // her to a new spot (stagger step across the map), while offsetX/offsetY/rot
  // wiggle around it and spring back with a visible sway.
  const motion = {
    offsetX: 0,
    offsetY: 0,
    rot: 0,
    velX: 0,
    velY: 0,
    velRot: 0,
    baseX: 0,
    baseY: 0,
    raf: null,
    lastTime: 0,
    idleTime: 0,
  };

  // Limb springs (degrees / offsets)
  const limbs = {
    head:  { a: 0, v: 0 },
    neck:  { a: 0, v: 0 },
    armL:  { a: 0, v: 0 },
    armR:  { a: 0, v: 0 },
    legL:  { a: 0, v: 0 },
    legR:  { a: 0, v: 0 },
    torso: { a: 0, v: 0 },
  };

  // Speech timing
  let speechTimer = null;

  // --------------------------------------------------
  // DOM
  // --------------------------------------------------
  const toolListEl = document.getElementById('toolList');
  const toolCountEl = document.getElementById('toolCount');
  const filtersEl = document.getElementById('filters');
  const categoryTagEl = document.getElementById('categoryTag');

  const durabilityFillEl = document.getElementById('durabilityFill');
  const durabilityValueEl = document.getElementById('durabilityValue');
  const hitsValueEl = document.getElementById('hitsValue');
  const damageValueEl = document.getElementById('damageValue');
  const currentToolValueEl = document.getElementById('currentToolValue');

  const dummyEl = document.getElementById('dummy');
  const dummyWrapEl = document.getElementById('dummyWrap');
  const dummyShadowEl = document.getElementById('dummyGroundShadow');
  const stageViewportEl = document.getElementById('stageViewport');
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  const hitMarkerEl = document.getElementById('hitMarker');

  const statusPillEl = document.getElementById('statusPill');
  const statusTextEl = document.getElementById('statusText');
  const logLineEl = document.getElementById('logLine');

  const selectedToolIconEl = document.getElementById('selectedToolIcon');
  const selectedToolNameEl = document.getElementById('selectedToolName');
  const selectedToolDmgEl = document.getElementById('selectedToolDmg');

  const resetBtn = document.getElementById('resetBtn');
  const resetBtn2 = document.getElementById('resetBtn2');
  const brokenSummaryEl = document.getElementById('brokenSummary');
  const damageMarksEl = document.getElementById('damageMarks');

  const soundBtn = document.getElementById('soundBtn');
  const soundBtnText = document.getElementById('soundBtnText');
  const speechBubbleEl = document.getElementById('speechBubble');
  const speechTextEl = document.getElementById('speechText');

  // Face photo (user photo instead of dummy face)
  const faceBtn = document.getElementById('faceBtn');
  const faceBtnText = document.getElementById('faceBtnText');
  const faceClearBtn = document.getElementById('faceClearBtn');
  const faceInput = document.getElementById('faceInput');
  const facePhotoEl = document.getElementById('facePhoto');
  const facePhotoGroupEl = document.getElementById('facePhotoGroup');
  const faceDefaultEl = document.getElementById('faceDefault');

  // Photo crop modal
  const cropModal = document.getElementById('cropModal');
  const cropCanvas = document.getElementById('cropCanvas');
  const cropCtx = cropCanvas ? cropCanvas.getContext('2d') : null;
  const cropZoom = document.getElementById('cropZoom');
  const cropApplyBtn = document.getElementById('cropApplyBtn');
  const cropCancelBtn = document.getElementById('cropCancelBtn');

  // Dummy movable parts
  const dummyRoot = document.getElementById('dummyRoot');
  const partHead = document.getElementById('part-head');
  const partNeck = document.getElementById('part-neck');
  const partLeftArm = document.getElementById('part-left-arm');
  const partRightArm = document.getElementById('part-right-arm');
  const partLeftLeg = document.getElementById('part-left-leg');
  const partRightLeg = document.getElementById('part-right-leg');
  const partTorso = document.getElementById('part-torso');
  const partPelvis = document.getElementById('part-pelvis');

  // --------------------------------------------------
  // LIMB DAMAGE (dismemberment)
  // Every limb has its own HP. When it drops to 0 the limb tears off,
  // falls to the floor and leaves a stump with coolant.
  // --------------------------------------------------
  const LIMB_HP = 20;
  const LIMB_ZONES = ['head', 'armL', 'armR', 'legL', 'legR'];
  const LIMB_LAYER = {
    head: partHead, armL: partLeftArm, armR: partRightArm, legL: partLeftLeg, legR: partRightLeg,
  };
  const PART_BY_ID = {
    'part-head': 'head', 'part-neck': 'neck',
    'part-left-arm': 'armL', 'part-right-arm': 'armR',
    'part-left-leg': 'legL', 'part-right-leg': 'legR',
    'part-torso': 'torso', 'part-pelvis': 'pelvis',
  };
  const ZONE_LAYER = {
    head: partHead, neck: partNeck, armL: partLeftArm, armR: partRightArm,
    legL: partLeftLeg, legR: partRightLeg, torso: partTorso, pelvis: partPelvis,
  };
  // Rotation / fall pivot for each detachable limb (SVG user units)
  const LIMB_PIVOT = { head: [130, 150], armL: [84, 176], armR: [176, 176], legL: [106, 331], legR: [154, 331] };
  const LIMB_LABEL = { head: 'Голова', armL: 'Левая рука', armR: 'Правая рука', legL: 'Левая нога', legR: 'Правая нога' };
  const LIMB_SPRING = { head: 'head', armL: 'armL', armR: 'armR', legL: 'legL', legR: 'legR' };
  const LIMB_FLOOR = 496;
  const LIMB_MIN_X = 6;
  const LIMB_MAX_X = 254;
  const limbState = {};
  LIMB_ZONES.forEach(z => { limbState[z] = { hp: LIMB_HP, detached: false, fall: null }; });
  const stumpElements = {};
  const markElements = [];
  const dummyOrder = dummyRoot ? Array.from(dummyRoot.children) : [];

  // --------------------------------------------------
  // UTIL
  // --------------------------------------------------
  function getToolById(id) {
    return TOOLS.find(t => t.id === id) || null;
  }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rand(min, max) { return Math.random() * (max - min) + min; }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function categoryLabel(cat) {
    const map = {
      all: 'ВСЕ',
      melee: 'УДАРНЫЕ',
      sharp: 'РЕЖУЩИЕ',
      power: 'СИЛОВЫЕ',
      energy: 'ЭНЕРГИЯ',
      heavy: 'ТЯЖЁЛЫЕ'
    };
    return map[cat] || 'ВСЕ';
  }

  // --------------------------------------------------
  // AUDIO (Web Audio, no external files)
  // --------------------------------------------------
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundOn) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function setSound(on) {
    state.soundOn = on;
    if (soundBtn) {
      soundBtn.classList.toggle('muted', !on);
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      soundBtn.title = on ? 'Звук: вкл' : 'Звук: выкл';
      if (soundBtnText) soundBtnText.textContent = on ? 'Звук' : 'Без звука';
    }
    if (!on && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (on) {
      ensureAudio();
      setLog(on ? 'Звук включён. Вита готова к озвучке испытаний.' : 'Звук выключен.');
    } else {
      setLog('Звук выключен.');
    }
  }

  function playTone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.08, when = 0, attack = 0.005, release = 0.06 }) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + duration);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playNoise({ duration = 0.12, gain = 0.08, when = 0, highpass = 400, lowpass = 6000, decay = 0.08 }) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = highpass;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = lowpass;

    const g = ctx.createGain();
    const t0 = ctx.currentTime + when;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    src.connect(hp).connect(lp).connect(g).connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + duration);
  }

  // --------------------------------------------------
  // WEAPON SOUND LIBRARY (Web Audio synthesis, no files)
  // Every tool has its own recognisable sound signature.
  // --------------------------------------------------
  let sharedNoiseBuffer = null;

  function getNoiseBuffer(ctx) {
    if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
      return sharedNoiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    sharedNoiseBuffer = buf;
    return buf;
  }

  // Shared compressor so multi-layer weapon sounds never clip.
  function weaponOut(ctx) {
    if (!ctx.__vitaOut) {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 12;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.12;
      comp.connect(ctx.destination);
      ctx.__vitaOut = comp;
    }
    return ctx.__vitaOut;
  }

  // A single synthesised tone event (sweep, envelope, vibrato, tremolo, filter).
  function playToneShape(ctx, e) {
    const dur = Math.max(0.02, e.dur || 0.15);
    const t0 = ctx.currentTime + Math.max(0, e.when || 0);
    const osc = ctx.createOscillator();
    osc.type = e.type || 'sine';
    const f0 = Math.max(20, e.freq || 440);
    osc.frequency.setValueAtTime(f0, t0);
    if (e.endFreq != null) {
      const f1 = Math.max(20, e.endFreq);
      if (e.lin) osc.frequency.linearRampToValueAtTime(f1, t0 + dur);
      else osc.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    }
    if (e.vibratoRate) {
      const vl = ctx.createOscillator();
      const vg = ctx.createGain();
      vl.frequency.value = e.vibratoRate;
      vg.gain.value = e.vibratoDepth || f0 * 0.05;
      vl.connect(vg).connect(osc.frequency);
      vl.start(t0);
      vl.stop(t0 + dur + 0.03);
    }
    let node = osc;
    if (e.lp || e.bp) {
      const flt = ctx.createBiquadFilter();
      flt.type = e.bp ? 'bandpass' : 'lowpass';
      flt.frequency.setValueAtTime(Math.max(20, e.bp || e.lp), t0);
      const fEnd = e.bpEnd || e.lpEnd;
      if (fEnd) flt.frequency.exponentialRampToValueAtTime(Math.max(30, fEnd), t0 + dur);
      flt.Q.value = e.q != null ? e.q : 0.9;
      node.connect(flt);
      node = flt;
    }
    const g = ctx.createGain();
    const peak = Math.max(0.0003, e.gain || 0.08);
    const attack = Math.min(Math.max(0.001, e.attack != null ? e.attack : 0.004), dur * 0.5);
    const hold = Math.max(0, Math.min(e.hold || 0, dur - attack - 0.01));
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    if (hold > 0) g.gain.setValueAtTime(peak, t0 + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    node.connect(g);
    let tail = g;
    if (e.tremoloRate) {
      const amp = ctx.createGain();
      amp.gain.value = 1;
      const tl = ctx.createOscillator();
      const tg = ctx.createGain();
      tl.type = e.tremoloType || 'sine';
      tl.frequency.value = e.tremoloRate;
      tg.gain.value = e.tremoloDepth != null ? e.tremoloDepth : 0.5;
      tl.connect(tg).connect(amp.gain);
      tl.start(t0);
      tl.stop(t0 + dur + 0.03);
      g.connect(amp);
      tail = amp;
    }
    tail.connect(weaponOut(ctx));
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  // A single synthesised noise event (filtered noise with envelope, sweeps, tremolo).
  function playNoiseShape(ctx, e) {
    const dur = Math.max(0.02, e.dur || 0.15);
    const t0 = ctx.currentTime + Math.max(0, e.when || 0);
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    src.loop = true;
    src.playbackRate.setValueAtTime(e.rate || 1, t0);
    if (e.rateEnd) src.playbackRate.exponentialRampToValueAtTime(Math.max(0.05, e.rateEnd), t0 + dur);
    let node = src;
    if (e.bp) {
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(e.bp, t0);
      if (e.bpEnd) f.frequency.exponentialRampToValueAtTime(Math.max(40, e.bpEnd), t0 + dur);
      f.Q.value = e.q != null ? e.q : 1.1;
      node.connect(f);
      node = f;
    }
    if (e.hp) {
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.setValueAtTime(e.hp, t0);
      if (e.hpEnd) f.frequency.exponentialRampToValueAtTime(Math.max(20, e.hpEnd), t0 + dur);
      node.connect(f);
      node = f;
    }
    if (e.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(e.lp, t0);
      if (e.lpEnd) f.frequency.exponentialRampToValueAtTime(Math.max(40, e.lpEnd), t0 + dur);
      node.connect(f);
      node = f;
    }
    const g = ctx.createGain();
    const peak = Math.max(0.0003, e.gain || 0.08);
    const attack = Math.min(Math.max(0.001, e.attack != null ? e.attack : 0.004), dur * 0.5);
    const hold = Math.max(0, Math.min(e.hold || 0, dur - attack - 0.01));
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    if (hold > 0) g.gain.setValueAtTime(peak, t0 + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    node.connect(g);
    let tail = g;
    if (e.tremoloRate) {
      const amp = ctx.createGain();
      amp.gain.value = 1;
      const tl = ctx.createOscillator();
      const tg = ctx.createGain();
      tl.type = e.tremoloType || 'square';
      tl.frequency.value = e.tremoloRate;
      tg.gain.value = e.tremoloDepth != null ? e.tremoloDepth : 0.6;
      tl.connect(tg).connect(amp.gain);
      tl.start(t0);
      tl.stop(t0 + dur + 0.03);
      g.connect(amp);
      tail = amp;
    }
    tail.connect(weaponOut(ctx));
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + dur + 0.05);
  }

  // Tiny descriptor builders used by the weapon table below.
  const T = (freq, endFreq, dur, type, gain, when, extra) =>
    Object.assign({ k: 't', freq, endFreq, dur, type: type || 'sine', gain: gain || 0.08, when: when || 0 }, extra || {});
  const N = (dur, gain, when, extra) =>
    Object.assign({ k: 'n', dur: dur || 0.15, gain: gain || 0.08, when: when || 0 }, extra || {});

  // Metallic clang: a base pitch plus inharmonic partials with decreasing level.
  function clang(base, dur, gain, when, opts) {
    opts = opts || {};
    const ratios = opts.ratios || [1, 2.01, 2.76, 3.4, 4.9];
    const out = [];
    ratios.forEach((r, i) => {
      const f = base * r;
      out.push(T(f, f * (opts.bend || 0.992), dur * (1 - i * 0.13), opts.type || (i === 0 ? 'triangle' : 'sine'), gain / (1 + i * 0.85), (when || 0) + i * 0.001, { attack: 0.002, lp: opts.lp || 7500 }));
    });
    return out;
  }

  // Rapid repeated events (chain rattle, jackhammer, taser bursts, ricochets...).
  function repeats(makeEvent, count, step, when) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const ev = makeEvent(i);
      (Array.isArray(ev) ? ev : [ev]).forEach(e => {
        e.when = (e.when || 0) + (when || 0) + i * step;
        out.push(e);
      });
    }
    return out;
  }

  function playList(ctx, list) {
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (e.k === 't') playToneShape(ctx, e);
      else playNoiseShape(ctx, e);
    }
  }

  // Tool id -> list of synthesised sound events (one unique sound per weapon).
  const WEAPON_SOUNDS = {};
  // --- Ударные (melee): 1-12 ---
  Object.assign(WEAPON_SOUNDS, {
    // 1. Кулак — глухой удар
    1: [
      T(150, 55, 0.12, 'sine', 0.22),
      T(220, 90, 0.05, 'triangle', 0.08),
      N(0.09, 0.12, 0, { lp: 900, lpEnd: 300 })
    ],
    // 2. Палка — деревянный стук
    2: [
      T(340, 210, 0.07, 'triangle', 0.18),
      T(510, 380, 0.05, 'triangle', 0.09),
      T(900, 700, 0.03, 'square', 0.04),
      N(0.06, 0.1, 0, { bp: 1100, bpEnd: 500, q: 2 }),
      N(0.05, 0.07, 0, { lp: 500 })
    ],
    // 3. Бита — тяжёлый деревянный хлёст
    3: [
      T(210, 95, 0.11, 'triangle', 0.2),
      T(420, 300, 0.07, 'triangle', 0.11),
      N(0.09, 0.14, 0, { bp: 800, bpEnd: 250, q: 1.2 }),
      N(0.05, 0.09, 0, { hp: 1800, lp: 5000 })
    ],
    // 4. Молоток — звонкий удар молотка по металлу
    4: [
      ...clang(640, 0.16, 0.12, 0, { ratios: [1, 2.32, 3.86, 5.1], lp: 6500 }),
      T(140, 60, 0.1, 'sine', 0.18),
      N(0.07, 0.1, 0, { bp: 1500, bpEnd: 600 })
    ],
    // 5. Гаечный ключ — высокий металлический клац
    5: [
      ...clang(1480, 0.22, 0.1, 0, { ratios: [1, 1.48, 2.33, 3.17, 4.62], lp: 9000 }),
      N(0.05, 0.08, 0, { hp: 2500, lp: 9000 }),
      T(160, 70, 0.07, 'sine', 0.12)
    ],
    // 6. Монтировка — тяжёлый стальной лязг
    6: [
      ...clang(520, 0.32, 0.13, 0, { ratios: [1, 1.73, 2.61, 3.56, 5.12], lp: 7000 }),
      T(110, 48, 0.14, 'sine', 0.2),
      N(0.09, 0.12, 0, { lp: 1400 })
    ],
    // 7. Кувалда — мощный низкий бум
    7: [
      T(78, 30, 0.26, 'sine', 0.3),
      T(150, 55, 0.14, 'triangle', 0.14),
      N(0.22, 0.2, 0, { lp: 900, lpEnd: 180 }),
      ...clang(190, 0.3, 0.07, 0.01, { ratios: [1, 1.7, 2.9, 4.3] })
    ],
    // 8. Труба — гулкий «бонг» трубы
    8: [
      ...clang(268, 0.5, 0.12, 0, { ratios: [1, 2.76, 5.4, 8.1], lp: 5000, bend: 0.997 }),
      T(120, 60, 0.1, 'sine', 0.15),
      N(0.07, 0.09, 0, { bp: 900, bpEnd: 400 })
    ],
    // 9. Сковорода — чугунное «дзынь»
    9: [
      ...clang(930, 0.38, 0.1, 0, { ratios: [1, 1.52, 2.41, 3.02, 4.18, 5.63], lp: 9500, bend: 0.994 }),
      N(0.05, 0.07, 0, { hp: 3000, lp: 9000 }),
      T(130, 60, 0.07, 'sine', 0.13)
    ],
    // 10. Кирка — острый металлический «тюк» с крошкой
    10: [
      ...clang(1900, 0.14, 0.08, 0, { ratios: [1, 1.61, 2.84, 4.1], lp: 9000 }),
      T(120, 45, 0.13, 'sine', 0.2),
      N(0.12, 0.12, 0, { bp: 2400, bpEnd: 700, q: 0.9 })
    ],
    // 11. Цепь — дребезжащий лязг звенетьев
    11: [
      ...repeats((i) => [
        ...clang(1500 + (i % 3) * 240, 0.09, 0.055, 0, { ratios: [1, 1.63, 2.71, 3.9], lp: 9000 }),
        N(0.03, 0.04, 0, { hp: 3000 })
      ], 6, 0.032, 0),
      T(140, 65, 0.1, 'sine', 0.13),
      N(0.08, 0.08, 0, { bp: 1200, bpEnd: 400 })
    ],
    // 12. Полицейская дубинка — резиновый шлепок
    12: [
      T(170, 70, 0.11, 'sine', 0.2),
      T(300, 180, 0.05, 'triangle', 0.07),
      N(0.08, 0.14, 0, { bp: 950, bpEnd: 350, q: 1.4 })
    ]
  });

  // --- Режущие (sharp): 13-22 ---
  Object.assign(WEAPON_SOUNDS, {
    // 13. Нож — быстрый свист клинка
    13: [
      N(0.14, 0.12, 0, { bp: 2200, bpEnd: 5200, q: 1.1 }),
      T(2300, 1200, 0.08, 'sine', 0.04, 0.01),
      T(180, 80, 0.08, 'sine', 0.12, 0.03),
      N(0.1, 0.07, 0.03, { hp: 1500 })
    ],
    // 14. Топор — тяжёлый разруб
    14: [
      N(0.12, 0.16, 0, { bp: 700, bpEnd: 220, q: 0.9 }),
      T(150, 55, 0.13, 'sine', 0.22),
      ...clang(720, 0.14, 0.06, 0.01, { ratios: [1, 1.9, 3.1, 4.6] }),
      N(0.08, 0.08, 0, { hp: 1200, lp: 5000 })
    ],
    // 15. Мачете — широкий замах и удар
    15: [
      N(0.2, 0.11, 0, { bp: 1400, bpEnd: 4200, q: 1.2 }),
      T(1750, 1150, 0.14, 'sine', 0.045, 0.045),
      T(160, 65, 0.09, 'sine', 0.15, 0.09),
      N(0.07, 0.08, 0.09, { bp: 800, bpEnd: 300 })
    ],
    // 16. Катана — певучее «шин»
    16: [
      N(0.22, 0.09, 0, { hp: 2200, hpEnd: 5000 }),
      T(2700, 3900, 0.3, 'sine', 0.06, 0.03, { attack: 0.01, hold: 0.08 }),
      T(4050, 4300, 0.2, 'sine', 0.02, 0.04),
      T(150, 65, 0.08, 'sine', 0.12, 0.12),
      N(0.08, 0.07, 0.12, { bp: 1000, bpEnd: 350 })
    ],
    // 17. Копьё — свист и колющий удар
    17: [
      N(0.09, 0.1, 0, { bp: 1200, bpEnd: 3200, q: 1.5 }),
      T(1500, 2700, 0.07, 'triangle', 0.05, 0.01),
      T(130, 50, 0.11, 'sine', 0.2, 0.06),
      N(0.06, 0.09, 0.06, { bp: 700, bpEnd: 300 })
    ],
    // 18. Стамеска — короткий скоблящий «чик»
    18: [
      ...clang(2100, 0.1, 0.04, 0, { ratios: [1, 1.47, 2.3] }),
      N(0.07, 0.11, 0, { bp: 2600, bpEnd: 1300, q: 2.2 }),
      T(1100, 620, 0.07, 'triangle', 0.08),
      T(160, 70, 0.07, 'sine', 0.12, 0.02)
    ],
    // 19. Коса — длинный размашистый взмах
    19: [
      N(0.26, 0.1, 0, { bp: 900, bpEnd: 3000, q: 1.3 }),
      T(1900, 2600, 0.16, 'sine', 0.04, 0.12, { attack: 0.01 }),
      N(0.09, 0.1, 0.2, { bp: 800, bpEnd: 300 }),
      T(150, 60, 0.1, 'sine', 0.15, 0.2)
    ],
    // 20. Ледоруб — звонкий удар с ледяным хрустом
    20: [
      ...clang(2550, 0.18, 0.075, 0, { ratios: [1, 1.58, 2.64, 3.8], lp: 10000 }),
      N(0.06, 0.12, 0, { hp: 3500, lp: 10000 }),
      N(0.16, 0.1, 0.01, { bp: 1800, bpEnd: 600, q: 1.8 }),
      T(120, 50, 0.1, 'sine', 0.16)
    ],
    // 21. Кукри — тяжёлый изогнутый клинок
    21: [
      N(0.15, 0.1, 0, { bp: 1100, bpEnd: 3400, q: 1.2 }),
      T(1250, 880, 0.12, 'sine', 0.04, 0.05),
      T(145, 55, 0.12, 'sine', 0.2, 0.07),
      N(0.08, 0.11, 0.07, { bp: 750, bpEnd: 260 })
    ],
    // 22. Гвоздодёр — скрип рычага и лязг
    22: [
      T(330, 250, 0.14, 'sawtooth', 0.045, 0, { vibratoRate: 28, vibratoDepth: 40, bp: 950, bpEnd: 1400, q: 3 }),
      ...clang(880, 0.22, 0.09, 0.11, { ratios: [1, 1.72, 2.58, 3.63] }),
      T(130, 55, 0.1, 'sine', 0.16, 0.11),
      N(0.06, 0.08, 0.11, { hp: 2000 })
    ]
  });
  // --- Силовые (power): 23-34 ---
  Object.assign(WEAPON_SOUNDS, {
    // 23. Дрель — визжащий электроинструмент
    23: [
      T(130, 60, 0.09, 'sine', 0.14),
      T(148, 280, 0.38, 'sawtooth', 0.075, 0, { attack: 0.02, hold: 0.16, tremoloRate: 38, tremoloDepth: 0.55, bp: 1200, bpEnd: 2100, q: 1.6 }),
      T(296, 560, 0.36, 'square', 0.03, 0, { attack: 0.02, tremoloRate: 38, tremoloDepth: 0.55, bp: 2200, q: 2 }),
      N(0.36, 0.06, 0, { bp: 2400, bpEnd: 3600, q: 1.4, tremoloRate: 38, attack: 0.02 })
    ],
    // 24. Перфоратор — дробящий низкий тарахт
    24: [
      T(70, 45, 0.14, 'sine', 0.2),
      T(95, 120, 0.42, 'square', 0.07, 0, { tremoloRate: 46, tremoloDepth: 0.7, bp: 600, bpEnd: 900, q: 1.1, attack: 0.01 }),
      N(0.42, 0.13, 0, { bp: 800, bpEnd: 500, q: 0.8, tremoloRate: 46, tremoloType: 'square', tremoloDepth: 0.8, attack: 0.01 }),
      T(180, 110, 0.3, 'sawtooth', 0.035, 0, { tremoloRate: 46, bp: 1600, q: 2 })
    ],
    // 25. Болгарка — высокий вой диска и сноп искр
    25: [
      N(0.06, 0.09, 0.02, { hp: 5000 }),
      T(940, 1250, 0.42, 'sawtooth', 0.055, 0, { attack: 0.015, hold: 0.14, tremoloRate: 64, tremoloDepth: 0.35, bp: 2800, bpEnd: 3800, q: 2.2 }),
      T(1260, 1480, 0.4, 'square', 0.022, 0, { attack: 0.02, bp: 4000, q: 3, tremoloRate: 64 }),
      N(0.42, 0.13, 0, { hp: 3200, bp: 5200, bpEnd: 6500, q: 0.9, attack: 0.02, tremoloRate: 64, tremoloType: 'sawtooth', tremoloDepth: 0.4 })
    ],
    // 26. Циркулярная пила — рёв диска
    26: [
      T(110, 60, 0.11, 'sine', 0.17),
      T(255, 330, 0.42, 'sawtooth', 0.07, 0, { attack: 0.015, hold: 0.12, tremoloRate: 82, tremoloDepth: 0.65, bp: 1500, bpEnd: 2200, q: 1.5 }),
      N(0.42, 0.14, 0, { bp: 1800, bpEnd: 2600, q: 1.1, attack: 0.015, tremoloRate: 82, tremoloType: 'square', tremoloDepth: 0.6 }),
      T(520, 660, 0.38, 'square', 0.025, 0, { attack: 0.02, tremoloRate: 82, bp: 2600, q: 2 })
    ],
    // 27. Электролобзик — писк и быстрый ход пилки
    27: [
      T(120, 60, 0.1, 'sine', 0.15),
      T(300, 420, 0.32, 'sawtooth', 0.06, 0, { attack: 0.015, hold: 0.08, tremoloRate: 56, tremoloDepth: 0.6, bp: 1700, bpEnd: 2500, q: 1.8 }),
      N(0.32, 0.11, 0, { bp: 2300, bpEnd: 3200, q: 1.4, attack: 0.015, tremoloRate: 56, tremoloDepth: 0.65 })
    ],
    // 28. Отбойный молоток — мощная низкочастотная долбёжка
    28: [
      T(48, 34, 0.2, 'sine', 0.26),
      T(62, 62, 0.5, 'square', 0.1, 0, { attack: 0.005, hold: 0.2, tremoloRate: 40, tremoloDepth: 0.8, bp: 380, q: 0.8 }),
      N(0.5, 0.18, 0, { lp: 700, lpEnd: 350, attack: 0.005, hold: 0.15, tremoloRate: 40, tremoloType: 'square', tremoloDepth: 0.85 }),
      N(0.1, 0.1, 0, { bp: 1500, bpEnd: 600 }),
      ...clang(320, 0.2, 0.04, 0, { ratios: [1, 1.6, 2.7] })
    ],
    // 29. Гвоздезабиватель — пневматический «пш-так»
    29: [
      N(0.06, 0.16, 0, { hp: 1800, lp: 9000 }),
      T(520, 180, 0.05, 'square', 0.06),
      T(120, 55, 0.11, 'sine', 0.2, 0.025),
      N(0.08, 0.12, 0.025, { bp: 850, bpEnd: 300, q: 1.2 }),
      ...clang(1700, 0.09, 0.045, 0.025, { ratios: [1, 1.5, 2.4] })
    ],
    // 30. Сварочный аппарат — треск дуги и шипение
    30: [
      N(0.42, 0.12, 0, { hp: 2000, bp: 3600, bpEnd: 5000, q: 0.9, attack: 0.01, hold: 0.1, tremoloRate: 68, tremoloType: 'sawtooth', tremoloDepth: 0.65 }),
      T(100, 100, 0.4, 'sawtooth', 0.05, 0, { attack: 0.01, hold: 0.1, tremoloRate: 100, tremoloDepth: 0.7, bp: 700, bpEnd: 950, q: 2 }),
      T(2400, 1900, 0.2, 'sine', 0.03, 0, { attack: 0.005, vibratoRate: 34, vibratoDepth: 300 }),
      N(0.08, 0.08, 0.01, { hp: 4500 })
    ],
    // 31. Гайковёрт — трещотка «тр-тр-тр»
    31: [
      T(115, 60, 0.1, 'sine', 0.16),
      T(210, 250, 0.36, 'sawtooth', 0.07, 0, { attack: 0.01, hold: 0.1, tremoloRate: 24, tremoloType: 'square', tremoloDepth: 0.8, bp: 1100, bpEnd: 1400, q: 1.5 }),
      N(0.36, 0.12, 0, { bp: 1600, bpEnd: 1100, q: 1.2, tremoloRate: 24, tremoloType: 'square', tremoloDepth: 0.85, attack: 0.008 }),
      ...repeats((i) => [...clang(900 + i * 60, 0.07, 0.045, 0, { ratios: [1, 1.55, 2.4] })], 5, 0.045, 0.02)
    ],
    // 32. Бензопила — рокот мотора и визг цепи
    32: [
      T(130, 55, 0.12, 'sine', 0.18),
      N(0.12, 0.14, 0, { bp: 700, bpEnd: 350 }),
      T(82, 98, 0.52, 'sawtooth', 0.085, 0, { attack: 0.02, hold: 0.2, tremoloRate: 17, tremoloDepth: 0.6, bp: 520, bpEnd: 700, q: 1.3 }),
      T(164, 196, 0.5, 'square', 0.04, 0, { attack: 0.02, tremoloRate: 17, tremoloDepth: 0.6, bp: 1000, bpEnd: 1300, q: 1.5 }),
      N(0.52, 0.12, 0, { bp: 850, bpEnd: 1200, q: 0.9, attack: 0.02, hold: 0.15, tremoloRate: 17, tremoloType: 'sawtooth', tremoloDepth: 0.55 })
    ],
    // 33. Кусторез — стрекотание ножей
    33: [
      T(180, 80, 0.08, 'sine', 0.14),
      T(340, 400, 0.3, 'square', 0.055, 0, { attack: 0.01, tremoloRate: 48, tremoloType: 'square', tremoloDepth: 0.75, bp: 1400, bpEnd: 1800, q: 1.5 }),
      N(0.3, 0.12, 0, { bp: 2800, bpEnd: 3400, q: 1.6, attack: 0.01, tremoloRate: 48, tremoloType: 'square', tremoloDepth: 0.8 }),
      N(0.05, 0.09, 0.02, { hp: 3500 })
    ],
    // 34. Пневмозубило — пневматическая дрожь и звон
    34: [
      T(100, 55, 0.12, 'sine', 0.17),
      N(0.42, 0.13, 0, { bp: 2600, bpEnd: 1900, q: 1.3, attack: 0.01, hold: 0.12, tremoloRate: 40, tremoloType: 'square', tremoloDepth: 0.8 }),
      T(150, 190, 0.4, 'sawtooth', 0.055, 0, { attack: 0.01, hold: 0.12, tremoloRate: 40, tremoloDepth: 0.8, bp: 1000, q: 1.6 }),
      ...clang(1200, 0.4, 0.045, 0, { ratios: [1, 1.62, 2.57], bend: 0.98 })
    ]
  });

  // --- Энергия (energy): 35-45 ---
  Object.assign(WEAPON_SOUNDS, {
    // 35. Электрошокер — резкий электрический разряд
    35: [
      T(110, 60, 0.12, 'sine', 0.14),
      N(0.26, 0.15, 0, { hp: 2200, bp: 3600, bpEnd: 2800, q: 0.8, tremoloRate: 86, tremoloType: 'square', tremoloDepth: 0.75 }),
      T(1900, 240, 0.24, 'sawtooth', 0.06, 0, { bp: 2400, bpEnd: 700, q: 1.4, tremoloRate: 86, tremoloDepth: 0.5 }),
      T(520, 160, 0.22, 'square', 0.04, 0.01, { tremoloRate: 86, tremoloDepth: 0.6 })
    ],
    // 36. Тазер — серия быстрых разрядов
    36: [
      T(110, 60, 0.12, 'sine', 0.14),
      ...repeats(() => [
        T(480, 150, 0.055, 'square', 0.075, 0, { bp: 1200, q: 1.4 }),
        N(0.055, 0.13, 0, { hp: 2400, bp: 3100, q: 0.9 })
      ], 5, 0.062, 0),
      T(180, 90, 0.3, 'sawtooth', 0.035, 0, { tremoloRate: 26, tremoloDepth: 0.6, bp: 900, q: 1.2 })
    ],
    // 37. Лазерный резак — нисходящий луч и шипение
    37: [
      T(110, 55, 0.11, 'sine', 0.14, 0.02),
      T(3300, 520, 0.3, 'sawtooth', 0.055, 0, { bp: 3400, bpEnd: 1200, q: 1.8 }),
      T(2500, 420, 0.3, 'sine', 0.05, 0, { vibratoRate: 42, vibratoDepth: 120 }),
      N(0.32, 0.09, 0, { hp: 4000, bp: 5200, bpEnd: 3000, q: 0.9 })
    ],
    // 38. Плазменная горелка — гудящее пламя
    38: [
      T(65, 45, 0.14, 'sine', 0.18),
      N(0.46, 0.15, 0, { bp: 620, bpEnd: 900, q: 0.7, attack: 0.02, hold: 0.16, tremoloRate: 30, tremoloType: 'sawtooth', tremoloDepth: 0.35 }),
      N(0.44, 0.07, 0, { hp: 3000, bp: 5000, q: 0.8, attack: 0.02, tremoloRate: 30 }),
      T(138, 96, 0.42, 'square', 0.045, 0, { attack: 0.02, hold: 0.14, bp: 900, q: 1.6, vibratoRate: 13, vibratoDepth: 14 })
    ],
    // 39. Импульсная пушка — «пиу» с низким толчком
    39: [
      T(1700, 180, 0.2, 'sine', 0.1, 0, { hold: 0.02 }),
      T(850, 90, 0.18, 'square', 0.045, 0, { bp: 1200, bpEnd: 400, q: 1.5 }),
      T(95, 38, 0.18, 'sine', 0.22, 0.01),
      N(0.12, 0.1, 0, { hp: 2500, lp: 8000 })
    ],
    // 40. Катушка Теслы — трещащие молнии
    40: [
      T(120, 60, 0.1, 'sine', 0.13),
      ...repeats((i) => [
        N(0.05, 0.12, 0, { hp: 3200, bp: 5200, q: 1.2 }),
        T(2400 + (i % 2) * 900, 600, 0.05, 'sawtooth', 0.045, 0, { bp: 3200, q: 1.6 })
      ], 5, 0.055, 0),
      T(104, 104, 0.32, 'square', 0.05, 0, { tremoloRate: 58, tremoloDepth: 0.6, bp: 600, q: 1.4 }),
      N(0.34, 0.07, 0, { hp: 2600, tremoloRate: 58, tremoloDepth: 0.7 })
    ],
    // 41. Звуковой излучатель — вибрирующая сирена
    41: [
      T(90, 55, 0.14, 'sine', 0.14),
      T(520, 1250, 0.4, 'sine', 0.09, 0, { attack: 0.01, hold: 0.14, vibratoRate: 19, vibratoDepth: 190 }),
      T(1040, 2500, 0.38, 'triangle', 0.045, 0, { attack: 0.01, vibratoRate: 19, vibratoDepth: 240 }),
      N(0.38, 0.05, 0, { bp: 1500, bpEnd: 2600, q: 4, attack: 0.01, vibratoRate: 19, vibratoDepth: 0.3 })
    ],
    // 42. Микроволновый луч — гул 60 Гц и тонкий писк
    42: [
      N(0.05, 0.1, 0, { bp: 1200, bpEnd: 500 }),
      T(62, 62, 0.42, 'sine', 0.12, 0, { attack: 0.02, hold: 0.16, tremoloRate: 30, tremoloDepth: 0.4 }),
      T(124, 124, 0.4, 'triangle', 0.05, 0, { attack: 0.02, tremoloRate: 30, tremoloDepth: 0.5 }),
      T(2350, 2500, 0.36, 'sine', 0.03, 0, { attack: 0.03, vibratoRate: 7, vibratoDepth: 60 }),
      N(0.36, 0.045, 0, { hp: 3500, bp: 5200, q: 2, attack: 0.03 })
    ],
    // 43. Крио-бластер — ледяной залп и кристальный звон
    43: [
      T(95, 55, 0.11, 'sine', 0.13),
      N(0.36, 0.14, 0, { hp: 2600, hpEnd: 5200, bp: 4200, q: 0.7, attack: 0.008, hold: 0.1 }),
      T(2300, 420, 0.3, 'sine', 0.085, 0, { hold: 0.04, vibratoRate: 26, vibratoDepth: 140 }),
      T(4600, 1200, 0.24, 'triangle', 0.035, 0.01),
      ...clang(3400, 0.16, 0.04, 0.05, { ratios: [1, 1.34, 1.92, 2.6], lp: 10000 })
    ],
    // 44. ЭМИ-заряд — разряд-«молния» и глухой удар
    44: [
      T(1300, 70, 0.3, 'sawtooth', 0.065, 0, { bp: 1600, bpEnd: 220, q: 1.2 }),
      N(0.32, 0.1, 0, { hp: 3000, bp: 4200, bpEnd: 2000, q: 0.9, tremoloRate: 52, tremoloType: 'square', tremoloDepth: 0.7 }),
      T(80, 30, 0.36, 'sine', 0.26, 0.18),
      T(420, 60, 0.12, 'square', 0.04, 0.2, { bp: 900, q: 1.2 }),
      ...clang(700, 0.25, 0.04, 0.2, { ratios: [1, 2.4, 3.7] })
    ],
    // 45. Ионный резак — чистый высокий луч
    45: [
      T(115, 55, 0.11, 'sine', 0.14),
      T(1900, 700, 0.3, 'sawtooth', 0.06, 0, { bp: 2400, bpEnd: 1000, q: 2 }),
      T(3800, 1500, 0.28, 'sine', 0.045, 0, { vibratoRate: 30, vibratoDepth: 90 }),
      N(0.3, 0.09, 0, { hp: 4200, bp: 5600, bpEnd: 3600, q: 0.9 })
    ]
  });
  // --- Тяжёлое / баллистика (heavy): 46-55 ---
  Object.assign(WEAPON_SOUNDS, {
    // 46. Пневматическая пушка — «пфф-бум» сжатого воздуха
    46: [
      N(0.14, 0.1, 0, { hp: 2200, lp: 9000 }),
      N(0.34, 0.2, 0.02, { lp: 950, lpEnd: 180, attack: 0.006 }),
      T(105, 38, 0.26, 'sine', 0.26, 0.02),
      N(0.3, 0.06, 0.1, { bp: 1600, bpEnd: 700, q: 0.8 })
    ],
    // 47. Гарпун — пневматический «твип» и глухой удар
    47: [
      N(0.06, 0.13, 0, { hp: 2400, lp: 9000 }),
      T(1900, 480, 0.11, 'sawtooth', 0.06, 0, { bp: 1800, bpEnd: 700, q: 1.5 }),
      T(340, 300, 0.16, 'triangle', 0.04, 0.02, { vibratoRate: 24, vibratoDepth: 25 }),
      T(120, 50, 0.13, 'sine', 0.22, 0.035),
      N(0.1, 0.12, 0.035, { bp: 750, bpEnd: 280 })
    ],
    // 48. Арбалет — щелчок тетивы и удар болта
    48: [
      T(210, 85, 0.1, 'sawtooth', 0.1, 0, { bp: 900, bpEnd: 400, q: 1.6 }),
      T(360, 250, 0.16, 'triangle', 0.07, 0, { vibratoRate: 30, vibratoDepth: 18 }),
      N(0.06, 0.12, 0, { bp: 1600, bpEnd: 600, q: 1.4 }),
      ...clang(1500, 0.08, 0.035, 0.05, { ratios: [1, 1.6, 2.6] }),
      T(130, 55, 0.1, 'sine', 0.2, 0.05)
    ],
    // 49. Дробовик — оглушительный выстрел и лязг затвора
    49: [
      N(0.1, 0.14, 0, { hp: 1800, lp: 7000 }),
      N(0.5, 0.26, 0, { lp: 1600, lpEnd: 220, attack: 0.002, hold: 0.02 }),
      T(95, 32, 0.36, 'sine', 0.3, 0),
      T(190, 60, 0.16, 'triangle', 0.14, 0),
      N(0.14, 0.05, 0.3, { bp: 900, q: 1.2 }),
      N(0.06, 0.06, 0.34, { bp: 1500, bpEnd: 700, q: 1.5 })
    ],
    // 50. Гранатомёт — «тумп» и взрыв
    50: [
      T(120, 42, 0.26, 'sine', 0.26, 0),
      N(0.22, 0.2, 0, { lp: 900, lpEnd: 220 }),
      N(0.4, 0.09, 0.02, { bp: 700, bpEnd: 1700, q: 0.9 }),
      N(0.5, 0.24, 0.16, { lp: 1100, lpEnd: 160, attack: 0.004 }),
      T(62, 26, 0.5, 'sine', 0.3, 0.16),
      N(0.14, 0.1, 0.16, { hp: 1600, lp: 6000 })
    ],
    // 51. Взрывной заряд — мощный взрыв с раскатистым гулом
    51: [
      N(0.14, 0.15, 0, { hp: 1600, lp: 7000 }),
      N(0.62, 0.28, 0, { lp: 1500, lpEnd: 140, attack: 0.003, hold: 0.03 }),
      T(72, 24, 0.55, 'sine', 0.34, 0),
      T(150, 42, 0.2, 'triangle', 0.15, 0),
      T(46, 30, 0.6, 'sine', 0.1, 0.12),
      ...clang(420, 0.18, 0.03, 0.02, { ratios: [1, 1.7, 2.9] })
    ],
    // 52. Рельсотрон — разгон, щелчок и электромагнитный бум
    52: [
      T(280, 3200, 0.2, 'sawtooth', 0.06, 0, { bp: 600, bpEnd: 3500, q: 2.2, attack: 0.01 }),
      T(560, 6400, 0.2, 'sine', 0.035, 0, { attack: 0.01 }),
      N(0.18, 0.13, 0.19, { hp: 2500, bp: 4500, q: 0.8 }),
      T(1700, 120, 0.16, 'square', 0.07, 0.19, { bp: 2000, bpEnd: 500, q: 1.4 }),
      T(88, 30, 0.42, 'sine', 0.3, 0.2),
      N(0.45, 0.2, 0.2, { lp: 1200, lpEnd: 160 }),
      T(3000, 800, 0.3, 'sine', 0.04, 0.26, { vibratoRate: 36, vibratoDepth: 150 })
    ],
    // 53. Гидравлический пресс — гидравлика, скрип и тяжёлый crush
    53: [
      T(74, 44, 0.32, 'sawtooth', 0.09, 0, { bp: 260, bpEnd: 180, q: 2.2, attack: 0.02, hold: 0.1, vibratoRate: 9, vibratoDepth: 6 }),
      N(0.3, 0.07, 0, { bp: 420, bpEnd: 250, q: 3, attack: 0.03 }),
      N(0.3, 0.2, 0.22, { lp: 800, lpEnd: 200, attack: 0.006 }),
      T(70, 34, 0.3, 'sine', 0.3, 0.22),
      ...clang(250, 0.26, 0.06, 0.23, { ratios: [1, 1.6, 2.5, 3.7] })
    ],
    // 54. Таранный молот — металлический таран
    54: [
      T(86, 32, 0.32, 'sine', 0.32, 0),
      T(160, 55, 0.14, 'triangle', 0.14, 0),
      N(0.3, 0.22, 0, { lp: 1000, lpEnd: 170 }),
      ...clang(230, 0.36, 0.1, 0.01, { ratios: [1, 1.52, 2.4, 3.3, 4.7], lp: 5000 }),
      N(0.1, 0.1, 0, { bp: 1400, bpEnd: 500 })
    ],
    // 55. Прототип X-55 — сверхмощный энергетический взрыв с осколками
    55: [
      N(0.18, 0.17, 0, { hp: 1500, lp: 8000 }),
      N(0.85, 0.3, 0, { lp: 1700, lpEnd: 110, attack: 0.003, hold: 0.04 }),
      T(60, 22, 0.9, 'sine', 0.38, 0),
      T(130, 34, 0.3, 'triangle', 0.18, 0),
      T(2400, 140, 0.3, 'sawtooth', 0.06, 0.04, { bp: 2400, bpEnd: 300, q: 1.4 }),
      T(50, 28, 0.9, 'sine', 0.12, 0.2),
      ...repeats((i) => [
        ...clang(1100 + i * 380, 0.2, 0.035, 0, { ratios: [1, 1.6, 2.5], lp: 8000 }),
        N(0.08, 0.04, 0, { bp: 1800 + i * 300, q: 2 })
      ], 4, 0.11, 0.28),
      N(0.6, 0.07, 0.3, { bp: 1500, bpEnd: 400, q: 0.7 })
    ]
  });

  // Play the signature sound of the selected tool.
  function playImpactSound(tool) {
    if (!state.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const id = tool && tool.id;
    if (id && WEAPON_SOUNDS[id]) {
      playList(ctx, WEAPON_SOUNDS[id]);
      return;
    }
    // Fallback by damage type for unknown/custom tools
    const fallback = { blunt: 3, sharp: 13, power: 23, energy: 35, heavy: 54, blast: 51 };
    const list = WEAPON_SOUNDS[fallback[(tool && tool.type) || 'blunt'] || 3];
    if (list) playList(ctx, list);
  }

  function playBreakSound() {
    if (!state.soundOn) return;
    ensureAudio();
    playNoise({ duration: 0.5, gain: 0.18, decay: 0.4, highpass: 100, lowpass: 2500 });
    playTone({ freq: 110, endFreq: 35, duration: 0.45, type: 'triangle', gain: 0.18 });
    playTone({ freq: 520, endFreq: 120, duration: 0.25, type: 'sawtooth', gain: 0.03, when: 0.02 });
    playTone({ freq: 70, endFreq: 40, duration: 0.5, type: 'sine', gain: 0.12, when: 0.05 });
  }

  // --------------------------------------------------
  // REACTIONS (funny "ouch" voice, no text speech)
  // --------------------------------------------------
  const OUCH_LIGHT = ['Ай!', 'Ой!', 'Ой-ой!', 'Не бей!', 'Щекотно!', 'Ты чего?', 'Хе!'];
  const OUCH_MED =   ['Ай, больно!', 'Ой-ой-ой!', 'Ауч!', 'Не надо!', 'Хватит!', 'Ау!', 'Уф!'];
  const OUCH_HEAVY = ['Ай-яй-яй!', 'Ой-ё-ёй!', 'Мама!', 'Я же железная!', 'Прекрати!', 'Ауч, больно!'];
  const OUCH_BLAST = ['А-а-а!', 'Ой-ёй-ёй!', 'Мамочки!', 'Всё, хватит!', 'Караул!'];
  const OUCH_BROKEN = ['а-а-ай...', 'ой-ой-ой...', 'я сломалась...', 'хватит...'];
  const OUCH_DETACH = {
    head:    ['Ой... где моя голова?', 'Ай-яй-яй, темнеет...', 'Я ещё тут?'],
    armL:    ['А-а-а! Моя рука!', 'Ой-ё-ёй! Рука оторвалась!', 'Ай! Левая рука!'],
    armR:    ['А-а-а! Правая рука!', 'Ой-ой-ой, рука!', 'Ауч! Рука отвалилась!'],
    legL:    ['А-а-а! Нога!', 'Ой! Левая нога!', 'Ай-яй-яй, я почти упала!'],
    legR:    ['А-а-а! Моя нога!', 'Ой-ё-ёй! Нога!', 'Ауч! Правая нога!'],
  };

  function pickOuch(tool) {
    if (state.broken) return OUCH_BROKEN[Math.floor(Math.random() * OUCH_BROKEN.length)];
    if (tool.type === 'blast' || tool.power >= 2.0) return OUCH_BLAST[Math.floor(Math.random() * OUCH_BLAST.length)];
    if (tool.power >= 1.4) return OUCH_HEAVY[Math.floor(Math.random() * OUCH_HEAVY.length)];
    if (tool.power <= 0.8) return OUCH_LIGHT[Math.floor(Math.random() * OUCH_LIGHT.length)];
    return OUCH_MED[Math.floor(Math.random() * OUCH_MED.length)];
  }

  function showSpeech(text) {
    if (!speechBubbleEl || !speechTextEl) return;
    speechTextEl.textContent = text;
    speechBubbleEl.classList.add('show');
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => {
      speechBubbleEl.classList.remove('show');
    }, 900);
  }

  function playFunnyVoice(tool) {
    if (!state.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    const p = clamp(tool.power, 0.5, 2.6);
    const t0 = ctx.currentTime + 0.02;
    const base = 320 + Math.random() * 180 + p * 60; // funny high pitch
    const dur = 0.18 + p * 0.08;

    // Main "voice" oscillator with pitch bend (cartoon ouch)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base, t0);
    osc.frequency.linearRampToValueAtTime(base + 260 + Math.random() * 120, t0 + dur * 0.25);
    osc.frequency.exponentialRampToValueAtTime(Math.max(120, base - 140 - p * 30), t0 + dur);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.06, t0 + dur * 0.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    // Simple formant-ish filter to make it more voice-like
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + Math.random() * 500, t0);
    filter.frequency.linearRampToValueAtTime(700, t0 + dur);
    filter.Q.value = 2.5;

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);

    // Secondary wobble for "funny" character
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(base * 1.01, t0);
    osc2.frequency.linearRampToValueAtTime(base * 1.4, t0 + dur * 0.2);
    osc2.frequency.exponentialRampToValueAtTime(Math.max(100, base * 0.6), t0 + dur);
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.exponentialRampToValueAtTime(0.025, t0 + 0.015);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc2.connect(g2).connect(ctx.destination);
    osc2.start(t0);
    osc2.stop(t0 + dur + 0.02);

    // For heavy hits add a little extra "ooof" low blip
    if (p >= 1.4) {
      playTone({ freq: 180, endFreq: 90, duration: 0.12, type: 'triangle', gain: 0.06, when: 0.03 });
    }
  }

  // Real speech (Web Speech API): Vita actually says the phrase out loud.
  let voiceCache = [];

  function refreshVoiceCache() {
    try {
      voiceCache = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    } catch (err) {
      voiceCache = [];
    }
  }

  if ('speechSynthesis' in window) {
    refreshVoiceCache();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoiceCache);
    } catch (err) {
      // older browsers: voices appear lazily, refresh on each utterance
    }
  }

  function pickRussianVoice() {
    if (!voiceCache.length) refreshVoiceCache();
    const ruVoices = voiceCache.filter(v => /^ru([-_]|$)/i.test(v.lang || ''));
    if (!ruVoices.length) return null;
    // Prefer a female Russian voice: Milena / Katya / Alena (macOS, iOS),
    // Irina / Svetlana / Daria (Windows), Google русский (female), etc.
    const femaleRe = /milena|alena|alyona|katya|irina|svetlana|daria|oksana|tatyana|yulia|elena|anna|female|женск|google/i;
    const maleRe = /pavel|dmitry|dmitri|yuri|artem|ivan|maxim|maksim|aleksey|alexey|male|мужск/i;
    const female = ruVoices.find(v => femaleRe.test(v.name || '') && !maleRe.test(v.name || ''));
    if (female) return female;
    const notMale = ruVoices.find(v => !maleRe.test(v.name || ''));
    return notMale || ruVoices[0];
  }

  function speakPhrase(text) {
    if (!state.soundOn) return false;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      return false;
    }
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';
      const voice = pickRussianVoice();
      if (voice) utterance.voice = voice;
      // Natural female voice: just slightly above normal pitch, no cartoon squeak
      utterance.pitch = 1.06 + Math.random() * 0.08;
      utterance.rate = 0.98 + Math.random() * 0.08;
      utterance.volume = 1;
      synth.speak(utterance);
      return true;
    } catch (err) {
      return false;
    }
  }

  function sayForHit(tool) {
    const ouch = pickOuch(tool);
    showSpeech(ouch);
    if (!speakPhrase(ouch)) playFunnyVoice(tool);
  }

  function sayBroken() {
    const ouch = OUCH_BROKEN[Math.floor(Math.random() * OUCH_BROKEN.length)];
    showSpeech(ouch);
    if (speakPhrase(ouch)) return;
    // funny broken sound (fallback when speech is unavailable)
    if (!state.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.02;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, t0);
    osc.frequency.exponentialRampToValueAtTime(90, t0 + 0.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.08, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1200;
    osc.connect(f).connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.55);
  }

  // --------------------------------------------------
  // RENDER TOOLS
  // --------------------------------------------------
  function renderTools() {
    toolListEl.innerHTML = '';
    const frag = document.createDocumentFragment();

    TOOLS.forEach(tool => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'tool-item' + (tool.id === state.selectedToolId ? ' active' : '');
      item.dataset.id = String(tool.id);
      item.dataset.cat = tool.cat;
      item.innerHTML = `
        <div class="tool-icon" aria-hidden="true">${tool.icon}</div>
        <div class="tool-info">
          <span class="tool-name">${escapeHtml(tool.name)}</span>
          <span class="tool-cat">${tool.id.toString().padStart(2, '0')} / ${escapeHtml(tool.catName)}</span>
        </div>
        <div class="tool-dmg">${tool.dmg}<small>DMG</small></div>
      `;
      item.addEventListener('click', () => selectTool(tool.id));
      frag.appendChild(item);
    });

    toolListEl.appendChild(frag);
    toolCountEl.textContent = `${TOOLS.length}/55`;
    applyFilter(state.filter, false);
    syncSelectedToolUI();
  }

  function applyFilter(filter, scrollTop) {
    state.filter = filter;
    const items = toolListEl.querySelectorAll('.tool-item');
    let visibleCount = 0;
    items.forEach(el => {
      const match = filter === 'all' || el.dataset.cat === filter;
      el.classList.toggle('hidden', !match);
      if (match) visibleCount++;
    });

    // update filter buttons
    filtersEl.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    categoryTagEl.textContent = categoryLabel(filter);
    toolCountEl.textContent = `${visibleCount}/${TOOLS.length}`;

    if (scrollTop) toolListEl.scrollTop = 0;
  }

  function selectTool(id) {
    state.selectedToolId = id;
    toolListEl.querySelectorAll('.tool-item').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.id) === id);
    });
    syncSelectedToolUI();
    const tool = getToolById(id);
    if (tool) {
      setLog(`Выбран инструмент: <span class="log-tool">${escapeHtml(tool.name)}</span> (урон ${tool.dmg}). Нажмите по манекену для удара.`);
    }
  }

  function syncSelectedToolUI() {
    const tool = getToolById(state.selectedToolId);
    if (!tool) return;
    selectedToolIconEl.textContent = tool.icon;
    selectedToolNameEl.textContent = tool.name;
    selectedToolDmgEl.textContent = tool.dmg;
    currentToolValueEl.textContent = tool.name;
  }

  // --------------------------------------------------
  // STATS / DURABILITY
  // --------------------------------------------------
  function updateDurabilityUI() {
    const pct = clamp((state.durability / MAX_DURABILITY) * 100, 0, 100);
    durabilityFillEl.style.width = pct + '%';
    durabilityValueEl.textContent = Math.round(pct) + '%';

    durabilityFillEl.classList.toggle('mid', pct <= 50 && pct > 25);
    durabilityFillEl.classList.toggle('low', pct <= 25);

    hitsValueEl.textContent = String(state.hits);
    damageValueEl.textContent = String(state.totalDamage);
  }

  function setStatus(broken) {
    if (broken) {
      statusPillEl.classList.add('broken');
      statusTextEl.textContent = 'ВИТА ВЫВЕДЕНА ИЗ СТРОЯ';
    } else {
      statusPillEl.classList.remove('broken');
      statusTextEl.textContent = 'ВИТА ГОТОВА';
    }
  }

  function setLog(html) {
    logLineEl.innerHTML = html;
  }

  // --------------------------------------------------
  // HIT / DAMAGE
  // --------------------------------------------------
  // Which body part was clicked: first by the actual SVG element under the cursor,
  // then (for transparent/empty spots) by geometric hit zones.
  function resolveHitZone(targetEl, clientX, clientY) {
    if (targetEl && targetEl.closest) {
      const part = targetEl.closest('[id^="part-"]');
      if (part && part.id && PART_BY_ID[part.id]) {
        const zone = PART_BY_ID[part.id];
        return { zone, group: ZONE_LAYER[zone] };
      }
    }
    const pt = clientToSvgPoint(clientX, clientY);
    if (!pt) return { zone: null, group: null };
    const zone = zoneFromSvgPoint(pt);
    if (!zone) return { zone: null, group: null };
    return { zone, group: ZONE_LAYER[zone] };
  }

  // Geometric fallback: map an SVG point to a body zone.
  function zoneFromSvgPoint(pt) {
    const x = pt.x, y = pt.y;
    if (y < 152) return (x >= 84 && x <= 176) ? 'head' : null;
    if (x < 89 && y >= 158 && y <= 362) return 'armL';
    if (x > 171 && y >= 158 && y <= 362) return 'armR';
    if (y < 168) return (x >= 108 && x <= 152) ? 'neck' : 'torso';
    if (y >= 326) {
      if (x < 84 || x > 176) return null; // empty space beside the legs
      return x < 130 ? 'legL' : 'legR';
    }
    if (y > 300) return (x >= 90 && x <= 170) ? 'pelvis' : null;
    return 'torso';
  }

  function handleDummyHit(clientX, clientY, targetEl) {
    if (state.broken) {
      setLog('Вита выведена из строя. Нажмите <span class="log-tool">«Сброс»</span>, чтобы продолжить испытания.');
      const ouch = OUCH_BROKEN[Math.floor(Math.random() * OUCH_BROKEN.length)];
      showSpeech(ouch);
      speakPhrase(ouch);
      pulseBrokenOverlay();
      return;
    }

    const tool = getToolById(state.selectedToolId);
    if (!tool) return;

    const hit = resolveHitZone(targetEl, clientX, clientY);
    const zone = hit ? hit.zone : null;

    // A limb that has already been torn off can't be hit again.
    if (zone && limbState[zone] && limbState[zone].detached) {
      setLog(`<span class="log-tool">${LIMB_LABEL[zone]}</span> уже оторвана — бей по оставшимся частям.`);
      return;
    }

    // Apply damage
    const dmg = tool.dmg;
    state.hits += 1;
    state.totalDamage += dmg;
    state.durability = clamp(state.durability - dmg, 0, MAX_DURABILITY);

    // Visuals + feedback
    applyHitReaction(clientX, clientY, tool);
    playImpactSound(tool);
    spawnHitMarker(clientX, clientY);
    spawnFloatDamage(clientX, clientY, dmg, tool.power >= 1.8);
    spawnParticles(clientX, clientY, tool);
    addDamageMark(clientX, clientY, tool, hit ? hit.group : null);
    sayForHit(tool);

    // Limb HP: each limb tears off when its own HP drops to 0
    let limbInfo = '';
    if (zone && limbState[zone]) {
      const st = limbState[zone];
      st.hp = Math.max(0, st.hp - dmg);
      if (st.hp <= 0) {
        if (detachLimb(zone, tool)) {
          limbInfo = ` <span class="log-dmg">${LIMB_LABEL[zone]} оторвана!</span>`;
        }
      } else {
        limbInfo = ` ${LIMB_LABEL[zone]}: ${st.hp}/${LIMB_HP} HP.`;
      }
    }

    updateDurabilityUI();

    // Log
    const remaining = Math.round((state.durability / MAX_DURABILITY) * 100);
    setLog(
      `<span class="log-tool">${escapeHtml(tool.name)}</span>: удар нанесён. ` +
      `Урон <span class="log-dmg">-${dmg}</span>. Остаточная прочность: ${remaining}%.` + limbInfo
    );

    // Broken?
    if (state.durability <= 0) {
      breakDummy(tool);
    }
  }

  // --------------------------------------------------
  // DISMEMBERMENT
  // --------------------------------------------------
  function svgToClient(x, y) {
    const r = dummyEl.getBoundingClientRect();
    return {
      x: r.left + (x / 260) * r.width,
      y: r.top + (y / 520) * r.height,
    };
  }

  function playDetachSound() {
    if (!state.soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    // wet rip + metallic clank
    playNoise({ duration: 0.26, gain: 0.15, decay: 0.17, highpass: 250, lowpass: 3000 });
    playTone({ freq: 250, endFreq: 80, duration: 0.22, type: 'sawtooth', gain: 0.05 });
    clang(410, 0.34, 0.045, 0.03).forEach(e => playToneShape(ctx, e));
    playTone({ freq: 95, endFreq: 42, duration: 0.2, type: 'sine', gain: 0.13, when: 0.03 });
  }

  const STUMP_SPEC = {
    head: { parent: 'neck',   x: 130, y: 136, rx: 11.5, ry: 5 },
    armL: { parent: 'torso',  x: 92,  y: 182, rx: 5.8,  ry: 10 },
    armR: { parent: 'torso',  x: 168, y: 182, rx: 5.8,  ry: 10 },
    legL: { parent: 'pelvis', x: 111, y: 338, rx: 11.5, ry: 5.5 },
    legR: { parent: 'pelvis', x: 149, y: 338, rx: 11.5, ry: 5.5 },
  };

  function addStump(zone) {
    const spec = STUMP_SPEC[zone];
    const parent = spec && ZONE_LAYER[spec.parent];
    if (!parent || stumpElements[zone]) return;
    const NS = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'limb-stump');
    g.setAttribute('pointer-events', 'none');
    const add = (tag, attrs) => {
      const el = document.createElementNS(NS, tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      g.appendChild(el);
      return el;
    };
    const { x, y, rx, ry } = spec;

    // dark socket rim
    add('ellipse', { cx: x, cy: y, rx: (rx * 1.3).toFixed(1), ry: (ry * 1.3).toFixed(1), fill: 'rgba(18,10,12,0.55)' });
    // open socket
    add('ellipse', { cx: x, cy: y, rx: rx.toFixed(1), ry: ry.toFixed(1), fill: '#3d0509' });
    // coolant welling up
    add('ellipse', { cx: x, cy: y, rx: (rx * 0.72).toFixed(1), ry: (ry * 0.68).toFixed(1), fill: '#a4111f' });
    add('ellipse', { cx: (x - rx * 0.2).toFixed(1), cy: (y - ry * 0.15).toFixed(1), rx: (rx * 0.34).toFixed(1), ry: (ry * 0.28).toFixed(1), fill: 'rgba(255,125,125,0.45)' });
    // torn edge highlight
    add('path', {
      d: `M ${(x - rx).toFixed(1)} ${y} Q ${x} ${(y - ry * 1.5).toFixed(1)} ${(x + rx).toFixed(1)} ${y}`,
      fill: 'none', stroke: 'rgba(215,160,120,0.5)', 'stroke-width': '1.2', 'stroke-linecap': 'round',
    });
    // torn wires
    for (let i = 0; i < 3; i++) {
      const a = rand(0, Math.PI * 2), l = rand(3, 6);
      add('line', {
        x1: (x + Math.cos(a) * rx * 0.4).toFixed(1), y1: (y + Math.sin(a) * ry * 0.4).toFixed(1),
        x2: (x + Math.cos(a) * (rx + l)).toFixed(1), y2: (y + Math.sin(a) * (ry + l)).toFixed(1),
        stroke: '#1b1f24', 'stroke-width': '0.9', 'stroke-linecap': 'round',
      });
    }
    parent.appendChild(g);
    stumpElements[zone] = g;
  }

  function detachLimb(zone, tool) {
    const st = limbState[zone];
    if (!st || st.detached) return false;
    const g = LIMB_LAYER[zone];
    if (!g) return false;

    st.detached = true;
    st.hp = 0;

    let bbox;
    try { bbox = g.getBBox(); } catch (err) { bbox = { x: 0, y: 0, width: 260, height: 520 }; }

    const [px, py] = LIMB_PIVOT[zone];
    st.fall = {
      dx: 0, dy: 0, ang: 0,
      vx: (Math.random() < 0.5 ? -1 : 1) * rand(35, 100),
      vy: rand(-150, -40),
      va: (Math.random() < 0.5 ? -1 : 1) * rand(110, 300),
      bbox: { x: bbox.x, y: bbox.y, w: bbox.width, h: bbox.height },
      settled: false,
    };

    // stop the limb's own spring
    const sp = limbs[LIMB_SPRING[zone]];
    if (sp) { sp.a = 0; sp.v = 0; }
    if (zone === 'head') { limbs.neck.a = 0; limbs.neck.v = 0; }

    g.classList.add('limb-detached');
    g.style.pointerEvents = 'none';
    // bring to front so the limb is visible while it falls
    if (dummyRoot) dummyRoot.appendChild(g);

    addStump(zone);

    // coolant + sparks at the joint
    const c = svgToClient(px, py);
    burstCoolant(c.x, c.y, 28, 1.5);
    spawnParticles(c.x, c.y, { power: 2.1 });
    playDetachSound();

    const lines = OUCH_DETACH[zone] || OUCH_DETACH.armL;
    const phrase = lines[Math.floor(Math.random() * lines.length)];
    showSpeech(phrase);
    speakPhrase(phrase);

    ensureMotionLoop();
    return true;
  }

  function restoreLimbs() {
    for (const zone of LIMB_ZONES) {
      const st = limbState[zone];
      st.hp = LIMB_HP;
      st.detached = false;
      st.fall = null;
      const g = LIMB_LAYER[zone];
      if (g) {
        g.classList.remove('limb-detached');
        g.style.pointerEvents = '';
        g.style.transform = '';
      }
      if (stumpElements[zone]) {
        if (stumpElements[zone].parentNode) stumpElements[zone].parentNode.removeChild(stumpElements[zone]);
        delete stumpElements[zone];
      }
    }
    // restore original paint order (detached limbs were moved to the front)
    if (dummyRoot) {
      for (const el of dummyOrder) {
        if (el && el.parentNode) dummyRoot.appendChild(el);
      }
    }
    // remove damage marks attached to body parts
    while (markElements.length) {
      const m = markElements.pop();
      if (m && m.parentNode) m.parentNode.removeChild(m);
    }
  }

  // Rigid-body fall of torn-off limbs, driven from motionLoop.
  function limbBox(f, zone) {
    const [px, py] = LIMB_PIVOT[zone];
    const a = f.ang * Math.PI / 180;
    const cos = Math.cos(a), sin = Math.sin(a);
    const b = f.bbox;
    let minX = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i < 4; i++) {
      const x = i < 2 ? b.x : b.x + b.w;
      const y = i % 2 === 0 ? b.y : b.y + b.h;
      const rx = px + (x - px) * cos - (y - py) * sin + f.dx;
      const ry = py + (x - px) * sin + (y - py) * cos + f.dy;
      if (rx < minX) minX = rx;
      if (rx > maxX) maxX = rx;
      if (ry > maxY) maxY = ry;
    }
    return { minX, maxX, maxY };
  }

  function stepFallenLimbs(dt) {
    for (const zone of LIMB_ZONES) {
      const f = limbState[zone].fall;
      if (!f || f.settled) continue;
      f.vy += 1900 * dt;
      f.dx += f.vx * dt;
      f.dy += f.vy * dt;
      f.ang += f.va * dt;

      const box = limbBox(f, zone);
      // bounce on the floor
      if (box.maxY > LIMB_FLOOR) {
        f.dy -= (box.maxY - LIMB_FLOOR);
        if (f.vy > 0) {
          f.vy = -f.vy * 0.28;
          f.va *= 0.55;
          f.vx *= 0.7;
          if (Math.abs(f.vy) < 60) {
            f.vy = 0;
            f.va = 0;
            f.vx *= 0.35;
            if (Math.abs(f.vx) < 14) { f.vx = 0; f.settled = true; }
          }
        }
      }
      // keep inside the stage horizontally
      if (box.minX < LIMB_MIN_X) { f.dx += LIMB_MIN_X - box.minX; f.vx = Math.abs(f.vx) * 0.4; f.va *= 0.7; }
      if (box.maxX > LIMB_MAX_X) { f.dx -= box.maxX - LIMB_MAX_X; f.vx = -Math.abs(f.vx) * 0.4; f.va *= 0.7; }

      const g = LIMB_LAYER[zone];
      if (g) {
        g.style.transform = `translate(${f.dx.toFixed(2)}px, ${f.dy.toFixed(2)}px) rotate(${f.ang.toFixed(2)}deg)`;
      }
    }
  }

  function triggerDummyShake(power) {
    // Kept for compatibility; main movement is handled by applyHitReaction()
    dummyEl.classList.remove('hit', 'impact-heavy');
    void dummyEl.offsetWidth;
    dummyEl.classList.add(power >= 1.5 ? 'impact-heavy' : 'hit');
  }

  // --------------------------------------------------
  // DUMMY MOVEMENT (free walking around the arena: recoil + stagger + spring)
  // --------------------------------------------------
  let arenaBoundsKey = '';
  let arenaBoundsValue = null;

  function getArenaBounds() {
    // Available travel of Vita's standing spot across the whole arena
    // (relative to her default bottom-centered position).
    const wrap = dummyWrapEl;
    const wrapW = wrap ? wrap.clientWidth : 600;
    const wrapH = wrap ? wrap.clientHeight : 560;
    // Recompute only when the layout could have changed (cheap for 60 fps).
    const key = wrapW + 'x' + wrapH + '@' + window.innerWidth + 'x' + window.innerHeight;
    if (arenaBoundsValue && key === arenaBoundsKey) return arenaBoundsValue;
    let dummyW = 205, dummyH = 410;
    if (dummyEl) {
      // Computed width/height are layout sizes in px (SVG elements have no
      // offsetWidth, and getBoundingClientRect grows when the figure is tilted).
      const cs = window.getComputedStyle(dummyEl);
      const w = parseFloat(cs.width);
      const h = parseFloat(cs.height);
      if (w > 0) dummyW = w;
      if (h > 0) dummyH = h;
    }
    const padX = Math.max(10, wrapW * 0.02);
    // Extra side margin so a tilted figure (rotate up to ~24deg around 75% height)
    // and the slight depth scale-up never poke outside the arena frame.
    const rotMargin = dummyH * 0.12 + dummyW * 0.05;
    const maxX = Math.max(20, (wrapW - dummyW) / 2 - padX - rotMargin);

    let padBottom = 36;
    if (wrap) {
      const pb = parseFloat(window.getComputedStyle(wrap).paddingBottom);
      if (!isNaN(pb)) padBottom = pb;
    }
    // Keep a small strip at the top clear for the speech bubble / chamber labels.
    const topLimit = Math.min(wrapH * 0.10, 60);
    const maxUp = Math.max(24, wrapH - padBottom - dummyH - topLimit);
    const maxDown = Math.max(6, padBottom - 10);
    arenaBoundsKey = key;
    arenaBoundsValue = { maxX, maxUp, maxDown, dummyW, dummyH, wrapW, wrapH };
    return arenaBoundsValue;
  }

  function applyHitReaction(clientX, clientY, tool) {
    const rect = dummyEl.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const centerY = rect.top + rect.height * 0.5;
    const relX = clamp((clientX - centerX) / (rect.width * 0.5), -1, 1);
    const relY = clamp((clientY - centerY) / (rect.height * 0.5), -1, 1);
    const power = clamp(tool.power, 0.5, 2.6);
    const bounds = getArenaBounds();

    // Direction of the shove: away from the impact point in 2D.
    // Left side → thrown right, right side → thrown left,
    // top → pushed down/back, legs → lifted up/away across the map.
    const dirX = relX < -0.08 ? 1 : relX > 0.08 ? -1 : (Math.random() < 0.5 ? 1 : -1);
    let dirY = relY < -0.18 ? 1 : relY > 0.18 ? -1 : 0;
    if (dirY === 0 && Math.random() < 0.45) dirY = Math.random() < 0.5 ? 1 : -1;

    // 1) Stagger step: she relocates across the arena floor and stays there.
    const stepX = (14 + power * 20) * rand(0.85, 1.25);
    const stepY = (10 + power * 14) * rand(0.85, 1.2);
    motion.baseX = clamp(motion.baseX + dirX * stepX, -bounds.maxX, bounds.maxX);
    motion.baseY = clamp(motion.baseY + dirY * stepY, -bounds.maxUp, bounds.maxDown);

    // 2) Knockback velocity: she visibly slides/skips to the new spot,
    //    overshoots a little and rocks to a stop there.
    motion.velX += dirX * (225 + power * 200);
    motion.velY += dirY * (185 + power * 165) + (dirY === 0 ? rand(-20, 20) : 0);
    motion.velRot += dirX * (32 + power * 27) + rand(-6, 6);

    // Clamp velocities so it doesn't fly away
    motion.velX = clamp(motion.velX, -760, 760);
    motion.velY = clamp(motion.velY, -520, 420);
    motion.velRot = clamp(motion.velRot, -125, 125);

    // Limb reactions (head/arms/legs) depending on hit zone & direction
    const headZone = relY < -0.35;
    const legZone = relY > 0.45;
    const hitLeft = relX < -0.05;

    // Head whiplash (lags behind the body shove)
    limbs.head.v += -dirX * power * 135 + rand(-35, 35) * power + (headZone ? -dirX * power * 55 : 0);
    limbs.neck.v += -dirX * power * 70;
    limbs.torso.v += dirX * power * 80 + dirY * power * 18;

    // Both arms lag behind the shove, the arm on the hit side flails more.
    const armKick = 95 * power + 30;
    limbs.armL.v += dirX * armKick * (hitLeft ? 1.35 : 1) + rand(-18, 18);
    limbs.armR.v += dirX * armKick * (hitLeft ? 1 : 1.3) + rand(-18, 18);

    // Legs "step": trailing leg kicks harder, legs buckle on a low hit.
    const legKick = 38 + power * 26;
    limbs.legL.v += dirX * legKick * (dirX > 0 ? 1.25 : 0.7) - dirY * legKick * 0.45 + (legZone ? rand(-26, 26) : 0);
    limbs.legR.v += dirX * legKick * (dirX < 0 ? 1.25 : 0.7) - dirY * legKick * 0.45 + (legZone ? rand(-26, 26) : 0);

    ensureMotionLoop();
  }

  function ensureMotionLoop() {
    if (motion.raf) return;
    motion.lastTime = performance.now();
    motion.raf = requestAnimationFrame(motionLoop);
  }

  function applyLimbTransforms(timeMs) {
    // Subtle idle sway so dummy is never fully static
    const t = timeMs * 0.001;
    const idle = state.broken ? 0.15 : 1;
    const breath = Math.sin(t * 1.6) * 1.2 * idle;
    const sway = Math.sin(t * 0.9) * 0.8 * idle;
    const headIdle = Math.sin(t * 1.2) * 1.8 * idle;
    const armIdle = Math.sin(t * 1.1) * 2.2 * idle;
    const legIdle = Math.sin(t * 0.8 + 0.4) * 0.6 * idle;

    const headA = limbs.head.a + headIdle;
    const neckA = limbs.neck.a + headIdle * 0.35;
    const torsoA = limbs.torso.a + breath * 0.25;
    const armLA = limbs.armL.a + armIdle;
    const armRA = limbs.armR.a - armIdle;
    const legLA = limbs.legL.a + legIdle + sway * 0.3;
    const legRA = limbs.legR.a - legIdle - sway * 0.3;

    // Detached limbs are animated by stepFallenLimbs(), not by the springs.
    if (partHead && !limbState.head.detached) partHead.style.transform = `rotate(${headA.toFixed(2)}deg)`;
    if (partNeck) partNeck.style.transform = `rotate(${neckA.toFixed(2)}deg)`;
    if (partTorso) partTorso.style.transform = `rotate(${torsoA.toFixed(2)}deg) translateY(${(breath * 0.15).toFixed(2)}px)`;
    if (partLeftArm && !limbState.armL.detached) partLeftArm.style.transform = `rotate(${armLA.toFixed(2)}deg)`;
    if (partRightArm && !limbState.armR.detached) partRightArm.style.transform = `rotate(${armRA.toFixed(2)}deg)`;
    if (partLeftLeg && !limbState.legL.detached) partLeftLeg.style.transform = `rotate(${legLA.toFixed(2)}deg)`;
    if (partRightLeg && !limbState.legR.detached) partRightLeg.style.transform = `rotate(${legRA.toFixed(2)}deg)`;

    // Keep the whole dummy slightly "alive"
    if (dummyRoot) {
      const rootBob = Math.sin(t * 1.6) * 0.6 * idle;
      dummyRoot.style.transform = `translateY(${rootBob.toFixed(2)}px)`;
    }
  }

  // Spring for limb angles: a in degrees, v in degrees/second.
  function stepSpring(obj, spring, damping, dt, maxAngle) {
    obj.v += (-obj.a * spring - obj.v * damping) * dt;
    obj.a += obj.v * dt;
    if (maxAngle) obj.a = clamp(obj.a, -maxAngle, maxAngle);
    // settle small values
    if (Math.abs(obj.a) < 0.03 && Math.abs(obj.v) < 0.08) { obj.a = 0; obj.v = 0; }
  }

  function motionLoop(now) {
    const dt = clamp((now - motion.lastTime) / 1000, 0, 0.032);
    motion.lastTime = now;

    const b = getArenaBounds();
    motion.baseX = clamp(motion.baseX, -b.maxX, b.maxX);
    motion.baseY = clamp(motion.baseY, -b.maxUp, b.maxDown);

    // Body: soft spring around the standing spot → she travels visibly,
    // slides a little past the spot and rocks to a stop there.
    motion.velX += (-(motion.offsetX - motion.baseX) * 52 - motion.velX * 4.0) * dt;
    motion.velY += (-(motion.offsetY - motion.baseY) * 44 - motion.velY * 4.4) * dt;
    motion.velRot += (-motion.rot * 46 - motion.velRot * 4.3) * dt;

    motion.offsetX += motion.velX * dt;
    motion.offsetY += motion.velY * dt;
    motion.rot += motion.velRot * dt;

    // Bounce/stop at the arena walls instead of leaving the map
    if (motion.offsetX > b.maxX) {
      motion.offsetX = b.maxX;
      if (motion.velX > 0) motion.velX *= -0.35;
    } else if (motion.offsetX < -b.maxX) {
      motion.offsetX = -b.maxX;
      if (motion.velX < 0) motion.velX *= -0.35;
    }
    if (motion.offsetY > b.maxDown) {
      motion.offsetY = b.maxDown;
      if (motion.velY > 0) motion.velY *= -0.3;
    } else if (motion.offsetY < -b.maxUp) {
      motion.offsetY = -b.maxUp;
      if (motion.velY < 0) motion.velY *= -0.3;
    }
    motion.rot = clamp(motion.rot, -24, 24);

    // Settle body at its standing spot
    if (Math.abs(motion.offsetX - motion.baseX) < 0.08 && Math.abs(motion.offsetY - motion.baseY) < 0.08 && Math.abs(motion.rot) < 0.04 &&
        Math.abs(motion.velX) < 0.1 && Math.abs(motion.velY) < 0.1 && Math.abs(motion.velRot) < 0.06) {
      motion.offsetX = motion.baseX; motion.offsetY = motion.baseY; motion.rot = 0;
      motion.velX = 0; motion.velY = 0; motion.velRot = 0;
    }

    // Depth scaling: farther (up/back) = a bit smaller, closer (down/front) = a bit bigger
    const depthScale = motion.offsetY < 0
      ? 1 + (motion.offsetY / b.maxUp) * 0.16
      : 1 + (motion.offsetY / b.maxDown) * 0.05;

    // Limb springs (separate tuning for natural feel)
    stepSpring(limbs.head, 95, 7.5, dt, 42);
    stepSpring(limbs.neck, 110, 8.5, dt, 24);
    stepSpring(limbs.torso, 85, 8, dt, 22);
    stepSpring(limbs.armL, 62, 5.0, dt, 62);
    stepSpring(limbs.armR, 62, 5.0, dt, 62);
    stepSpring(limbs.legL, 82, 6.8, dt, 26);
    stepSpring(limbs.legR, 82, 6.8, dt, 26);

    // Torn-off limbs fall and bounce on their own
    stepFallenLimbs(dt);

    // Apply transforms
    dummyEl.style.transform = `translate(${motion.offsetX.toFixed(2)}px, ${motion.offsetY.toFixed(2)}px) rotate(${motion.rot.toFixed(2)}deg) scale(${depthScale.toFixed(3)})`;
    if (dummyShadowEl) {
      const shadowScale = (b.dummyW / 210) * depthScale;
      dummyShadowEl.style.transform = `translate(${motion.offsetX.toFixed(2)}px, ${(motion.offsetY * 0.94).toFixed(2)}px) scale(${shadowScale.toFixed(3)})`;
      dummyShadowEl.style.opacity = clamp(0.95 - (1 - depthScale) * 1.6, 0.5, 1).toFixed(2);
    }
    applyLimbTransforms(now);

    // Keep running for idle animation (cheap)
    motion.raf = requestAnimationFrame(motionLoop);
  }

  function resetMotion() {
    motion.offsetX = motion.offsetY = motion.rot = 0;
    motion.velX = motion.velY = motion.velRot = 0;
    motion.baseX = 0;
    motion.baseY = 0;
    if (dummyShadowEl) {
      dummyShadowEl.style.transform = '';
      dummyShadowEl.style.opacity = '';
    }
    for (const k of Object.keys(limbs)) { limbs[k].a = 0; limbs[k].v = 0; }
    dummyEl.style.transform = '';
    if (dummyRoot) dummyRoot.style.transform = '';
    if (partHead) partHead.style.transform = '';
    if (partNeck) partNeck.style.transform = '';
    if (partTorso) partTorso.style.transform = '';
    if (partLeftArm) partLeftArm.style.transform = '';
    if (partRightArm) partRightArm.style.transform = '';
    if (partLeftLeg) partLeftLeg.style.transform = '';
    if (partRightLeg) partRightLeg.style.transform = '';
  }

  function spawnHitMarker(clientX, clientY) {
    const vpRect = stageViewportEl.getBoundingClientRect();
    const x = clientX - vpRect.left;
    const y = clientY - vpRect.top;
    hitMarkerEl.style.left = x + 'px';
    hitMarkerEl.style.top = y + 'px';
    hitMarkerEl.classList.remove('show');
    void hitMarkerEl.offsetWidth;
    hitMarkerEl.classList.add('show');
  }

  function spawnFloatDamage(clientX, clientY, dmg, crit) {
    const vpRect = stageViewportEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'float-dmg' + (crit ? ' crit' : '');
    el.textContent = '-' + dmg;
    el.style.left = (clientX - vpRect.left) + 'px';
    el.style.top = (clientY - vpRect.top) + 'px';
    stageViewportEl.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  function breakDummy(lastTool) {
    state.broken = true;
    state.durability = 0;
    updateDurabilityUI();
    setStatus(true);
    dummyWrapEl.classList.add('broken');
    brokenSummaryEl.textContent =
      `Прочность исчерпана после ${state.hits} ударов (суммарный урон: ${state.totalDamage}). ` +
      `Последний инструмент: ${lastTool.name}.`;
    setLog(`<span class="log-tool">Тест завершён.</span> Вита выведена из строя. Доступен сброс.`);

    // burst of coolant
    const rect = dummyEl.getBoundingClientRect();
    burstCoolant(rect.left + rect.width * 0.5, rect.top + rect.height * 0.4, 36, 2.2);

    // a bit of final wobble + sound/speech
    motion.velX += (Math.random() - 0.5) * 160;
    motion.velY += 55;
    motion.velRot += (Math.random() - 0.5) * 60;
    ensureMotionLoop();
    playBreakSound();
    sayBroken();
  }

  function pulseBrokenOverlay() {
    const card = dummyWrapEl.querySelector('.broken-card');
    if (!card) return;
    card.style.transform = 'scale(0.98)';
    setTimeout(() => { card.style.transform = ''; }, 120);
  }

  function resetDummy() {
    state.durability = MAX_DURABILITY;
    state.hits = 0;
    state.totalDamage = 0;
    state.broken = false;
    dummyWrapEl.classList.remove('broken');
    damageMarksEl.innerHTML = '';
    restoreLimbs();
    clearParticles();
    resetMotion();
    if (speechBubbleEl) speechBubbleEl.classList.remove('show');
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    updateDurabilityUI();
    setStatus(false);
    setLog('Система сброшена. Манекен восстановлен. Выберите инструмент для начала теста.');
  }

  // --------------------------------------------------
  // DAMAGE MARKS (SVG on the dummy)
  // --------------------------------------------------
  // Weapon-specific mark styles. If a tool isn't listed here the default
  // for its damage type is used (see DEFAULT_MARK_BY_TYPE).
  const MARK_BY_ID = {
    10: 'cut', 14: 'cut', 15: 'cut', 16: 'cut', 17: 'stab', 18: 'stab', 19: 'cut', 20: 'stab', 21: 'cut', 22: 'stab',
    23: 'drill', 24: 'drill', 25: 'saw', 26: 'saw', 27: 'saw', 28: 'drill', 29: 'nail', 30: 'burn', 31: 'bruise',
    32: 'saw', 33: 'saw', 34: 'drill',
    35: 'shock', 36: 'shock', 37: 'burn', 38: 'burn', 39: 'burn', 40: 'shock', 41: 'bruise', 42: 'burn', 43: 'frost',
    44: 'shock', 45: 'burn',
    46: 'bullet', 47: 'stab', 48: 'stab', 49: 'bullet', 50: 'crater', 51: 'crater', 52: 'bullet', 53: 'heavy',
    54: 'heavy', 55: 'crater',
  };
  const DEFAULT_MARK_BY_TYPE = {
    sharp: 'cut', power: 'saw', energy: 'burn', blast: 'crater', heavy: 'heavy', blunt: 'bruise',
  };

  function addDamageMark(clientX, clientY, tool, layerGroup) {
    // Map click position to SVG coordinates
    const pt = clientToSvgPoint(clientX, clientY);
    if (!pt) return;

    // Keep the DOM light: drop the oldest marks first.
    const MAX_MARKS = 140;
    while (markElements.length >= MAX_MARKS) {
      const old = markElements.shift();
      if (old && old.parentNode) old.parentNode.removeChild(old);
    }

    const NS = 'http://www.w3.org/2000/svg';
    const make = (tag, attrs) => {
      const el = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
      g.appendChild(el);
      return el;
    };

    // Marks live inside the body part that was hit, so they move (and fly off)
    // together with that limb.
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'damage-layer');
    g.setAttribute('pointer-events', 'none');

    const intensity = clamp(tool.power, 0.6, 2.6);
    const kind = MARK_BY_ID[tool.id] || DEFAULT_MARK_BY_TYPE[tool.type] || 'bruise';
    const cx = clamp(pt.x, 26, 234);
    const cy = clamp(pt.y, 24, 494);

    const clampX = v => clamp(v, 12, 248);
    const clampY = v => clamp(v, 12, 506);

    // Organic closed blotch (smooth random blob — no perfect circles/ellipses).
    const blob = (x, y, rx, ry, rough, n) => {
      n = n || 9;
      const rot = rand(0, Math.PI * 2);
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rot;
        const k = 1 + rand(-rough, rough);
        pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
      }
      let d = `M ${((pts[n - 1][0] + pts[0][0]) / 2).toFixed(1)} ${((pts[n - 1][1] + pts[0][1]) / 2).toFixed(1)} `;
      for (let i = 0; i < n; i++) {
        const p = pts[i], q = pts[(i + 1) % n];
        d += `Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)} `;
      }
      return d + 'Z';
    };

    // Coolant trickle: tapered wet streak running down from (x, y).
    const drip = (x, y, len, w, opacity) => {
      const bend = rand(-2.4, 2.4);
      const d = `M ${(x - w * 0.55).toFixed(1)} ${y.toFixed(1)} ` +
        `C ${(x - w * 0.9 + bend * 0.3).toFixed(1)} ${(y + len * 0.45).toFixed(1)} ${(x - w * 0.5 + bend).toFixed(1)} ${(y + len * 0.8).toFixed(1)} ${(x + bend).toFixed(1)} ${(y + len).toFixed(1)} ` +
        `C ${(x + w * 0.75 + bend).toFixed(1)} ${(y + len * 0.78).toFixed(1)} ${(x + w * 0.85 + bend * 0.3).toFixed(1)} ${(y + len * 0.42).toFixed(1)} ${(x + w * 0.55).toFixed(1)} ${y.toFixed(1)} Z`;
      make('path', { d, fill: '#a8101c', opacity: (opacity == null ? 0.78 : opacity).toFixed(2) });
      make('path', {
        d: `M ${(x - w * 0.15).toFixed(1)} ${(y + len * 0.15).toFixed(1)} Q ${(x + bend * 0.5).toFixed(1)} ${(y + len * 0.5).toFixed(1)} ${(x + bend).toFixed(1)} ${(y + len * 0.82).toFixed(1)}`,
        fill: 'none', stroke: 'rgba(255,150,150,0.4)', 'stroke-width': (w * 0.35).toFixed(2), 'stroke-linecap': 'round',
      });
    };

    // Fine spray: tiny tapered streaks flying away from the wound.
    const spatter = (x, y, count, spread, scale) => {
      scale = scale || 1;
      for (let i = 0; i < count; i++) {
        const a = rand(0, Math.PI * 2);
        const d0 = rand(spread * 0.35, spread);
        const sx = clamp(x + Math.cos(a) * d0, 12, 248);
        const sy = clamp(y + Math.sin(a) * d0 * 0.85, 12, 506);
        const len = rand(1.4, 3.4) * scale;
        const w = rand(0.45, 0.95) * scale;
        const ux = Math.cos(a), uy = Math.sin(a);
        const nx = -uy, ny = ux;
        const d = `M ${(sx - ux * len).toFixed(1)} ${(sy - uy * len).toFixed(1)} ` +
          `L ${(sx + nx * w).toFixed(1)} ${(sy + ny * w).toFixed(1)} ` +
          `L ${(sx + ux * len * 0.55).toFixed(1)} ${(sy + uy * len * 0.55).toFixed(1)} ` +
          `L ${(sx - nx * w).toFixed(1)} ${(sy - ny * w).toFixed(1)} Z`;
        make('path', { d, fill: '#b3121f', opacity: rand(0.5, 0.85).toFixed(2) });
      }
    };

    // Cut/slash: reddened skin + dark gaping wound + wet inner glow + torn bright edge.
    const slash = (x1, y1, x2, y2, opts) => {
      opts = opts || {};
      const depth = opts.depth == null ? 1 : opts.depth;
      const L = Math.hypot(x2 - x1, y2 - y1) || 1;
      const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      const nx = -uy, ny = ux;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const bulge = L * rand(0.06, 0.11);
      const gap = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(mx + nx * bulge).toFixed(1)} ${(my + ny * bulge).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} ` +
        `Q ${(mx - nx * bulge * 0.32).toFixed(1)} ${(my - ny * bulge * 0.32).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
      // inflamed skin around the cut
      make('path', {
        d: gap, fill: 'none', stroke: `rgba(214,62,72,${(0.22 * depth).toFixed(2)})`,
        'stroke-width': (5.5 * depth).toFixed(1), 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
      });
      // open wound
      make('path', { d: gap, fill: '#4c060c', stroke: '#2a0306', 'stroke-width': '0.5' });
      // wet inner glow
      make('path', {
        d: `M ${(x1 + ux * L * 0.12).toFixed(1)} ${(y1 + uy * L * 0.12).toFixed(1)} Q ${(mx + nx * bulge * 0.45).toFixed(1)} ${(my + ny * bulge * 0.45).toFixed(1)} ${(x2 - ux * L * 0.12).toFixed(1)} ${(y2 - uy * L * 0.12).toFixed(1)}`,
        fill: 'none', stroke: 'rgba(190,28,38,0.9)', 'stroke-width': (1.1 * depth).toFixed(2), 'stroke-linecap': 'round',
      });
      // torn bright edge
      make('path', {
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(mx + nx * bulge).toFixed(1)} ${(my + ny * bulge).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: 'none', stroke: 'rgba(255,170,170,0.55)', 'stroke-width': (0.7 * depth).toFixed(2), 'stroke-linecap': 'round',
      });
      // peeled skin flake on one edge
      const f = rand(0.3, 0.7);
      const fx = x1 + ux * L * f, fy = y1 + uy * L * f;
      const fl = rand(2.2, 4.2);
      make('path', {
        d: `M ${(fx + nx * bulge * 0.15).toFixed(1)} ${(fy + ny * bulge * 0.15).toFixed(1)} ` +
          `L ${(fx + nx * (bulge * 0.15 + fl)).toFixed(1)} ${(fy + ny * (bulge * 0.15 + fl)).toFixed(1)} ` +
          `L ${(fx + ux * fl * 0.9 + nx * bulge * 0.15).toFixed(1)} ${(fy + uy * fl * 0.9 + ny * bulge * 0.15).toFixed(1)} Z`,
        fill: 'rgba(240,200,170,0.45)', stroke: 'rgba(120,60,40,0.4)', 'stroke-width': '0.4',
      });
    };

    if (kind === 'cut') {
      // ---- SLASHES: deep crimson cuts with raw edges and coolant ----------------------------------
      const cnt = 1 + (Math.random() < 0.45 ? 1 : 0) + (intensity > 1.35 ? 1 : 0);
      for (let i = 0; i < cnt; i++) {
        const len = rand(11, 19) * (0.75 + intensity * 0.4);
        const ang = rand(-Math.PI, Math.PI);
        const ox = i ? rand(-4, 4) : 0, oy = i ? rand(-4, 4) : 0;
        const mx = clampX(cx + ox), my = clampY(cy + oy);
        const dx = Math.cos(ang) * len * 0.5, dy = Math.sin(ang) * len * 0.5;
        slash(clampX(mx - dx), clampY(my - dy), clampX(mx + dx), clampY(my + dy), { depth: 0.85 + intensity * 0.14 });
      }
      spatter(cx, cy, 2 + Math.floor(intensity * 1.2), 9 + intensity * 3.5, 0.9);
      const nDrip = 1 + (Math.random() < 0.35 ? 1 : 0);
      for (let i = 0; i < nDrip; i++) {
        drip(clamp(cx + rand(-5, 5), 16, 244), clamp(cy + rand(1, 4), 14, 500), rand(10, 22) * (0.7 + intensity * 0.3), rand(0.8, 1.3), 0.8);
      }

    } else if (kind === 'stab') {
      // ---- PUNCTURE / STAB WOUND: narrow slit + dark puncture + trickle -----------------------------
      const len = rand(7, 11) * (0.8 + intensity * 0.35);
      const ang = Math.PI / 2 + rand(-0.55, 0.55);
      const dx = Math.cos(ang) * len * 0.5, dy = Math.sin(ang) * len * 0.5;
      const rr = 6.5 * (0.7 + intensity * 0.35);
      make('path', { d: blob(cx, cy, rr, rr * 0.9, 0.25, 8), fill: 'rgba(120,36,64,0.25)' });
      slash(clampX(cx - dx), clampY(cy - dy), clampX(cx + dx), clampY(cy + dy), { depth: 0.75 + intensity * 0.1 });
      // dark puncture at the center
      make('path', { d: blob(cx, cy, 1.9, 2.6, 0.25, 6), fill: '#1c0305' });
      spatter(cx, cy, 2 + Math.floor(intensity), 7 + intensity * 2, 0.75);
      if (Math.random() < 0.75) {
        drip(clamp(cx + rand(-2, 2), 16, 244), clamp(cy + 2, 14, 500), rand(9, 20) * (0.7 + intensity * 0.3), rand(0.7, 1.15), 0.82);
      }

    } else if (kind === 'nail') {
      // ---- NAIL: punctured plate + bent nail sticking out -------------------------------------------
      make('path', { d: blob(cx, cy, 4.4, 4.4, 0.28, 8), fill: 'rgba(70,20,20,0.35)', stroke: 'rgba(40,20,18,0.55)', 'stroke-width': '0.7' });
      make('path', { d: blob(cx, cy, 1.5, 1.5, 0.25, 6), fill: '#0d0605' });
      const a = rand(0, Math.PI * 2), L = rand(6, 10);
      const nx = cx + Math.cos(a) * L, ny = cy + Math.sin(a) * L;
      make('line', { x1: cx.toFixed(1), y1: cy.toFixed(1), x2: nx.toFixed(1), y2: ny.toFixed(1), stroke: '#b9c1c9', 'stroke-width': '1.5', 'stroke-linecap': 'round' });
      make('line', { x1: (cx + 0.4).toFixed(1), y1: (cy + 0.4).toFixed(1), x2: nx.toFixed(1), y2: ny.toFixed(1), stroke: 'rgba(20,24,28,0.55)', 'stroke-width': '0.5', 'stroke-linecap': 'round' });
      make('circle', { cx: nx.toFixed(1), cy: ny.toFixed(1), r: '1.7', fill: '#8f98a1', stroke: '#2a3037', 'stroke-width': '0.5' });
      for (let i = 0; i < 2; i++) {
        const la = rand(0, Math.PI * 2), ll = rand(4, 8);
        make('polyline', {
          points: `${cx.toFixed(1)},${cy.toFixed(1)} ${(cx + Math.cos(la) * ll * 0.5 + rand(-1.5, 1.5)).toFixed(1)},${(cy + Math.sin(la) * ll * 0.5 + rand(-1.5, 1.5)).toFixed(1)} ${(cx + Math.cos(la) * ll).toFixed(1)},${(cy + Math.sin(la) * ll).toFixed(1)}`,
          fill: 'none', stroke: 'rgba(40,24,20,0.6)', 'stroke-width': '0.7', 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
        });
      }
      if (Math.random() < 0.5) drip(clamp(cx + rand(-2, 2), 16, 244), clamp(cy + 2, 14, 500), rand(6, 13), rand(0.55, 0.85), 0.75);

    } else if (kind === 'drill') {
      // ---- DRILL / JACKHAMMER: drilled hole with torn metal rim, shavings and cracks ---------------
      const r0 = 2.2 * (0.85 + intensity * 0.22);
      make('path', { d: blob(cx, cy, r0 * 3.2, r0 * 3.0, 0.25, 9), fill: 'rgba(40,30,26,0.2)' });
      make('path', { d: blob(cx, cy, r0 * 1.45, r0 * 1.4, 0.22, 8), fill: '#5a4a44' });
      make('path', { d: blob(cx, cy, r0 * 1.45, r0 * 1.4, 0.22, 8), fill: 'none', stroke: 'rgba(225,235,240,0.55)', 'stroke-width': '0.8' });
      make('path', { d: blob(cx, cy, r0, r0, 0.12, 7), fill: '#0a0505' });
      // spiral shavings
      const nShav = 5 + Math.floor(rand(0, 3));
      for (let i = 0; i < nShav; i++) {
        const a = rand(0, Math.PI * 2), rr = rand(r0 * 1.7, r0 * 3.4);
        const sx = clampX(cx + Math.cos(a) * rr), sy = clampY(cy + Math.sin(a) * rr);
        const aa = rand(0, Math.PI * 2), l = rand(2.5, 5);
        make('path', {
          d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} q ${(Math.cos(aa) * l).toFixed(1)} ${(Math.sin(aa) * l * 0.4).toFixed(1)} ${(Math.cos(aa + 1.3) * l).toFixed(1)} ${(Math.sin(aa + 1.3) * l).toFixed(1)}`,
          fill: 'none', stroke: Math.random() < 0.5 ? 'rgba(200,208,214,0.75)' : 'rgba(120,128,136,0.7)', 'stroke-width': '0.9', 'stroke-linecap': 'round',
        });
      }
      // hairline cracks
      for (let i = 0; i < 3; i++) {
        const a = rand(0, Math.PI * 2);
        const pts = [`${cx.toFixed(1)},${cy.toFixed(1)}`];
        let px = cx, py = cy;
        for (let s = 0; s < 3; s++) {
          px = clampX(px + Math.cos(a + rand(-0.5, 0.5)) * rand(2.5, 5));
          py = clampY(py + Math.sin(a + rand(-0.5, 0.5)) * rand(2.5, 5));
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        make('polyline', { points: pts.join(' '), fill: 'none', stroke: 'rgba(44,26,22,0.7)', 'stroke-width': '0.7', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      }
      if (Math.random() < 0.6) drip(clamp(cx + rand(-2, 2), 16, 244), clamp(cy + 2, 14, 500), rand(8, 16), rand(0.6, 1.0), 0.78);

    } else if (kind === 'saw') {
      // ---- SAW / GRINDER: ragged zipper-like tear ---------------------------------------------------
      const len = rand(16, 28) * (0.7 + intensity * 0.42);
      const ang = rand(-Math.PI, Math.PI);
      const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
      const teeth = 6 + Math.floor(len / 4);
      // inflamed band
      make('line', {
        x1: (cx - ux * len / 2).toFixed(1), y1: (cy - uy * len / 2).toFixed(1),
        x2: (cx + ux * len / 2).toFixed(1), y2: (cy + uy * len / 2).toFixed(1),
        stroke: 'rgba(214,62,72,0.2)', 'stroke-width': '9', 'stroke-linecap': 'round',
      });
      const pts = [];
      for (let i = 0; i <= teeth; i++) {
        const k = i / teeth - 0.5;
        const t = k * len;
        const tooth = (i % 2 === 0 ? 1 : -1) * rand(1.4, 2.6) * (1 - Math.abs(k) * 1.2);
        pts.push([clampX(cx + ux * t + nx * tooth), clampY(cy + uy * t + ny * tooth)]);
      }
      const toPath = (arr) => arr.map((p, i) => (i === 0 ? 'M ' : 'L ') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      const jag = toPath(pts);
      // wide dark gouge
      make('path', { d: jag, fill: 'none', stroke: '#3a060b', 'stroke-width': (2.6 + intensity * 0.7).toFixed(1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      // bright tearing inside
      make('path', { d: jag, fill: 'none', stroke: 'rgba(200,40,50,0.85)', 'stroke-width': (1.05 + intensity * 0.2).toFixed(1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      // pale torn lip
      make('path', {
        d: toPath(pts.map(p => [p[0] + nx * 1.3, p[1] + ny * 1.3])),
        fill: 'none', stroke: 'rgba(255,185,175,0.45)', 'stroke-width': '0.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      });
      // shavings / crumbs
      for (let i = 0; i < 5; i++) {
        const t = rand(-0.5, 0.5) * len, s = rand(-4, 4);
        const fx = clampX(cx + ux * t + nx * s), fy = clampY(cy + uy * t + ny * s);
        make('line', {
          x1: fx.toFixed(1), y1: fy.toFixed(1), x2: (fx + rand(-2.5, 2.5)).toFixed(1), y2: (fy + rand(0.5, 3)).toFixed(1),
          stroke: 'rgba(190,198,206,0.6)', 'stroke-width': '0.8', 'stroke-linecap': 'round',
        });
      }
      spatter(cx, cy, 3 + Math.floor(intensity), 10 + intensity * 2.5, 0.8);
      if (Math.random() < 0.7) drip(clamp(cx + rand(-4, 4), 16, 244), clamp(cy + 2, 14, 500), rand(9, 18), rand(0.75, 1.1), 0.8);

    } else if (kind === 'bullet') {
      // ---- BULLET / PELLETS: dark holes with torn rims, cracks, soot and leaking coolant -----------
      const isPellets = tool.id === 49 || /дробовик|пневматическ/i.test(tool.name || '');
      const holes = [];
      if (isPellets) {
        const n = 6 + Math.floor(rand(0, 3));
        const spread = rand(8, 13) * (0.75 + intensity * 0.2);
        make('path', { d: blob(cx, cy, spread * 1.7, spread * 1.4, 0.3, 11), fill: 'rgba(28,22,18,0.26)' });
        for (let i = 0; i < n; i++) {
          const a = rand(0, Math.PI * 2), rr = Math.sqrt(Math.random()) * spread;
          holes.push([clampX(cx + Math.cos(a) * rr), clampY(cy + Math.sin(a) * rr * 0.9), rand(1.1, 1.9)]);
        }
      } else {
        const r = 2.2 + intensity * 0.55;
        make('path', { d: blob(cx, cy, r * 3.2, r * 2.8, 0.3, 10), fill: 'rgba(28,22,18,0.28)' });
        holes.push([cx, cy, r]);
      }
      for (const h of holes) {
        const hx = h[0], hy = h[1], r = h[2];
        // dark torn rim
        make('path', { d: blob(hx, hy, r * 1.75, r * 1.6, 0.26, 8), fill: '#3a2420' });
        // the hole itself
        make('path', { d: blob(hx, hy, r, r, 0.14, 7), fill: '#080404' });
        // metal lip highlight
        make('path', {
          d: `M ${(hx - r * 1.5).toFixed(1)} ${(hy - r * 0.2).toFixed(1)} Q ${hx.toFixed(1)} ${(hy - r * 1.9).toFixed(1)} ${(hx + r * 1.5).toFixed(1)} ${(hy - r * 0.3).toFixed(1)}`,
          fill: 'none', stroke: 'rgba(240,200,180,0.4)', 'stroke-width': '0.7', 'stroke-linecap': 'round',
        });
        // radial cracks
        for (let c = 0; c < 3; c++) {
          const a = rand(0, Math.PI * 2);
          const pts = [`${hx.toFixed(1)},${hy.toFixed(1)}`];
          let px = hx, py = hy;
          for (let s = 0; s < 3; s++) {
            px = clampX(px + Math.cos(a + rand(-0.45, 0.45)) * rand(r * 1.1, r * 2.2));
            py = clampY(py + Math.sin(a + rand(-0.45, 0.45)) * rand(r * 1.1, r * 2.2));
            pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }
          make('polyline', {
            points: pts.join(' '), fill: 'none', stroke: 'rgba(34,22,18,0.72)',
            'stroke-width': (0.7 / Math.sqrt(r / 2)).toFixed(2), 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
          });
        }
      }
      // coolant leaks from the lowest hole(s)
      const lowest = holes.reduce((a, b) => (b[1] > a[1] ? b : a));
      const nD = isPellets ? 3 : 2;
      for (let i = 0; i < nD; i++) {
        drip(clamp(lowest[0] + rand(-4, 4), 16, 244), clamp(lowest[1] + rand(1, 3), 14, 500), rand(10, 24) * (0.65 + intensity * 0.28), rand(0.85, 1.4), 0.82);
      }

    } else if (kind === 'shock') {
      // ---- ELECTRIC BURN: charred entry/exit points linked by a lightning scar ---------------------
      const r = 3.2 * (0.75 + intensity * 0.25);
      const a = rand(0, Math.PI * 2), dist = rand(9, 16) * (0.8 + intensity * 0.22);
      const ex = clampX(cx + Math.cos(a) * dist), ey = clampY(cy + Math.sin(a) * dist * 0.7);
      make('path', { d: blob(cx, cy, r * 1.5, r * 1.35, 0.3, 9), fill: 'rgba(26,17,13,0.6)', stroke: 'rgba(255,170,70,0.5)', 'stroke-width': '0.8' });
      make('path', { d: blob(ex, ey, r * 1.2, r * 1.1, 0.3, 8), fill: 'rgba(26,17,13,0.55)', stroke: 'rgba(255,170,70,0.42)', 'stroke-width': '0.8' });
      // lightning scar
      const segs = 6;
      const pts = [[cx, cy]];
      for (let i = 1; i < segs; i++) {
        const k = i / segs;
        const jitter = rand(-4, 4) * (1 - Math.abs(k - 0.5));
        pts.push([cx + (ex - cx) * k - Math.sin(a) * jitter, cy + (ey - cy) * k + Math.cos(a) * jitter]);
      }
      pts.push([ex, ey]);
      const arc = pts.map((p, i) => (i === 0 ? 'M ' : 'L ') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      make('path', { d: arc, fill: 'none', stroke: 'rgba(255,190,90,0.55)', 'stroke-width': '2.4', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      make('path', { d: arc, fill: 'none', stroke: '#ffe6a8', 'stroke-width': '0.8', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      // feathering branches
      for (let i = 0; i < 4; i++) {
        const p = pts[1 + Math.floor(rand(0, pts.length - 2))];
        const ba = a + (Math.random() < 0.5 ? 1 : -1) * rand(0.7, 1.4);
        const bl = rand(3, 7);
        const ba2 = ba + rand(-0.6, 0.6);
        make('path', {
          d: `M ${p[0].toFixed(1)} ${p[1].toFixed(1)} l ${(Math.cos(ba) * bl * 0.5).toFixed(1)} ${(Math.sin(ba) * bl * 0.5).toFixed(1)} l ${(Math.cos(ba2) * bl * 0.5).toFixed(1)} ${(Math.sin(ba2) * bl * 0.5).toFixed(1)}`,
          fill: 'none', stroke: 'rgba(255,205,130,0.7)', 'stroke-width': '0.65', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        });
      }
      // soot specks
      for (let i = 0; i < 4; i++) {
        const sa = rand(0, Math.PI * 2), sr = rand(r * 1.5, r * 3);
        make('path', { d: blob(clampX(cx + Math.cos(sa) * sr), clampY(cy + Math.sin(sa) * sr), rand(0.5, 1.1), rand(0.4, 0.9), 0.3, 5), fill: 'rgba(24,16,12,0.6)' });
      }

    } else if (kind === 'burn') {
      // ---- THERMAL / PLASMA BURN: charred patch, glowing cracks, ash ---------------------------------
      const rr = rand(5.5, 8.5) * (0.72 + intensity * 0.32);
      make('path', { d: blob(cx, cy, rr * 1.9, rr * 1.7, 0.25, 10), fill: 'rgba(150,80,36,0.14)' });
      make('path', { d: blob(cx, cy, rr * 1.35, rr * 1.2, 0.28, 9), fill: 'rgba(26,15,11,0.68)', stroke: 'rgba(255,120,45,0.5)', 'stroke-width': '1' });
      make('path', { d: blob(cx + rand(-1, 1), cy + rand(-1, 1), rr * 0.65, rr * 0.58, 0.25, 8), fill: 'rgba(7,4,3,0.78)' });
      // glowing cracks
      const n = 2 + (intensity > 1.4 ? 1 : 0);
      for (let c = 0; c < n; c++) {
        const a = rand(0, Math.PI * 2);
        let px = cx, py = cy;
        const pts = [];
        for (let s = 0; s < 4; s++) {
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          px += Math.cos(a + rand(-0.7, 0.7)) * rand(3, 6) * (0.7 + intensity * 0.25);
          py += Math.sin(a + rand(-0.7, 0.7)) * rand(3, 6) * (0.7 + intensity * 0.25);
        }
        const d = pts.map((p, i) => (i === 0 ? 'M ' : 'L ') + p).join(' ');
        make('path', { d, fill: 'none', stroke: 'rgba(255,120,40,0.85)', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        make('path', { d, fill: 'none', stroke: '#ffd27a', 'stroke-width': '0.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      }
      // ash flakes
      for (let i = 0; i < 5; i++) {
        const a = rand(0, Math.PI * 2), rr2 = rr * rand(1.1, 2.2);
        make('path', { d: blob(clampX(cx + Math.cos(a) * rr2), clampY(cy + Math.sin(a) * rr2), rand(0.6, 1.3), rand(0.45, 1.0), 0.3, 5), fill: 'rgba(20,13,10,0.62)' });
      }
      if (Math.random() < 0.35) drip(clamp(cx + rand(-3, 3), 16, 244), clamp(cy + 3, 14, 500), rand(6, 11), rand(0.5, 0.8), 0.6);

    } else if (kind === 'frost') {
      // ---- CRYO FROST: pale frozen patch with branching ice crystals --------------------------------
      const rr = rand(7, 11) * (0.72 + intensity * 0.3);
      make('path', { d: blob(cx, cy, rr * 1.5, rr * 1.35, 0.25, 10), fill: 'rgba(200,236,255,0.2)', stroke: 'rgba(232,248,255,0.55)', 'stroke-width': '0.8' });
      make('path', { d: blob(cx, cy, rr * 0.8, rr * 0.72, 0.22, 9), fill: 'rgba(220,244,255,0.3)' });
      const arms = 5 + Math.floor(rand(0, 2));
      for (let i = 0; i < arms; i++) {
        const a = (i / arms) * Math.PI * 2 + rand(-0.25, 0.25);
        const l = rr * rand(0.7, 1.25);
        const ex = clampX(cx + Math.cos(a) * l), ey = clampY(cy + Math.sin(a) * l);
        make('line', { x1: cx.toFixed(1), y1: cy.toFixed(1), x2: ex.toFixed(1), y2: ey.toFixed(1), stroke: 'rgba(240,252,255,0.8)', 'stroke-width': '1', 'stroke-linecap': 'round' });
        for (let b = 0; b < 2; b++) {
          const k = 0.45 + b * 0.28;
          const bx = cx + Math.cos(a) * l * k, by = cy + Math.sin(a) * l * k;
          const ba = a + (b ? 0.9 : -0.9), bl = l * 0.26 * rand(0.65, 0.95);
          make('line', {
            x1: bx.toFixed(1), y1: by.toFixed(1), x2: (bx + Math.cos(ba) * bl).toFixed(1), y2: (by + Math.sin(ba) * bl).toFixed(1),
            stroke: 'rgba(225,246,255,0.72)', 'stroke-width': '0.65', 'stroke-linecap': 'round',
          });
        }
      }
      // frost dust
      for (let i = 0; i < 6; i++) {
        const a = rand(0, Math.PI * 2), rr2 = rr * rand(0.3, 1.5);
        make('path', { d: blob(clampX(cx + Math.cos(a) * rr2), clampY(cy + Math.sin(a) * rr2), rand(0.4, 0.8), rand(0.4, 0.8), 0.2, 5), fill: 'rgba(245,253,255,0.85)' });
      }

    } else if (kind === 'crater') {
      // ---- EXPLOSION: ragged scorched star, crater, cracks, embers, spilled coolant ------------------
      const rr = Math.min(30, rand(13, 19) * (0.65 + intensity * 0.3));
      const spikes = 10 + Math.floor(rand(0, 5));
      let star = '';
      for (let k = 0; k < spikes * 2; k++) {
        const a = (k / (spikes * 2)) * Math.PI * 2 + rand(-0.15, 0.15);
        const rad = k % 2 === 0 ? rr * rand(0.8, 1.25) : rr * rand(0.38, 0.56);
        star += (k === 0 ? 'M ' : 'L ') + clampX(cx + Math.cos(a) * rad).toFixed(1) + ' ' + clampY(cy + Math.sin(a) * rad).toFixed(1) + ' ';
      }
      star += 'Z';
      make('path', { d: star, fill: 'rgba(20,14,11,0.5)', stroke: 'rgba(255,115,45,0.45)', 'stroke-width': '1', 'stroke-linejoin': 'round' });
      make('path', { d: blob(cx, cy, rr * 0.72, rr * 0.6, 0.3, 11), fill: 'rgba(30,20,16,0.55)' });
      make('path', { d: blob(cx, cy, rr * 0.42, rr * 0.36, 0.24, 9), fill: 'rgba(5,3,3,0.85)', stroke: 'rgba(255,130,50,0.5)', 'stroke-width': '0.9' });
      // radial cracks
      for (let r = 0; r < 5; r++) {
        const a = (r / 5) * Math.PI * 2 + rand(-0.5, 0.5);
        let px = cx + Math.cos(a) * rr * 0.4, py = cy + Math.sin(a) * rr * 0.4;
        const pts = [`${px.toFixed(1)},${py.toFixed(1)}`];
        for (let s = 0; s < 3; s++) {
          px = clampX(px + Math.cos(a + rand(-0.4, 0.4)) * rr * rand(0.28, 0.5));
          py = clampY(py + Math.sin(a + rand(-0.4, 0.4)) * rr * rand(0.28, 0.5));
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        make('polyline', { points: pts.join(' '), fill: 'none', stroke: 'rgba(16,10,8,0.8)', 'stroke-width': '1.1', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      }
      // embers
      for (let e = 0; e < 6; e++) {
        const a = rand(0, Math.PI * 2), rr2 = rr * rand(0.45, 1.15);
        const ex = clampX(cx + Math.cos(a) * rr2), ey = clampY(cy + Math.sin(a) * rr2);
        make('path', { d: blob(ex, ey, rand(0.7, 1.5), rand(0.5, 1), 0.2, 5), fill: Math.random() < 0.5 ? '#ff8a3d' : '#ffd27a', opacity: '0.9' });
      }
      // spilled coolant pool at the bottom edge
      const poolY = clampY(cy + rr * 0.55);
      make('path', {
        d: blob(clampX(cx + rand(-4, 4)), poolY, rr * rand(0.35, 0.55), rr * rand(0.12, 0.2), 0.3, 10),
        fill: 'rgba(150,16,26,0.7)', stroke: 'rgba(255,110,110,0.3)', 'stroke-width': '0.7',
      });
      for (let i = 0; i < 2; i++) drip(clamp(cx + rand(-6, 6), 16, 244), poolY, rand(10, 20) * (0.6 + intensity * 0.25), rand(0.8, 1.3), 0.78);
      spatter(cx, cy, 4, rr * 1.6, 1);

    } else {
      // ---- BLUNT / HEAVY: layered organic bruise, swelling, broken capillaries, plate split -----------
      const count = kind === 'heavy' ? 1 + (Math.random() < 0.5 ? 1 : 0) : 1;
      for (let h = 0; h < count; h++) {
        const bx = clampX(cx + (h ? rand(-6, 6) : 0)), by = clampY(cy + (h ? rand(-6, 6) : 0));
        const rx = rand(6, 10) * intensity * (kind === 'heavy' ? 1.05 : 0.82);
        const ry = rx * rand(0.68, 0.92);
        // swollen reddened halo
        make('path', { d: blob(bx, by, rx * 1.6, ry * 1.6, 0.18, 11), fill: 'rgba(176,52,84,0.14)' });
        // outer bruise (red-violet)
        make('path', { d: blob(bx, by, rx * 1.18, ry * 1.18, 0.2, 11), fill: 'rgba(146,36,72,0.3)' });
        // inner bruise
        make('path', { d: blob(bx + rand(-1, 1), by + rand(-1, 1), rx * 0.82, ry * 0.82, 0.22, 10), fill: 'rgba(104,24,72,0.38)' });
        // deep core
        make('path', { d: blob(bx + rand(-1, 1), by + rand(-1, 1), rx * 0.42, ry * 0.42, 0.24, 8), fill: 'rgba(64,14,44,0.5)' });
        // swelling highlight
        make('path', {
          d: `M ${(bx - rx * 0.62).toFixed(1)} ${(by - ry * 0.08).toFixed(1)} Q ${(bx - rx * 0.3).toFixed(1)} ${(by - ry * 0.74).toFixed(1)} ${(bx + rx * 0.28).toFixed(1)} ${(by - ry * 0.62).toFixed(1)}`,
          fill: 'none', stroke: 'rgba(255,190,196,0.3)', 'stroke-width': '1.3', 'stroke-linecap': 'round',
        });
        // broken capillaries (tiny strokes)
        for (let d = 0; d < 4; d++) {
          const a = rand(0, Math.PI * 2), rr = rand(0.3, 1.05);
          const px = bx + Math.cos(a) * rx * rr, py = by + Math.sin(a) * ry * rr;
          const aa = rand(0, Math.PI * 2), l = rand(1.2, 3);
          make('line', {
            x1: px.toFixed(1), y1: py.toFixed(1), x2: (px + Math.cos(aa) * l).toFixed(1), y2: (py + Math.sin(aa) * l).toFixed(1),
            stroke: 'rgba(110,14,36,0.65)', 'stroke-width': '0.6', 'stroke-linecap': 'round',
          });
        }
      }
      // heavy: the plating / skin splits in the middle of the bruise
      if (kind === 'heavy' || intensity > 1.75) {
        const L = rand(10, 18) * (0.7 + intensity * 0.22);
        const a = rand(-0.9, 0.9) + (Math.random() < 0.5 ? 0 : Math.PI / 2);
        const x1 = clampX(cx - Math.cos(a) * L * 0.5), y1 = clampY(cy - Math.sin(a) * L * 0.5);
        const x2 = clampX(cx + Math.cos(a) * L * 0.5), y2 = clampY(cy + Math.sin(a) * L * 0.5);
        make('path', {
          d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${((x1 + x2) / 2 + rand(-1.5, 1.5)).toFixed(1)} ${((y1 + y2) / 2 + rand(-2, 2)).toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          fill: 'none', stroke: '#4a060d', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        });
      }
      if (kind === 'heavy' && Math.random() < 0.5) drip(clamp(cx + rand(-4, 4), 16, 244), clamp(cy + 3, 14, 500), rand(8, 15), rand(0.7, 1.0), 0.75);
    }

    const host = layerGroup || damageMarksEl;
    if (host) host.appendChild(g);
    markElements.push(g);
  }

  function clientToSvgPoint(clientX, clientY) {
    const ctm = dummyEl.getScreenCTM();
    if (!ctm) return null;
    const pt = dummyEl.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const svgP = pt.matrixTransform(ctm.inverse());
    // Only mark if within rough dummy bounds
    if (svgP.x < 20 || svgP.x > 240 || svgP.y < 20 || svgP.y > 500) return null;
    return svgP;
  }
  // --------------------------------------------------
  // PARTICLES (red coolant + sparks) on canvas
  // --------------------------------------------------
  const particles = [];
  let fxAnimId = null;
  let lastFxTime = 0;

  function resizeFxCanvas() {
    // Match canvas internal resolution to its displayed size for crispness
    const rect = fxCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(100, Math.floor(rect.width * dpr));
    const h = Math.max(100, Math.floor(rect.height * dpr));
    if (fxCanvas.width !== w || fxCanvas.height !== h) {
      fxCanvas.width = w;
      fxCanvas.height = h;
    }
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticles(clientX, clientY, tool) {
    const vpRect = stageViewportEl.getBoundingClientRect();
    const canvasRect = fxCanvas.getBoundingClientRect();
    // Position relative to canvas
    const x = clientX - canvasRect.left;
    const y = clientY - canvasRect.top;

    const power = tool.power;
    const coolantCount = Math.floor(10 + power * 8);
    const sparkCount = Math.floor(4 + power * 3);

    // Red coolant droplets
    for (let i = 0; i < coolantCount; i++) {
      const angle = rand(-Math.PI * 0.9, -Math.PI * 0.1);
      const speed = rand(60, 220) * (0.6 + power * 0.3);
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed * rand(0.5, 1.2),
        vy: Math.sin(angle) * speed * rand(0.6, 1.1),
        life: rand(0.4, 0.9),
        maxLife: 0,
        size: rand(2, 5 + power),
        color: pickCoolantColor(),
        type: 'droplet',
        gravity: rand(420, 620),
        drag: 0.98,
        alpha: rand(0.7, 1)
      });
    }

    // Small splashes that fly sideways
    for (let i = 0; i < Math.floor(coolantCount * 0.4); i++) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      particles.push({
        x: x + rand(-6, 6),
        y: y + rand(-6, 6),
        vx: dir * rand(40, 160) * power,
        vy: rand(-120, -20),
        life: rand(0.25, 0.55),
        maxLife: 0,
        size: rand(1.5, 3.5),
        color: '#ff9b9b',
        type: 'droplet',
        gravity: 700,
        drag: 0.97,
        alpha: rand(0.6, 0.95)
      });
    }

    // Sparks (white/yellow/red-hot)
    for (let i = 0; i < sparkCount; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(80, 260) * (0.5 + power * 0.35);
      particles.push({
        x: x + rand(-4, 4),
        y: y + rand(-4, 4),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: rand(0.15, 0.4),
        maxLife: 0,
        size: rand(1, 2.5),
        color: Math.random() < 0.4 ? '#ffe08a' : (Math.random() < 0.5 ? '#ffb3b3' : '#ffffff'),
        type: 'spark',
        gravity: 250,
        drag: 0.96,
        alpha: 1
      });
    }

    // Impact ring (a special particle)
    particles.push({
      x, y,
      vx: 0, vy: 0,
      life: 0.35,
      maxLife: 0.35,
      size: 6 + power * 4,
      color: 'rgba(255, 110, 110, 0.9)',
      type: 'ring',
      gravity: 0,
      drag: 1,
      alpha: 0.9
    });

    // Cap particles for safety
    if (particles.length > 600) {
      particles.splice(0, particles.length - 600);
    }

    ensureFxLoop();
  }

  function burstCoolant(clientX, clientY, count, powerMult) {
    const tool = { power: powerMult || 1.5 };
    const canvasRect = fxCanvas.getBoundingClientRect();
    const x = clientX - canvasRect.left;
    const y = clientY - canvasRect.top;
    for (let i = 0; i < count; i++) {
      const angle = rand(-Math.PI, 0);
      const speed = rand(80, 280) * tool.power;
      particles.push({
        x: x + rand(-20, 20),
        y: y + rand(-10, 10),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.8,
        life: rand(0.6, 1.2),
        maxLife: 0,
        size: rand(3, 7),
        color: pickCoolantColor(),
        type: 'droplet',
        gravity: rand(350, 550),
        drag: 0.985,
        alpha: rand(0.7, 1)
      });
    }
    ensureFxLoop();
  }

  function pickCoolantColor() {
    const colors = ['#ff4d4d', '#e63946', '#ff6b6b', '#ff2e2e', '#ff8a8a', '#c1121f'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function ensureFxLoop() {
    if (fxAnimId) return;
    lastFxTime = performance.now();
    fxAnimId = requestAnimationFrame(fxLoop);
  }

  function clearParticles() {
    particles.length = 0;
    if (fxAnimId) {
      cancelAnimationFrame(fxAnimId);
      fxAnimId = null;
    }
    fxCtx.save();
    fxCtx.setTransform(1, 0, 0, 1, 0, 0);
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxCtx.restore();
  }

  function fxLoop(now) {
    // rAF timestamp can be slightly earlier than performance.now() captured
    // when the loop was scheduled, so clamp the delta to a non-negative range.
    const dt = clamp((now - lastFxTime) / 1000, 0, 0.04);
    lastFxTime = now;

    resizeFxCanvas();
    const w = fxCanvas.getBoundingClientRect().width;
    const h = fxCanvas.getBoundingClientRect().height;

    fxCtx.save();
    fxCtx.setTransform(1, 0, 0, 1, 0, 0);
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxCtx.restore();

    // update & draw
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      if (p.type === 'ring') {
        // expanding ring
        const t = clamp(1 - (p.life / p.maxLife), 0, 1);
        const radius = Math.max(0.5, p.size + t * 26);
        const alpha = Math.max(0, (1 - t) * 0.7);
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        fxCtx.strokeStyle = `rgba(255, 110, 110, ${alpha.toFixed(3)})`;
        fxCtx.lineWidth = 2;
        fxCtx.stroke();
        continue;
      }

      // physics
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // floor bounce (soft)
      const floorY = h - 18;
      if (p.type === 'droplet' && p.y > floorY && p.vy > 0) {
        p.y = floorY;
        p.vy *= -0.25;
        p.vx *= 0.6;
        p.life -= 0.06;
      }

      // draw
      const lifeRatio = p.maxLife > 0 ? (p.life / p.maxLife) : clamp(p.life / 0.8, 0, 1);
      const alpha = clamp(lifeRatio * p.alpha, 0, 1);

      if (p.type === 'spark') {
        fxCtx.globalAlpha = alpha;
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size * 2.2);
        fxCtx.globalAlpha = 1;
      } else {
        // droplet
        fxCtx.globalAlpha = alpha;
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.ellipse(p.x, p.y, p.size, p.size * 1.25, 0, 0, Math.PI * 2);
        fxCtx.fill();

        // little highlight
        fxCtx.fillStyle = 'rgba(255,255,255,0.35)';
        fxCtx.beginPath();
        fxCtx.ellipse(p.x - p.size * 0.25, p.y - p.size * 0.3, p.size * 0.35, p.size * 0.45, 0, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.globalAlpha = 1;
      }

      // remove if out of bounds
      if (p.x < -60 || p.x > w + 60 || p.y > h + 80) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0) {
      fxAnimId = requestAnimationFrame(fxLoop);
    } else {
      fxAnimId = null;
      fxCtx.save();
      fxCtx.setTransform(1, 0, 0, 1, 0, 0);
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      fxCtx.restore();
    }
  }

  // --------------------------------------------------
  // EVENT WIRING
  // --------------------------------------------------
  // FACE PHOTO (user photo in place of the dummy face)
  // --------------------------------------------------
  const FACE_PHOTO_KEY = 'vita_face_photo_v1';
  const FACE_PHOTO_WIDTH = 360;

  function applyFacePhoto(dataUrl) {
    if (!facePhotoEl || !facePhotoGroupEl || !faceDefaultEl) return;
    if (dataUrl) {
      facePhotoEl.setAttribute('href', dataUrl);
      facePhotoGroupEl.style.display = '';
      faceDefaultEl.style.display = 'none';
      if (faceBtnText) faceBtnText.textContent = 'Заменить фото';
      if (faceBtn) faceBtn.classList.add('active');
      if (faceClearBtn) faceClearBtn.hidden = false;
    } else {
      facePhotoEl.removeAttribute('href');
      facePhotoGroupEl.style.display = 'none';
      faceDefaultEl.style.display = '';
      if (faceBtnText) faceBtnText.textContent = 'Фото на лицо';
      if (faceBtn) faceBtn.classList.remove('active');
      if (faceClearBtn) faceClearBtn.hidden = true;
    }
  }

  function saveFacePhoto(dataUrl) {
    try {
      if (dataUrl) localStorage.setItem(FACE_PHOTO_KEY, dataUrl);
      else localStorage.removeItem(FACE_PHOTO_KEY);
    } catch (err) {
      console.warn('[VITA] Не удалось сохранить фото в localStorage', err);
    }
  }

  function restoreFacePhoto() {
    let saved = null;
    try {
      saved = localStorage.getItem(FACE_PHOTO_KEY);
    } catch (err) {
      saved = null;
    }
    applyFacePhoto(saved || null);
  }

  // --------------------------------------------------
  // PHOTO CROP MODAL (pan + zoom before applying)
  // --------------------------------------------------
  const CROP_W = FACE_PHOTO_WIDTH;
  const CROP_H = Math.round(FACE_PHOTO_WIDTH * 88 / 60);
  const crop = {
    img: null,
    baseScale: 1, // "cover" scale at zoom = 1
    scale: 1,
    zoom: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
  };

  function isCropOpen() {
    return !!(cropModal && !cropModal.hidden);
  }

  function clampCropOffset() {
    if (!crop.img) return;
    const dw = crop.img.naturalWidth * crop.scale;
    const dh = crop.img.naturalHeight * crop.scale;
    crop.tx = clamp(crop.tx, CROP_W - dw, 0);
    crop.ty = clamp(crop.ty, CROP_H - dh, 0);
  }

  function drawCrop() {
    if (!cropCtx || !crop.img) return;
    const dw = crop.img.naturalWidth * crop.scale;
    const dh = crop.img.naturalHeight * crop.scale;
    cropCtx.save();
    cropCtx.fillStyle = '#0d1013';
    cropCtx.fillRect(0, 0, CROP_W, CROP_H);
    cropCtx.imageSmoothingEnabled = true;
    cropCtx.imageSmoothingQuality = 'high';
    cropCtx.drawImage(crop.img, crop.tx, crop.ty, dw, dh);
    cropCtx.restore();
  }

  function setCropZoom(newZoom) {
    if (!crop.img) return;
    const z = clamp(newZoom, 1, 4);
    // Keep the center of the frame anchored while zooming
    const cx = (CROP_W / 2 - crop.tx) / crop.scale;
    const cy = (CROP_H / 2 - crop.ty) / crop.scale;
    crop.zoom = z;
    crop.scale = crop.baseScale * z;
    crop.tx = CROP_W / 2 - cx * crop.scale;
    crop.ty = CROP_H / 2 - cy * crop.scale;
    clampCropOffset();
    drawCrop();
  }

  function closeCropModal() {
    if (!cropModal) return;
    cropModal.hidden = true;
    document.body.classList.remove('crop-open');
    crop.img = null;
    crop.dragging = false;
  }

  function applyCroppedCanvas() {
    try {
      // Draw onto a fresh canvas with an opaque background (fallback color) → JPEG
      const out = document.createElement('canvas');
      out.width = CROP_W;
      out.height = CROP_H;
      const ctx = out.getContext('2d');
      ctx.fillStyle = '#e7bf52';
      ctx.fillRect(0, 0, CROP_W, CROP_H);
      ctx.drawImage(cropCanvas, 0, 0, CROP_W, CROP_H);
      const dataUrl = out.toDataURL('image/jpeg', 0.86);
      applyFacePhoto(dataUrl);
      saveFacePhoto(dataUrl);
      setLog('Фото установлено на лицо Виты. Нажмите на неё, чтобы продолжить испытания.');
    } catch (err) {
      console.warn('[VITA] Не удалось обработать фото', err);
      setLog('Не удалось подготовить фото. Попробуйте другой файл.');
    }
  }

  function applyFullImage(img) {
    // Fallback when the crop modal is missing from the page
    try {
      const out = document.createElement('canvas');
      out.width = CROP_W;
      out.height = CROP_H;
      const ctx = out.getContext('2d');
      const targetRatio = CROP_W / CROP_H;
      const srcRatio = img.width / img.height;
      let sw, sh, sx, sy;
      if (srcRatio > targetRatio) {
        sh = img.height;
        sw = sh * targetRatio;
        sx = (img.width - sw) / 2;
        sy = 0;
      } else {
        sw = img.width;
        sh = sw / targetRatio;
        sx = 0;
        sy = (img.height - sh) / 2;
      }
      ctx.fillStyle = '#e7bf52';
      ctx.fillRect(0, 0, CROP_W, CROP_H);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, CROP_W, CROP_H);
      const dataUrl = out.toDataURL('image/jpeg', 0.86);
      applyFacePhoto(dataUrl);
      saveFacePhoto(dataUrl);
      setLog('Фото установлено на лицо Виты. Нажмите на неё, чтобы продолжить испытания.');
    } catch (err) {
      console.warn('[VITA] Не удалось обработать фото', err);
      setLog('Не удалось подготовить фото. Попробуйте другой файл.');
    }
  }

  function openCropForFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      setLog('Не удалось загрузить фото: выберите файл изображения (JPG, PNG, WebP…).');
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setLog('Не удалось прочитать файл с фото. Попробуйте другой снимок.');
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        setLog('Не удалось открыть это изображение. Попробуйте JPG или PNG.');
      };
      img.onload = () => {
        if (!cropModal || !cropCanvas || !cropCtx) {
          applyFullImage(img);
          return;
        }
        crop.img = img;
        crop.baseScale = Math.max(CROP_W / img.naturalWidth, CROP_H / img.naturalHeight);
        crop.zoom = 1;
        crop.scale = crop.baseScale;
        crop.tx = (CROP_W - img.naturalWidth * crop.scale) / 2;
        crop.ty = (CROP_H - img.naturalHeight * crop.scale) / 2;
        if (cropZoom) cropZoom.value = '1';
        cropModal.hidden = false;
        document.body.classList.add('crop-open');
        drawCrop();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function clearFacePhoto() {
    applyFacePhoto(null);
    saveFacePhoto(null);
    setLog('Фото убрано. Лицо Виты снова стандартное.');
  }

  // --------------------------------------------------
  function bindEvents() {
    // Tool filter buttons
    filtersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      applyFilter(btn.dataset.filter || 'all', true);
    });

    // Click on dummy
    dummyEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      handleDummyHit(e.clientX, e.clientY, e.target);
    });

    // Reset
    resetBtn.addEventListener('click', resetDummy);
    resetBtn2.addEventListener('click', resetDummy);

    // Face photo controls
    if (faceBtn && faceInput) {
      faceBtn.addEventListener('click', () => {
        faceInput.click();
      });
      faceInput.addEventListener('change', () => {
        const file = faceInput.files && faceInput.files[0];
        if (file) openCropForFile(file);
        faceInput.value = '';
      });
    }
    if (faceClearBtn) {
      faceClearBtn.addEventListener('click', clearFacePhoto);
    }

    // Crop modal controls
    if (cropApplyBtn) {
      cropApplyBtn.addEventListener('click', () => {
        if (crop.img && cropCanvas) {
          drawCrop();
          applyCroppedCanvas();
        }
        closeCropModal();
      });
    }
    if (cropCancelBtn) {
      cropCancelBtn.addEventListener('click', closeCropModal);
    }
    if (cropZoom) {
      cropZoom.addEventListener('input', () => {
        setCropZoom(parseFloat(cropZoom.value) || 1);
      });
    }
    if (cropCanvas) {
      cropCanvas.addEventListener('pointerdown', (e) => {
        if (!crop.img) return;
        e.preventDefault();
        crop.dragging = true;
        crop.lastX = e.clientX;
        crop.lastY = e.clientY;
        try { cropCanvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      });
      cropCanvas.addEventListener('pointermove', (e) => {
        if (!crop.dragging || !crop.img) return;
        const rect = cropCanvas.getBoundingClientRect();
        const k = CROP_W / Math.max(1, rect.width);
        const dx = (e.clientX - crop.lastX) * k;
        const dy = (e.clientY - crop.lastY) * k;
        crop.lastX = e.clientX;
        crop.lastY = e.clientY;
        crop.tx += dx;
        crop.ty += dy;
        clampCropOffset();
        drawCrop();
      });
      const endCropDrag = (e) => {
        if (!crop.dragging) return;
        crop.dragging = false;
        try { cropCanvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      };
      cropCanvas.addEventListener('pointerup', endCropDrag);
      cropCanvas.addEventListener('pointercancel', endCropDrag);
      cropCanvas.addEventListener('wheel', (e) => {
        if (!crop.img) return;
        e.preventDefault();
        setCropZoom(crop.zoom * (e.deltaY < 0 ? 1.1 : 0.9));
        if (cropZoom) cropZoom.value = String(crop.zoom);
      }, { passive: false });
    }
    if (cropModal) {
      cropModal.addEventListener('pointerdown', (e) => {
        if (e.target === cropModal) closeCropModal();
      });
    }

    // Sound toggle
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        setSound(!state.soundOn);
      });
    }

    // Unlock audio on first interaction (browser autoplay policy)
    const unlockAudio = () => {
      if (state.soundOn) ensureAudio();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (isCropOpen()) {
        if (e.key === 'Escape') closeCropModal();
        return;
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'r') {
        e.preventDefault();
        resetDummy();
        return;
      }
      if (key === 'm') {
        e.preventDefault();
        setSound(!state.soundOn);
        return;
      }
      // 1-6 filter shortcuts
      const filterMap = { '1': 'all', '2': 'melee', '3': 'sharp', '4': 'power', '5': 'energy', '6': 'heavy' };
      if (filterMap[key]) {
        e.preventDefault();
        applyFilter(filterMap[key], true);
      }
    });

    // Resize canvas
    window.addEventListener('resize', () => {
      // Just resize; next frame will draw
      resizeFxCanvas();
    });
  }

  // --------------------------------------------------
  // SELF TEST (console)
  // --------------------------------------------------
  function selfTest() {
    const ids = new Set();
    let ok = true;
    if (TOOLS.length !== 55) {
      console.error('[VITA] Expected 55 tools, got', TOOLS.length);
      ok = false;
    }
    for (const t of TOOLS) {
      if (ids.has(t.id)) { console.error('[VITA] Duplicate tool id', t.id); ok = false; }
      ids.add(t.id);
      if (!t.name || !t.icon || typeof t.dmg !== 'number') {
        console.error('[VITA] Bad tool entry', t);
        ok = false;
      }
    }
    if (ok) console.log('[VITA] Self-test OK: 55 tools loaded.');
  }

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function init() {
    selfTest();
    renderTools();
    updateDurabilityUI();
    setStatus(false);
    restoreFacePhoto();
    bindEvents();
    resizeFxCanvas();
    // default selection
    selectTool(state.selectedToolId);
    setSound(true); // sync UI
    ensureMotionLoop(); // idle animation / physics loop
    setLog('Система готова. Манекен VITA установлен. Выберите инструмент и нанесите удар. (Звук можно выключить кнопкой или клавишей M)');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
