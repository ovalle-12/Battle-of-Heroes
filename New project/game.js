const SOLO_REWARDS = {
  easy: { win: 12, lose: 6 },
  normal: { win: 20, lose: 10 },
  hard: { win: 34, lose: 17 }
};
const MULTI_REWARD = 5;
const BASIC_LOOTBOX_COST = 50;
const MID_LOOTBOX_COST = 100;
const ELITE_LOOTBOX_COST = 200;
const LUCAS_PRICE = 500;
const FAITAN_PRICE = 900;
const LILY_PRICE = 1200;
const MIRKAKO_PRICE = 1500;
const ROCKET_COMET_PRICE = 220;
const ROCKET_NIGHT_PRICE = 320;
const ROUND_DURATION = 60;
const TRAVEL_DURATION = 35;
const TRAVEL_WIN_REWARD = 28;
const TRAVEL_LOSE_PENALTY = 12;
const HORDE_CLEAR_REWARD = 75;
const STREAK_BONUS = 15;
const ARENA_WIDTH = 960;
const ARENA_HEIGHT = 540;
const FLOOR_TOP = 468;
const GROUND_Y = 380;
const GRAVITY = 1900;
const STORAGE_KEY = "battle-of-heroes-save-v6";

const maps = {
  "Orbital Ring": { skyTop: "#2b4b8c", skyMid: "#182744", skyBottom: "#090d18", glow: "#68dfff", floor: "#11172d", trim: "#ffcf58", planet: "#7bcaff", planetGlow: "rgba(102, 220, 255, 0.24)", silhouette: "#142447", detail: "#7cf3ff" },
  "Neon Dock": { skyTop: "#4f2a74", skyMid: "#19172f", skyBottom: "#070911", glow: "#ff6fb5", floor: "#160e23", trim: "#5cdfff", planet: "#ffa1d3", planetGlow: "rgba(255, 111, 181, 0.22)", silhouette: "#23153d", detail: "#ffcf58" },
  "Crimson Moon": { skyTop: "#6c2733", skyMid: "#26121d", skyBottom: "#09060e", glow: "#ff855f", floor: "#1b0c14", trim: "#ffc05b", planet: "#ff845f", planetGlow: "rgba(255, 133, 95, 0.26)", silhouette: "#34141c", detail: "#ff7468" },
  "Solar Citadel": { skyTop: "#5f4e1f", skyMid: "#2a2316", skyBottom: "#0c0b0a", glow: "#ffe482", floor: "#1e180c", trim: "#79efff", planet: "#ffe487", planetGlow: "rgba(255, 228, 135, 0.26)", silhouette: "#35280d", detail: "#fff3be" },
  "Crystal Grave": { skyTop: "#155269", skyMid: "#10253a", skyBottom: "#070c15", glow: "#90f5ff", floor: "#0c1623", trim: "#cfffff", planet: "#91e8ff", planetGlow: "rgba(145, 232, 255, 0.24)", silhouette: "#11253b", detail: "#7efff1" }
};

const heroData = {
  Jack: { name: "Jack", title: "Asalto de choque", selectable: true, unlockHint: "Disponible desde el inicio.", type: "melee", speed: 298, jump: 790, damage: 13, reach: 84, cooldown: 0.48, aiRange: 90, hp: 102, size: 1, taunt: "Jack rompe lineas antes de que puedas respirar.", style: "soldier", palette: { outline: "#101321", skin: "#f2c59b", hair: "#c23a7b", primary: "#ffffff", secondary: "#ef5267", accent: "#69d8ff", boots: "#ffffff", weapon: "#ffd76b", glow: "#79e7ff" } },
  Sarah: { name: "Sarah", title: "Cazadora de plasma", selectable: true, unlockHint: "Disponible desde el inicio.", type: "melee", speed: 320, jump: 812, damage: 10, reach: 74, cooldown: 0.34, aiRange: 84, hp: 96, size: 1, taunt: "Sarah te castiga si le regalas un hueco.", style: "hunter", palette: { outline: "#111323", skin: "#f4c5a1", hair: "#ff5ab6", primary: "#ffffff", secondary: "#ff6e8a", accent: "#ffdc6a", boots: "#ffffff", weapon: "#dffcff", glow: "#ff7dc4" } },
  Lily: { name: "Lily", title: "Ingeniera tactica", selectable: true, unlockHint: "Disponible despues de conseguir a Faitan.", type: "turret", speed: 318, jump: 790, damage: 0, reach: 0, cooldown: 1.1, aiRange: 200, hp: 94, size: 1, projectileSpeed: 0, projectileSize: 0, projectileDamage: 0, turretDamage: 5, taunt: "Lily no te gana de frente. Te gana por tecnologia.", style: "engineer", palette: { outline: "#121526", skin: "#f2c7a7", hair: "#ffbf58", primary: "#edf7ff", secondary: "#46a7ff", accent: "#ffd75d", boots: "#ffffff", weapon: "#89f2ff", glow: "#8fe8ff" } },
  "R.E.D": { name: "R.E.D", title: "Droide de asalto", selectable: true, unlockHint: "Disponible desde el inicio.", type: "projectile", speed: 260, jump: 735, damage: 0, reach: 0, cooldown: 0.72, aiRange: 260, hp: 104, size: 1, projectileSpeed: 455, projectileSize: 14, projectileDamage: 11, taunt: "R.E.D domina el campo si le dejas espacio.", style: "robot-gun", palette: { outline: "#101321", skin: "#f6f9ff", hair: "#9beaff", primary: "#f3f6ff", secondary: "#ff506a", accent: "#ffb055", boots: "#1a2037", weapon: "#9bedff", glow: "#7deeff" } },
  Lucas: { name: "Lucas", title: "Piloto inseparable", selectable: true, unlockHint: "Se compra o puede salir en una lootbox.", type: "projectile", speed: 286, jump: 780, damage: 0, reach: 0, cooldown: 0.62, aiRange: 236, hp: 100, size: 1, projectileSpeed: 425, projectileSize: 13, projectileDamage: 10, taunt: "Lucas pelea con calma, pero no perdona.", style: "pilot", palette: { outline: "#111525", skin: "#f2c59b", hair: "#63e59d", primary: "#ffffff", secondary: "#41c57c", accent: "#69d8ff", boots: "#ffffff", weapon: "#8df3ff", glow: "#69ffe1" } },
  Faitan: { name: "Faitan", title: "Ninja de doble filo", selectable: true, unlockHint: "Aparece para compra solo despues de obtener a Lucas.", type: "dash", speed: 332, jump: 825, damage: 14, reach: 96, cooldown: 0.42, aiRange: 92, hp: 98, size: 1, taunt: "No oiras a Faitan. Solo veras el corte.", style: "ninja-dual", palette: { outline: "#0d1020", skin: "#f3c7a4", hair: "#12213c", primary: "#16223f", secondary: "#19d3c4", accent: "#ffffff", boots: "#0d1020", weapon: "#dfffff", glow: "#64fff0" } },
  Mirkako: { name: "Mirkako", title: "Payaso balistico", selectable: true, unlockHint: "Disponible despues de conseguir a Lily.", type: "projectile", speed: 278, jump: 770, damage: 0, reach: 0, cooldown: 0.78, aiRange: 255, hp: 108, size: 1.06, projectileSpeed: 390, projectileSize: 16, projectileDamage: 9, taunt: "Un globo, dos globos... y tu vuelas del mapa.", style: "hunter", palette: { outline: "#101321", skin: "#f5d0b0", hair: "#4fd0ff", primary: "#fff7ef", secondary: "#ff4f7b", accent: "#ffd75d", boots: "#ffffff", weapon: "#8ee8ff", glow: "#ff9dd2" } },
  "G.R.E.Y": { name: "G.R.E.Y", title: "Droide de practica", selectable: false, type: "melee", speed: 228, jump: 690, damage: 7, reach: 68, cooldown: 0.8, aiRange: 74, hp: 90, size: 0.98, taunt: "Es una ruta facil. Aprovechala.", style: "robot-melee", palette: { outline: "#0f1321", skin: "#f4f7ff", hair: "#9fdfff", primary: "#bfc9db", secondary: "#6f7b95", accent: "#eef4ff", boots: "#0d1020", weapon: "#dfe9ff", glow: "#dfe9ff" } },
  "B.L.A.C.K": { name: "B.L.A.C.K", title: "Droide malvado", selectable: false, type: "melee", speed: 272, jump: 735, damage: 11, reach: 88, cooldown: 0.46, aiRange: 92, hp: 106, size: 1.04, taunt: "Crees que puedes vencerme?", style: "robot-melee", palette: { outline: "#0c0f1e", skin: "#f6f8ff", hair: "#7acfff", primary: "#1a2239", secondary: "#3d4b6d", accent: "#f3f7ff", boots: "#090d18", weapon: "#dfe6ff", glow: "#7be0ff" } },
  "B.L.A.C.K 2.0": { name: "B.L.A.C.K 2.0", title: "Titan de guerra", selectable: false, type: "melee", speed: 302, jump: 742, damage: 16, reach: 108, cooldown: 0.34, aiRange: 106, hp: 148, size: 1.24, taunt: "Ahora si estas frente al titan real.", style: "robot-melee", palette: { outline: "#05070f", skin: "#fbfdff", hair: "#8ae7ff", primary: "#0d1324", secondary: "#27304b", accent: "#f2f7ff", boots: "#05070f", weapon: "#e7f3ff", glow: "#9cf4ff" } }
  ,"D.A.R.K": { name: "D.A.R.K", title: "Miniboss de asedio", selectable: false, type: "projectile", speed: 214, jump: 700, damage: 0, reach: 0, cooldown: 0.72, aiRange: 300, hp: 162, size: 1.32, projectileSpeed: 445, projectileSize: 14, projectileDamage: 10, taunt: "Ya venci al lobo azul. Tu seras PAN COMIDO.", style: "robot-gun", palette: { outline: "#05070f", skin: "#eef7ff", hair: "#7ef0ff", primary: "#171f35", secondary: "#0d0f19", accent: "#ff6c8c", boots: "#04060c", weapon: "#7ef0ff", glow: "#9af5ff" } }
};

const skinData = {
  Jack: { Base: {}, Titan: { primary: "#dbeeff", secondary: "#4e96ff", accent: "#ffffff", hair: "#0f1733" }, Ember: { primary: "#fff3d5", secondary: "#ff7a57", accent: "#ffd364", hair: "#72243b" }, Vanguard: { primary: "#eef6ff", secondary: "#3a83c9", accent: "#89f0ff", hair: "#1f3557" } },
  Sarah: { Base: {}, Nova: { primary: "#f5e4ff", secondary: "#a15cff", accent: "#fff1a3", hair: "#d86fff" }, Aurora: { primary: "#ddfff9", secondary: "#34ddb9", accent: "#7cf8ff", hair: "#43f4d6" }, Eclipse: { primary: "#fff1f7", secondary: "#ff5c8a", accent: "#ffd36b", hair: "#7d244e" } },
  Lily: { Base: {}, Circuit: { primary: "#e9fbff", secondary: "#00b6a9", accent: "#a8ffda", hair: "#34d6c7" }, Forge: { primary: "#fff4df", secondary: "#ff8f3d", accent: "#ffd964", hair: "#ff9e57" }, "Neon Lab": { primary: "#f2faff", secondary: "#5c7dff", accent: "#8ff1ff", hair: "#ffd75d" } },
  "R.E.D": { Base: {}, Moda: { primary: "#fff4d8", secondary: "#ffc13c", accent: "#ff88b7", glow: "#ffcc6f" }, Azul: { primary: "#dce8ff", secondary: "#367fff", accent: "#7ddfff", glow: "#7ddfff" }, Carbono: { primary: "#f2f3f8", secondary: "#59627d", accent: "#ff6f91", glow: "#b7c4ff" } },
  Lucas: { Base: {}, Piloto: { primary: "#fff1a6", secondary: "#3a4c94", accent: "#65dcff", hair: "#ffe25f" }, Cometa: { primary: "#f2ffff", secondary: "#1dd1b6", accent: "#8dfff3", hair: "#6fffd2" }, Astro: { primary: "#eef5ff", secondary: "#5c7cff", accent: "#ffde7b", hair: "#9cffc8" } },
  Faitan: { Base: {}, Sombra: { primary: "#0f1428", secondary: "#6659ff", accent: "#dbe8ff", glow: "#7063ff" }, Relampago: { primary: "#f4feff", secondary: "#18d5c5", accent: "#ffef94", glow: "#7fffee" }, Ronin: { primary: "#f1f4ff", secondary: "#d44848", accent: "#ffe3a6", glow: "#ff9b9b" } },
  Mirkako: { Base: {}, Carnaval: { primary: "#fff8ef", secondary: "#ff7d4f", accent: "#66e5ff", hair: "#7d44ff" }, Nocturno: { primary: "#f8f1ff", secondary: "#5838b8", accent: "#ff7cb0", hair: "#5be4ff" } }
};

const gadgetData = {
  "Ninguno": { name: "Ninguno", type: "none", desc: "Sin gadget equipado." },
  "Mini dron": { name: "Mini dron", type: "drone", desc: "Lanza un mini dron que dispara poco." },
  "Escudo frontal": { name: "Escudo frontal", type: "shield", desc: "Bloquea el siguiente golpe frontal." },
  Mina: { name: "Mina", type: "mine", desc: "Explota al pasar un rival por encima." },
  Turbo: { name: "Turbo", type: "speed", desc: "Aumenta tu velocidad por un instante." },
  EMP: { name: "EMP", type: "emp", desc: "Pulso corto que daña y empuja cerca." },
  Reparador: { name: "Reparador", type: "heal", desc: "Recupera una parte pequena de vida." }
};

const modePresets = {
  easy: { label: "Facil", enemy: "G.R.E.Y" },
  normal: { label: "Normal", enemy: "B.L.A.C.K" },
  hard: { label: "Dificil", enemy: "B.L.A.C.K 2.0" }
};

const lucasTips = [
  "Salta tarde, no temprano. Asi caes con mejor angulo para atacar.",
  "Jack rompe mejor cuando entra despues del error rival.",
  "Sarah gana ritmo si no te quedas quieto ni un segundo.",
  "Con R.E.D conviene pegar un salto antes del disparo.",
  "Lucas controla la pelea si te mueves primero.",
  "Faitan es puro castigo rapido: entra, corta y sal de inmediato.",
  "En Viaje Interestelar, no sigas una linea recta por mucho tiempo.",
  "Si ves hueco entre meteoritos, piensa en diagonal."
];

