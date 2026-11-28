/**
 * BEN 10 // OMNITRIX DATABASE APPLICATION CORE
 * Author: Antigravity Assistant
 * Features:
 *  - Procedural Web Audio API sound generator (no external audio files needed)
 *  - 12 Full Alien DNA profiles with telemetry, lore, and stats
 *  - Interactive Omnitrix Dial with 4 operational modes
 *  - Dynamic Alien Grid with search and category filters
 *  - High-Tech HUD inspection modal
 *  - DNA Resonance Personality Quiz
 */

// ==========================================
// 1. ALIEN DNA DATA REPOSITORY
// ==========================================
const ALIENS_DATABASE = [
  {
    id: "heatblast",
    name: "Heatblast",
    species: "Pyronite",
    homeworld: "Pyros",
    category: "Energy & Elemental",
    avatar: "🔥",
    accentColor: "#ff4500",
    quote: "You want heat? I got heat to burn!",
    description: "A magma-based life-form whose body is composed of super-hot inner plasma covered by dark reddish-brown volcanic rock. Can project devastating fireballs and fly on a superheated rock meteor board.",
    abilities: ["Pyrokinesis", "Fire Absorption", "Flight (Meteor Board)", "Plasma Beams", "Heat Immunity"],
    weakness: "Extremely susceptible to large quantities of water and fire extinguishing foam, which can temporarily douse his flames.",
    stats: { strength: 75, speed: 70, defense: 80, firepower: 98, intellect: 60 }
  },
  {
    id: "fourarms",
    name: "Four Arms",
    species: "Tetramand",
    homeworld: "Khoros",
    category: "Brute Force",
    avatar: "💪",
    accentColor: "#dc2626",
    quote: "Time to pound some scrap metal into spare bolts!",
    description: "A 12-foot-tall, four-armed warrior from the harsh desert wasteland of planet Khoros. Possesses immense muscular power, armored skin, and can trigger shockwaves by clapping his hands.",
    abilities: ["Superhuman Strength", "Sonic Sonic-Clap", "Enhanced Leaping", "Four-Armed Grappling", "Armor Skin"],
    weakness: "His heavy bulk can make him clumsy in cramped corridors; prone to being outmaneuvered by hyper-speed enemies.",
    stats: { strength: 99, speed: 50, defense: 95, firepower: 25, intellect: 55 }
  },
  {
    id: "xlr8",
    name: "XLR8",
    species: "Kineceleran",
    homeworld: "Kinet",
    category: "Hyperspeed",
    avatar: "⚡",
    accentColor: "#06b6d4",
    quote: "Don't blink, or you'll miss the show!",
    description: "A sleek, velociraptor-like alien with wheeled orbs on his feet and a retractable aerodynamic face visor. Can reach speeds in excess of 500 mph in milliseconds, running straight up walls and over water.",
    abilities: ["Hyper Speed (500+ mph)", "Friction Manipulation", "Vertical Wall Running", "Water Surface Sprint", "Scissor Claws"],
    weakness: "Prone to losing traction on ice, motor oils, and adhesive gels. High-frequency magnets can disrupt his movement.",
    stats: { strength: 60, speed: 100, defense: 65, firepower: 30, intellect: 70 }
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    species: "Petrosapien",
    homeworld: "Petropia",
    category: "Brute Force",
    avatar: "💎",
    accentColor: "#10b981",
    quote: "Diamonds are a hero's best friend!",
    description: "A crystalline juggernaut made of virtually indestructible organic crystal. Can reshape his limbs into blades, fire crystal shard volleys, and effortlessly reflect laser weapons back at attackers.",
    abilities: ["Crystallokinesis", "Shard Projectiles", "Weapon Morphing", "Energy Reflection", "Self-Regeneration"],
    weakness: "Vulnerable to high-frequency ultrasonic sonic waves, which can crack his crystalline matrix.",
    stats: { strength: 85, speed: 55, defense: 98, firepower: 80, intellect: 75 }
  },
  {
    id: "upgrade",
    name: "Upgrade",
    species: "Galvanic Mechamorph",
    homeworld: "Galvan B",
    category: "Technology & Brains",
    avatar: "👾",
    accentColor: "#22c55e",
    quote: "Consider your hardware upgraded!",
    description: "A living biomechanical nanite being created during Galvan planetary terraforming. Can liquefy his body, fuse with any mechanical or electronic device, and overclock it with futuristic weaponry.",
    abilities: ["Technological Possession", "Hardware Overclocking", "Plasma Eye Optic Beam", "Elasticity", "Liquid Phasing"],
    weakness: "Susceptible to high-intensity Electromagnetic Pulses (EMP) and corrosive chemical acids.",
    stats: { strength: 65, speed: 65, defense: 70, firepower: 85, intellect: 95 }
  },
  {
    id: "ghostfreak",
    name: "Ghostfreak",
    species: "Ectonurite",
    homeworld: "Anur Phaetos",
    category: "Stealth & Beasts",
    avatar: "👻",
    accentColor: "#a855f7",
    quote: "You can't hit what isn't there...",
    description: "An ethereal entity encased in a protective outer layer that insulates him from sunlight. Can phase through physical walls, turn completely invisible, manipulate telekinesis, and possess adversaries.",
    abilities: ["Intangibility", "Invisibility", "Telekinesis", "Body Possession", "Tentacle Whip Array"],
    weakness: "Direct exposure to sunlight will incinerate his true cellular structure if his protective second skin is removed.",
    stats: { strength: 50, speed: 75, defense: 60, firepower: 70, intellect: 88 }
  },
  {
    id: "ripjaws",
    name: "Ripjaws",
    species: "Piscciss Volann",
    homeworld: "Piscciss",
    category: "Stealth & Beasts",
    avatar: "🦈",
    accentColor: "#0284c7",
    quote: "Let's take a bite out of crime!",
    description: "An aquatic predator blending traits of a deep-sea anglerfish and great white shark. Equipped with jaw hydraulic pressure that crushes steel, glowing photophores for dark abysses, and razor-sharp fins.",
    abilities: ["Steel-Crushing Bite", "Underwater Propulsion", "Bioluminescent Lure", "Water Breath", "Tail Morphing"],
    weakness: "Rapid dehydration when out of water; suffocates if exposed to dry desert heat for extended periods.",
    stats: { strength: 80, speed: 85, defense: 70, firepower: 15, intellect: 60 }
  },
  {
    id: "greymatter",
    name: "Grey Matter",
    species: "Galvan",
    homeworld: "Galvan Prime",
    category: "Technology & Brains",
    avatar: "🧠",
    accentColor: "#94a3b8",
    quote: "Size doesn't matter when your brain is planetary scale!",
    description: "Standing barely 5 inches tall, this amphibian Galvan is the same species as Azmuth, creator of the Omnitrix. Possesses an unfathomable intellect capable of decoding any technology in seconds.",
    abilities: ["Genius Hyper-Intellect", "Micro-Engineering", "Wall Crawling", "Prehensile Agility", "Pressure Point Knowledge"],
    weakness: "Minute physical stature leaves him nearly defenseless in open physical melee combat.",
    stats: { strength: 15, speed: 60, defense: 30, firepower: 20, intellect: 100 }
  },
  {
    id: "stinkfly",
    name: "Stinkfly",
    species: "Lepidopterran",
    homeworld: "Lepidopterra",
    category: "Stealth & Beasts",
    avatar: "🪰",
    accentColor: "#84cc16",
    quote: "Phew! Smells like victory!",
    description: "A giant four-eyed winged insectoid alien. Capable of extreme aerial aerobatics and shooting pressurized streams of sticky adhesive mucus or flammable bio-sludge from his eye stalks and maw.",
    abilities: ["Omnidirectional Flight", "Adhesive Slime Projection", "Flammable Bio-Goo", "Scorpion Tail Stinger", "360° Vision"],
    weakness: "Wings are delicate; if soaked with water or heavy oil, he loses the ability to take flight.",
    stats: { strength: 55, speed: 80, defense: 50, firepower: 80, intellect: 65 }
  },
  {
    id: "wildmutt",
    name: "Wildmutt",
    species: "Vulpimancer",
    homeworld: "Vulpin",
    category: "Stealth & Beasts",
    avatar: "🐺",
    accentColor: "#f97316",
    quote: "*Furious Alien Predator Roar!*",
    description: "An eyeless, canine-like apex predator from the pitch-black waste world of Vulpin. Navigates his surroundings with phenomenal 3D thermal and sonic radar gills situated along his muscular neck.",
    abilities: ["3D Thermographic Radar", "Superhuman Olfactory Tracking", "Quill Needle Barrage", "Beast Strength & Agility"],
    weakness: "Has no eyes; sensory overload from harsh discordant frequencies or noxious fumes temporarily blinds his senses.",
    stats: { strength: 78, speed: 75, defense: 70, firepower: 10, intellect: 50 }
  },
  {
    id: "cannonbolt",
    name: "Cannonbolt",
    species: "Arburian Pelarota",
    homeworld: "Arburia",
    category: "Brute Force",
    avatar: "🟡",
    accentColor: "#eab308",
    quote: "Let's roll!",
    description: "A hulking, armor-plated juggernaut who curls into a massive spherical ball. Can launch himself into devastating ricochets at speeds exceeding 100 mph, shattering structures and deflecting missiles.",
    abilities: ["Kinetic Ball Roll", "Impenetrable Outer Shell", "High-Velocity Ricochet", "Shock Absorption", "Atmospheric Re-entry"],
    weakness: "Clumsy and slow when on two feet; once he builds rolling inertia, turning tight corners is difficult.",
    stats: { strength: 90, speed: 85, defense: 99, firepower: 20, intellect: 60 }
  },
  {
    id: "waybig",
    name: "Way Big",
    species: "To'kustar",
    homeworld: "Cosmic Storms",
    category: "Cosmic Colossus",
    avatar: "🌌",
    accentColor: "#f43f5e",
    quote: "You're picking on someone WAY bigger than you!",
    description: "A colossal entity born in unpredictable cosmic electrical storms. Standing over 200 feet tall, he can effortlessly toss giant monsters and launch devastating Cosmic Energy Beams by crossing his arms.",
    abilities: ["Colossal Size & Strength", "Cosmic Ray Blast", "Extreme Durability", "Cosmic Storm Immunity"],
    weakness: "His head crest fin is a sensitive nerve cluster; strikes to the fin can stun him.",
    stats: { strength: 100, speed: 60, defense: 95, firepower: 99, intellect: 70 }
  }
];

