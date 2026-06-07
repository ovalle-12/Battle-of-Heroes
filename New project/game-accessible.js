const SOLO_REWARDS = {
  easy: { win: 12, lose: 6 },
  normal: { win: 20, lose: 10 },
  hard: { win: 34, lose: 17 }
};
const MULTI_REWARD = 5;
const LOOTBOX_COST = 100;
const LUCAS_PRICE = 500;
const FAITAN_PRICE = 900;
const ROUND_DURATION = 60;
const TRAVEL_DURATION = 35;
const TRAVEL_WIN_REWARD = 28;
const TRAVEL_LOSE_PENALTY = 12;
const ARENA_WIDTH = 960;
const ARENA_HEIGHT = 540;
const FLOOR_TOP = 468;
const GROUND_Y = 380;
const GRAVITY = 1900;
const STORAGE_KEY = "battle-of-heroes-save-accessible-v1";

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
  "R.E.D": { name: "R.E.D", title: "Droide de asalto", selectable: true, unlockHint: "Disponible desde el inicio.", type: "projectile", speed: 260, jump: 735, damage: 0, reach: 0, cooldown: 0.72, aiRange: 260, hp: 104, size: 1, projectileSpeed: 455, projectileSize: 14, projectileDamage: 11, taunt: "R.E.D domina el campo si le dejas espacio.", style: "robot-gun", palette: { outline: "#101321", skin: "#f6f9ff", hair: "#9beaff", primary: "#f3f6ff", secondary: "#ff506a", accent: "#ffb055", boots: "#1a2037", weapon: "#9bedff", glow: "#7deeff" } },
  Lucas: { name: "Lucas", title: "Piloto inseparable", selectable: true, unlockHint: "Se compra o puede salir en una lootbox.", type: "projectile", speed: 286, jump: 780, damage: 0, reach: 0, cooldown: 0.62, aiRange: 236, hp: 100, size: 1, projectileSpeed: 425, projectileSize: 13, projectileDamage: 10, taunt: "Lucas pelea con calma, pero no perdona.", style: "pilot", palette: { outline: "#111525", skin: "#f2c59b", hair: "#63e59d", primary: "#ffffff", secondary: "#41c57c", accent: "#69d8ff", boots: "#ffffff", weapon: "#8df3ff", glow: "#69ffe1" } },
  Faitan: { name: "Faitan", title: "Ninja de doble filo", selectable: true, unlockHint: "Aparece para compra solo despues de obtener a Lucas.", type: "dash", speed: 332, jump: 825, damage: 14, reach: 96, cooldown: 0.42, aiRange: 92, hp: 98, size: 1, taunt: "No oiras a Faitan. Solo veras el corte.", style: "ninja-dual", palette: { outline: "#0d1020", skin: "#f3c7a4", hair: "#12213c", primary: "#16223f", secondary: "#19d3c4", accent: "#ffffff", boots: "#0d1020", weapon: "#dfffff", glow: "#64fff0" } },
  "G.R.E.Y": { name: "G.R.E.Y", title: "Droide de practica", selectable: false, type: "melee", speed: 228, jump: 690, damage: 7, reach: 68, cooldown: 0.8, aiRange: 74, hp: 90, size: 0.98, taunt: "Es una ruta facil. Aprovechala.", style: "robot-melee", palette: { outline: "#0f1321", skin: "#f4f7ff", hair: "#9fdfff", primary: "#bfc9db", secondary: "#6f7b95", accent: "#eef4ff", boots: "#0d1020", weapon: "#dfe9ff", glow: "#dfe9ff" } },
  "B.L.A.C.K": { name: "B.L.A.C.K", title: "Droide malvado", selectable: false, type: "melee", speed: 272, jump: 735, damage: 11, reach: 88, cooldown: 0.46, aiRange: 92, hp: 106, size: 1.04, taunt: "Crees que puedes vencerme?", style: "robot-melee", palette: { outline: "#0c0f1e", skin: "#f6f8ff", hair: "#7acfff", primary: "#1a2239", secondary: "#3d4b6d", accent: "#f3f7ff", boots: "#090d18", weapon: "#dfe6ff", glow: "#7be0ff" } },
  "B.L.A.C.K 2.0": { name: "B.L.A.C.K 2.0", title: "Titan de guerra", selectable: false, type: "melee", speed: 302, jump: 742, damage: 16, reach: 108, cooldown: 0.34, aiRange: 106, hp: 148, size: 1.24, taunt: "Ahora si estas frente al titan real.", style: "robot-melee", palette: { outline: "#05070f", skin: "#fbfdff", hair: "#8ae7ff", primary: "#0d1324", secondary: "#27304b", accent: "#f2f7ff", boots: "#05070f", weapon: "#e7f3ff", glow: "#9cf4ff" } }
};