const missionData = [
  { id: "black2_hunter", title: "Rompetitanes", desc: "Derrota a B.L.A.C.K 2.0 cinco veces.", goal: 5, reward: 30, stat: "black2Kills" },
  { id: "route_runner", title: "Piloto solar", desc: "Supera tres rutas en Viaje Interestelar.", goal: 3, reward: 24, stat: "travelWins" },
  { id: "horde_zero", title: "Muro de acero", desc: "Completa una Horda de prueba.", goal: 1, reward: 40, stat: "hordeClears" }
];

const defaultSave = {
  coins: 0,
  activeHero: "Jack",
  unlockedHeroes: ["Jack", "Sarah", "R.E.D"],
  unlockedMaps: ["Orbital Ring", "Neon Dock"],
  unlockedSkins: { Jack: ["Base"], Sarah: ["Base"], Lily: ["Base"], "R.E.D": ["Base"], Lucas: ["Base"], Faitan: ["Base"], Mirkako: ["Base"] },
  selectedSkins: { Jack: "Base", Sarah: "Base", Lily: "Base", "R.E.D": "Base", Lucas: "Base", Faitan: "Base", Mirkako: "Base" },
  unlockedGadgets: ["Ninguno", "Mini dron"],
  selectedGadgets: { Jack: "Mini dron", Sarah: "Ninguno", Lily: "Mini dron", "R.E.D": "Ninguno", Lucas: "Ninguno", Faitan: "Ninguno", Mirkako: "Ninguno" },
  stats: { black2Kills: 0, darkKills: 0, travelWins: 0, hordeClears: 0, wins: 0, winStreak: 0 },
  claimedMissions: [],
  unlockedRocketSkins: ["Base"],
  selectedRocketSkin: "Base"
};

const state = {
  screen: "main",
  time: 0,
  save: loadSave(),
  setup: { mode: "solo", difficulty: "normal", map: "Orbital Ring", opponentHero: "Sarah" },
  match: null,
  shopMessage: "La galaxia esta lista para soltar algo raro."
};

const ui = {
  mainMenuScreen: document.querySelector("#main-menu-screen"),
  heroScreen: document.querySelector("#hero-screen"),
  shopScreen: document.querySelector("#shop-screen"),
  setupScreen: document.querySelector("#setup-screen"),
  gameScreen: document.querySelector("#game-screen"),
  menuCoins: document.querySelector("#menu-coins"),
  hudCoins: document.querySelector("#hud-coins"),
  menuHeroPortrait: document.querySelector("#menu-hero-portrait"),
  menuStagePortrait: document.querySelector("#menu-stage-portrait"),
  menuLucasPortrait: document.querySelector("#menu-lucas-portrait"),
  menuHeroName: document.querySelector("#menu-hero-name"),
  menuHeroCardName: document.querySelector("#menu-hero-card-name"),
  menuHeroSkin: document.querySelector("#menu-hero-skin"),
  menuHeroMap: document.querySelector("#menu-hero-map"),
  menuLucasTip: document.querySelector("#menu-lucas-tip"),
  inventorySummary: document.querySelector("#inventory-summary"),
  heroGrid: document.querySelector("#hero-grid"),
  heroFeaturePortrait: document.querySelector("#hero-feature-portrait"),
  heroSelectedName: document.querySelector("#hero-selected-name"),
  heroSelectedSkin: document.querySelector("#hero-selected-skin"),
  shopResult: document.querySelector("#shop-result"),
  missionList: document.querySelector("#mission-list"),
  buyLootboxBasic: document.querySelector("#buy-lootbox-basic"),
  buyLootboxMid: document.querySelector("#buy-lootbox-mid"),
  buyLootboxElite: document.querySelector("#buy-lootbox-elite"),
  buyLucas: document.querySelector("#buy-lucas"),
  buyFaitan: document.querySelector("#buy-faitan"),
  buyLily: document.querySelector("#buy-lily"),
  buyMirkako: document.querySelector("#buy-mirkako"),
  buyRocketComet: document.querySelector("#buy-rocket-comet"),
  buyRocketNight: document.querySelector("#buy-rocket-night"),
  challengeLucas: document.querySelector("#challenge-lucas"),
  lootboxSprite: document.querySelector("#lootbox-sprite"),
  midLootboxSprite: document.querySelector("#mid-lootbox-sprite"),
  eliteLootboxSprite: document.querySelector("#elite-lootbox-sprite"),
  shopLucasSprite: document.querySelector("#shop-lucas-sprite"),
  shopFaitanSprite: document.querySelector("#shop-faitan-sprite"),
  shopLilySprite: document.querySelector("#shop-lily-sprite"),
  shopMirkakoSprite: document.querySelector("#shop-mirkako-sprite"),
  lootboxTrack: document.querySelector("#lootbox-track"),
  shopOpenOverlay: document.querySelector("#shop-open-overlay"),
  shopOpenTitle: document.querySelector("#shop-open-title"),
  shopOpenCrate: document.querySelector("#shop-open-crate"),
  shopOpenRewardSprite: document.querySelector("#shop-open-reward-sprite"),
  shopOpenRewardName: document.querySelector("#shop-open-reward-name"),
  shopOpenRewardText: document.querySelector("#shop-open-reward-text"),
  shopOpenClose: document.querySelector("#shop-open-close"),
  workshopStatus: document.querySelector("#workshop-status"),
  setupEyebrow: document.querySelector("#setup-eyebrow"),
  setupTitle: document.querySelector("#setup-title"),
  difficultyBlock: document.querySelector("#difficulty-block"),
  difficultyOptions: document.querySelector("#difficulty-options"),
  mapOptions: document.querySelector("#map-options"),
  opponentBlock: document.querySelector("#opponent-block"),
  opponentOptions: document.querySelector("#opponent-options"),
  setupHeroPortrait: document.querySelector("#setup-hero-portrait"),
  setupPlayerName: document.querySelector("#setup-player-name"),
  setupPlayerSkin: document.querySelector("#setup-player-skin"),
  setupSummary: document.querySelector("#setup-summary"),
  startMatch: document.querySelector("#start-match"),
  p1Name: document.querySelector("#p1-name"),
  p2Name: document.querySelector("#p2-name"),
  p1Health: document.querySelector("#p1-health"),
  p2Health: document.querySelector("#p2-health"),
  timer: document.querySelector("#timer"),
  battleControls: document.querySelector("#battle-controls"),
  canvas: document.querySelector("#game-canvas"),
  countdownOverlay: document.querySelector("#countdown-overlay"),
  countdownText: document.querySelector("#countdown-text"),
  lucasPortrait: document.querySelector("#lucas-portrait"),
  lucasTip: document.querySelector("#lucas-tip"),
  resultOverlay: document.querySelector("#result-overlay"),
  resultTitle: document.querySelector("#result-title"),
  resultText: document.querySelector("#result-text")
};

const ctx = ui.canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const keys = new Set();
const portraitRegistry = new Map();
let lastFrame = 0;
let lucasInterval = null;
let lootboxSpinning = false;

document.querySelectorAll("[data-main-action]").forEach((button) => {
  button.addEventListener("click", () => handleMainAction(button.dataset.mainAction));
});

document.querySelectorAll("[data-go-main]").forEach((button) => {
  button.addEventListener("click", () => showScreen("main"));
});

document.querySelector("#play-again").addEventListener("click", replayMatch);
document.querySelector("#return-menu").addEventListener("click", () => showScreen("main"));
ui.missionList.addEventListener("click", handleMissionClick);
ui.buyLootboxBasic.addEventListener("click", () => openLootbox("basic"));
ui.buyLootboxMid.addEventListener("click", () => openLootbox("mid"));
ui.buyLootboxElite.addEventListener("click", () => openLootbox("elite"));
ui.buyLucas.addEventListener("click", buyLucas);
ui.buyFaitan.addEventListener("click", buyFaitan);
ui.buyLily.addEventListener("click", buyLily);
ui.buyMirkako.addEventListener("click", buyMirkako);
ui.buyRocketComet.addEventListener("click", () => buyRocketSkin("Cometa", ROCKET_COMET_PRICE));
ui.buyRocketNight.addEventListener("click", () => buyRocketSkin("Eclipse", ROCKET_NIGHT_PRICE));
ui.challengeLucas.addEventListener("click", challengeLucas);
ui.shopOpenClose.addEventListener("click", closeLootboxReveal);
ui.startMatch.addEventListener("click", startCountdown);

window.addEventListener("keydown", (event) => {
  const key = normalizeKey(event.key);
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    event.preventDefault();
  }
  keys.add(key);
});

window.addEventListener("keyup", (event) => {
  keys.delete(normalizeKey(event.key));
});

refreshAllUi();
showScreen("main");
requestAnimationFrame(loop);

function loop(timestamp) {
  const delta = Math.min((timestamp - lastFrame) / 1000 || 0, 0.033);
  lastFrame = timestamp;
  state.time = timestamp / 1000;
  renderPortraits(state.time);
  if (state.screen === "game" && state.match) {
    updateCurrentMode(delta);
    renderCurrentMode();
  }
  requestAnimationFrame(loop);
}

function refreshAllUi(message) {
  if (message) {
    state.shopMessage = message;
  }
  sanitizeSelection();
  syncCoins();
  refreshMenuUi();
  renderHeroScreen();
  refreshShopUi();
  renderMissionList();
  renderSetupScreen();
  registerStaticPortraits();
}

function showScreen(screen) {
  state.screen = screen;
  ui.mainMenuScreen.classList.toggle("hidden", screen !== "main");
  ui.heroScreen.classList.toggle("hidden", screen !== "hero");
  ui.shopScreen.classList.toggle("hidden", screen !== "shop");
  ui.setupScreen.classList.toggle("hidden", screen !== "setup");
  ui.gameScreen.classList.toggle("hidden", screen !== "game");
  if (screen === "main" || screen === "game") {
    ensureLucasTipRotation();
  }
}

function ensureLucasTipRotation() {
  if (lucasInterval) {
    window.clearInterval(lucasInterval);
  }
  updateLucasTip();
  lucasInterval = window.setInterval(updateLucasTip, 7000);
}

function updateLucasTip() {
  const tip = Math.random() < 0.05 ? "Cuidado con el Lobo" : pickRandom(lucasTips);
  ui.menuLucasTip.textContent = `Lucas: ${tip}`;
  ui.lucasTip.textContent = tip;
}

function handleMainAction(action) {
  if (action === "hero") {
    renderHeroScreen();
    showScreen("hero");
    return;
  }
  if (action === "shop") {
    refreshShopUi();
    showScreen("shop");
    return;
  }
  state.setup.mode = action;
  state.setup.difficulty = "normal";
  state.setup.map = state.save.unlockedMaps[0] || "Orbital Ring";
  state.setup.opponentHero = getOpponentChoices()[0] || "Sarah";
  renderSetupScreen();
  showScreen("setup");
}

function refreshMenuUi() {
  const hero = state.save.activeHero;
  ui.menuHeroName.textContent = hero;
  ui.menuHeroCardName.textContent = hero;
  ui.menuHeroSkin.textContent = `Skin: ${getSelectedSkin(hero)} - Gadget: ${getSelectedGadget(hero)}`;
  ui.menuHeroMap.textContent = `Mapa favorito: ${state.save.unlockedMaps[0] || "Orbital Ring"}`;
  ui.inventorySummary.textContent = `${state.save.unlockedHeroes.length} heroes, ${countExtraSkins()} skins extra, ${state.save.unlockedMaps.length} mapas y ${countUnlockedGadgets()} gadgets.`;
}

function refreshShopUi() {
  ui.shopResult.textContent = state.shopMessage;
  ui.buyLucas.disabled = isHeroUnlocked("Lucas");
  ui.buyLucas.textContent = isHeroUnlocked("Lucas") ? "Lucas ya esta desbloqueado" : `Comprar a Lucas (${LUCAS_PRICE} puntos)`;
  ui.buyLootboxBasic.textContent = `Comprar Caja Basica (${BASIC_LOOTBOX_COST})`;
  ui.buyLootboxMid.textContent = `Comprar Caja Tech (${MID_LOOTBOX_COST})`;
  ui.buyLootboxElite.textContent = `Comprar Caja Elite (${ELITE_LOOTBOX_COST})`;

  const canBuyFaitan = isHeroUnlocked("Lucas");
  ui.buyFaitan.disabled = isHeroUnlocked("Faitan") || !canBuyFaitan;
  if (isHeroUnlocked("Faitan")) {
    ui.buyFaitan.textContent = "Faitan ya esta en tu equipo";
  } else if (!canBuyFaitan) {
    ui.buyFaitan.textContent = "Necesitas a Lucas primero";
  } else {
    ui.buyFaitan.textContent = `Comprar a Faitan (${FAITAN_PRICE} puntos)`;
  }

  const canBuyLily = isHeroUnlocked("Faitan");
  ui.buyLily.disabled = isHeroUnlocked("Lily") || !canBuyLily;
  if (isHeroUnlocked("Lily")) {
    ui.buyLily.textContent = "Lily ya esta en tu equipo";
  } else if (!canBuyLily) {
    ui.buyLily.textContent = "Necesitas a Faitan primero";
  } else {
    ui.buyLily.textContent = `Comprar a Lily (${LILY_PRICE} puntos)`;
  }

  const canBuyMirkako = isHeroUnlocked("Lily");
  ui.buyMirkako.disabled = isHeroUnlocked("Mirkako") || !canBuyMirkako;
  if (isHeroUnlocked("Mirkako")) {
    ui.buyMirkako.textContent = "Mirkako ya esta en tu equipo";
  } else if (!canBuyMirkako) {
    ui.buyMirkako.textContent = "Necesitas a Lily primero";
  } else {
    ui.buyMirkako.textContent = `Comprar a Mirkako (${MIRKAKO_PRICE} puntos)`;
  }

  ui.buyRocketComet.disabled = state.save.unlockedRocketSkins.includes("Cometa");
  ui.buyRocketNight.disabled = state.save.unlockedRocketSkins.includes("Eclipse");
  ui.buyRocketComet.textContent = state.save.unlockedRocketSkins.includes("Cometa") ? "Cohete Cometa comprado" : `Comprar Cohete Cometa (${ROCKET_COMET_PRICE})`;
  ui.buyRocketNight.textContent = state.save.unlockedRocketSkins.includes("Eclipse") ? "Cohete Eclipse comprado" : `Comprar Cohete Eclipse (${ROCKET_NIGHT_PRICE})`;
  ui.workshopStatus.textContent = `Cohete equipado: ${state.save.selectedRocketSkin}. En el Taller puedes comprar skins de cohete o retar a Lucas directamente.`;
}