// ==========================================
// 2. PROCEDURAL WEB AUDIO SYNTHESIZER
// ==========================================
class OmnitrixAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Dial rotation tick
  playDialTurn() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.06);
  }

  // Slam / Transformation Flash Sound
  playTransformation() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // Sub Bass Boom
    const bass = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bass.type = "triangle";
    bass.frequency.setValueAtTime(150, t);
    bass.frequency.exponentialRampToValueAtTime(35, t + 0.6);

    bassGain.gain.setValueAtTime(0.4, t);
    bassGain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    bass.connect(bassGain);
    bassGain.connect(this.ctx.destination);
    bass.start(t);
    bass.stop(t + 0.65);

    // High Tech Electric Surge Arp
    [320, 480, 640, 960, 1280].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, t + (idx * 0.04));
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + (idx * 0.04) + 0.15);

      gain.gain.setValueAtTime(0.12, t + (idx * 0.04));
      gain.gain.exponentialRampToValueAtTime(0.001, t + (idx * 0.04) + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + (idx * 0.04));
      osc.stop(t + (idx * 0.04) + 0.16);
    });
  }

  // Timeout / Warning alert
  playTimeoutAlarm() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "square";
      osc.frequency.setValueAtTime(440, t + (i * 0.15));

      gain.gain.setValueAtTime(0.15, t + (i * 0.15));
      gain.gain.exponentialRampToValueAtTime(0.01, t + (i * 0.15) + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + (i * 0.15));
      osc.stop(t + (i * 0.15) + 0.11);
    }
  }
}