const skinData = {
  Jack: { Base: {}, Titan: { primary: "#dbeeff", secondary: "#4e96ff", accent: "#ffffff", hair: "#0f1733" }, Ember: { primary: "#fff3d5", secondary: "#ff7a57", accent: "#ffd364", hair: "#72243b" } },
  Sarah: { Base: {}, Nova: { primary: "#f5e4ff", secondary: "#a15cff", accent: "#fff1a3", hair: "#d86fff" }, Aurora: { primary: "#ddfff9", secondary: "#34ddb9", accent: "#7cf8ff", hair: "#43f4d6" } },
  "R.E.D": { Base: {}, Moda: { primary: "#fff4d8", secondary: "#ffc13c", accent: "#ff88b7", glow: "#ffcc6f" }, Azul: { primary: "#dce8ff", secondary: "#367fff", accent: "#7ddfff", glow: "#7ddfff" } },
  Lucas: { Base: {}, Piloto: { primary: "#fff1a6", secondary: "#3a4c94", accent: "#65dcff", hair: "#ffe25f" }, Cometa: { primary: "#f2ffff", secondary: "#1dd1b6", accent: "#8dfff3", hair: "#6fffd2" } },
  Faitan: { Base: {}, Sombra: { primary: "#0f1428", secondary: "#6659ff", accent: "#dbe8ff", glow: "#7063ff" }, Relampago: { primary: "#f4feff", secondary: "#18d5c5", accent: "#ffef94", glow: "#7fffee" } }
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

const defaultSave = {
  coins: 0,
  activeHero: "Jack",
  unlockedHeroes: ["Jack", "Sarah", "R.E.D"],
  unlockedMaps: ["Orbital Ring", "Neon Dock"],
  unlockedSkins: { Jack: ["Base"], Sarah: ["Base"], "R.E.D": ["Base"], Lucas: ["Base"], Faitan: ["Base"] },
  selectedSkins: { Jack: "Base", Sarah: "Base", "R.E.D": "Base", Lucas: "Base", Faitan: "Base" }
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
  buyLootbox: document.querySelector("#buy-lootbox"),
  buyLucas: document.querySelector("#buy-lucas"),
  buyFaitan: document.querySelector("#buy-faitan"),
  lootboxSprite: document.querySelector("#lootbox-sprite"),
  shopLucasSprite: document.querySelector("#shop-lucas-sprite"),
  shopFaitanSprite: document.querySelector("#shop-faitan-sprite"),
  lootboxTrack: document.querySelector("#lootbox-track"),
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
  touchControls: document.querySelector("#touch-controls"),
  touchHelp: document.querySelector("#touch-help"),
  touchButtons: Array.from(document.querySelectorAll("[data-control-role]")),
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
const CONTROL_LABELS = {
  battle: {
    left: { key: "a", text: "Izq" },
    right: { key: "d", text: "Der" },
    jump: { key: "w", text: "Saltar" },
    attack: { key: "s", text: "Poder" }
  },
  travel: {
    left: { key: "arrowleft", text: "Izq" },
    right: { key: "arrowright", text: "Der" },
    up: { key: "arrowup", text: "Arr" },
    down: { key: "arrowdown", text: "Abj" }
  }
};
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
ui.buyLootbox.addEventListener("click", openLootbox);
ui.buyLucas.addEventListener("click", buyLucas);
ui.buyFaitan.addEventListener("click", buyFaitan);
ui.startMatch.addEventListener("click", startCountdown);

window.addEventListener("keydown", (event) => {
  const key = normalizeKey(event.key);
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "w", "a", "s", "d"].includes(key)) {
    event.preventDefault();
  }
  keys.add(key);
});

window.addEventListener("keyup", (event) => {
  keys.delete(normalizeKey(event.key));
});

window.addEventListener("blur", releaseVirtualControls);
window.addEventListener("resize", updateTouchControls);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    releaseVirtualControls();
  }
  updateTouchControls();
});