function renderHeroScreen() {
  const heroes = ["Jack", "Sarah", "Lily", "R.E.D", "Lucas", "Faitan", "Mirkako"];
  ui.heroGrid.innerHTML = "";

  heroes.forEach((hero) => {
    const unlocked = isHeroUnlocked(hero);
    const skin = getSelectedSkin(hero);
    const card = document.createElement("article");
    card.className = `character-card ${hero === state.save.activeHero ? "selected" : ""}`;
    card.innerHTML = `
      <div class="character-top">
        <div class="character-thumb"></div>
        <div class="character-meta">
          <strong>${hero}</strong>
          <span>${heroData[hero].title}</span>
          <p>Skin: ${unlocked ? skin : "Bloqueado"}</p>
          <p>Gadget: ${unlocked ? getSelectedGadget(hero) : "Bloqueado"}</p>
          <p class="${unlocked ? "" : "lock-note"}">${unlocked ? heroData[hero].taunt : heroData[hero].unlockHint}</p>
        </div>
      </div>
      <div class="character-actions">
        <button class="mini-button" data-use>Usar</button>
        <button class="mini-button" data-skin>Skin</button>
        <button class="mini-button" data-gadget>Gadget</button>
      </div>
    `;

    const useButton = card.querySelector("[data-use]");
    const skinButton = card.querySelector("[data-skin]");
    const gadgetButton = card.querySelector("[data-gadget]");
    useButton.disabled = !unlocked;
    skinButton.disabled = !unlocked;
    gadgetButton.disabled = !unlocked;

    useButton.addEventListener("click", () => {
      if (!unlocked) return;
      state.save.activeHero = hero;
      persistSave();
      refreshAllUi(`${hero} ahora lidera tu escuadron.`);
    });

    skinButton.addEventListener("click", () => {
      if (!unlocked) return;
      cycleSkin(hero);
    });

    gadgetButton.addEventListener("click", () => {
      if (!unlocked) return;
      cycleGadget(hero);
    });

    ui.heroGrid.appendChild(card);
    registerPortrait(card.querySelector(".character-thumb"), hero, unlocked ? skin : "Base", "card");
  });

  ui.heroSelectedName.textContent = state.save.activeHero;
  ui.heroSelectedSkin.textContent = `Skin: ${getSelectedSkin(state.save.activeHero)} - Gadget: ${getSelectedGadget(state.save.activeHero)}`;
}

function renderSetupScreen() {
  const mode = state.setup.mode;
  const isSolo = mode === "solo";
  const isTravel = mode === "travel";
  const isHorde = mode === "horde";

  ui.setupEyebrow.textContent = isTravel ? "Viaje Interestelar" : isHorde ? "Horda" : isSolo ? "Solo" : "Multijugador";
  ui.setupTitle.textContent = isTravel ? "Elige sector y despega" : isHorde ? "Elige mapa para la Horda" : isSolo ? "Elige dificultad y mapa" : "Elige mapa y rival";
  ui.startMatch.textContent = isTravel ? "Iniciar viaje" : isHorde ? "Iniciar Horda" : "Iniciar combate";
  ui.difficultyBlock.classList.toggle("hidden", !isSolo);
  ui.opponentBlock.classList.toggle("hidden", isSolo || isTravel || isHorde);
  ui.setupPlayerName.textContent = state.save.activeHero;
  ui.setupPlayerSkin.textContent = `Skin: ${getSelectedSkin(state.save.activeHero)} - Gadget: ${getSelectedGadget(state.save.activeHero)}`;

  ui.difficultyOptions.innerHTML = "";
  Object.entries(modePresets).forEach(([key, preset]) => {
    const button = document.createElement("button");
    button.className = `option-button ${state.setup.difficulty === key ? "selected" : ""}`;
    button.innerHTML = `<strong>${preset.label}</strong><p>${preset.enemy}</p>`;
    button.addEventListener("click", () => {
      state.setup.difficulty = key;
      renderSetupScreen();
    });
    ui.difficultyOptions.appendChild(button);
  });

  ui.mapOptions.innerHTML = "";
  state.save.unlockedMaps.forEach((mapName) => {
    const button = document.createElement("button");
    button.className = `option-button ${state.setup.map === mapName ? "selected" : ""}`;
    button.innerHTML = `<strong>${mapName}</strong><p>${isTravel ? "Sector de vuelo" : "Arena disponible"}</p>`;
    button.addEventListener("click", () => {
      state.setup.map = mapName;
      renderSetupScreen();
    });
    ui.mapOptions.appendChild(button);
  });

  ui.opponentOptions.innerHTML = "";
  getOpponentChoices().forEach((hero) => {
    const button = document.createElement("button");
    button.className = `option-button ${state.setup.opponentHero === hero ? "selected" : ""}`;
    button.innerHTML = `<strong>${hero}</strong><p>${heroData[hero].title}</p>`;
    button.addEventListener("click", () => {
      state.setup.opponentHero = hero;
      renderSetupScreen();
    });
    ui.opponentOptions.appendChild(button);
  });

  ui.setupSummary.textContent = isTravel
    ? `${state.save.activeHero} pilotara por ${state.setup.map} con cohete ${getRocketSkinName()}. Sobrevive ${TRAVEL_DURATION} segundos esquivando disparos y meteoritos.`
    : isHorde
      ? `${state.save.activeHero} entrara a ${state.setup.map} para resistir la Horda de prueba. Aguanta las oleadas y derrota a D.A.R.K al final.`
    : isSolo
      ? `${state.save.activeHero} luchara en ${state.setup.map} contra ${state.setup.opponentHero === "Lucas" ? "Lucas" : modePresets[state.setup.difficulty].enemy} con gadget ${getSelectedGadget(state.save.activeHero)}.`
      : `${state.save.activeHero} luchara en ${state.setup.map} contra ${state.setup.opponentHero} con gadget ${getSelectedGadget(state.save.activeHero)}.`;
}

function startCountdown() {
  initializeMode();
  showScreen("game");
  ui.resultOverlay.classList.add("hidden");
  ui.countdownOverlay.classList.remove("hidden");
  const sequence = ["3", "2", "1", "GO"];
  let index = 0;
  state.match.locked = true;
  ui.countdownText.textContent = sequence[index];
  const timer = window.setInterval(() => {
    index += 1;
    if (index >= sequence.length) {
      window.clearInterval(timer);
      ui.countdownOverlay.classList.add("hidden");
      if (state.match) {
        state.match.locked = false;
      }
      return;
    }
    ui.countdownText.textContent = sequence[index];
  }, 700);
}

function initializeMode() {
  if (state.setup.mode === "travel") {
    initializeTravelMode();
  } else if (state.setup.mode === "horde") {
    initializeHordeMode();
  } else {
    initializeBattleMode();
  }
}

function createBattleFighter(name, side, controller) {
  const base = heroData[name];
  const size = base.size || 1;
  const hp = base.hp || 100;
  return {
    name,
    controller,
    side,
    label: controller === "player1" ? `J1 | ${name}` : controller === "player2" ? `J2 | ${name}` : controller === "human" ? `Tu | ${name}` : `${name} [IA]`,
    type: base.type,
    skin: controller === "ai" ? "Base" : getSelectedSkin(name),
    gadget: controller === "ai" ? "Ninguno" : getSelectedGadget(name),
    x: side === "left" ? 180 : 700,
    y: GROUND_Y,
    width: 56 * size,
    height: 100 * size,
    vx: 0,
    vy: 0,
    facing: side === "left" ? 1 : -1,
    hp,
    maxHp: hp,
    speed: base.speed,
    jump: base.jump,
    damage: base.damage,
    reach: base.reach,
    cooldown: base.cooldown,
    cooldownLeft: 0,
    flash: 0,
    hitFlash: 0,
    projectileSpeed: base.projectileSpeed || 0,
    projectileSize: (base.projectileSize || 0) * size,
    projectileDamage: base.projectileDamage || 0,
    turretDamage: base.turretDamage || 0,
    aiRange: base.aiRange || 90,
    aiJumpTimer: randomRange(0.5, 1.3),
    aiDecisionTimer: randomRange(0.1, 0.22),
    seed: randomRange(0, 10),
    onGround: true,
    gadgetCooldown: 0,
    gadgetActive: null,
    shieldHits: 0
  };
}

function createTravelShip(hero) {
  const accent = getHeroAppearance(hero, getSelectedSkin(hero)).secondary;
  return { hero, accent, rocketSkin: state.save.selectedRocketSkin || "Base", x: 150, y: 260, width: 68, height: 36, hp: 100, maxHp: 100, speed: 320, hitFlash: 0, seed: randomRange(0, 10) };
}

function initializeBattleMode() {
  const playerHero = state.save.activeHero;
  const enemyHero = state.setup.mode === "solo"
    ? (state.setup.opponentHero === "Lucas" ? "Lucas" : modePresets[state.setup.difficulty].enemy)
    : state.setup.opponentHero;
  state.match = {
    kind: "battle",
    mode: state.setup.mode,
    mapKey: state.setup.map,
    timer: ROUND_DURATION,
    locked: true,
    finished: false,
    speech: { text: heroData[enemyHero].taunt, ttl: 2.8 },
    projectiles: [],
    effects: [],
    turrets: [],
    drones: [],
    mines: [],
    stars: buildBackgroundStars(),
    players: [
      createBattleFighter(playerHero, "left", state.setup.mode === "multi" ? "player1" : "human"),
      createBattleFighter(enemyHero, "right", state.setup.mode === "multi" ? "player2" : "ai")
    ]
  };

  ui.p1Name.textContent = state.match.players[0].label;
  ui.p2Name.textContent = state.match.players[1].label;
  ui.battleControls.innerHTML = state.setup.mode === "multi"
    ? "<span>J1: A/D mover, W saltar, S poder, E gadget</span><span>J2: Flechas mover y saltar, flecha abajo poder, M gadget</span><span>Ambos ganan 5 puntos</span>"
    : "<span>A/D mover, W saltar, S poder, E gadget</span><span>Salta sobre el rival y castiga su recovery</span><span>Mapa: " + state.setup.map + "</span>";
  updateHud();
}

function initializeTravelMode() {
  state.match = {
    kind: "travel",
    mode: "travel",
    mapKey: state.setup.map,
    timer: TRAVEL_DURATION,
    locked: true,
    finished: false,
    speech: { text: "Ruta hostil. Mantente vivo.", ttl: 3.2 },
    stars: buildBackgroundStars(),
    effects: [],
    obstacles: [],
    enemyShots: [],
    pickups: [],
    meteorTimer: 0.8,
    shotTimer: 1.1,
    starTimer: 2.4,
    player: createTravelShip(state.save.activeHero)
  };

  ui.p1Name.textContent = `${state.save.activeHero} | Integridad`;
  ui.p2Name.textContent = "Ruta | Progreso";
  ui.battleControls.innerHTML = "<span>W/A/S/D o flechas para moverte</span><span>Esquiva disparos y meteoritos durante " + TRAVEL_DURATION + " segundos</span><span>Si sobrevives ganas " + TRAVEL_WIN_REWARD + " puntos</span>";
  updateHud();
}

function initializeHordeMode() {
  const greySquads = [randomInt(3, 5), randomInt(3, 5), randomInt(3, 5)];
  const queue = [
    { name: "G.R.E.Y", count: greySquads[0] },
    { name: "B.L.A.C.K", count: 1 },
    { name: "G.R.E.Y", count: greySquads[1] },
    { name: "B.L.A.C.K 2.0", count: 1 },
    { name: "G.R.E.Y", count: greySquads[2] },
    { name: "D.A.R.K", count: 1 }
  ];
  const player = createBattleFighter(state.save.activeHero, "left", "human");
  const enemy = createBattleFighter(queue[0].name, "right", "ai");
  state.match = {
    kind: "horde",
    mode: "horde",
    mapKey: state.setup.map,
    timer: 180,
    locked: true,
    finished: false,
    queue,
    waveIndex: 0,
    projectiles: [],
    effects: [],
    turrets: [],
    drones: [],
    mines: [],
    stars: buildBackgroundStars(),
    players: [player, enemy],
    speech: { text: `Fase de prueba: primer escuadron G.R.E.Y x${queue[0].count} en camino.`, ttl: 2.8 },
    transitionTimer: 0,
    supportReady: false,
    mood: "danger"
  };
  ui.p1Name.textContent = player.label;
  ui.p2Name.textContent = `Oleada 1 | ${enemy.name}${queue[0].count > 1 ? ` x${queue[0].count}` : ""}`;
  ui.battleControls.innerHTML = "<span>A/D mover, W saltar, S poder, E gadget</span><span>Supera cada oleada hasta llegar a D.A.R.K</span><span>Completar la Horda da " + HORDE_CLEAR_REWARD + " puntos</span>";
  updateHud();
}

function updateHordeMode(delta) {
  if (state.match.locked) {
    return;
  }
  state.match.timer = Math.max(0, state.match.timer - delta);
  tickSpeech(delta);
  const [player, enemy] = state.match.players;
  updateBattleFighter(player, delta, enemy);
  if (enemy.hp > 0) {
    updateBattleFighter(enemy, delta, player);
  }
  updateBattleProjectiles(delta);
  updateTurrets(delta);
  updateDrones(delta);
  updateMines(delta);
  updateEffects(delta);
  updateHud();

  if (player.hp <= 0 || state.match.timer <= 0) {
    finishHordeMode(false);
    return;
  }

  if (enemy.hp <= 0) {
    registerEnemyDefeat(enemy.name);
    state.match.waveIndex += 1;
    if (state.match.waveIndex >= state.match.queue.length) {
      finishHordeMode(true);
      return;
    }
    state.match.locked = true;
    state.match.transitionTimer = 1.4;
    const nextWave = state.match.queue[state.match.waveIndex];
    const nextName = nextWave.name;
    if (state.match.waveIndex === 4 || state.match.waveIndex === 7) {
      grantSupportDrop(player);
    }
    state.match.speech = { text: nextName === "D.A.R.K" ? heroData[nextName].taunt : nextName === "G.R.E.Y" ? `Escuadron G.R.E.Y x${nextWave.count} entra a la oleada ${state.match.waveIndex + 1}.` : `${nextName} entra a la oleada ${state.match.waveIndex + 1}.`, ttl: 2.8 };
    window.setTimeout(() => {
      if (!state.match || state.match.kind !== "horde" || state.match.finished) return;
      const nextEnemy = createBattleFighter(nextName, "right", "ai");
      state.match.players[1] = nextEnemy;
      ui.p2Name.textContent = `Oleada ${state.match.waveIndex + 1} | ${nextEnemy.name}${nextWave.count > 1 ? ` x${nextWave.count}` : ""}`;
      state.match.locked = false;
    }, 900);
  }
}