const sfx = new OmnitrixAudio();

// ==========================================
// 3. APPLICATION STATE
// ==========================================
let currentAlienIndex = 0;
let dialRotationDegrees = 0;
let activeMode = "active"; // active, recharge, self-destruct, master-control

// ==========================================
// 4. DOM ELEMENTS
// ==========================================
const omnitrixBezel = document.getElementById("omnitrix-bezel");
const omnitrixCore = document.getElementById("omnitrix-core");
const alienHologram = document.getElementById("alien-hologram");
const hourglassSymbol = document.getElementById("hourglass-symbol");
const selectedAlienName = document.getElementById("selected-alien-name");
const selectedAlienSpecies = document.getElementById("selected-alien-species");

const transformFlash = document.getElementById("transform-flash");
const activeTransformation = document.getElementById("active-transformation");
const transformAvatar = document.getElementById("transform-avatar");
const transformName = document.getElementById("transform-name");
const transformQuote = document.getElementById("transform-quote");
const btnInspectDna = document.getElementById("btn-inspect-dna");

const aliensGrid = document.getElementById("aliens-grid");
const alienSearch = document.getElementById("alien-search");
const categoryFilters = document.getElementById("category-filters");

const alienModal = document.getElementById("alien-modal");
const modalClose = document.getElementById("modal-close");
const modalContent = document.getElementById("modal-content");