setupTouchControls();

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
  if (screen !== "game") {
    releaseVirtualControls();
  }
  updateTouchControls();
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
  ui.menuHeroSkin.textContent = `Skin: ${getSelectedSkin(hero)}`;
  ui.menuHeroMap.textContent = `Mapa favorito: ${state.save.unlockedMaps[0] || "Orbital Ring"}`;
  ui.inventorySummary.textContent = `${state.save.unlockedHeroes.length} heroes, ${countExtraSkins()} skins extra y ${state.save.unlockedMaps.length} mapas.`;
}

function refreshShopUi() {
  ui.shopResult.textContent = state.shopMessage;
  ui.buyLucas.disabled = isHeroUnlocked("Lucas");
  ui.buyLucas.textContent = isHeroUnlocked("Lucas") ? "Lucas ya esta desbloqueado" : "Comprar a Lucas (500)";

  const canBuyFaitan = isHeroUnlocked("Lucas");
  ui.buyFaitan.disabled = isHeroUnlocked("Faitan") || !canBuyFaitan;
  if (isHeroUnlocked("Faitan")) {
    ui.buyFaitan.textContent = "Faitan ya esta en tu equipo";
  } else if (!canBuyFaitan) {
    ui.buyFaitan.textContent = "Necesitas a Lucas primero";
  } else {
    ui.buyFaitan.textContent = "Comprar a Faitan (900)";
  }
  renderLootboxTrack();
}