function replayMatch() {
  startCountdown();
}

function updateCurrentMode(delta) {
  if (!state.match || state.match.finished) {
    return;
  }
  if (state.match.kind === "travel") {
    updateTravelMode(delta);
  } else if (state.match.kind === "horde") {
    updateHordeMode(delta);
  } else {
    updateBattleMode(delta);
  }
}

function updateBattleMode(delta) {
  if (state.match.locked) {
    return;
  }
  state.match.timer = Math.max(0, state.match.timer - delta);
  tickSpeech(delta);
  const [left, right] = state.match.players;
  updateBattleFighter(left, delta, right);
  updateBattleFighter(right, delta, left);
  updateBattleProjectiles(delta);
  updateTurrets(delta);
  updateDrones(delta);
  updateMines(delta);
  updateEffects(delta);
  updateHud();
  if (left.hp <= 0 || right.hp <= 0 || state.match.timer <= 0) {
    finishBattleMatch();
  }
}

function updateBattleFighter(fighter, delta, opponent) {
  fighter.cooldownLeft = Math.max(0, fighter.cooldownLeft - delta);
  fighter.gadgetCooldown = Math.max(0, fighter.gadgetCooldown - delta);
  fighter.flash = Math.max(0, fighter.flash - delta);
  fighter.hitFlash = Math.max(0, fighter.hitFlash - delta);
  if (fighter.gadgetActive?.type === "speed") {
    fighter.gadgetActive.ttl -= delta;
    if (fighter.gadgetActive.ttl <= 0) {
      fighter.gadgetActive = null;
    }
  }

  if (fighter.controller === "ai") {
    handleBattleAi(fighter, delta, opponent);
  } else {
    handleBattleHuman(fighter);
  }

  fighter.vy += GRAVITY * delta;
  fighter.x += fighter.vx * delta;
  fighter.y += fighter.vy * delta;
  fighter.x = clamp(fighter.x, 18, ARENA_WIDTH - fighter.width - 18);

  if (fighter.y >= GROUND_Y) {
    fighter.y = GROUND_Y;
    fighter.vy = 0;
    fighter.onGround = true;
  } else {
    fighter.onGround = false;
  }

  const center = fighter.x + fighter.width / 2;
  const opponentCenter = opponent.x + opponent.width / 2;
  fighter.facing = center <= opponentCenter ? 1 : -1;
}

function handleBattleHuman(fighter) {
  const useArrows = fighter.controller === "player2";
  const leftKey = useArrows ? "arrowleft" : "a";
  const rightKey = useArrows ? "arrowright" : "d";
  const jumpKey = useArrows ? "arrowup" : "w";
  const attackKey = useArrows ? "arrowdown" : "s";
  const gadgetKey = useArrows ? "m" : "e";
  let move = 0;
  if (keys.has(leftKey)) move -= 1;
  if (keys.has(rightKey)) move += 1;
  const speedMultiplier = fighter.gadgetActive?.type === "speed" ? 1.42 : 1;
  fighter.vx = move * fighter.speed * speedMultiplier;
  if (keys.has(jumpKey) && fighter.onGround) {
    fighter.vy = -fighter.jump;
    fighter.onGround = false;
  }
  if (keys.has(attackKey)) {
    useBattlePower(fighter);
  }
  if (keys.has(gadgetKey)) {
    useGadget(fighter);
  }
}

function handleBattleAi(fighter, delta, opponent) {
  fighter.aiDecisionTimer -= delta;
  fighter.aiJumpTimer -= delta;
  const distance = (opponent.x + opponent.width / 2) - (fighter.x + fighter.width / 2);
  const absDistance = Math.abs(distance);
  const forward = Math.sign(distance);

  if (fighter.type === "projectile") {
    fighter.vx = absDistance < fighter.aiRange * 0.72 ? -forward * fighter.speed * 0.72 : absDistance > fighter.aiRange ? forward * fighter.speed * 0.52 : 0;
  } else {
    fighter.vx = absDistance > fighter.aiRange ? forward * fighter.speed * 0.74 : absDistance < fighter.aiRange * 0.5 ? -forward * fighter.speed * 0.2 : forward * fighter.speed * 0.12;
  }
  if (fighter.gadgetActive?.type === "speed") {
    fighter.vx *= 1.35;
  }

  if (fighter.aiJumpTimer <= 0 && fighter.onGround) {
    if ((absDistance < 130 && Math.random() < 0.34) || (absDistance > 150 && Math.random() < 0.28)) {
      fighter.vy = -fighter.jump;
      fighter.onGround = false;
    }
    fighter.aiJumpTimer = randomRange(0.68, 1.45);
  }

  if (fighter.aiDecisionTimer <= 0) {
    const inRange = fighter.type === "projectile" ? absDistance <= fighter.aiRange + 36 : absDistance <= fighter.aiRange + 18;
    if (inRange) {
      useBattlePower(fighter);
    }
    if (fighter.gadget !== "Ninguno" && fighter.gadgetCooldown <= 0 && Math.random() < 0.12) {
      useGadget(fighter);
    }
    fighter.aiDecisionTimer = randomRange(0.1, 0.22);
  }
}

function useBattlePower(fighter) {
  if (!state.match || state.match.locked || fighter.cooldownLeft > 0) {
    return;
  }
  fighter.cooldownLeft = fighter.cooldown;
  fighter.flash = 0.16;
  if (fighter.type === "projectile") {
    state.match.projectiles.push({
      owner: fighter,
      x: fighter.x + fighter.width / 2 + fighter.facing * (fighter.width / 2 + 12),
      y: fighter.y + fighter.height / 2 - 20,
      vx: fighter.facing * fighter.projectileSpeed,
      radius: fighter.projectileSize,
      damage: fighter.projectileDamage,
      color: getHeroAppearance(fighter.name, fighter.skin).glow,
      ttl: 1.8
    });
    state.match.effects.push({ kind: "flash", x: fighter.x + fighter.width / 2 + fighter.facing * 36, y: fighter.y + fighter.height / 2 - 22, color: getHeroAppearance(fighter.name, fighter.skin).glow, ttl: 0.12 });
    return;
  }
  if (fighter.type === "turret") {
    placeTurret(fighter);
    return;
  }
  if (fighter.type === "dash") {
    performDashSlash(fighter);
    return;
  }
  performMelee(fighter);
}

function useGadget(fighter) {
  if (!state.match || state.match.locked || fighter.gadgetCooldown > 0) {
    return;
  }
  const gadget = gadgetData[fighter.gadget] || gadgetData["Ninguno"];
  if (gadget.type === "none") {
    return;
  }
  fighter.gadgetCooldown = 8.5;
  if (gadget.type === "shield") {
    fighter.shieldHits = 1;
    state.match.effects.push({ kind: "shield", x: fighter.x + fighter.width / 2, y: fighter.y + fighter.height / 2 - 24, color: "#9beaff", ttl: 0.35 });
  } else if (gadget.type === "mine") {
    state.match.mines.push({ owner: fighter, x: fighter.x + fighter.width / 2, y: FLOOR_TOP - 8, radius: 16, ttl: 12 });
  } else if (gadget.type === "drone") {
    state.match.drones.push({ owner: fighter, angle: 0, ttl: 8, shotTimer: 0.5 });
  } else if (gadget.type === "speed") {
    fighter.gadgetActive = { type: "speed", ttl: 3.4 };
  } else if (gadget.type === "emp") {
    const opponent = getBattleOpponent(fighter);
    const distance = Math.abs((opponent.x + opponent.width / 2) - (fighter.x + fighter.width / 2));
    if (distance < 120) {
      damageBattleTarget(opponent, 8, fighter.facing * 120);
    }
    state.match.effects.push({ kind: "emp", x: fighter.x + fighter.width / 2, y: fighter.y + fighter.height / 2 - 20, color: "#8df3ff", ttl: 0.22 });
  } else if (gadget.type === "heal") {
    fighter.hp = clamp(fighter.hp + 12, 0, fighter.maxHp);
    state.match.effects.push({ kind: "spark", x: fighter.x + fighter.width / 2, y: fighter.y + fighter.height / 2 - 30, color: "#91ff8b", ttl: 0.24 });
  }
}

function placeTurret(fighter) {
  const ownedTurret = state.match.turrets.find((turret) => turret.owner === fighter);
  if (ownedTurret) {
    ownedTurret.ttl = 8;
    ownedTurret.x = fighter.x + fighter.facing * 42;
    return;
  }
  state.match.turrets.push({
    owner: fighter,
    x: clamp(fighter.x + fighter.facing * 42, 50, ARENA_WIDTH - 70),
    y: FLOOR_TOP - 14,
    ttl: 8,
    shotTimer: 0.65
  });
}

function performMelee(fighter) {
  const opponent = getBattleOpponent(fighter);
  const fighterCenter = fighter.x + fighter.width / 2;
  const opponentCenter = opponent.x + opponent.width / 2;
  const horizontalGap = (opponentCenter - fighterCenter) * fighter.facing;
  const verticalGap = Math.abs((fighter.y + fighter.height / 2) - (opponent.y + opponent.height / 2));
  state.match.effects.push({ kind: "slash", x: fighter.x + fighter.width / 2 + fighter.facing * (fighter.width / 2 + 10), y: fighter.y + fighter.height / 2 - 18, facing: fighter.facing, color: getHeroAppearance(fighter.name, fighter.skin).glow, ttl: 0.14 });
  if (horizontalGap > -16 && horizontalGap <= fighter.reach && verticalGap < 96) {
    damageBattleTarget(opponent, fighter.damage, fighter.facing * 126);
  }
}

function performDashSlash(fighter) {
  const opponent = getBattleOpponent(fighter);
  fighter.x = clamp(fighter.x + fighter.facing * 44, 18, ARENA_WIDTH - fighter.width - 18);
  state.match.effects.push({ kind: "dash", x: fighter.x + fighter.width / 2, y: fighter.y + fighter.height / 2 - 18, facing: fighter.facing, color: getHeroAppearance(fighter.name, fighter.skin).glow, ttl: 0.16 });
  const fighterCenter = fighter.x + fighter.width / 2;
  const opponentCenter = opponent.x + opponent.width / 2;
  const horizontalGap = (opponentCenter - fighterCenter) * fighter.facing;
  const verticalGap = Math.abs((fighter.y + fighter.height / 2) - (opponent.y + opponent.height / 2));
  if (horizontalGap > -22 && horizontalGap <= fighter.reach && verticalGap < 110) {
    damageBattleTarget(opponent, fighter.damage, fighter.facing * 150);
  }
}

function updateBattleProjectiles(delta) {
  state.match.projectiles = state.match.projectiles.filter((projectile) => {
    projectile.x += projectile.vx * delta;
    projectile.ttl -= delta;
    if (projectile.ttl <= 0 || projectile.x < -40 || projectile.x > ARENA_WIDTH + 40) {
      return false;
    }
    const target = state.match.players.find((fighter) => fighter !== projectile.owner);
    const hitHorizontally = projectile.x > target.x - projectile.radius && projectile.x < target.x + target.width + projectile.radius;
    const hitVertically = projectile.y > target.y - 6 && projectile.y < target.y + target.height + 6;
    if (hitHorizontally && hitVertically) {
      damageBattleTarget(target, projectile.damage, Math.sign(projectile.vx) * 92);
      state.match.effects.push({ kind: "impact", x: projectile.x, y: projectile.y, color: projectile.color, ttl: 0.16 });
      return false;
    }
    return true;
  });
}

function damageBattleTarget(target, amount, knockback) {
  if (target.shieldHits > 0) {
    target.shieldHits -= 1;
    state.match.effects.push({ kind: "shield", x: target.x + target.width / 2, y: target.y + target.height / 2 - 20, color: "#a5ecff", ttl: 0.22 });
    return;
  }
  target.hp = clamp(target.hp - amount, 0, target.maxHp);
  target.hitFlash = 0.18;
  target.vx += knockback;
}

function updateTurrets(delta) {
  state.match.turrets = state.match.turrets.filter((turret) => {
    turret.ttl -= delta;
    turret.shotTimer -= delta;
    const target = state.match.players.find((fighter) => fighter !== turret.owner);
    if (turret.shotTimer <= 0) {
      const direction = Math.sign((target.x + target.width / 2) - turret.x) || 1;
      state.match.projectiles.push({
        owner: turret.owner,
        x: turret.x + direction * 18,
        y: turret.y - 12,
        vx: direction * 320,
        radius: 8,
        damage: turret.owner.turretDamage || 5,
        color: "#8fe8ff",
        ttl: 1.2
      });
      turret.shotTimer = 0.72;
    }
    return turret.ttl > 0;
  });
}

function updateDrones(delta) {
  state.match.drones = state.match.drones.filter((drone) => {
    drone.ttl -= delta;
    drone.shotTimer -= delta;
    drone.angle += delta * 3.8;
    const owner = drone.owner;
    const target = state.match.players.find((fighter) => fighter !== owner);
    if (drone.shotTimer <= 0) {
      const originX = owner.x + owner.width / 2 + Math.cos(drone.angle) * 34;
      const direction = Math.sign((target.x + target.width / 2) - originX) || 1;
      state.match.projectiles.push({
        owner,
        x: originX,
        y: owner.y + owner.height / 2 - 36 + Math.sin(drone.angle) * 8,
        vx: direction * 280,
        radius: 6,
        damage: 3,
        color: "#cfffff",
        ttl: 1.1
      });
      drone.shotTimer = 0.85;
    }
    return drone.ttl > 0;
  });
}

function updateMines(delta) {
  state.match.mines = state.match.mines.filter((mine) => {
    mine.ttl -= delta;
    const target = state.match.players.find((fighter) => fighter !== mine.owner);
    const close = Math.abs((target.x + target.width / 2) - mine.x) < 28;
    if (close) {
      damageBattleTarget(target, 12, Math.sign((target.x + target.width / 2) - mine.x) * 160 || mine.owner.facing * 160);
      state.match.effects.push({ kind: "impact", x: mine.x, y: mine.y - 12, color: "#ffb45c", ttl: 0.24 });
      return false;
    }
    return mine.ttl > 0;
  });
}

function updateTravelMode(delta) {
  if (state.match.locked) {
    return;
  }
  state.match.timer = Math.max(0, state.match.timer - delta);
  tickSpeech(delta);
  updateTravelPlayer(delta);
  spawnTravelHazards(delta);
  moveTravelObjects(delta);
  handleTravelCollisions();
  updateEffects(delta);
  updateHud();
  if (state.match.player.hp <= 0) {
    finishTravelMode(false);
  } else if (state.match.timer <= 0) {
    finishTravelMode(true);
  }
}