const audioToggle = document.getElementById("audio-toggle");

// ==========================================
// 5. OMNITRIX CONTROLLER
// ==========================================
function updateDialDisplay() {
  const alien = ALIENS_DATABASE[currentAlienIndex];
  selectedAlienName.textContent = alien.name.toUpperCase();
  selectedAlienSpecies.textContent = `${alien.species} • ${alien.homeworld}`;

  alienHologram.textContent = alien.avatar;
  alienHologram.classList.add("visible");
  hourglassSymbol.style.opacity = "0.2";

  omnitrixBezel.style.transform = `rotate(${dialRotationDegrees}deg)`;
}

function nextAlien() {
  currentAlienIndex = (currentAlienIndex + 1) % ALIENS_DATABASE.length;
  dialRotationDegrees += 36;
  sfx.playDialTurn();
  updateDialDisplay();
}

function prevAlien() {
  currentAlienIndex = (currentAlienIndex - 1 + ALIENS_DATABASE.length) % ALIENS_DATABASE.length;
  dialRotationDegrees -= 36;
  sfx.playDialTurn();
  updateDialDisplay();
}

function slamCore(alienIndex = null) {
  if (alienIndex !== null) {
    currentAlienIndex = alienIndex;
    updateDialDisplay();
  }

  const alien = ALIENS_DATABASE[currentAlienIndex];

  // Visual slam animation on core
  omnitrixCore.classList.add("slammed");
  setTimeout(() => omnitrixCore.classList.remove("slammed"), 300);

  // Play audio & flash
  sfx.playTransformation();

  transformFlash.classList.add("flash-active");
  setTimeout(() => {
    transformFlash.classList.remove("flash-active");
  }, 750);

  // Update hero live banner
  transformAvatar.textContent = alien.avatar;
  transformName.textContent = alien.name.toUpperCase();
  transformQuote.textContent = `"${alien.quote}"`;

  // Scroll smoothly to transformation banner
  activeTransformation.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setCoreMode(mode) {
  activeMode = mode;
  document.body.className = `theme-${mode}`;

  document.querySelectorAll(".btn-mode").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });

  const topTri = document.querySelector(".hg-triangle.top");
  const btmTri = document.querySelector(".hg-triangle.bottom");

  if (mode === "recharge") {
    topTri.style.borderTopColor = "var(--omni-red)";
    btmTri.style.borderBottomColor = "var(--omni-red)";
    sfx.playTimeoutAlarm();
  } else if (mode === "self-destruct") {
    topTri.style.borderTopColor = "var(--omni-orange)";
    btmTri.style.borderBottomColor = "var(--omni-orange)";
    sfx.playTimeoutAlarm();
  } else if (mode === "master-control") {
    topTri.style.borderTopColor = "var(--omni-yellow)";
    btmTri.style.borderBottomColor = "var(--omni-yellow)";
    sfx.playTransformation();
  } else {
    topTri.style.borderTopColor = "var(--omni-green)";
    btmTri.style.borderBottomColor = "var(--omni-green)";
    sfx.playDialTurn();
  }
}

