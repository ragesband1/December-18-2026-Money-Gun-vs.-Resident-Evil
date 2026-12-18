(() => {
  "use strict";

  const SAVE_KEY = "money-gun-survival-v1";
  const bills = [1, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
  const environments = [
    "Abandoned Hospital", "Haunted Mansion", "Underground Laboratory", "Dark Sewer Tunnel", "Rain-Soaked City Street", "Post-Apocalyptic Wasteland", "Cyberpunk Neon Alley", "Sci-Fi Space Station", "Alien Planet Surface", "Moon Crater Base",
    "Mars Colony Dome", "Underwater Research Facility", "Sunken Shipwreck", "Coral Reef Lagoon", "Tropical Beach Island", "Dense Amazon Jungle", "Ancient Mayan Temple", "Egyptian Desert Pyramid", "Hidden Oasis", "Arabian Bazaar",
    "Medieval Castle Courtyard", "Castle Dungeon", "Royal Throne Room", "Viking Village", "Snowy Mountain Peak", "Frozen Ice Cave", "Arctic Research Outpost", "Pine Forest at Night", "Autumn Woods Trail", "Enchanted Fairy Forest",
    "Crystal Cavern", "Active Volcano Crater", "Underground Lava River", "Obsidian Citadel", "Floating Sky Islands", "Cloud City", "Futuristic Rooftop", "High-Speed Subway Train", "Abandoned Train Station", "Derelict Amusement Park",
    "Creepy Carnival Tent", "Mirror Maze", "Giant Library", "Clockwork Tower Interior", "Steampunk Airship Deck", "Pirate Ship Deck", "Stormy Open Ocean", "Lighthouse Cliff", "Old Western Ghost Town", "Wild West Saloon",
    "Grand Canyon Gorge", "Red Rock Desert", "Japanese Bamboo Forest", "Traditional Shrine Courtyard", "Neo-Tokyo Crossroads", "Rooftop Dojo", "Underground Fight Club", "Prison Cellblock", "Maximum Security Courtyard", "Abandoned Asylum",
    "Foggy Graveyard", "Gothic Cathedral", "Underground Catacombs", "Victorian London Street", "Industrial Factory Floor", "Nuclear Power Plant", "Hydroelectric Dam", "Military Bunker", "War-Torn City Ruins", "Deserted Airport Terminal",
    "Airplane Cabin", "Giant Greenhouse", "Botanical Conservatory", "Bioluminescent Cave", "Underground Fungus Cavern", "Giant Treehouse Village", "Hobbit-Style Hillside Village", "Dwarven Forge Hall", "Elven Palace", "Wizard's Observatory",
    "Potion Workshop", "Abandoned School Hallway", "Old Movie Theater", "Retro Arcade Room", "Bowling Alley", "Empty Shopping Mall", "Penthouse Apartment", "Secret Panic Room", "Bank Vault", "Art Museum Gallery",
    "Dinosaur Valley", "Prehistoric Tar Pits", "Virtual Cyber Grid", "Zero-Gravity Reactor Core", "Asteroids Field", "Starfighter Cockpit", "Alien Hive Nest", "Mirror Dimension City", "Endless White Void", "Floating Cosmic Platform",
    "Dystopian Megacity", "Post-Apocalyptic Overgrown City"
  ];
  const monsters = [
    "Zombie (T-Virus)", "Crimson Head", "Cerberus (Zombie Dog)", "Crow", "Web Spinner", "Black Tiger", "Adder", "Yawn", "Hunter α (Alpha)", "Hunter β (Beta)",
    "Hunter γ (Gamma)", "Hunter δ (Delta)", "Hunter Elite", "Sweeper", "Chimera", "Neptune", "Plant 42", "Lisa Trevor", "Tyrant T-002", "Licker",
    "Super Licker", "Licker β", "Ivy", "Evolved Ivy", "Giant Moth", "G-Embryo", "G-Adult", "G-Birkin (Stage 1)", "G-Birkin (Stage 2)", "G-Birkin (Stage 3)",
    "G-Birkin (Stage 4)", "G-Birkin (Stage 5)", "Tyrant T-103 (Mr. X)", "Super Tyrant (Mr. X)", "Drain Deimos", "Brain Sucker", "Grave Digger", "Sliding Worm", "Pale Head", "Nemesis T-Type (Stage 1)",
    "Nemesis T-Type (Stage 2)", "Nemesis T-Type (Stage 3)", "Bandersnatch", "Albinoid", "Gulp Worm", "Alexia Ashford (Form 1)", "Alexia Ashford (Form 2)", "Alexia Ashford (Form 3)", "Nosferatu", "Steve Burnside (Mutated)",
    "Tyrant T-078", "Mimicry Marcus", "Queen Leech", "Eliminator", "Plague Crawler", "Lurker", "Proto Tyrant (T-001)", "Stinger", "Centurion", "Infected Bat",
    "Ganado (Villager)", "Ganado (Zealot)", "Ganado (Soldier)", "Dr. Salvador (Chainsaw Man)", "Bella Sisters", "El Gigante", "Del Lago", "Colmillo", "Novistador", "Armadura",
    "Verdugo", "Garrador", "Regenerador", "Iron Maiden", "U-3 (It)", "Bitores Méndez (Mutated)", "Ramon Salazar (Mutated)", "Jack Krauser (Mutated)", "Osmund Saddler (Mutated)", "Majini (Town)",
    "Majini (Wetlands)", "Majini (Base)", "Executioner Majini", "Chainsaw Majini", "Cephalo", "Duvalia", "Kipepeo", "Bui Kichwa", "Reaper", "Uroboros Mkono",
    "Uroboros Aheri", "Popokarimu", "Ndesu", "Irving (Mutated)", "Ooze", "Scagdead", "Wall Blister", "Molded", "Lady Dimitrescu (Mutated)", "Heisenberg (Mutated)"
  ];
  const modifiers = [
    { name: "STANDARD THREAT", count: 4, hp: 1, shield: 0 },
    { name: "SHIELD SURGE", count: 4, hp: 1.1, shield: 1 },
    { name: "SWARM EVENT", count: 6, hp: .8, shield: 0 },
    { name: "ARMORED ELITE", count: 3, hp: 1.5, shield: 2 },
    { name: "NEON BLACKOUT", count: 5, hp: 1.1, shield: 1 },
    { name: "BOSS ESCORT", count: 3, hp: 1.35, shield: 1 }
  ];

  const $ = (id) => document.getElementById(id);
  const els = {
    arena: $("arena"), layer: $("enemy-layer"), level: $("level-number"), progress: $("level-progress"),
    mission: $("mission-name"), scene: $("scene-name"), threat: $("threat-count"), timer: $("timer"),
    wallet: $("wallet"), kills: $("kills"), best: $("best-level"), support: $("support-progress"),
    modifier: $("modifier-label"), message: $("center-message"), messageTitle: $("message-title"),
    messageCopy: $("message-copy"), start: $("start-button"), status: $("arena-status"),
    boss: $("boss-alert"), saveState: $("save-state"), directory: $("directory-dialog"),
    directoryList: $("directory-list")
  };
  let state = {
    player: "Survivor", level: 1, wallet: 0, kills: 0, best: 1, selectedBill: 10,
    seconds: 60, support: 0, enemies: [], active: false, paused: false, sound: true, pointerDown: false,
    modifier: 0, gameOver: false, savedAt: null
  };
  let tick = null;
  let saveTimeout = null;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (saved && typeof saved === "object") {
        state = { ...state, ...saved, enemies: [], active: false, paused: false, gameOver: false };
        state.level = clampInt(state.level, 1, 100, 1);
        state.wallet = clampInt(state.wallet, 0, Number.MAX_SAFE_INTEGER, 0);
        state.kills = clampInt(state.kills, 0, Number.MAX_SAFE_INTEGER, 0);
        state.best = clampInt(state.best, 1, 100, 1);
        state.selectedBill = bills.includes(state.selectedBill) ? state.selectedBill : 10;
        state.support = clampInt(state.support, 0, 100, 0);
      }
    } catch (error) {
      console.warn("Could not read the local game save.", error);
    }
    $("player-name").value = state.player || "Survivor";
    updateHud();
  }

  function clampInt(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.floor(number))) : fallback;
  }

  function persist() {
    state.player = $("player-name").value.trim().slice(0, 18) || "Survivor";
    const save = { player: state.player, level: state.level, wallet: state.wallet, kills: state.kills, best: state.best, selectedBill: state.selectedBill, support: state.support, savedAt: Date.now() };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
      els.saveState.textContent = "● SAVED LOCALLY";
      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => { els.saveState.textContent = "● LOCAL SAVE READY"; }, 1400);
    } catch (error) {
      els.saveState.textContent = "● SAVE UNAVAILABLE";
      console.error("Could not save this run in local storage.", error);
    }
  }

  function updateHud() {
    els.level.textContent = String(state.level).padStart(2, "0");
    els.progress.style.width = `${state.level}%`;
    const environment = environments[(state.level - 1) % environments.length];
    els.mission.textContent = environment;
    els.scene.textContent = environment.toUpperCase();
    els.wallet.textContent = `₱ ${state.wallet.toLocaleString("en-PH")}`;
    els.kills.textContent = state.kills.toLocaleString("en-PH");
    els.best.textContent = String(state.best).padStart(2, "0");
    els.support.style.width = `${state.support}%`;
    els.threat.textContent = String(state.enemies.filter((enemy) => enemy.hp > 0).length).padStart(2, "0");
    els.timer.textContent = formatTime(state.seconds);
    els.modifier.textContent = modifiers[state.modifier].name;
    $("shot-readout").innerHTML = `₱ ${state.selectedBill.toLocaleString("en-PH")} <small>×1</small>`;
    document.querySelectorAll(".bill-button").forEach((button) => {
      const selected = Number(button.dataset.bill) === state.selectedBill;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function formatTime(seconds) {
    const safeSeconds = Math.max(0, seconds);
    return `${String(Math.floor(safeSeconds / 60)).padStart(2, "0")}:${String(safeSeconds % 60).padStart(2, "0")}`;
  }

  function buildBills() {
    const grid = $("bill-grid");
    bills.forEach((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bill-button";
      button.dataset.bill = String(value);
      button.textContent = `₱${value.toLocaleString("en-PH")}`;
      button.setAttribute("aria-label", `Select ${value.toLocaleString("en-PH")} peso shot`);
      button.addEventListener("click", () => { state.selectedBill = value; updateHud(); });
      grid.append(button);
    });
  }

  function spawnWave() {
    const modifierIndex = (state.level - 1) % modifiers.length;
    state.modifier = modifierIndex;
    const modifier = modifiers[modifierIndex];
    const isBossRound = state.level % 10 === 0;
    const count = modifier.count + Math.min(2, Math.floor((state.level - 1) / 25));
    const rosterStart = ((state.level - 1) * 4) % monsters.length;
    state.enemies = Array.from({ length: count }, (_, index) => {
      const bounty = [1, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000][(state.level + index * 3) % 11];
      const baseHp = Math.min(5000, Math.max(1, bounty * modifier.hp));
      const shield = Math.max(0, modifier.shield + (state.level > 40 && index === 0 ? 1 : 0));
      return {
        id: `${Date.now()}-${index}`,
        name: monsters[(rosterStart + index) % monsters.length],
        bounty,
        hp: Math.ceil(baseHp),
        maxHp: Math.ceil(baseHp),
        shield,
        maxShield: shield,
        boss: isBossRound && index === 0
      };
    });
    els.boss.classList.toggle("show", isBossRound);
    els.status.textContent = isBossRound ? "BOSS SIGNATURE DETECTED" : "OUTBREAK DETECTED";
    els.layer.replaceChildren(...state.enemies.map(renderEnemy));
    updateHud();
  }

  function renderEnemy(enemy, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `enemy${enemy.boss ? " boss" : ""}`;
    button.style.setProperty("--enemy-hue", String((index * 47 + state.level * 19) % 360));
    button.setAttribute("aria-label", `${enemy.name}, health ${enemy.hp}, shield ${enemy.shield}. Shoot target.`);
    button.innerHTML = `<span class="enemy-label"><span class="enemy-name"></span><span class="enemy-bounty"></span><span class="health-track"><span></span></span><span class="shield-tag"></span></span><span class="enemy-shape"></span>`;
    button.querySelector(".enemy-name").textContent = enemy.boss ? `DOOM'S ELITE: ${enemy.name}` : enemy.name;
    button.querySelector(".enemy-bounty").textContent = `BOUNTY ₱${enemy.bounty.toLocaleString("en-PH")}`;
    button.querySelector(".shield-tag").textContent = enemy.shield > 0 ? `⬡ SHIELD ×${enemy.shield}` : "";
    button.dataset.enemy = enemy.id;
    button.addEventListener("click", () => shoot(enemy, button));
    button.addEventListener("pointerenter", () => {
      if (state.pointerDown) shoot(enemy, button);
    });
    return button;
  }

  function shoot(enemy, element) {
    if (!state.active || state.paused || enemy.hp <= 0 || !element) return;
    const shot = state.selectedBill;
    playShotSound();
    if (enemy.shield > 0) {
      enemy.shield -= 1;
      element.querySelector(".shield-tag").textContent = enemy.shield > 0 ? `⬡ SHIELD ×${enemy.shield}` : "⬡ SHIELD BROKEN";
      element.classList.add("shield-hit");
      setTimeout(() => element.classList.remove("shield-hit"), 180);
      flashArena(false);
    } else {
      enemy.hp = Math.max(0, enemy.hp - shot);
      element.querySelector(".health-track span").style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;
      element.setAttribute("aria-label", `${enemy.name}, health ${enemy.hp}. Shoot target.`);
      element.animate([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 160 });
      flashArena(false);
      if (enemy.hp === 0) {
        state.wallet += enemy.bounty;
        state.kills += 1;
        state.support = Math.min(100, state.support + 14);
        element.classList.add("dead");
        setTimeout(() => element.remove(), 300);
        if (state.support >= 100) {
          state.support = 0;
          state.enemies.filter((item) => item.hp > 0 && item !== enemy).forEach((item) => {
            item.hp = Math.max(1, item.hp - 25);
            const target = els.layer.querySelector(`[data-enemy="${CSS.escape(item.id)}"]`);
            if (target) target.querySelector(".health-track span").style.width = `${(item.hp / item.maxHp) * 100}%`;
          });
        }
      }
    }
    updateHud();
    persist();
    if (state.enemies.every((item) => item.hp === 0)) completeLevel();
  }

  function flashArena(danger) {
    const flash = $("damage-flash");
    flash.classList.remove("flash");
    void flash.offsetWidth;
    flash.classList.add("flash");
    if (danger) document.querySelector(".lightning").classList.add("flash");
  }

  function playShotSound() {
    if (!state.sound) return;
    try {
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(460, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(150, audio.currentTime + 0.09);
      gain.gain.setValueAtTime(0.055, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.1);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.1);
      oscillator.onended = () => audio.close();
    } catch (error) {
      console.warn("Shot audio is unavailable in this browser.", error);
    }
  }

  function startRun() {
    if (state.level > 100) state.level = 100;
    state.seconds = Math.max(35, 65 - Math.floor((state.level - 1) / 8) * 3);
    state.active = true;
    state.paused = false;
    state.gameOver = false;
    els.message.classList.add("hidden");
    spawnWave();
    clearInterval(tick);
    tick = setInterval(() => {
      if (!state.active || state.paused) return;
      state.seconds -= 1;
      updateHud();
      if (state.seconds <= 0) failRun();
      else if (state.seconds % 10 === 0) document.querySelector(".lightning").classList.add("flash");
    }, 1000);
  }

  function completeLevel() {
    state.active = false;
    clearInterval(tick);
    state.best = Math.max(state.best, Math.min(100, state.level + 1));
    persist();
    if (state.level >= 100) {
      state.level = 100;
      updateHud();
      $("victory-dialog").showModal();
      return;
    }
    state.level += 1;
    state.best = Math.max(state.best, state.level);
    persist();
    updateHud();
    els.messageTitle.textContent = `Level ${state.level - 1} cleared!`;
    els.messageCopy.textContent = `Next up: ${environments[(state.level - 1) % environments.length]}. Your run is saved.`;
    els.start.textContent = "▶  NEXT LEVEL";
    els.message.classList.remove("hidden");
    els.boss.classList.remove("show");
    els.status.textContent = "AREA SECURED";
  }

  function failRun() {
    if (!state.active) return;
    state.active = false;
    state.paused = false;
    state.gameOver = true;
    clearInterval(tick);
    persist();
    $("gameover-details").textContent = `The timer expired on level ${state.level}. Your score (₱ ${state.wallet.toLocaleString("en-PH")}) and progress are saved on this device.`;
    $("gameover-dialog").showModal();
    els.status.textContent = "DOOM SIGNATURE — CRITICAL";
    flashArena(true);
  }

  function pauseRun() {
    if (!state.active) return;
    state.paused = true;
    persist();
    $("pause-dialog").showModal();
  }

  function resumeRun() {
    state.paused = false;
    $("pause-dialog").close();
  }

  function openDirectory(tab = "environments") {
    $("directory-dialog").showModal();
    showDirectoryTab(tab);
  }

  function showDirectoryTab(tab) {
    document.querySelectorAll(".tab").forEach((button) => button.classList.toggle("active", button.dataset.tab === tab));
    const items = tab === "environments" ? environments : monsters;
    els.directoryList.replaceChildren(...items.map((name, index) => {
      const item = document.createElement("div");
      item.className = "directory-item";
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(3, "0");
      item.append(number, document.createTextNode(name));
      return item;
    }));
  }

  function bindEvents() {
    els.layer.addEventListener("pointerdown", () => { state.pointerDown = true; });
    window.addEventListener("pointerup", () => { state.pointerDown = false; });
    $("start-button").addEventListener("click", startRun);
    $("pause-button").addEventListener("click", pauseRun);
    $("pause-icon").addEventListener("click", pauseRun);
    $("resume-button").addEventListener("click", resumeRun);
    $("save-resume-button").addEventListener("click", () => { persist(); resumeRun(); });
    $("save-button").addEventListener("click", persist);
    $("fire-button").addEventListener("click", () => {
      const target = state.enemies.find((enemy) => enemy.hp > 0);
      if (target) shoot(target, els.layer.querySelector(`[data-enemy="${CSS.escape(target.id)}"]`));
    });
    $("directory-open").addEventListener("click", () => openDirectory());
    $("directory-open-bottom").addEventListener("click", () => openDirectory());
    document.querySelectorAll(".tab").forEach((button) => button.addEventListener("click", () => showDirectoryTab(button.dataset.tab)));
    document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => $(button.dataset.close).close()));
    $("player-name").addEventListener("change", persist);
    $("sound-toggle").addEventListener("click", () => {
      state.sound = !state.sound;
      $("sound-state").textContent = state.sound ? "ON" : "OFF";
      $("sound-toggle").setAttribute("aria-label", state.sound ? "Turn sound on" : "Turn sound off");
    });
    $("retry-button").addEventListener("click", () => {
      $("gameover-dialog").close();
      startRun();
    });
    $("finish-button").addEventListener("click", () => {
      $("victory-dialog").close();
      els.messageTitle.textContent = "Permanent survivor record";
      els.messageCopy.textContent = `${state.player} survived all 100 levels. The record is saved locally.`;
      els.start.textContent = "↻  PLAY AGAIN";
      state.level = 1;
      state.wallet = 0;
      state.kills = 0;
      state.best = 100;
      persist();
      updateHud();
      els.message.classList.remove("hidden");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.active && !state.paused) pauseRun();
      if (event.code === "Space" && state.active && !state.paused) {
        event.preventDefault();
        $("fire-button").click();
      }
    });
  }

  buildBills();
  bindEvents();
  load();
})();