function updateTravelPlayer(delta) {
  const player = state.match.player;
  player.hitFlash = Math.max(0, player.hitFlash - delta);
  let moveX = 0;
  let moveY = 0;
  if (keys.has("a") || keys.has("arrowleft")) moveX -= 1;
  if (keys.has("d") || keys.has("arrowright")) moveX += 1;
  if (keys.has("w") || keys.has("arrowup")) moveY -= 1;
  if (keys.has("s") || keys.has("arrowdown")) moveY += 1;
  player.x += moveX * player.speed * delta;
  player.y += moveY * player.speed * delta;
  player.x = clamp(player.x, 60, ARENA_WIDTH - 120);
  player.y = clamp(player.y, 56, ARENA_HEIGHT - 96);
}

function spawnTravelHazards(delta) {
  state.match.meteorTimer -= delta;
  state.match.shotTimer -= delta;
  state.match.starTimer -= delta;
  if (state.match.meteorTimer <= 0) {
    state.match.obstacles.push({ kind: "meteor", x: ARENA_WIDTH + 60, y: randomRange(70, 430), size: randomRange(18, 34), vx: randomRange(260, 380), spin: randomRange(0, Math.PI * 2) });
    state.match.meteorTimer = randomRange(0.45, 0.95);
  }
  if (state.match.shotTimer <= 0) {
    state.match.enemyShots.push({ kind: "shot", x: ARENA_WIDTH + 40, y: randomRange(70, 430), width: randomRange(30, 44), height: randomRange(8, 14), vx: randomRange(420, 560) });
    state.match.shotTimer = randomRange(0.7, 1.2);
  }
  if (state.match.starTimer <= 0) {
    state.match.pickups.push({ kind: "star", x: ARENA_WIDTH + 40, y: randomRange(86, 420), size: 12, vx: 220 });
    state.match.starTimer = randomRange(2.2, 3.2);
  }
}

function moveTravelObjects(delta) {
  state.match.obstacles = state.match.obstacles.filter((meteor) => {
    meteor.x -= meteor.vx * delta;
    meteor.spin += delta * 6;
    return meteor.x > -80;
  });
  state.match.enemyShots = state.match.enemyShots.filter((shot) => {
    shot.x -= shot.vx * delta;
    return shot.x > -90;
  });
  state.match.pickups = state.match.pickups.filter((pickup) => {
    pickup.x -= pickup.vx * delta;
    return pickup.x > -60;
  });
}

function handleTravelCollisions() {
  const player = state.match.player;
  const shipRect = { x: player.x - player.width / 2, y: player.y - player.height / 2, width: player.width, height: player.height };

  state.match.obstacles = state.match.obstacles.filter((meteor) => {
    if (circleRectCollision(meteor.x, meteor.y, meteor.size, shipRect)) {
      player.hp = clamp(player.hp - 18, 0, player.maxHp);
      player.hitFlash = 0.18;
      state.match.effects.push({ kind: "impact", x: meteor.x, y: meteor.y, color: "#ff9f6f", ttl: 0.18 });
      return false;
    }
    return true;
  });

  state.match.enemyShots = state.match.enemyShots.filter((shot) => {
    if (rectsOverlap(shipRect, { x: shot.x - shot.width / 2, y: shot.y - shot.height / 2, width: shot.width, height: shot.height })) {
      player.hp = clamp(player.hp - 10, 0, player.maxHp);
      player.hitFlash = 0.16;
      state.match.effects.push({ kind: "impact", x: shot.x, y: shot.y, color: "#7ee8ff", ttl: 0.16 });
      return false;
    }
    return true;
  });

  state.match.pickups = state.match.pickups.filter((pickup) => {
    if (circleRectCollision(pickup.x, pickup.y, pickup.size, shipRect)) {
      applyCoins(3);
      state.match.effects.push({ kind: "spark", x: pickup.x, y: pickup.y, color: "#ffcf58", ttl: 0.22 });
      return false;
    }
    return true;
  });
}

function finishBattleMatch() {
  state.match.finished = true;
  const [left, right] = state.match.players;
  const soloReward = SOLO_REWARDS[state.setup.difficulty] || SOLO_REWARDS.normal;
  let title = "Empate";
  let text = "Nadie domino la arena esta vez.";
  if (left.hp === right.hp) {
    text = "El cronometro termino con ambos combatientes aun en pie.";
    resetWinStreak();
  } else if (state.match.mode === "multi") {
    applyCoins(MULTI_REWARD);
    awardWinBenefits("multi");
    title = left.hp > right.hp ? "Jugador 1 gana" : "Jugador 2 gana";
    text = `${left.hp > right.hp ? left.name : right.name} gano el duelo. Ambos reciben +${MULTI_REWARD} puntos.`;
  } else if (left.hp > right.hp) {
    applyCoins(soloReward.win);
    registerEnemyDefeat(right.name);
    awardWinBenefits("solo");
    title = "Victoria";
    text = `${left.name} vencio a ${right.name} y ganaste ${soloReward.win} puntos en ${modePresets[state.setup.difficulty].label}.`;
  } else {
    applyCoins(-soloReward.lose);
    resetWinStreak();
    title = "Derrota";
    text = `${right.name} te supero. Perdiste ${soloReward.lose} puntos en ${modePresets[state.setup.difficulty].label}.`;
  }
  refreshAllUi();
  ui.resultTitle.textContent = title;
  ui.resultText.textContent = text;
  ui.resultOverlay.classList.remove("hidden");
}

function finishTravelMode(success) {
  state.match.finished = true;
  if (success) {
    applyCoins(TRAVEL_WIN_REWARD);
    incrementStat("travelWins", 1);
    awardWinBenefits("travel");
    ui.resultTitle.textContent = "Ruta superada";
    ui.resultText.textContent = `Sobreviviste al Viaje Interestelar en ${state.match.mapKey} y ganaste ${TRAVEL_WIN_REWARD} puntos.`;
  } else {
    applyCoins(-TRAVEL_LOSE_PENALTY);
    resetWinStreak();
    ui.resultTitle.textContent = "Nave dañada";
    ui.resultText.textContent = `Tu nave no aguanto el fuego enemigo. Perdiste ${TRAVEL_LOSE_PENALTY} puntos.`;
  }
  refreshAllUi();
  ui.resultOverlay.classList.remove("hidden");
}

function finishHordeMode(success) {
  state.match.finished = true;
  if (success) {
    applyCoins(HORDE_CLEAR_REWARD);
    incrementStat("hordeClears", 1);
    awardWinBenefits("horde");
    ui.resultTitle.textContent = "Horda superada";
    ui.resultText.textContent = `Resististe la fase de prueba, tumbaste a D.A.R.K y ganaste ${HORDE_CLEAR_REWARD} puntos.`;
  } else {
    resetWinStreak();
    ui.resultTitle.textContent = "Horda caída";
    ui.resultText.textContent = "La oleada final fue demasiado. Toca volver mejor preparado.";
  }
  refreshAllUi();
  ui.resultOverlay.classList.remove("hidden");
}

function openLootbox(tier) {
  if (lootboxSpinning) return;
  const cost = tier === "elite" ? ELITE_LOOTBOX_COST : tier === "mid" ? MID_LOOTBOX_COST : BASIC_LOOTBOX_COST;
  if (state.save.coins < cost) {
    refreshAllUi(`Te faltan puntos para comprar la caja ${tier === "elite" ? "Elite" : tier === "mid" ? "Tech" : "Basica"}.`);
    return;
  }
  lootboxSpinning = true;
  applyCoins(-cost);
  const pool = buildLootboxPool(tier);
  if (!pool.length) {
    animateLootboxOpen(tier, {
      name: "Chatarra premium",
      text: "La caja vino repetida, pero recuperaste 35 puntos.",
      hero: "lootbox",
      skin: "lootbox"
    }, () => {
      applyCoins(35);
      lootboxSpinning = false;
      refreshAllUi("La caja vino repetida y recuperaste 35 puntos.");
    });
    return;
  }
  const reward = pickWeightedReward(pool);
  animateLootboxOpen(tier, getRewardReveal(reward), () => {
    applyLootboxReward(reward);
    lootboxSpinning = false;
  });
}

function animateLootboxOpen(tier, reveal, onDone) {
  const tierName = tier === "elite" ? "Caja Elite" : tier === "mid" ? "Caja Tech" : "Caja Basica";
  ui.shopOpenTitle.textContent = `Abriendo ${tierName}`;
  ui.shopOpenRewardName.textContent = "Analizando premio...";
  ui.shopOpenRewardText.textContent = "La caja se abre y la energia del botin empieza a tomar forma.";
  ui.shopOpenOverlay.classList.remove("hidden");
  registerPortrait(ui.shopOpenCrate, tier === "elite" ? "elite-lootbox" : tier === "mid" ? "mid-lootbox" : "lootbox", tier, "portrait");
  registerPortrait(ui.shopOpenRewardSprite, "lootbox", "lootbox", "portrait");
  window.setTimeout(() => {
    ui.shopOpenRewardName.textContent = reveal.name;
    ui.shopOpenRewardText.textContent = reveal.text;
    registerPortrait(ui.shopOpenRewardSprite, reveal.hero, reveal.skin, "portrait");
    onDone();
  }, 1100);
}

function buyLucas() {
  if (isHeroUnlocked("Lucas")) {
    refreshAllUi("Lucas ya esta desbloqueado.");
    return;
  }
  if (state.save.coins < LUCAS_PRICE) {
    refreshAllUi("No tienes 500 puntos todavia.");
    return;
  }
  applyCoins(-LUCAS_PRICE);
  unlockHero("Lucas");
  refreshAllUi("Compra completada: Lucas ya esta disponible.");
}

function buyFaitan() {
  if (isHeroUnlocked("Faitan")) {
    refreshAllUi("Faitan ya esta en tu equipo.");
    return;
  }
  if (!isHeroUnlocked("Lucas")) {
    refreshAllUi("Faitan solo aparece cuando ya tienes a Lucas.");
    return;
  }
  if (state.save.coins < FAITAN_PRICE) {
    refreshAllUi("Te faltan puntos para conseguir a Faitan.");
    return;
  }
  applyCoins(-FAITAN_PRICE);
  unlockHero("Faitan");
  refreshAllUi("Compra completada: Faitan ya esta listo para luchar.");
}

function buyLily() {
  if (isHeroUnlocked("Lily")) {
    refreshAllUi("Lily ya esta en tu equipo.");
    return;
  }
  if (!isHeroUnlocked("Faitan")) {
    refreshAllUi("Lily solo aparece cuando ya tienes a Faitan.");
    return;
  }
  if (state.save.coins < LILY_PRICE) {
    refreshAllUi("Te faltan puntos para conseguir a Lily.");
    return;
  }
  applyCoins(-LILY_PRICE);
  unlockHero("Lily");
  refreshAllUi("Compra completada: Lily ya esta lista para desplegar torretas.");
}

function buyMirkako() {
  if (isHeroUnlocked("Mirkako")) {
    refreshAllUi("Mirkako ya esta en tu equipo.");
    return;
  }
  if (!isHeroUnlocked("Lily")) {
    refreshAllUi("Mirkako solo aparece cuando ya tienes a Lily.");
    return;
  }
  if (state.save.coins < MIRKAKO_PRICE) {
    refreshAllUi("Te faltan puntos para conseguir a Mirkako.");
    return;
  }
  applyCoins(-MIRKAKO_PRICE);
  unlockHero("Mirkako");
  refreshAllUi("Compra completada: Mirkako ya esta listo para lanzar globos explosivos.");
}

function buyRocketSkin(name, price) {
  if (state.save.unlockedRocketSkins.includes(name)) {
    state.save.selectedRocketSkin = name;
    persistSave();
    refreshAllUi(`Ahora viajas con el cohete ${name}.`);
    return;
  }
  if (state.save.coins < price) {
    refreshAllUi(`Te faltan puntos para comprar el cohete ${name}.`);
    return;
  }
  applyCoins(-price);
  state.save.unlockedRocketSkins.push(name);
  state.save.selectedRocketSkin = name;
  persistSave();
  refreshAllUi(`Taller: compraste y equipaste el cohete ${name}.`);
}

function challengeLucas() {
  if (!isHeroUnlocked("Lucas")) {
    refreshAllUi("Primero necesitas desbloquear a Lucas para retarlo.");
    return;
  }
  state.setup.mode = "solo";
  state.setup.difficulty = "normal";
  state.setup.map = state.save.unlockedMaps[0] || "Orbital Ring";
  state.setup.opponentHero = "Lucas";
  showScreen("setup");
  renderSetupScreen();
  refreshAllUi("Reto preparado: Lucas te espera en la arena.");
}

function cycleSkin(hero) {
  const list = state.save.unlockedSkins[hero] || ["Base"];
  if (list.length <= 1) {
    refreshAllUi(`Aun no tienes mas skins para ${hero}.`);
    return;
  }
  const current = getSelectedSkin(hero);
  const next = list[(list.indexOf(current) + 1) % list.length];
  state.save.selectedSkins[hero] = next;
  persistSave();
  refreshAllUi(`${hero} ahora usa la skin ${next}.`);
}

function updateHud() {
  if (!state.match) return;
  if (state.match.kind === "travel") {
    const player = state.match.player;
    ui.p1Health.style.width = `${(player.hp / player.maxHp) * 100}%`;
    ui.p2Health.style.width = `${((TRAVEL_DURATION - state.match.timer) / TRAVEL_DURATION) * 100}%`;
    ui.timer.textContent = String(Math.ceil(state.match.timer));
    syncCoins();
    return;
  }
  const [left, right] = state.match.players;
  ui.p1Health.style.width = `${(left.hp / left.maxHp) * 100}%`;
  ui.p2Health.style.width = `${(right.hp / right.maxHp) * 100}%`;
  ui.timer.textContent = String(Math.ceil(state.match.timer));
  syncCoins();
}

function renderCurrentMode() {
  if (!state.match) return;
  if (state.match.kind === "travel") {
    renderTravelMode();
  } else {
    renderBattleMode();
  }
}

function renderBattleMode() {
  renderBattleBackground();
  renderBattleFloor();
  state.match.mines.forEach(drawMine);
  state.match.turrets.forEach(drawTurret);
  state.match.drones.forEach(drawDrone);
  state.match.projectiles.forEach(drawBattleProjectile);
  state.match.players.forEach(drawBattleFighter);
  drawEffects();
  drawDangerOverlay();
  state.match.players.forEach(drawNamePlate);
  if (state.match.kind === "horde") {
    drawHordeBanner();
  }
  drawSpeechBubble();
}