// ==========================================
// 6. ALIEN ROSTER RENDERING & FILTERING
// ==========================================
function renderAlienCards(filterCategory = "all", searchQuery = "") {
  aliensGrid.innerHTML = "";

  const query = searchQuery.trim().toLowerCase();
  const filtered = ALIENS_DATABASE.filter(alien => {
    const matchesCategory = (filterCategory === "all") || (alien.category === filterCategory);
    const matchesSearch = 
      alien.name.toLowerCase().includes(query) ||
      alien.species.toLowerCase().includes(query) ||
      alien.homeworld.toLowerCase().includes(query) ||
      alien.abilities.some(a => a.toLowerCase().includes(query));
    
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    aliensGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
        <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">📡</p>
        <p style="font-family: var(--font-heading); font-size: 1.25rem; color: #fff;">NO ALIEN DNA MATCHES SCAN</p>
        <p style="font-size: 0.9rem;">Check your spelling or reset category filters.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(alien => {
    const card = document.createElement("div");
    card.className = "alien-card";
    card.style.setProperty("--card-accent", alien.accentColor);

    card.innerHTML = `
      <div class="alien-card-top">
        <div class="card-avatar">${alien.avatar}</div>
        <span class="card-class-badge">${alien.category}</span>
      </div>
      <h3 class="alien-card-name">${alien.name}</h3>
      <div class="alien-card-species">${alien.species} • Planet ${alien.homeworld}</div>
      <p class="alien-card-desc">${alien.description}</p>
      
      <div class="card-mini-stats">
        <div class="stat-row">
          <span class="stat-name">STR</span>
          <div class="stat-bar-track"><div class="stat-bar-fill" style="width: ${alien.stats.strength}%;"></div></div>
          <span class="stat-value">${alien.stats.strength}</span>
        </div>
        <div class="stat-row">
          <span class="stat-name">SPD</span>
          <div class="stat-bar-track"><div class="stat-bar-fill" style="width: ${alien.stats.speed}%;"></div></div>
          <span class="stat-value">${alien.stats.speed}</span>
        </div>
        <div class="stat-row">
          <span class="stat-name">PWR</span>
          <div class="stat-bar-track"><div class="stat-bar-fill" style="width: ${alien.stats.firepower}%;"></div></div>
          <span class="stat-value">${alien.stats.firepower}</span>
        </div>
      </div>

      <div class="card-actions">
        <button class="btn-examine" data-id="${alien.id}">EXAMINE DNA</button>
        <button class="btn-quick-transform" data-id="${alien.id}" title="Transform Now">⚡ SLAM</button>
      </div>
    `;

    // Button event listeners
    card.querySelector(".btn-examine").addEventListener("click", () => openAlienModal(alien));
    card.querySelector(".btn-quick-transform").addEventListener("click", () => {
      const idx = ALIENS_DATABASE.findIndex(a => a.id === alien.id);
      slamCore(idx);
    });

    aliensGrid.appendChild(card);
  });
}

// ==========================================
// 7. HUD MODAL DETAILS
// ==========================================
function openAlienModal(alien) {
  modalContent.innerHTML = `
    <div class="modal-header-hud">
      <div class="modal-avatar" style="border-color: ${alien.accentColor}; box-shadow: 0 0 25px ${alien.accentColor}55;">
        ${alien.avatar}
      </div>
      <div class="modal-title-group">
        <h2>${alien.name.toUpperCase()}</h2>
        <div class="modal-species-line">SPECIES: ${alien.species.toUpperCase()} // PLANET: ${alien.homeworld.toUpperCase()}</div>
        <div style="font-size: 0.85rem; color: var(--text-dim); margin-top: 0.2rem;">CLASSIFICATION: ${alien.category}</div>
      </div>
    </div>

    <div class="modal-body-section">
      <div class="modal-section-title">SIGNATURE COMBAT QUOTE</div>
      <blockquote style="font-style: italic; color: #fff; font-size: 1.1rem; border-left: 3px solid var(--omni-green); padding-left: 1rem; margin-bottom: 1rem;">
        "${alien.quote}"
      </blockquote>
      <div class="modal-section-title">GENETIC PROFILE & OVERVIEW</div>
      <p style="color: var(--text-secondary); line-height: 1.6;">${alien.description}</p>
    </div>

    <div class="modal-body-section">
      <div class="modal-section-title">BIOLOGICAL TELEMETRY & STATS</div>
      <div class="modal-stats-list">
        ${renderStatBar("Superhuman Strength", alien.stats.strength)}
        ${renderStatBar("Movement & Reflex Speed", alien.stats.speed)}
        ${renderStatBar("Cellular Armor & Durability", alien.stats.defense)}
        ${renderStatBar("Energy Output & Firepower", alien.stats.firepower)}
        ${renderStatBar("Cognitive Intelligence", alien.stats.intellect)}
      </div>
    </div>

    <div class="modal-body-section">
      <div class="modal-section-title">SPECIALIZED POWERS & ABILITIES</div>
      <div class="modal-abilities-tags">
        ${alien.abilities.map(ab => `<span class="ability-tag">${ab}</span>`).join("")}
      </div>
    </div>

    <div class="modal-body-section">
      <div class="modal-section-title" style="color: #f87171;">KNOWN TACTICAL WEAKNESS</div>
      <div class="weakness-box">⚠️ ${alien.weakness}</div>
    </div>

    <div style="margin-top: 1.5rem; text-align: right;">
      <button class="btn-primary" id="btn-modal-transform">INITIATE METAMORPHOSIS</button>
    </div>
  `;

  document.getElementById("btn-modal-transform").addEventListener("click", () => {
    alienModal.classList.add("hidden");
    const idx = ALIENS_DATABASE.findIndex(a => a.id === alien.id);
    slamCore(idx);
  });

  alienModal.classList.remove("hidden");
  sfx.playDialTurn();
}

function renderStatBar(label, value) {
  return `
    <div class="stat-row" style="font-size: 0.85rem;">
      <span style="flex: 1; text-transform: uppercase; color: var(--text-secondary);">${label}</span>
      <div class="stat-bar-track" style="flex: 1.5; height: 8px;">
        <div class="stat-bar-fill" style="width: ${value}%;"></div>
      </div>
      <span class="stat-value" style="width: 35px;">${value}%</span>
    </div>
  `;
}

// ==========================================
// 8. DNA RESONANCE QUIZ
// ==========================================
const QUIZ_QUESTIONS = [
  {
    q: "1. In an unexpected planetary invasion, what is your primary battle tactic?",
    options: [
      { text: "Charge straight into the vanguard with crushing brute force!", archetype: "fourarms" },
      { text: "Outrun enemy targeting sensors and dismantle weapons at hyper-speed.", archetype: "xlr8" },
      { text: "Analyze their technology and reprogram their command network from the inside.", archetype: "upgrade" },
      { text: "Burn them down with an overwhelming barrage of blazing fireballs!", archetype: "heatblast" }
    ]
  },
  {
    q: "2. Which environment or terrain gives you the ultimate home-ground advantage?",
    options: [
      { text: "Superheated magma caverns or scorching volcanic deserts.", archetype: "heatblast" },
      { text: "Deep, zero-light abyssal ocean trenches where predators lurk.", archetype: "ripjaws" },
      { text: "Dense, claustrophobic alien ruins filled with micro-machinery.", archetype: "greymatter" },
      { text: "Wide-open planetary salt flats where acceleration has no speed limit.", archetype: "xlr8" }
    ]
  },
  {
    q: "3. If cornered by Vilgax's robotic war drones, how do you handle it?",
    options: [
      { text: "Morph into an impenetrable crystal shield and deflect their lasers.", archetype: "diamondhead" },
      { text: "Phase straight through the floor and strike them invisibly from behind.", archetype: "ghostfreak" },
      { text: "Curl into an armored sphere and ricochet through them like a wrecking ball!", archetype: "cannonbolt" },
      { text: "Merge directly into their motherboard and turn their guns on each other.", archetype: "upgrade" }
    ]
  },
  {
    q: "4. What personal trait defines your heroic philosophy?",
    options: [
      { text: "Relentless stamina and unmatched physical courage.", archetype: "fourarms" },
      { text: "Pure intellect—every puzzle has a mathematical solution.", archetype: "greymatter" },
      { text: "Swift action and never hesitating when someone needs rescue.", archetype: "xlr8" },
      { text: "Colossal presence—when danger scales up, I rise above it all!", archetype: "waybig" }
    ]
  }
];

let currentQuestion = 0;
const quizScores = {};

function initQuiz() {
  const quizBody = document.getElementById("quiz-body");
  const quizResult = document.getElementById("quiz-result");
  quizResult.classList.add("hidden");
  quizBody.classList.remove("hidden");

  currentQuestion = 0;
  for (let key in quizScores) delete quizScores[key];

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const quizBody = document.getElementById("quiz-body");
  const qData = QUIZ_QUESTIONS[currentQuestion];

  quizBody.innerHTML = `
    <div class="quiz-question-box">
      <div class="question-number">CALIBRATION SEQUENCE: STEP ${currentQuestion + 1} OF ${QUIZ_QUESTIONS.length}</div>
      <div class="question-text">${qData.q}</div>
      <div class="options-grid">
        ${qData.options.map((opt, i) => `
          <button class="quiz-option" data-archetype="${opt.archetype}">
            <span style="color: var(--omni-green); font-weight: bold;">[${String.fromCharCode(65 + i)}]</span>
            ${opt.text}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  quizBody.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const arch = btn.dataset.archetype;
      quizScores[arch] = (quizScores[arch] || 0) + 1;
      sfx.playDialTurn();

      if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
        currentQuestion++;
        renderQuizQuestion();
      } else {
        showQuizResult();
      }
    });
  });
}