function renderHeroScreen() {
  const heroes = ["Jack", "Sarah", "R.E.D", "Lucas", "Faitan"];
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
          <p class="${unlocked ? "" : "lock-note"}">${unlocked ? heroData[hero].taunt : heroData[hero].unlockHint}</p>
        </div>
      </div>
      <div class="character-actions">
        <button class="mini-button" data-use>Usar</button>
        <button class="mini-button" data-skin>Skin</button>
      </div>
    `;

    const useButton = card.querySelector("[data-use]");
    const skinButton = card.querySelector("[data-skin]");
    useButton.disabled = !unlocked;
    skinButton.disabled = !unlocked;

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

    ui.heroGrid.appendChild(card);
    registerPortrait(card.querySelector(".character-thumb"), hero, unlocked ? skin : "Base", "card");
  });

  ui.heroSelectedName.textContent = state.save.activeHero;
  ui.heroSelectedSkin.textContent = `Skin activa: ${getSelectedSkin(state.save.activeHero)}`;
}

function renderSetupScreen() {
  const mode = state.setup.mode;
  const isSolo = mode === "solo";
  const isTravel = mode === "travel";

  ui.setupEyebrow.textContent = isTravel ? "Viaje Interestelar" : isSolo ? "Solo" : "Multijugador";
  ui.setupTitle.textContent = isTravel ? "Elige sector y despega" : isSolo ? "Elige dificultad y mapa" : "Elige mapa y rival";
  ui.startMatch.textContent = isTravel ? "Iniciar viaje" : "Iniciar combate";
  ui.difficultyBlock.classList.toggle("hidden", !isSolo);
  ui.opponentBlock.classList.toggle("hidden", isSolo || isTravel);
  ui.setupPlayerName.textContent = state.save.activeHero;
  ui.setupPlayerSkin.textContent = `Skin: ${getSelectedSkin(state.save.activeHero)}`;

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
    ? `${state.save.activeHero} pilotara por ${state.setup.map}. Sobrevive ${TRAVEL_DURATION} segundos esquivando disparos y meteoritos.`
    : isSolo
      ? `${state.save.activeHero} luchara en ${state.setup.map} contra ${modePresets[state.setup.difficulty].enemy}.`
      : `${state.save.activeHero} luchara en ${state.setup.map} contra ${state.setup.opponentHero}.`;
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
    aiRange: base.aiRange || 90,
    aiJumpTimer: randomRange(0.5, 1.3),
    aiDecisionTimer: randomRange(0.1, 0.22),
    seed: randomRange(0, 10),
    onGround: true
  };
}

function createTravelShip(hero) {
  const accent = getHeroAppearance(hero, getSelectedSkin(hero)).secondary;
  return { hero, accent, x: 150, y: 260, width: 68, height: 36, hp: 100, maxHp: 100, speed: 320, hitFlash: 0, seed: randomRange(0, 10) };
}

function initializeBattleMode() {
  const playerHero = state.save.activeHero;
  const enemyHero = state.setup.mode === "solo" ? modePresets[state.setup.difficulty].enemy : state.setup.opponentHero;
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
    stars: buildBackgroundStars(),
    players: [
      createBattleFighter(playerHero, "left", state.setup.mode === "multi" ? "player1" : "human"),
      createBattleFighter(enemyHero, "right", state.setup.mode === "multi" ? "player2" : "ai")
    ]
  };

  ui.p1Name.textContent = state.match.players[0].label;
  ui.p2Name.textContent = state.match.players[1].label;
  ui.battleControls.innerHTML = state.setup.mode === "multi"
    ? "<span>J1: A/D mover, W saltar, S poder</span><span>J2: Flechas mover y saltar, flecha abajo poder</span><span>Ambos ganan 5 monedas</span>"
    : "<span>A/D mover, W saltar, S poder</span><span>Salta sobre el rival y castiga su recovery</span><span>Mapa: " + state.setup.map + "</span>";
  updateTouchControls();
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
  ui.battleControls.innerHTML = "<span>W/A/S/D o flechas para moverte</span><span>Esquiva disparos y meteoritos durante " + TRAVEL_DURATION + " segundos</span><span>Si sobrevives ganas " + TRAVEL_WIN_REWARD + " monedas</span>";
  updateTouchControls();
  updateHud();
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
  updateEffects(delta);
  updateHud();
  if (left.hp <= 0 || right.hp <= 0 || state.match.timer <= 0) {
    finishBattleMatch();
  }
}

function updateBattleFighter(fighter, delta, opponent) {
  fighter.cooldownLeft = Math.max(0, fighter.cooldownLeft - delta);
  fighter.flash = Math.max(0, fighter.flash - delta);
  fighter.hitFlash = Math.max(0, fighter.hitFlash - delta);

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
  let move = 0;
  if (keys.has(leftKey)) move -= 1;
  if (keys.has(rightKey)) move += 1;
  fighter.vx = move * fighter.speed;
  if (keys.has(jumpKey) && fighter.onGround) {
    fighter.vy = -fighter.jump;
    fighter.onGround = false;
  }
  if (keys.has(attackKey)) {
    useBattlePower(fighter);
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
  if (fighter.type === "dash") {
    performDashSlash(fighter);
    return;
  }
  performMelee(fighter);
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
  target.hp = clamp(target.hp - amount, 0, target.maxHp);
  target.hitFlash = 0.18;
  target.vx += knockback;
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
  } else if (state.match.mode === "multi") {
    applyCoins(MULTI_REWARD);
    title = left.hp > right.hp ? "Jugador 1 gana" : "Jugador 2 gana";
    text = `${left.hp > right.hp ? left.name : right.name} gano el duelo. Ambos reciben +${MULTI_REWARD} monedas.`;
  } else if (left.hp > right.hp) {
    applyCoins(soloReward.win);
    title = "Victoria";
    text = `${left.name} vencio a ${right.name} y ganaste ${soloReward.win} monedas en ${modePresets[state.setup.difficulty].label}.`;
  } else {
    applyCoins(-soloReward.lose);
    title = "Derrota";
    text = `${right.name} te supero. Perdiste ${soloReward.lose} monedas en ${modePresets[state.setup.difficulty].label}.`;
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
    ui.resultTitle.textContent = "Ruta superada";
    ui.resultText.textContent = `Sobreviviste al Viaje Interestelar en ${state.match.mapKey} y ganaste ${TRAVEL_WIN_REWARD} monedas.`;
  } else {
    applyCoins(-TRAVEL_LOSE_PENALTY);
    ui.resultTitle.textContent = "Nave dañada";
    ui.resultText.textContent = `Tu nave no aguanto el fuego enemigo. Perdiste ${TRAVEL_LOSE_PENALTY} monedas.`;
  }
  refreshAllUi();
  ui.resultOverlay.classList.remove("hidden");
}

function openLootbox() {
  if (lootboxSpinning) return;
  if (state.save.coins < LOOTBOX_COST) {
    refreshAllUi("Te faltan monedas para comprar una Space Lootbox.");
    return;
  }
  lootboxSpinning = true;
  applyCoins(-LOOTBOX_COST);
  const pool = buildLootboxPool();
  if (!pool.length) {
    animateLootboxSpin("Chatarra premium", () => {
      applyCoins(35);
      lootboxSpinning = false;
      refreshAllUi("La caja vino repetida y recuperaste 35 monedas.");
    });
    return;
  }
  const reward = pickRandom(pool);
  const label = getRewardLabel(reward);
  animateLootboxSpin(label, () => {
    applyLootboxReward(reward);
    lootboxSpinning = false;
  });
}

function animateLootboxSpin(label, onDone) {
  renderLootboxTrack();
  const items = Array.from(ui.lootboxTrack.children);
  const index = Math.max(0, items.findIndex((item) => item.textContent === label));
  const offset = -(index * 128) + 160;
  requestAnimationFrame(() => {
    ui.lootboxTrack.style.transform = `translateX(${offset}px)`;
  });
  window.setTimeout(onDone, 1320);
}

function buyLucas() {
  if (isHeroUnlocked("Lucas")) {
    refreshAllUi("Lucas ya esta desbloqueado.");
    return;
  }
  if (state.save.coins < LUCAS_PRICE) {
    refreshAllUi("No tienes 500 monedas todavia.");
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
    refreshAllUi("Te faltan monedas para conseguir a Faitan.");
    return;
  }
  applyCoins(-FAITAN_PRICE);
  unlockHero("Faitan");
  refreshAllUi("Compra completada: Faitan ya esta listo para luchar.");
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
  state.match.projectiles.forEach(drawBattleProjectile);
  state.match.players.forEach(drawBattleFighter);
  drawEffects();
  state.match.players.forEach(drawNamePlate);
  drawSpeechBubble();
}

function renderTravelMode() {
  renderTravelBackground();
  drawTravelShip(state.match.player);
  state.match.obstacles.forEach(drawMeteor);
  state.match.enemyShots.forEach(drawEnemyShot);
  state.match.pickups.forEach(drawPickupStar);
  drawEffects();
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
  ctx.fillStyle = "#eff7ff";
  roundRect(ctx, -30, -12, 60, 24, 10);
  ctx.fill();
  ctx.fillStyle = player.accent;
  ctx.fillRect(-12, -18, 20, 8);
  ctx.fillRect(-34, -6, 18, 14);
  ctx.fillRect(16, -6, 18, 14);
  ctx.fillStyle = "#7fe9ff";
  ctx.fillRect(8, -6, 22, 12);
  ctx.fillStyle = "#ffba5b";
  ctx.fillRect(-40, -4, 10 + Math.sin(state.time * 22) * 2, 8);
  ctx.fillRect(-40, 6, 10 + Math.cos(state.time * 18) * 2, 6);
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
  if (state.match.kind === "battle") {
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
  registerPortrait(ui.lootboxSprite, "lootbox", "lootbox", "portrait");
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
    if (entry.hero === "lootbox") {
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
  drawPart(context, -8, -28, 16, 10, "#ffcf58", "#121a32");
  drawPart(context, -6, -6, 12, 12, "#ffcf58", "#121a32");
  context.restore();
}

function renderLootboxTrack() {
  if (!ui.lootboxTrack) return;
  const items = ["Jack Titan", "Sarah Nova", "R.E.D Azul", "Lucas", "Solar Citadel", "Crystal Grave", "Faitan Relampago"];
  ui.lootboxTrack.innerHTML = "";
  items.concat(items).forEach((item) => {
    const chip = document.createElement("div");
    chip.className = "roulette__item";
    chip.textContent = item;
    ui.lootboxTrack.appendChild(chip);
  });
  ui.lootboxTrack.style.transform = "translateX(0)";
}

function buildLootboxPool() {
  const pool = [];
  Object.entries(skinData).forEach(([hero, skins]) => {
    if (!isHeroUnlocked(hero) && hero !== "Lucas") return;
    Object.keys(skins).forEach((skin) => {
      if (skin !== "Base" && !isSkinUnlocked(hero, skin)) {
        pool.push({ type: "skin", hero, skin });
      }
    });
  });
  Object.keys(maps).forEach((mapName) => {
    if (!state.save.unlockedMaps.includes(mapName)) {
      pool.push({ type: "map", map: mapName });
    }
  });
  if (!isHeroUnlocked("Lucas")) {
    pool.push({ type: "hero", hero: "Lucas" });
  }
  return pool;
}

function getRewardLabel(reward) {
  if (reward.type === "skin") return `${reward.hero} ${reward.skin}`;
  if (reward.type === "map") return reward.map;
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
  unlockHero(reward.hero);
  refreshAllUi(`Lootbox: ${reward.hero} se une al equipo.`);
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

function getSelectedSkin(hero) {
  return state.save.selectedSkins[hero] || "Base";
}

function countExtraSkins() {
  return Object.values(state.save.unlockedSkins).reduce((total, skins) => total + Math.max(0, skins.length - 1), 0);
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
}

function getSeed(text) {
  return text.split("").reduce((total, char) => total + char.charCodeAt(0), 0) * 0.03;
}

function loadSave() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const unlockedHeroes = Array.from(new Set([...(defaultSave.unlockedHeroes || []), ...(parsed.unlockedHeroes || [])]));
    const unlockedMaps = Array.from(new Set([...(defaultSave.unlockedMaps || []), ...(parsed.unlockedMaps || [])])).filter((mapName) => maps[mapName]);
    const unlockedSkins = mergeSkinState(parsed.unlockedSkins);
    const selectedSkins = { ...defaultSave.selectedSkins, ...(parsed.selectedSkins || {}) };
    const activeHero = unlockedHeroes.includes(parsed.activeHero) ? parsed.activeHero : defaultSave.activeHero;
    return {
      ...defaultSave,
      ...parsed,
      activeHero,
      unlockedHeroes,
      unlockedMaps: unlockedMaps.length ? unlockedMaps : [...defaultSave.unlockedMaps],
      unlockedSkins,
      selectedSkins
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

function setupTouchControls() {
  ui.touchButtons.forEach((button) => {
    const press = (event) => {
      event.preventDefault();
      pressVirtualControl(button);
    };
    const release = (event) => {
      event.preventDefault();
      releaseVirtualControl(button);
    };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
  });
}

function pressVirtualControl(button) {
  const key = button.dataset.activeKey;
  if (!key) return;
  keys.add(key);
  button.classList.add("is-pressed");
}

function releaseVirtualControl(button) {
  const key = button.dataset.activeKey;
  if (key) {
    keys.delete(key);
  }
  button.classList.remove("is-pressed");
}

function releaseVirtualControls() {
  ui.touchButtons.forEach((button) => releaseVirtualControl(button));
}

function supportsTouchControls() {
  return window.matchMedia("(pointer: coarse)").matches
    || "ontouchstart" in window
    || navigator.maxTouchPoints > 0
    || window.innerWidth <= 900;
}

function updateTouchControls() {
  if (!ui.touchControls || !ui.touchHelp) return;

  const inGame = state.screen === "game" && state.match;
  const touchPreferred = supportsTouchControls();
  const showTouchUi = Boolean(inGame && touchPreferred && state.setup.mode !== "multi");

  ui.touchControls.classList.toggle("hidden", !showTouchUi);
  ui.touchHelp.classList.toggle("hidden", !touchPreferred);

  if (!touchPreferred) {
    ui.touchHelp.textContent = "";
    return;
  }

  if (!inGame) {
    ui.touchHelp.textContent = "La copia accesible mostrara controles tactiles al entrar a una partida.";
    return;
  }

  if (state.setup.mode === "multi") {
    releaseVirtualControls();
    ui.touchHelp.textContent = "El multijugador local sigue pensado para teclado. En celular o tablet usa Solo o Viaje Interestelar.";
    return;
  }

  const mode = state.match.kind === "travel" ? "travel" : "battle";
  const modeConfig = CONTROL_LABELS[mode];

  ui.touchButtons.forEach((button) => {
    const role = button.dataset.controlRole;
    const config = modeConfig[role];
    button.classList.toggle("hidden", !config);
    button.classList.remove("is-pressed");
    if (!config) {
      delete button.dataset.activeKey;
      return;
    }
    button.dataset.activeKey = config.key;
    button.textContent = config.text;
  });

  ui.touchHelp.textContent = mode === "travel"
    ? "Controles tactiles activos: mueve la nave con los botones de direccion."
    : "Controles tactiles activos: izquierda, derecha, salto y poder.";
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randomRange(min, max) {
  return min + Math.random() * (max - min);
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