function renderTravelMode() {
  renderTravelBackground();
  drawTravelShip(state.match.player);
  state.match.obstacles.forEach(drawMeteor);
  state.match.enemyShots.forEach(drawEnemyShot);
  state.match.pickups.forEach(drawPickupStar);
  drawEffects();
  drawDangerOverlay();
  drawSpeechBubble();
}

function renderBattleBackground() {
  const map = maps[state.match.mapKey];
  const gradient = ctx.createLinearGradient(0, 0, 0, ARENA_HEIGHT);
  gradient.addColorStop(0, map.skyTop);
  gradient.addColorStop(0.48, map.skyMid);
  gradient.addColorStop(1, map.skyBottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, ARENA_WIDTH, ARENA_HEIGHT);

  state.match.stars.forEach((star) => {
    const twinkle = 0.55 + Math.sin(state.time * star.speed + star.phase) * 0.45;
    ctx.fillStyle = `rgba(255,255,255,${0.18 + twinkle * 0.75})`;
    ctx.fillRect(star.x, star.y, star.size, star.size);
  });

  ctx.fillStyle = map.planetGlow;
  ctx.beginPath();
  ctx.arc(790, 120, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = map.planet;
  ctx.beginPath();
  ctx.arc(790, 120, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `${map.glow}66`;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(790, 120, 94, 24, -0.2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = map.silhouette;
  for (let index = 0; index < 7; index += 1) {
    const x = 40 + index * 138;
    const height = 100 + (index % 3) * 46;
    ctx.fillRect(x, FLOOR_TOP - height, 90, height);
    ctx.fillRect(x + 18, FLOOR_TOP - height - 20, 20, 20);
  }

  ctx.fillStyle = `${map.detail}77`;
  for (let index = 0; index < 13; index += 1) {
    const x = 56 + index * 72;
    ctx.fillRect(x, FLOOR_TOP - 34 - (index % 2) * 10, 8, 8);
  }

  drawBackgroundCruiser(map.glow, 150 + Math.sin(state.time * 0.4) * 50, 130);
}

function renderBattleFloor() {
  const map = maps[state.match.mapKey];
  ctx.fillStyle = map.floor;
  ctx.fillRect(0, FLOOR_TOP, ARENA_WIDTH, ARENA_HEIGHT - FLOOR_TOP);
  ctx.fillStyle = `${map.trim}bb`;
  ctx.fillRect(0, FLOOR_TOP - 20, ARENA_WIDTH, 14);
  for (let index = 0; index < 12; index += 1) {
    ctx.fillRect(index * 84 + 20, FLOOR_TOP + 18, 40, 10);
  }
}

function renderTravelBackground() {
  const map = maps[state.match.mapKey];
  const gradient = ctx.createLinearGradient(0, 0, 0, ARENA_HEIGHT);
  gradient.addColorStop(0, map.skyTop);
  gradient.addColorStop(0.46, map.skyMid);
  gradient.addColorStop(1, map.skyBottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, ARENA_WIDTH, ARENA_HEIGHT);

  state.match.stars.forEach((star) => {
    const offset = (state.time * star.speed * 40) % (ARENA_WIDTH + 40);
    const x = ((star.x - offset) + ARENA_WIDTH + 40) % (ARENA_WIDTH + 40) - 20;
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.fillRect(x, star.y, star.size, star.size);
  });

  ctx.fillStyle = map.planetGlow;
  ctx.beginPath();
  ctx.arc(780, 120, 92, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = map.planet;
  ctx.beginPath();
  ctx.arc(780, 120, 58, 0, Math.PI * 2);
  ctx.fill();
  drawBackgroundCruiser(map.glow, 680 + Math.sin(state.time * 0.25) * 24, 82, 0.9);

  ctx.strokeStyle = `${map.glow}55`;
  ctx.lineWidth = 2;
  for (let row = 0; row < 6; row += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 76 + row * 70 + Math.sin(state.time * 1.4 + row) * 6);
    ctx.lineTo(ARENA_WIDTH, 76 + row * 70 + Math.sin(state.time * 1.4 + row) * 6);
    ctx.stroke();
  }
}

function drawBackgroundCruiser(color, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(10, 16, 32, 0.85)";
  roundRect(ctx, -110, -26, 220, 52, 24);
  ctx.fill();
  ctx.fillStyle = `${color}66`;
  ctx.fillRect(-70, 4, 140, 10);
  ctx.fillRect(-24, -32, 48, 16);
  ctx.restore();
}

function buildPose(seed, moveAmount, vy, onGround, attacking) {
  const speed = moveAmount > 0.1 ? 12 : 4;
  const phase = state.time * speed + seed;
  return {
    bob: Math.sin(phase) * (onGround ? 1.6 : 0.6) - Math.min(0, vy) * 0.002,
    legSwing: Math.sin(phase) * 4.6 * (0.25 + moveAmount),
    armSwing: Math.sin(phase + Math.PI) * 3.8 * (0.25 + moveAmount),
    attackLift: attacking ? 4 : 0
  };
}

function drawBattleFighter(fighter) {
  const appearance = getHeroAppearance(fighter.name, fighter.skin);
  const moveAmount = Math.abs(fighter.vx) / Math.max(1, fighter.speed);
  const pose = buildPose(fighter.seed, moveAmount, fighter.vy, fighter.onGround, fighter.flash > 0);
  const centerX = fighter.x + fighter.width / 2;
  const centerY = fighter.y + fighter.height / 2 - 2;
  ctx.save();
  ctx.globalAlpha = fighter.hitFlash > 0 ? 0.84 : 1;
  ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
  ctx.beginPath();
  ctx.ellipse(centerX, FLOOR_TOP + 8, 32 * heroData[fighter.name].size, 12 * heroData[fighter.name].size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(centerX, centerY);
  ctx.scale(fighter.facing, 1);
  drawHeroFigure(ctx, fighter.name, fighter.skin, appearance, pose, "battle");
  ctx.restore();
}

function drawBattleProjectile(projectile) {
  ctx.fillStyle = projectile.color;
  ctx.beginPath();
  ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.fillRect(projectile.x - 4, projectile.y - 2, 8, 4);
}

function drawTravelShip(player) {
  const pulse = Math.sin(state.time * 10 + player.seed) * 2;
  const style = getRocketStyle(player.hero, player.rocketSkin);
  ctx.save();
  ctx.translate(player.x, player.y + pulse);
  if (player.hitFlash > 0) {
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(-46, -28, 92, 56);
  }
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = style.body;
  roundRect(ctx, -32, -12, 64, 24, 10);
  ctx.fill();
  ctx.fillStyle = style.fin;
  ctx.fillRect(-14, -19, 24, 8);
  ctx.fillRect(-38, -8, 20, 16);
  ctx.fillRect(18, -10, 22, 18);
  ctx.fillStyle = style.cockpit;
  ctx.fillRect(4, -7, 22, 14);
  ctx.fillStyle = style.trim;
  ctx.fillRect(-4, -1, 34, 4);
  ctx.fillStyle = "#ffba5b";
  ctx.fillRect(-46, -5, 14 + Math.sin(state.time * 22) * 2, 9);
  ctx.fillRect(-46, 6, 12 + Math.cos(state.time * 18) * 2, 6);
  ctx.restore();
}

function drawTurret(turret) {
  ctx.save();
  ctx.translate(turret.x, turret.y);
  ctx.fillStyle = "#142447";
  roundRect(ctx, -18, -10, 36, 20, 8);
  ctx.fill();
  ctx.fillStyle = "#8fe8ff";
  ctx.fillRect(2, -14, 18, 6);
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(-8, -18, 12, 8);
  ctx.restore();
}

function drawDrone(drone) {
  const owner = drone.owner;
  const x = owner.x + owner.width / 2 + Math.cos(drone.angle) * 34;
  const y = owner.y + owner.height / 2 - 38 + Math.sin(drone.angle) * 10;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#dffcff";
  ctx.fillRect(-8, -4, 16, 8);
  ctx.fillStyle = "#7ee8ff";
  ctx.fillRect(-3, -8, 6, 16);
  ctx.restore();
}

function drawMine(mine) {
  ctx.save();
  ctx.translate(mine.x, mine.y);
  ctx.fillStyle = "#ffb45c";
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#451d12";
  ctx.fillRect(-2, -12, 4, 24);
  ctx.restore();
}

function drawMeteor(meteor) {
  ctx.save();
  ctx.translate(meteor.x, meteor.y);
  ctx.rotate(meteor.spin);
  ctx.fillStyle = "#9c6e53";
  ctx.beginPath();
  ctx.arc(0, 0, meteor.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c38c6f";
  ctx.fillRect(-meteor.size * 0.35, -meteor.size * 0.18, meteor.size * 0.5, meteor.size * 0.22);
  ctx.fillRect(-meteor.size * 0.05, meteor.size * 0.2, meteor.size * 0.34, meteor.size * 0.16);
  ctx.restore();
}

function drawEnemyShot(shot) {
  ctx.fillStyle = "#83ebff";
  roundRect(ctx, shot.x - shot.width / 2, shot.y - shot.height / 2, shot.width, shot.height, 6);
  ctx.fill();
}

function drawPickupStar(pickup) {
  const pulse = 0.9 + Math.sin(state.time * 12 + pickup.x * 0.05) * 0.14;
  ctx.save();
  ctx.translate(pickup.x, pickup.y);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = "#ffcf58";
  ctx.fillRect(-4, -10, 8, 20);
  ctx.fillRect(-10, -4, 20, 8);
  ctx.fillRect(-8, -8, 16, 16);
  ctx.restore();
}

function drawEffects() {
  if (!state.match?.effects) return;
  state.match.effects.forEach((effect) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0.18, effect.ttl / 0.18);
    ctx.fillStyle = effect.color;
    if (effect.kind === "slash") {
      ctx.translate(effect.x, effect.y);
      ctx.scale(effect.facing, 1);
      ctx.fillRect(0, -12, 30, 6);
      ctx.fillRect(10, -2, 24, 6);
      ctx.fillRect(18, 8, 14, 6);
    } else if (effect.kind === "dash") {
      ctx.translate(effect.x, effect.y);
      ctx.scale(effect.facing, 1);
      ctx.fillRect(-20, -10, 62, 8);
      ctx.fillRect(-8, 0, 52, 8);
    } else {
      ctx.fillRect(effect.x - 12, effect.y - 12, 24, 24);
    }
    ctx.restore();
  });
}

function drawNamePlate(fighter) {
  const centerX = fighter.x + fighter.width / 2;
  const y = fighter.y - 14;
  ctx.fillStyle = "rgba(10, 16, 32, 0.78)";
  roundRect(ctx, centerX - 62, y - 18, 124, 28, 14);
  ctx.fill();
  ctx.fillStyle = "#edf7ff";
  ctx.font = 'bold 14px "Trebuchet MS"';
  ctx.textAlign = "center";
  ctx.fillText(fighter.name, centerX, y);
}

function drawSpeechBubble() {
  if (!state.match?.speech) return;
  const text = state.match.speech.text;
  let bubbleX = 620;
  let bubbleY = 56;
  if (state.match.kind === "battle" || state.match.kind === "horde") {
    const enemy = state.match.players[1];
    bubbleX = clamp(enemy.x + enemy.width / 2 - 122, 20, ARENA_WIDTH - 264);
    bubbleY = clamp(enemy.y - 90, 24, ARENA_HEIGHT - 90);
  }
  ctx.fillStyle = "rgba(8, 14, 30, 0.92)";
  roundRect(ctx, bubbleX, bubbleY, 244, 50, 16);
  ctx.fill();
  ctx.fillStyle = "#edf7ff";
  ctx.font = 'bold 15px "Trebuchet MS"';
  ctx.textAlign = "center";
  ctx.fillText(text, bubbleX + 122, bubbleY + 30);
}

function drawDangerOverlay() {
  let ratio = 1;
  if (state.match.kind === "travel") {
    ratio = state.match.player.hp / state.match.player.maxHp;
  } else {
    ratio = state.match.players[0].hp / state.match.players[0].maxHp;
  }
  if (ratio > 0.28) return;
  const alpha = 0.08 + (0.28 - ratio) * 0.35;
  const gradient = ctx.createRadialGradient(ARENA_WIDTH / 2, ARENA_HEIGHT / 2, 120, ARENA_WIDTH / 2, ARENA_HEIGHT / 2, 520);
  gradient.addColorStop(0, "rgba(255,255,255,0)");
  gradient.addColorStop(1, `rgba(255,72,72,${alpha.toFixed(3)})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, ARENA_WIDTH, ARENA_HEIGHT);
}

function drawHordeBanner() {
  ctx.fillStyle = "rgba(10, 16, 32, 0.7)";
  roundRect(ctx, 26, 22, 220, 40, 18);
  ctx.fill();
  ctx.fillStyle = "#ffcf58";
  ctx.font = 'bold 18px "Trebuchet MS"';
  ctx.textAlign = "left";
  ctx.fillText(`Oleada ${state.match.waveIndex + 1}/${state.match.queue.length}`, 42, 48);
}

function drawHeroFigure(context, hero, skin, appearance, pose, variant) {
  const size = variant === "stage" ? 3.1 : variant === "portrait" ? 2.2 : 2.55;
  context.save();
  context.scale(size, size);
  const outline = appearance.outline;
  const bodyPrimary = appearance.primary;
  const bodySecondary = appearance.secondary;
  const accent = appearance.accent;
  const boots = appearance.boots;
  const hair = appearance.hair;
  const skinTone = appearance.skin;
  const weapon = appearance.weapon;
  const glow = appearance.glow;

  drawPart(context, -7 + pose.legSwing * 0.25, 12, 6, 16, boots, outline);
  drawPart(context, 2 - pose.legSwing * 0.25, 12, 6, 16, boots, outline);
  drawPart(context, -8, 2, 18, 13, bodyPrimary, outline);
  drawPart(context, -4, 6, 10, 4, bodySecondary, outline);
  drawPart(context, -10, -4, 22, 12, bodySecondary, outline);
  drawPart(context, -4, -9, 10, 4, accent, outline);

  if (heroData[hero].style === "soldier" || heroData[hero].style === "pilot") {
    drawPart(context, -14 + pose.armSwing * 0.2, -2, 5, 14, skinTone, outline);
    drawPart(context, 11 - pose.armSwing * 0.2, -2 - pose.attackLift * 0.15, 5, 14, skinTone, outline);
  } else {
    drawPart(context, -14 + pose.armSwing * 0.2, -2, 5, 14, bodyPrimary, outline);
    drawPart(context, 11 - pose.armSwing * 0.2, -2 - pose.attackLift * 0.15, 5, 14, bodyPrimary, outline);
  }

  if (heroData[hero].style === "robot-gun" || heroData[hero].style === "pilot") {
    drawPart(context, 15, 0 - pose.attackLift * 0.15, 12, 4, weapon, outline);
    drawPart(context, 23, -2 - pose.attackLift * 0.15, 6, 8, accent, outline);
  } else if (heroData[hero].style === "ninja-dual") {
    drawPart(context, 14, -4 - pose.attackLift * 0.15, 14, 3, weapon, outline);
    drawPart(context, 10, 6 + pose.attackLift * 0.1, 14, 3, weapon, outline);
    drawPart(context, -16, -10, 4, 18, bodySecondary, outline);
    drawPart(context, -18, -14, 10, 4, glow, outline);
  } else {
    drawPart(context, 14, 2 - pose.attackLift * 0.15, 10, 3, weapon, outline);
    drawPart(context, 18, -1 - pose.attackLift * 0.15, 6, 8, glow, outline);
  }

  if (heroData[hero].style.includes("robot")) {
    drawRobotFace(context, { outline, bodyPrimary, glow, accent });
  } else {
    drawHumanFace(context, { outline, skinTone, hair, accent });
  }

  if (heroData[hero].style === "hunter") {
    drawPart(context, -15, -18, 8, 10, hair, outline);
    drawPart(context, 10, -18, 5, 12, hair, outline);
  }

  context.restore();
}

function drawPart(context, x, y, width, height, fill, outline) {
  context.fillStyle = outline;
  context.fillRect(Math.round(x - 1), Math.round(y - 1), Math.round(width + 2), Math.round(height + 2));
  context.fillStyle = fill;
  context.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
}

function drawHumanFace(context, palette) {
  const { outline, skinTone, hair, accent } = palette;
  drawPart(context, -7, -23, 16, 15, skinTone, outline);
  drawPart(context, -8, -25, 18, 6, hair, outline);
  drawPart(context, -9, -23, 4, 10, hair, outline);
  drawPart(context, 7, -22, 3, 8, hair, outline);
  drawPart(context, -6, -17, 14, 4, accent, outline);
  drawPart(context, -4, -14, 2, 2, "#0f1321", outline);
  drawPart(context, 2, -14, 2, 2, "#0f1321", outline);
  drawPart(context, -1, -12, 1, 2, "#c48f76", outline);
  drawPart(context, -2, -9, 5, 1, "#9a4d57", outline);
  drawPart(context, 2, -8, 2, 1, "#ffffff", outline);
}

function drawRobotFace(context, palette) {
  const { outline, bodyPrimary, glow, accent } = palette;
  drawPart(context, -8, -23, 18, 15, bodyPrimary, outline);
  drawPart(context, -6, -18, 14, 4, glow, outline);
  drawPart(context, -3, -17, 3, 2, "#ffffff", outline);
  drawPart(context, 2, -17, 3, 2, "#ffffff", outline);
  drawPart(context, -2, -11, 6, 2, accent, outline);
}

function registerStaticPortraits() {
  registerPortrait(ui.menuHeroPortrait, state.save.activeHero, getSelectedSkin(state.save.activeHero), "portrait");
  registerPortrait(ui.menuStagePortrait, state.save.activeHero, getSelectedSkin(state.save.activeHero), "stage");
  registerPortrait(ui.menuLucasPortrait, "Lucas", getSelectedSkin("Lucas"), "portrait");
  registerPortrait(ui.heroFeaturePortrait, state.save.activeHero, getSelectedSkin(state.save.activeHero), "portrait");
  registerPortrait(ui.setupHeroPortrait, state.save.activeHero, getSelectedSkin(state.save.activeHero), "portrait");
  registerPortrait(ui.lucasPortrait, "Lucas", getSelectedSkin("Lucas"), "portrait");
  registerPortrait(ui.shopLucasSprite, "Lucas", getSelectedSkin("Lucas"), "portrait");
  registerPortrait(ui.shopFaitanSprite, "Faitan", isHeroUnlocked("Faitan") ? getSelectedSkin("Faitan") : "Base", "portrait");
  registerPortrait(ui.shopLilySprite, "Lily", isHeroUnlocked("Lily") ? getSelectedSkin("Lily") : "Base", "portrait");
  registerPortrait(ui.shopMirkakoSprite, "Mirkako", isHeroUnlocked("Mirkako") ? getSelectedSkin("Mirkako") : "Base", "portrait");
  registerPortrait(ui.lootboxSprite, "lootbox", "lootbox", "portrait");
  registerPortrait(ui.midLootboxSprite, "mid-lootbox", "mid-lootbox", "portrait");
  registerPortrait(ui.eliteLootboxSprite, "elite-lootbox", "elite-lootbox", "portrait");
}

function registerPortrait(container, hero, skin, variant) {
  if (!container) return;
  const size = variant === "stage" ? { width: 200, height: 250 } : { width: 92, height: 116 };
  let canvas = container.querySelector("canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    container.replaceChildren(canvas);
  }
  canvas.width = size.width;
  canvas.height = size.height;
  portraitRegistry.set(container, { canvas, hero, skin, variant });
}

function renderPortraits(time) {
  portraitRegistry.forEach((entry, container) => {
    if (!document.body.contains(container)) {
      portraitRegistry.delete(container);
      return;
    }
    const previewCtx = entry.canvas.getContext("2d");
    previewCtx.imageSmoothingEnabled = false;
    previewCtx.clearRect(0, 0, entry.canvas.width, entry.canvas.height);
    if (entry.hero === "lootbox" || entry.hero === "mid-lootbox" || entry.hero === "elite-lootbox") {
      drawLootboxPortrait(previewCtx, entry.canvas.width, entry.canvas.height, time);
      return;
    }
    const appearance = getHeroAppearance(entry.hero, entry.skin);
    const seed = getSeed(entry.hero);
    const pose = { bob: Math.sin(time * 5 + seed) * 1.5, legSwing: Math.sin(time * 6 + seed) * 1.8, armSwing: Math.sin(time * 6 + seed + Math.PI) * 1.5, attackLift: 0 };
    if (entry.variant === "stage") {
      drawStagePortrait(previewCtx, entry.canvas.width, entry.canvas.height, appearance, entry.hero, entry.skin, pose);
    } else {
      previewCtx.fillStyle = "rgba(255,255,255,0.04)";
      roundRect(previewCtx, 6, 6, entry.canvas.width - 12, entry.canvas.height - 12, 18);
      previewCtx.fill();
      previewCtx.fillStyle = "rgba(101,220,255,0.18)";
      previewCtx.fillRect(12, entry.canvas.height - 26, entry.canvas.width - 24, 10);
      previewCtx.save();
      previewCtx.translate(entry.canvas.width / 2, entry.canvas.height - 34);
      drawHeroFigure(previewCtx, entry.hero, entry.skin, appearance, pose, "portrait");
      previewCtx.restore();
    }
  });
}

function drawStagePortrait(context, width, height, appearance, hero, skin, pose) {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(255,255,255,0.05)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  context.strokeStyle = `${appearance.glow}55`;
  context.lineWidth = 4;
  context.beginPath();
  context.ellipse(width / 2, height - 44, 56, 16, 0, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.ellipse(width / 2, height - 44, 78, 24, 0, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = `${appearance.glow}22`;
  context.beginPath();
  context.arc(width / 2, height / 2, 64, 0, Math.PI * 2);
  context.fill();
  context.save();
  context.translate(width / 2, height - 48);
  drawHeroFigure(context, hero, skin, appearance, pose, "stage");
  context.restore();
}

function drawLootboxPortrait(context, width, height, time) {
  const bob = Math.sin(time * 5) * 2;
  context.fillStyle = "rgba(255,255,255,0.05)";
  roundRect(context, 10, 10, width - 20, height - 20, 18);
  context.fill();
  context.fillStyle = "rgba(255, 207, 88, 0.18)";
  context.beginPath();
  context.arc(width / 2, height / 2 - 6, 24, 0, Math.PI * 2);
  context.fill();
  context.save();
  context.translate(width / 2, height / 2 + bob);
  drawPart(context, -22, -18, 44, 36, "#6a4bff", "#121a32");
  drawPart(context, -26, -8, 52, 22, "#23c7ff", "#121a32");
  if (width > 80) {
    drawPart(context, -16, 10, 32, 6, "#ff6fb5", "#121a32");
  }
  drawPart(context, -8, -28, 16, 10, "#ffcf58", "#121a32");
  drawPart(context, -6, -6, 12, 12, "#ffcf58", "#121a32");
  context.restore();
}

function getRocketSkinName() {
  return getRocketStyle(state.save.activeHero, state.save.selectedRocketSkin).name;
}

function getRocketStyle(hero, rocketSkin = "Base") {
  if (rocketSkin === "Cometa") return { name: "Cometa", body: "#fff7c4", fin: "#2f58d8", cockpit: "#9dfaff", trim: "#ffd86b" };
  if (rocketSkin === "Eclipse") return { name: "Eclipse", body: "#eef0ff", fin: "#5135b9", cockpit: "#ff9fd5", trim: "#8ff0ff" };
  if (hero === "Lily") return { name: "Tech Wasp", body: "#e7fbff", fin: "#00b6a9", cockpit: "#7dfff0", trim: "#ffd75d" };
  if (hero === "Mirkako") return { name: "Circus Burst", body: "#fff3ea", fin: "#ff7d4f", cockpit: "#7be9ff", trim: "#ff66a8" };
  if (hero === "Faitan") return { name: "Shadow Fang", body: "#eef3ff", fin: "#6659ff", cockpit: "#dbe8ff", trim: "#7fffee" };
  if (hero === "Lucas") return { name: "Comet Rider", body: "#fff6bd", fin: "#2d4da8", cockpit: "#8efaff", trim: "#65dcff" };
  if (hero === "R.E.D") return { name: "Steel Nova", body: "#f5f8ff", fin: "#ff506a", cockpit: "#7deeff", trim: "#ffb055" };
  if (hero === "Sarah") return { name: "Rose Pulse", body: "#fff0fb", fin: "#ff5ab6", cockpit: "#ffd6ff", trim: "#ffdc6a" };
  return { name: "Star Arrow", body: "#eff7ff", fin: "#4e96ff", cockpit: "#7fe9ff", trim: "#ffd364" };
}

function renderLootboxTrack() {
  if (!ui.lootboxTrack) return;
  const items = [
    "Mini dron",
    "Escudo frontal",
    "Mina",
    "Turbo",
    "EMP",
    "Reparador",
    "Lily Circuit",
    "Jack Titan",
    "Sarah Nova",
    "R.E.D Azul",
    "Lucas",
    "Faitan",
    "Solar Citadel",
    "Crystal Grave",
    "Crimson Moon"
  ];
  ui.lootboxTrack.innerHTML = "";
  const slice = 360 / items.length;
  items.forEach((item, index) => {
    const chip = document.createElement("div");
    chip.className = "roulette__item roulette__item--wheel";
    chip.dataset.label = item;
    chip.style.transform = `rotate(${index * slice}deg) translateY(-126px)`;
    chip.innerHTML = `<span>${item}</span>`;
    ui.lootboxTrack.appendChild(chip);
  });
  ui.lootboxTrack.style.transform = "rotate(0deg)";
}

function buildLootboxPool(tier) {
  const pool = [];
  const elite = tier === "elite";
  const mid = tier === "mid";
  Object.entries(skinData).forEach(([hero, skins]) => {
    if (!isHeroUnlocked(hero) && hero !== "Lucas") return;
    Object.keys(skins).forEach((skin) => {
      if (skin !== "Base" && !isSkinUnlocked(hero, skin)) {
        pool.push({ type: "skin", hero, skin, weight: elite ? 12 : mid ? 8 : 5 });
      }
    });
  });
  Object.keys(maps).forEach((mapName) => {
    if (!state.save.unlockedMaps.includes(mapName)) {
      pool.push({ type: "map", map: mapName, weight: elite ? 9 : mid ? 6 : 3 });
    }
  });
  Object.keys(gadgetData).forEach((gadget) => {
    if (gadget !== "Ninguno" && !isGadgetUnlocked(gadget)) {
      pool.push({ type: "gadget", gadget, weight: elite ? 13 : mid ? 9 : 7 });
    }
  });
  if (!isHeroUnlocked("Lucas")) {
    pool.push({ type: "hero", hero: "Lucas", weight: elite ? 7 : mid ? 4 : 2 });
  }
  if (!isHeroUnlocked("Faitan") && isHeroUnlocked("Lucas")) {
    pool.push({ type: "hero", hero: "Faitan", weight: elite ? 4 : mid ? 2 : 1 });
  }
  if (!isHeroUnlocked("Lily") && isHeroUnlocked("Faitan")) {
    pool.push({ type: "hero", hero: "Lily", weight: elite ? 4 : mid ? 2 : 1 });
  }
  pool.push({ type: "points", amount: elite ? 120 : mid ? 65 : 28, weight: elite ? 5 : mid ? 6 : 7 });
  pool.push({ type: "points", amount: elite ? 80 : mid ? 45 : 20, weight: elite ? 7 : mid ? 8 : 9 });
  pool.push({ type: "surprise", surprise: elite ? "Cache legendario" : mid ? "Modulo secreto" : "Chispa rara", weight: elite ? 3 : mid ? 3 : 2 });
  return pool;
}

function getRewardLabel(reward) {
  if (reward.type === "skin") {
    const direct = `${reward.hero} ${reward.skin}`;
    if (["Lily Circuit", "Jack Titan", "Sarah Nova", "R.E.D Azul", "Faitan Relampago"].includes(direct)) {
      return direct;
    }
    if (reward.hero === "Lily") return "Lily Circuit";
    if (reward.hero === "Jack") return "Jack Titan";
    if (reward.hero === "Sarah") return "Sarah Nova";
    if (reward.hero === "R.E.D") return "R.E.D Azul";
    if (reward.hero === "Faitan") return "Faitan Relampago";
    return "Lucas";
  }
  if (reward.type === "map") return reward.map;
  if (reward.type === "gadget") return reward.gadget;
  return reward.hero;
}

function applyLootboxReward(reward) {
  if (reward.type === "skin") {
    unlockSkin(reward.hero, reward.skin);
    refreshAllUi(`Lootbox: nueva skin ${reward.skin} para ${reward.hero}.`);
    return;
  }
  if (reward.type === "map") {
    unlockMap(reward.map);
    refreshAllUi(`Lootbox: nuevo mapa ${reward.map}.`);
    return;
  }
  if (reward.type === "gadget") {
    unlockGadget(reward.gadget);
    refreshAllUi(`Lootbox: nuevo gadget ${reward.gadget}.`);
    return;
  }
  if (reward.type === "points") {
    applyCoins(reward.amount);
    refreshAllUi(`Lootbox: encontraste un alijo de ${reward.amount} puntos.`);
    return;
  }
  if (reward.type === "surprise") {
    applySurpriseReward(reward.surprise);
    return;
  }
  unlockHero(reward.hero);
  refreshAllUi(`Lootbox: ${reward.hero} se une al equipo.`);
}

function getRewardReveal(reward) {
  if (reward.type === "skin") {
    return {
      name: `${reward.hero} · ${reward.skin}`,
      text: `Nueva skin desbloqueada para ${reward.hero}.`,
      hero: reward.hero,
      skin: reward.skin
    };
  }
  if (reward.type === "map") {
    return {
      name: reward.map,
      text: "Nuevo mapa desbloqueado para tus combates.",
      hero: "lootbox",
      skin: "lootbox"
    };
  }
  if (reward.type === "gadget") {
    return {
      name: reward.gadget,
      text: "Nuevo gadget listo para equipar.",
      hero: "lootbox",
      skin: "lootbox"
    };
  }
  if (reward.type === "points") {
    return {
      name: `${reward.amount} puntos`,
      text: "Una reserva extra de puntos salio de la caja.",
      hero: "lootbox",
      skin: "lootbox"
    };
  }
  if (reward.type === "surprise") {
    return {
      name: reward.surprise,
      text: "La caja traia una sorpresa rara del taller.",
      hero: "lootbox",
      skin: "lootbox"
    };
  }
  return {
    name: reward.hero,
    text: `${reward.hero} ahora forma parte de tu escuadron.`,
    hero: reward.hero,
    skin: "Base"
  };
}

function applySurpriseReward(name) {
  if (name === "Cache legendario") {
    applyCoins(140);
    refreshAllUi("Sorpresa de caja: Cache legendario. Recuperaste 140 puntos.");
    return;
  }
  if (name === "Modulo secreto") {
    const incomplete = missionData.find((mission) => !state.save.claimedMissions.includes(mission.id) && getMissionProgress(mission) < mission.goal);
    if (incomplete) {
      incrementStat(incomplete.stat, 1);
      refreshAllUi(`Sorpresa de caja: Modulo secreto. Tu mision ${incomplete.title} avanzo +1.`);
      return;
    }
    applyCoins(55);
    refreshAllUi("Sorpresa de caja: Modulo secreto. Como ya ibas al dia, ganaste 55 puntos.");
    return;
  }
  applyCoins(35);
  refreshAllUi("Sorpresa de caja: Chispa rara. Ganaste 35 puntos extra.");
}

function unlockHero(hero) {
  if (!state.save.unlockedHeroes.includes(hero)) {
    state.save.unlockedHeroes.push(hero);
    persistSave();
  }
}

function unlockSkin(hero, skin) {
  if (!state.save.unlockedSkins[hero]) {
    state.save.unlockedSkins[hero] = ["Base"];
  }
  if (!state.save.unlockedSkins[hero].includes(skin)) {
    state.save.unlockedSkins[hero].push(skin);
    if (!state.save.selectedSkins[hero]) {
      state.save.selectedSkins[hero] = "Base";
    }
    persistSave();
  }
}

function unlockMap(mapName) {
  if (!state.save.unlockedMaps.includes(mapName)) {
    state.save.unlockedMaps.push(mapName);
    persistSave();
  }
}

function unlockGadget(gadget) {
  if (!state.save.unlockedGadgets.includes(gadget)) {
    state.save.unlockedGadgets.push(gadget);
    persistSave();
  }
}

function getSelectableHeroes() {
  return Object.keys(heroData).filter((hero) => heroData[hero].selectable && isHeroUnlocked(hero));
}

function getOpponentChoices() {
  const list = getSelectableHeroes().filter((hero) => hero !== state.save.activeHero);
  if (list.length) {
    return list;
  }
  const all = getSelectableHeroes();
  return all.length ? [all[0]] : ["Sarah"];
}

function isHeroUnlocked(hero) {
  return state.save.unlockedHeroes.includes(hero);
}

function isSkinUnlocked(hero, skin) {
  return (state.save.unlockedSkins[hero] || []).includes(skin);
}

function isGadgetUnlocked(gadget) {
  return (state.save.unlockedGadgets || []).includes(gadget);
}

function getSelectedSkin(hero) {
  return state.save.selectedSkins[hero] || "Base";
}

function getSelectedGadget(hero) {
  return state.save.selectedGadgets?.[hero] || "Ninguno";
}

function cycleGadget(hero) {
  const list = (state.save.unlockedGadgets || ["Ninguno"]).slice();
  if (list.length <= 1) {
    refreshAllUi(`Aun no tienes mas gadgets para ${hero}.`);
    return;
  }
  const current = getSelectedGadget(hero);
  const next = list[(list.indexOf(current) + 1) % list.length];
  state.save.selectedGadgets[hero] = next;
  persistSave();
  refreshAllUi(`${hero} ahora equipa el gadget ${next}.`);
}

function countExtraSkins() {
  return Object.values(state.save.unlockedSkins).reduce((total, skins) => total + Math.max(0, skins.length - 1), 0);
}

function countUnlockedGadgets() {
  return Math.max(0, (state.save.unlockedGadgets || []).length - 1);
}

function pickWeightedReward(pool) {
  const total = pool.reduce((sum, item) => sum + (item.weight || 1), 0);
  let roll = Math.random() * total;
  for (const item of pool) {
    roll -= item.weight || 1;
    if (roll <= 0) {
      return item;
    }
  }
  return pool[pool.length - 1];
}

function applyCoins(delta) {
  state.save.coins = Math.max(0, state.save.coins + delta);
  persistSave();
  syncCoins();
}

function syncCoins() {
  ui.menuCoins.textContent = String(state.save.coins);
  ui.hudCoins.textContent = String(state.save.coins);
}

function closeLootboxReveal() {
  ui.shopOpenOverlay.classList.add("hidden");
}

function renderMissionList() {
  if (!ui.missionList) return;
  ui.missionList.innerHTML = "";
  missionData.forEach((mission) => {
    const progress = getMissionProgress(mission);
    const claimed = state.save.claimedMissions.includes(mission.id);
    const item = document.createElement("article");
    item.className = "mission-item";
    item.innerHTML = `
      <div>
        <strong>${mission.title}</strong>
        <p>${mission.desc}</p>
      </div>
      <div class="mission-meta">
        <span class="mission-progress">${Math.min(progress, mission.goal)}/${mission.goal} · +${mission.reward} puntos</span>
        <button class="mini-button" data-claim-mission="${mission.id}" ${progress < mission.goal || claimed ? "disabled" : ""}>${claimed ? "Cobrada" : "Cobrar"}</button>
      </div>
    `;
    ui.missionList.appendChild(item);
  });
}

function handleMissionClick(event) {
  const button = event.target.closest("[data-claim-mission]");
  if (!button) return;
  claimMission(button.dataset.claimMission);
}

function claimMission(id) {
  const mission = missionData.find((entry) => entry.id === id);
  if (!mission || state.save.claimedMissions.includes(id)) {
    return;
  }
  if (getMissionProgress(mission) < mission.goal) {
    refreshAllUi("Aun no completas esa mision.");
    return;
  }
  state.save.claimedMissions.push(id);
  persistSave();
  applyCoins(mission.reward);
  refreshAllUi(`Mision completada: ${mission.title}. Ganaste ${mission.reward} puntos.`);
}

function getMissionProgress(mission) {
  return state.save.stats?.[mission.stat] || 0;
}

function incrementStat(stat, amount) {
  state.save.stats[stat] = (state.save.stats[stat] || 0) + amount;
  persistSave();
}

function awardWinBenefits(mode) {
  incrementStat("wins", 1);
  state.save.stats.winStreak = (state.save.stats.winStreak || 0) + 1;
  if (state.save.stats.winStreak % 3 === 0) {
    applyCoins(STREAK_BONUS);
    state.shopMessage = `Sorpresa: racha de ${state.save.stats.winStreak} victorias. Bonus de ${STREAK_BONUS} puntos.`;
  }
  persistSave();
  if (mode === "horde") {
    state.shopMessage = "Sorpresa: la Horda despejo un registro oculto en la terminal del taller.";
  }
}

function resetWinStreak() {
  state.save.stats.winStreak = 0;
  persistSave();
}

function registerEnemyDefeat(enemyName) {
  if (enemyName === "B.L.A.C.K 2.0") {
    incrementStat("black2Kills", 1);
  }
  if (enemyName === "D.A.R.K") {
    incrementStat("darkKills", 1);
  }
}

function grantSupportDrop(player) {
  player.hp = clamp(player.hp + 18, 0, player.maxHp);
  applyCoins(6);
  state.match.effects.push({ kind: "spark", x: player.x + player.width / 2, y: player.y + player.height / 2 - 40, color: "#91ff8b", ttl: 0.3 });
  state.match.speech = { text: "Sorpresa: una capsula de apoyo te recargo y dejo 6 puntos.", ttl: 2.6 };
}

function tickSpeech(delta) {
  if (!state.match?.speech) return;
  state.match.speech.ttl -= delta;
  if (state.match.speech.ttl <= 0) {
    state.match.speech = null;
  }
}

function updateEffects(delta) {
  if (!state.match?.effects) return;
  state.match.effects = state.match.effects.filter((effect) => {
    effect.ttl -= delta;
    return effect.ttl > 0;
  });
}

function getBattleOpponent(fighter) {
  return state.match.players.find((entry) => entry !== fighter);
}

function buildBackgroundStars() {
  return Array.from({ length: 42 }, () => ({
    x: randomRange(0, ARENA_WIDTH),
    y: randomRange(0, 250),
    size: Math.random() < 0.85 ? 2 : 3,
    speed: randomRange(0.5, 1.5),
    phase: randomRange(0, Math.PI * 2)
  }));
}

function getHeroAppearance(hero, skin) {
  return { ...heroData[hero].palette, ...(skinData[hero]?.[skin] || {}) };
}

function sanitizeSelection() {
  if (!isHeroUnlocked(state.save.activeHero)) {
    state.save.activeHero = defaultSave.activeHero;
  }
  const selectable = getSelectableHeroes();
  if (!selectable.includes(state.setup.opponentHero)) {
    state.setup.opponentHero = selectable.find((hero) => hero !== state.save.activeHero) || "Sarah";
  }
  if (!state.save.unlockedMaps.includes(state.setup.map)) {
    state.setup.map = state.save.unlockedMaps[0] || "Orbital Ring";
  }
  if (!state.save.unlockedSkins[state.save.activeHero]?.includes(getSelectedSkin(state.save.activeHero))) {
    state.save.selectedSkins[state.save.activeHero] = "Base";
  }
  Object.keys(defaultSave.selectedGadgets).forEach((hero) => {
    const current = state.save.selectedGadgets?.[hero] || "Ninguno";
    if (!(state.save.unlockedGadgets || []).includes(current)) {
      state.save.selectedGadgets[hero] = "Ninguno";
    }
  });
  state.save.stats = { ...defaultSave.stats, ...(state.save.stats || {}) };
  state.save.claimedMissions = Array.from(new Set(state.save.claimedMissions || []));
  state.save.unlockedRocketSkins = Array.from(new Set(state.save.unlockedRocketSkins || ["Base"]));
  if (!state.save.unlockedRocketSkins.includes(state.save.selectedRocketSkin)) {
    state.save.selectedRocketSkin = "Base";
  }
}

function getSeed(text) {
  return text.split("").reduce((total, char) => total + char.charCodeAt(0), 0) * 0.03;
}

function loadSave() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const unlockedHeroes = Array.from(new Set([...(defaultSave.unlockedHeroes || []), ...(parsed.unlockedHeroes || [])]));
    let gatedHeroes = unlockedHeroes.includes("Faitan") ? unlockedHeroes : unlockedHeroes.filter((hero) => hero !== "Lily");
    gatedHeroes = gatedHeroes.includes("Lily") ? gatedHeroes : gatedHeroes.filter((hero) => hero !== "Mirkako");
    const unlockedMaps = Array.from(new Set([...(defaultSave.unlockedMaps || []), ...(parsed.unlockedMaps || [])])).filter((mapName) => maps[mapName]);
    const unlockedSkins = mergeSkinState(parsed.unlockedSkins);
    const selectedSkins = { ...defaultSave.selectedSkins, ...(parsed.selectedSkins || {}) };
    const activeHero = gatedHeroes.includes(parsed.activeHero) ? parsed.activeHero : defaultSave.activeHero;
    return {
      ...defaultSave,
      ...parsed,
      activeHero,
      unlockedHeroes: gatedHeroes,
      unlockedMaps: unlockedMaps.length ? unlockedMaps : [...defaultSave.unlockedMaps],
      unlockedSkins,
      selectedSkins,
      unlockedGadgets: Array.from(new Set([...(defaultSave.unlockedGadgets || []), ...(parsed.unlockedGadgets || [])])),
      selectedGadgets: { ...defaultSave.selectedGadgets, ...(parsed.selectedGadgets || {}) },
      stats: { ...defaultSave.stats, ...(parsed.stats || {}) },
      claimedMissions: Array.from(new Set([...(parsed.claimedMissions || [])])),
      unlockedRocketSkins: Array.from(new Set([...(defaultSave.unlockedRocketSkins || []), ...(parsed.unlockedRocketSkins || [])])),
      selectedRocketSkin: (parsed.selectedRocketSkin && [...(defaultSave.unlockedRocketSkins || []), ...(parsed.unlockedRocketSkins || [])].includes(parsed.selectedRocketSkin)) ? parsed.selectedRocketSkin : defaultSave.selectedRocketSkin
    };
  } catch (error) {
    return JSON.parse(JSON.stringify(defaultSave));
  }
}

function mergeSkinState(savedSkins) {
  const merged = {};
  Object.keys(defaultSave.unlockedSkins).forEach((hero) => {
    merged[hero] = Array.from(new Set([...(defaultSave.unlockedSkins[hero] || []), ...((savedSkins || {})[hero] || [])]));
  });
  return merged;
}

function persistSave() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
}

function normalizeKey(key) {
  return key.toLowerCase();
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function randomInt(min, max) {
  return Math.floor(randomRange(min, max + 1));
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function circleRectCollision(cx, cy, radius, rect) {
  const nearestX = clamp(cx, rect.x, rect.x + rect.width);
  const nearestY = clamp(cy, rect.y, rect.y + rect.height);
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy <= radius * radius;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}