function showQuizResult() {
  const quizBody = document.getElementById("quiz-body");
  const quizResult = document.getElementById("quiz-result");

  quizBody.classList.add("hidden");
  quizResult.classList.remove("hidden");

  // Determine top archetype
  let bestAlienId = "heatblast";
  let maxScore = -1;
  for (let id in quizScores) {
    if (quizScores[id] > maxScore) {
      maxScore = quizScores[id];
      bestAlienId = id;
    }
  }

  const alien = ALIENS_DATABASE.find(a => a.id === bestAlienId) || ALIENS_DATABASE[0];

  document.getElementById("result-avatar").textContent = alien.avatar;
  document.getElementById("result-name").textContent = alien.name.toUpperCase();
  document.getElementById("result-species").textContent = `${alien.species} from ${alien.homeworld}`;
  document.getElementById("result-desc").textContent = `Your tactical instincts align with ${alien.name}! "${alien.quote}"`;

  sfx.playTransformation();

  document.getElementById("btn-quiz-transform").onclick = () => {
    const idx = ALIENS_DATABASE.findIndex(a => a.id === alien.id);
    slamCore(idx);
    document.getElementById("omnitrix-station").scrollIntoView({ behavior: "smooth" });
  };

  document.getElementById("btn-quiz-restart").onclick = () => {
    initQuiz();
  };
}

// ==========================================
// 9. INITIALIZATION & EVENT LISTENERS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Update dial initial
  updateDialDisplay();
  renderAlienCards();
  initQuiz();

  // Dial buttons
  document.getElementById("prev-alien").addEventListener("click", prevAlien);
  document.getElementById("next-alien").addEventListener("click", nextAlien);
  document.getElementById("slam-dial").addEventListener("click", () => slamCore());
  omnitrixCore.addEventListener("click", () => slamCore());

  // Inspect current transformation button
  btnInspectDna.addEventListener("click", () => {
    openAlienModal(ALIENS_DATABASE[currentAlienIndex]);
  });

  // Mode buttons
  document.querySelectorAll(".btn-mode").forEach(btn => {
    btn.addEventListener("click", () => {
      setCoreMode(btn.dataset.mode);
    });
  });

  // Search input
  alienSearch.addEventListener("input", (e) => {
    const activeCategory = document.querySelector(".filter-pill.active")?.dataset.category || "all";
    renderAlienCards(activeCategory, e.target.value);
  });

  // Category filter pills
  categoryFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;

    document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");

    sfx.playDialTurn();
    renderAlienCards(pill.dataset.category, alienSearch.value);
  });

  // Modal close
  modalClose.addEventListener("click", () => {
    alienModal.classList.add("hidden");
  });

  alienModal.addEventListener("click", (e) => {
    if (e.target === alienModal) {
      alienModal.classList.add("hidden");
    }
  });

  // Audio mute toggle
  audioToggle.addEventListener("click", () => {
    sfx.enabled = !sfx.enabled;
    const icon = audioToggle.querySelector(".audio-icon");
    const label = audioToggle.querySelector(".audio-label");
    if (sfx.enabled) {
      icon.textContent = "🔊";
      label.textContent = "SFX: ON";
      sfx.playDialTurn();
    } else {
      icon.textContent = "🔇";
      label.textContent = "SFX: OFF";
    }
  });
});
