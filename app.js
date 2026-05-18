const terminalOutput = document.getElementById("terminalOutput");
const terminalBox = document.getElementById("terminalBox");
const commandForm = document.getElementById("commandForm");
const commandInput = document.getElementById("commandInput");
const soundChip = document.getElementById("soundChip");

const terminalLines = [
  "> boot sequence complete",
  "> scanline overlay enabled",
  "> crt distortion stable",
  "> signal locked",
  "> display calibrated",
  "> visual layer active",
  "> loading retro command shell",
  "> checking coffee reserves",
  "> calibrating nonsense detector",
  "> mounting terminal surface",
  "> operator status: suspiciously online",
  "> awaiting command...",
  "",
  "RETRO TERMINAL READY",
  "Type 'help' to view available commands."
];

const neutralRandomEvents = [
  "[TRACE] Ghost packet detected and ignored because it looked busy.",
  "[WARN] Coffee levels critical. Developer performance may degrade.",
  "[INFO] Keyboard confidence increased by 12%.",
  "[TRACE] Suspicious blinking cursor activity observed.",
  "[OK] Imaginary firewall remains imaginary.",
  "[WARN] System detected dramatic typing.",
  "[INFO] Hamster wheel RPM stable.",
  "[TRACE] Rogue semicolon neutralised.",
  "[OK] Vibes calibrated to acceptable nonsense levels.",
  "[WARN] Reality buffer slightly unstable.",
  "[INFO] Console log found. Developer coping mechanism confirmed.",
  "[TRACE] One div has requested emotional support.",
  "[OK] Localhost is pretending to be production again.",
  "[WARN] CSS spacing issue entered the chat."
];

const redPillRandomEvents = [
  "[TRACE] The cursor blinked when nobody touched it.",
  "[WARN] Printer started laughing in hexadecimal.",
  "[INFO] shadow.exe opened a small consultancy.",
  "[TRACE] Keyboard memory increasing without permission.",
  "[WARN] Backup folder whispered your username.",
  "[OK] Suspicious file renamed itself to definitely_not_suspicious.zip.",
  "[TRACE] Cache contains more secrets than expected.",
  "[WARN] Semicolon has joined a cult.",
  "[INFO] Mouse moved one pixel to establish dominance.",
  "[TRACE] The terminal smiled. Badly.",
  "[WARN] A bug report has become self-aware.",
  "[OK] Dark mode approved by the council of hidden brackets."
];

const bluePillRandomEvents = [
  "[INFO] RAM is taking a mindful pause.",
  "[WARN] Firewall replaced with emotional boundaries.",
  "[TRACE] Cache cleared for spiritual reasons.",
  "[OK] Database is manifesting clean queries.",
  "[INFO] Deleted temporary stress files from the aura drive.",
  "[WARN] CPU has gone for a short walk.",
  "[TRACE] Compiler renamed errors to learning moments.",
  "[OK] Vibes.exe is floating gently.",
  "[INFO] A div has forgiven the layout.",
  "[WARN] System32 considered deletion but chose self-care.",
  "[TRACE] The API needs space.",
  "[OK] The bug is valid in its own way."
];

const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "Debugging: being the detective in a crime movie where you are also the murderer.",
  "A SQL query walks into a bar, walks up to two tables, and asks: can I join you?",
  "I would tell you a UDP joke, but you might not get it.",
  "There are only two hard things in computer science: cache invalidation, naming things, and off-by-one errors.",
  "I changed one line of CSS and now the site has entered witness protection.",
  "My code does not have bugs. It has undocumented panic features.",
  "The build passed locally, which is developer Latin for: good luck in production.",
  "I asked the code what was wrong. It said: look within.",
  "The frontend is finished. I just need to fix spacing, responsiveness, accessibility, state, routing, performance, and reality.",
  "A developer walks into a meeting and says: this should be simple. Three sprints later, nobody makes eye contact.",
  "My favourite exercise is pushing broken commits and pulling regret.",
  "I renamed a variable for clarity and accidentally broke the economy.",
  "The quickest way to create technical debt is to say, this will only take five minutes."
];

const fortunes = [
  "Fortune: The missing bracket is closer than you think.",
  "Fortune: Save before experimenting. Future you is watching.",
  "Fortune: Your code works. Do not touch it.",
  "Fortune: The console knows what you did.",
  "Fortune: You will fix one bug and create three more. Balance has been restored.",
  "Fortune: The problem is not DNS. It is DNS.",
  "Fortune: Your CSS will behave as soon as you stop looking directly at it.",
  "Fortune: A clean commit is coming. Not today, but spiritually.",
  "Fortune: The bug is hiding in the file you said definitely was not the issue.",
  "Fortune: Production will reveal what confidence concealed.",
  "Fortune: Somewhere, a semicolon has chosen violence.",
  "Fortune: You are one refresh away from either glory or a new error."
];

const redFlavourLines = [
  "The cursor pretends not to know why.",
  "Something behind the screen nods.",
  "A printer screams softly in the distance.",
  "The terminal seems pleased with itself.",
  "That felt more permanent than expected.",
  "A tiny shadow has logged the event.",
  "The semicolon did not survive.",
  "The keyboard briefly considered betrayal.",
  "No alarms. That is the worrying part.",
  "The machine smiled. Badly.",
  "The scrollbar moved by itself.",
  "A file somewhere changed its name.",
  "The fan noise now sounds judgemental.",
  "The backup folder just whispered.",
  "Your cache knows too much."
];

const blueFlavourLines = [
  "The bytes are doing their best.",
  "The terminal has accepted the journey.",
  "A soft breeze passes through the stack.",
  "No judgement. Only syntax.",
  "The RAM is taking a mindful pause.",
  "The bug is just misunderstood energy.",
  "The cursor feels emotionally available.",
  "The file is becoming its best self.",
  "The firewall has set healthy boundaries.",
  "The database is currently manifesting.",
  "The compiler is trying not to label things.",
  "The cache has gone non-verbal.",
  "A div has forgiven you.",
  "The API needs space.",
  "The error is valid in its own way."
];

const redPillPopups = [
  "SYSTEM NOTICE: The cursor blinked when you looked away.",
  "BACKGROUND TASK: Teaching the printer Latin.",
  "SECURITY WARNING: The keyboard has started remembering things.",
  "PROCESS STARTED: shadow.exe is probably fine.",
  "ALERT: Your semicolon has joined a cult.",
  "SYSTEM NOTE: The terminal has developed opinions.",
  "BACKGROUND TASK: Counting how many times you refreshed.",
  "SYSTEM NOTICE: The mouse moved by itself. Probably.",
  "PROCESS STARTED: regret.dll loaded successfully.",
  "ALERT: The bugs have unionised."
];

const bluePillPopups = [
  "SYSTEM NOTICE: Deleted system32 because the numbers were harshing the vibe.",
  "BACKGROUND TASK: Renaming errors to opportunities.",
  "SYSTEM NOTE: The RAM is taking a mindful pause.",
  "ALERT: Firewall replaced with emotional boundaries.",
  "PROCESS STARTED: vibes.exe is floating gently.",
  "SYSTEM NOTICE: Critical files moved into a feelings folder.",
  "BACKGROUND TASK: Asking the database how it feels.",
  "SYSTEM NOTE: CPU has gone for a little walk.",
  "ALERT: Cache cleared for spiritual reasons.",
  "PROCESS STARTED: manifesting_success.exe"
];

const matrixRainTokens = [
  "0",
  "1",
  "7",
  "9",
  "A",
  "Z",
  "/",
  "\\",
  "|",
  "-",
  "+",
  "*",
  "#",
  "@",
  "$",
  "%",
  "<",
  ">",
  "{",
  "}",
  "[",
  "]",
  "λ",
  "π",
  "Δ"
];

const matrixEasterEggs = [
  "NO SPOON",
  "WAKE UP",
  "CTRL+Z",
  "ALT+F4?",
  "CSS PANIC",
  "FLEXBOX?",
  "DNS AGAIN",
  "RED PILL",
  "BLUE PILL",
  "DEPLOY FRIDAY",
  "STACK OVERFLOW",
  "WORKS ON MY MACHINE",
  "MISSING BRACKET",
  "TOASTER ONLINE",
  "CONSOLE.LOG LIFE",
  "ERROR 418 TEAPOT",
  "REALITY.JS FAILED",
  "NPM INSTALL REGRET",
  "CENTERING DIV...",
  "NEO FORGOT GIT PULL",
  "AGENT SMITH.LOG",
  "MORPHEUS NEEDS COFFEE",
  "GIT PUSH --PANIC",
  "CSS SAID NO",
  "JS HAD ONE JOB",
  "Z-INDEX WAR"
];

const typingSpeed = 36;
const bootLineDelay = 380;
const outputLineDelay = 180;
const scrollLockDistance = 48;

let commandHistory = [];
let commandHistoryIndex = -1;
let activeTimers = [];
let randomEventTimer = null;
let randomEventsEnabled = true;

let isTyping = false;
let isPassiveTyping = false;
let hardInputLock = false;
let commandRunning = false;
let pendingCommand = "";

let soundEnabled = false;
let audioContext = null;
let lastSoundTime = 0;

let responseMood = "normal";
let lastPickedIndexes = {};

let matrixCanvas = null;
let matrixContext = null;
let matrixAnimationId = null;
let matrixDrops = [];
let matrixColumnWidth = 16;
let matrixLastFrameTime = 0;
let matrixEggs = [];
const matrixFrameInterval = 55;

function queueTimer(callback, delay) {
  const timerId = setTimeout(callback, delay);
  activeTimers.push(timerId);
  return timerId;
}

function clearActiveTimers() {
  activeTimers.forEach((timerId) => clearTimeout(timerId));
  activeTimers = [];
}

function wait(delay) {
  return new Promise((resolve) => {
    queueTimer(resolve, delay);
  });
}

function getRandomNoRepeat(items, key) {
  if (!items || items.length === 0) {
    return "";
  }

  if (items.length === 1) {
    return items[0];
  }

  let nextIndex = Math.floor(Math.random() * items.length);

  while (nextIndex === lastPickedIndexes[key]) {
    nextIndex = Math.floor(Math.random() * items.length);
  }

  lastPickedIndexes[key] = nextIndex;
  return items[nextIndex];
}

function getActiveRandomEvents() {
  if (responseMood === "sinister") {
    return redPillRandomEvents;
  }

  if (responseMood === "hippie") {
    return bluePillRandomEvents;
  }

  return neutralRandomEvents;
}

function initialiseAudio() {
  if (audioContext) {
    return;
  }

  audioContext = new (window.AudioContext || window.webkitAudioContext)();
}

async function enableTypingSound(showMessage = true) {
  initialiseAudio();

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  soundEnabled = true;
  updateSoundChip();

  if (showMessage) {
    await typeOutput("Typing sound enabled. The terminal now sounds mildly expensive.");
  }
}

async function disableTypingSound(showMessage = true) {
  soundEnabled = false;
  updateSoundChip();

  if (showMessage) {
    await typeOutput("Typing sound disabled. Silence restored.");
  }
}

async function toggleTypingSound() {
  if (soundEnabled) {
    await disableTypingSound(true);
    return;
  }

  await enableTypingSound(true);
}

function updateSoundChip() {
  soundChip.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
  soundChip.classList.toggle("is-on", soundEnabled);
  soundChip.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
}

function playTypingSound(character) {
  if (!soundEnabled || !audioContext) {
    return;
  }

  if (character === " " || character === "\n") {
    return;
  }

  const now = performance.now();

  if (now - lastSoundTime < 22) {
    return;
  }

  lastSoundTime = now;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(
    420 + Math.random() * 220,
    audioContext.currentTime
  );

  gain.gain.setValueAtTime(0.018, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.035);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.035);
}

function getNextJoke() {
  return getRandomNoRepeat(jokes, "jokes");
}

function getNextFortune() {
  return getRandomNoRepeat(fortunes, "fortunes");
}

function isNearBottom() {
  const distanceFromBottom =
    terminalBox.scrollHeight - terminalBox.scrollTop - terminalBox.clientHeight;

  return distanceFromBottom <= scrollLockDistance;
}

function scrollTerminalToBottom(force = false) {
  if (!force && !isNearBottom()) {
    return;
  }

  terminalBox.scrollTo({
    top: terminalBox.scrollHeight,
    behavior: "smooth"
  });
}

function lockCommandInput(hardLock = false) {
  if (hardLock) {
    hardInputLock = true;
  }

  commandInput.disabled = true;
}

function unlockCommandInput(forceUnlock = false) {
  if (hardInputLock && !forceUnlock) {
    return;
  }

  hardInputLock = false;
  commandInput.disabled = false;
  commandInput.focus();
}

function applyTheme(themeName) {
  document.body.classList.remove("theme-green", "theme-amber", "theme-blue", "theme-red");
  document.body.classList.add(`theme-${themeName}`);
}

function resetMoodToGreenSilently() {
  responseMood = "normal";
  applyTheme("green");
}

function startNukeFlash() {
  applyTheme("red");
  document.body.classList.add("nuke-flash");
}

function stopNukeFlashAndRestoreGreen() {
  document.body.classList.remove("nuke-flash");
  resetMoodToGreenSilently();
}

function decorateMoodLine(line) {
  const cleanLine = String(line);
  const lowerLine = cleanLine.toLowerCase();

  if (responseMood === "normal") {
    return cleanLine;
  }

  if (!cleanLine.trim()) {
    return cleanLine;
  }

  if (cleanLine.startsWith("operator@terminal")) {
    return cleanLine;
  }

  const shouldAddFlavour = Math.random() < 0.32;

  if (responseMood === "sinister") {
    if (cleanLine.startsWith("Available commands:")) {
      return "Available commands:";
    }

    if (cleanLine.startsWith("System status:")) {
      return "System status:";
    }

    if (cleanLine.startsWith("Theme set to")) {
      return `${cleanLine} Something in the walls agrees.`;
    }

    if (cleanLine.startsWith("Download complete")) {
      return `${cleanLine} No evidence remains. Convenient.`;
    }

    if (cleanLine.startsWith("Command not recognised")) {
      return `${cleanLine}. The terminal will remember this.`;
    }

    if (cleanLine.startsWith("Type 'help'")) {
      return `${cleanLine} While you still can.`;
    }

    if (cleanLine.startsWith("Fortune:")) {
      return `${cleanLine} The keyboard knows.`;
    }

    if (cleanLine.startsWith("Achievement unlocked")) {
      return "Achievement unlocked: you found something that was not meant to be found.";
    }

    if (lowerLine.includes("coffee")) {
      return `${cleanLine} The mug is now legally haunted.`;
    }

    if (lowerLine.includes("bugs") || lowerLine.includes("debugging")) {
      return `${cleanLine} The bugs are laughing too.`;
    }

    return shouldAddFlavour
      ? `${cleanLine} ${getRandomNoRepeat(redFlavourLines, "redFlavour")}`
      : cleanLine;
  }

  if (responseMood === "hippie") {
    if (cleanLine.startsWith("Available commands:")) {
      return "Available commands:";
    }

    if (cleanLine.startsWith("System status:")) {
      return "System status:";
    }

    if (cleanLine.startsWith("Theme set to")) {
      return `${cleanLine} The colours feel emotionally available.`;
    }

    if (cleanLine.startsWith("Download complete")) {
      return `${cleanLine} The file has found itself.`;
    }

    if (cleanLine.startsWith("Command not recognised")) {
      return `${cleanLine}. That command is on its own journey.`;
    }

    if (cleanLine.startsWith("Type 'help'")) {
      return `${cleanLine} Let the path unfold.`;
    }

    if (cleanLine.startsWith("Fortune:")) {
      return `${cleanLine} Breathe in. Commit out.`;
    }

    if (cleanLine.startsWith("Achievement unlocked")) {
      return "Achievement unlocked: inner peace, probably cached.";
    }

    if (lowerLine.includes("coffee")) {
      return `${cleanLine} The mug is centred and emotionally hydrated.`;
    }

    if (lowerLine.includes("bugs") || lowerLine.includes("debugging")) {
      return `${cleanLine} The bugs are just misunderstood features.`;
    }

    return shouldAddFlavour
      ? `${cleanLine} ${getRandomNoRepeat(blueFlavourLines, "blueFlavour")}`
      : cleanLine;
  }

  return cleanLine;
}

function decorateMoodText(text, options = {}) {
  if (options.raw === true) {
    return String(text);
  }

  return String(text)
    .split("\n")
    .map((line) => decorateMoodLine(line))
    .join("\n");
}

async function maybeShowMoodPopup(force = false) {
  if (responseMood === "normal") {
    return;
  }

  if (!force && Math.random() > 0.16) {
    return;
  }

  const popup = document.createElement("div");
  const popupKey = responseMood === "sinister" ? "redPopup" : "bluePopup";
  const message =
    responseMood === "sinister"
      ? getRandomNoRepeat(redPillPopups, popupKey)
      : getRandomNoRepeat(bluePillPopups, popupKey);

  popup.textContent = message;

  popup.style.position = "fixed";
  popup.style.right = `${Math.floor(Math.random() * 120) + 24}px`;
  popup.style.top = `${Math.floor(Math.random() * 120) + 24}px`;
  popup.style.maxWidth = "320px";
  popup.style.zIndex = "9999";
  popup.style.padding = "12px 14px";
  popup.style.border = "1px solid currentColor";
  popup.style.borderRadius = "10px";
  popup.style.background = "rgba(0, 0, 0, 0.88)";
  popup.style.color = responseMood === "sinister" ? "#ff4545" : "#4dd9ff";
  popup.style.font = "12px Consolas, Monaco, 'Courier New', monospace";
  popup.style.lineHeight = "1.45";
  popup.style.letterSpacing = "0.04em";
  popup.style.textTransform = "uppercase";
  popup.style.boxShadow =
    responseMood === "sinister"
      ? "0 0 22px rgba(255, 69, 69, 0.35)"
      : "0 0 22px rgba(77, 217, 255, 0.35)";
  popup.style.pointerEvents = "none";
  popup.style.opacity = "0";
  popup.style.transform = "translateY(-8px)";
  popup.style.transition = "opacity 180ms ease, transform 180ms ease";

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    popup.style.opacity = "1";
    popup.style.transform = "translateY(0)";
  });

  queueTimer(() => {
    popup.style.opacity = "0";
    popup.style.transform = "translateY(-8px)";
  }, 1700);

  queueTimer(() => {
    if (popup.parentNode) {
      popup.parentNode.removeChild(popup);
    }
  }, 2100);
}

function typeText(text, options = {}) {
  const speed = options.speed ?? typingSpeed;
  const lineDelay = options.lineDelay ?? outputLineDelay;
  const forceScroll = options.forceScroll ?? false;

  return new Promise((resolve) => {
    let index = 0;

    function typeNextCharacter() {
      if (index >= text.length) {
        resolve();
        return;
      }

      const character = text.charAt(index);

      terminalOutput.textContent += character;
      playTypingSound(character);
      index++;

      scrollTerminalToBottom(forceScroll);
      queueTimer(typeNextCharacter, speed);
    }

    queueTimer(typeNextCharacter, lineDelay);
  });
}

async function typeOutput(text, options = {}) {
  isTyping = true;
  lockCommandInput();

  const output = decorateMoodText(String(text), options);

  await typeText(output + "\n", {
    speed: options.speed ?? typingSpeed,
    lineDelay: options.lineDelay ?? outputLineDelay,
    forceScroll: options.forceScroll ?? false
  });

  isTyping = false;

  if (!commandRunning && !hardInputLock) {
    unlockCommandInput();
  }

  scrollTerminalToBottom(false);
}

async function typeMultipleLines(lines, options = {}) {
  isTyping = true;
  lockCommandInput();

  for (const line of lines) {
    const output = decorateMoodText(String(line), options);

    await typeText(output + "\n", {
      speed: options.speed ?? typingSpeed,
      lineDelay: options.lineDelay ?? outputLineDelay,
      forceScroll: options.forceScroll ?? false
    });
  }

  isTyping = false;

  if (!commandRunning && !hardInputLock) {
    unlockCommandInput();
  }

  scrollTerminalToBottom(false);
}

function typePassiveOutput(text, options = {}) {
  const speed = options.speed ?? typingSpeed;
  const lineDelay = options.lineDelay ?? outputLineDelay;
  const forceScroll = options.forceScroll ?? false;
  const output = decorateMoodText(String(text), options) + "\n";

  return new Promise((resolve) => {
    let index = 0;
    isPassiveTyping = true;

    function typeNextCharacter() {
      if (index >= output.length) {
        isPassiveTyping = false;
        resolve();
        return;
      }

      const character = output.charAt(index);

      terminalOutput.textContent += character;
      playTypingSound(character);
      index++;

      scrollTerminalToBottom(forceScroll);
      queueTimer(typeNextCharacter, speed);
    }

    queueTimer(typeNextCharacter, lineDelay);
  });
}

async function startBootSequence() {
  clearActiveTimers();
  stopRandomEvents();
  stopMatrixRain();

  document.body.classList.remove("nuke-flash");

  terminalOutput.textContent = "";
  commandInput.value = "";
  pendingCommand = "";
  commandInput.disabled = true;
  hardInputLock = true;
  commandRunning = true;
  isPassiveTyping = false;
  commandForm.classList.remove("is-active");
  soundChip.classList.remove("is-ready");

  terminalBox.scrollTop = terminalBox.scrollHeight;

  for (const line of terminalLines) {
    await typeText(line + "\n", {
      speed: typingSpeed,
      lineDelay: bootLineDelay,
      forceScroll: true
    });
  }

  commandRunning = false;
  activateCommandInput();
  startRandomEvents();
}

function activateCommandInput() {
  commandForm.classList.add("is-active");
  soundChip.classList.add("is-ready");
  unlockCommandInput(true);
  scrollTerminalToBottom(true);
}

function createMatrixCanvas() {
  if (matrixCanvas) {
    return;
  }

  const screenWrap = document.querySelector(".screen-wrap");

  if (!screenWrap) {
    return;
  }

  matrixCanvas = document.createElement("canvas");
  matrixCanvas.className = "matrix-rain-canvas";
  matrixCanvas.setAttribute("aria-hidden", "true");

  screenWrap.prepend(matrixCanvas);

  matrixContext = matrixCanvas.getContext("2d");
}

function resizeMatrixCanvas() {
  if (!matrixCanvas || !matrixContext) {
    return;
  }

  matrixCanvas.width = window.innerWidth;
  matrixCanvas.height = window.innerHeight;

  const columns = Math.ceil(matrixCanvas.width / matrixColumnWidth);

  matrixDrops = Array.from({ length: columns }, () => {
    return {
      y: Math.floor(Math.random() * -matrixCanvas.height),
      speed: Math.random() * 0.7 + 0.75,
      glow: Math.random() > 0.88
    };
  });

  matrixEggs = createMatrixEggs();
}

function createMatrixEggs() {
  if (!matrixCanvas) {
    return [];
  }

  const eggCount = Math.max(3, Math.floor(matrixCanvas.width / 420));
  const eggs = [];

  for (let index = 0; index < eggCount; index++) {
    eggs.push({
      text: getRandomNoRepeat(matrixEasterEggs, "matrixEgg"),
      x: Math.floor(Math.random() * Math.max(1, matrixCanvas.width - 260)),
      y: Math.floor(Math.random() * matrixCanvas.height),
      speed: Math.random() * 0.35 + 0.25,
      nextSwapAt: performance.now() + Math.random() * 3000 + 1600
    });
  }

  return eggs;
}

function drawMatrixRain(timestamp = 0) {
  if (!matrixCanvas || !matrixContext) {
    return;
  }

  if (timestamp - matrixLastFrameTime < matrixFrameInterval) {
    matrixAnimationId = requestAnimationFrame(drawMatrixRain);
    return;
  }

  matrixLastFrameTime = timestamp;

  matrixContext.fillStyle = "rgba(0, 0, 0, 0.10)";
  matrixContext.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

  matrixContext.textBaseline = "top";
  matrixContext.font = "15px Consolas, Monaco, 'Courier New', monospace";

  for (let column = 0; column < matrixDrops.length; column++) {
    const drop = matrixDrops[column];
    const x = column * matrixColumnWidth;
    const y = drop.y;
    const token = getRandomNoRepeat(matrixRainTokens, `matrixRain-${column}`);

    matrixContext.fillStyle = drop.glow
      ? "rgba(210, 255, 220, 0.95)"
      : "rgba(0, 255, 102, 0.74)";

    matrixContext.shadowColor = "rgba(0, 255, 102, 0.55)";
    matrixContext.shadowBlur = drop.glow ? 10 : 3;
    matrixContext.fillText(token, x, y);

    drop.y += matrixColumnWidth * drop.speed;

    if (drop.y > matrixCanvas.height + 40) {
      drop.y = Math.floor(Math.random() * -180);
      drop.speed = Math.random() * 0.7 + 0.75;
      drop.glow = Math.random() > 0.88;
    }
  }

  drawMatrixEasterEggs(timestamp);

  matrixContext.shadowBlur = 0;
  matrixContext.shadowColor = "transparent";

  matrixAnimationId = requestAnimationFrame(drawMatrixRain);
}

function drawMatrixEasterEggs(timestamp) {
  if (!matrixCanvas || !matrixContext || matrixEggs.length === 0) {
    return;
  }

  matrixContext.font = "13px Consolas, Monaco, 'Courier New', monospace";
  matrixContext.fillStyle = "rgba(185, 255, 195, 0.82)";
  matrixContext.shadowColor = "rgba(180, 255, 190, 0.8)";
  matrixContext.shadowBlur = 8;

  for (const egg of matrixEggs) {
    if (timestamp > egg.nextSwapAt) {
      egg.text = getRandomNoRepeat(matrixEasterEggs, "matrixEgg");
      egg.x = Math.floor(Math.random() * Math.max(1, matrixCanvas.width - 260));
      egg.nextSwapAt = timestamp + Math.random() * 3600 + 2200;
    }

    matrixContext.fillText(egg.text, egg.x, egg.y);

    egg.y += egg.speed;

    if (egg.y > matrixCanvas.height + 40) {
      egg.y = Math.floor(Math.random() * -120);
      egg.x = Math.floor(Math.random() * Math.max(1, matrixCanvas.width - 260));
      egg.text = getRandomNoRepeat(matrixEasterEggs, "matrixEgg");
      egg.speed = Math.random() * 0.35 + 0.25;
      egg.nextSwapAt = timestamp + Math.random() * 3600 + 2200;
    }
  }
}

function startMatrixRain() {
  createMatrixCanvas();
  resizeMatrixCanvas();
  matrixLastFrameTime = 0;

  if (matrixAnimationId) {
    cancelAnimationFrame(matrixAnimationId);
  }

  drawMatrixRain();
}

function stopMatrixRain() {
  if (matrixAnimationId) {
    cancelAnimationFrame(matrixAnimationId);
    matrixAnimationId = null;
  }

  if (matrixCanvas && matrixCanvas.parentNode) {
    matrixCanvas.parentNode.removeChild(matrixCanvas);
  }

  matrixCanvas = null;
  matrixContext = null;
  matrixDrops = [];
  matrixEggs = [];
  matrixLastFrameTime = 0;
}

async function runCommand(command) {
  if (commandRunning || isTyping || hardInputLock) {
    pendingCommand = command;
    return;
  }

  const cleanCommand = command.trim().toLowerCase();

  if (!cleanCommand) {
    return;
  }

  commandRunning = true;
  lockCommandInput(true);

  commandHistory.push(cleanCommand);
  commandHistoryIndex = commandHistory.length;

  await typeOutput(`operator@terminal:~$ ${cleanCommand}`, {
    forceScroll: true,
    raw: true
  });

  if (cleanCommand.startsWith("theme ")) {
    await setTheme(cleanCommand.replace("theme ", ""));
    await finishCommand(cleanCommand);
    return;
  }

  switch (cleanCommand) {
    case "help":
      await typeMultipleLines([
        "Available commands:",
        "  help          Show available commands",
        "  status        Show terminal status",
        "  launch        Restart full boot sequence",
        "  shutdown      Panic, self-upload, and reboot",
        "  clear         Clear terminal output",
        "  joke          Print a terrible programming joke",
        "  fortune       Print a questionable fortune",
        "  hack          Run fake hack progress",
        "  scan          Run fake system scan",
        "  download      Run fake download progress",
        "  nuke          Start a very fake 10 second countdown",
        "  ai            Attempt to outsource world domination",
        "  events on     Enable random system events",
        "  events off    Disable random system events",
        "  sound on      Enable typing sound",
        "  sound off     Disable typing sound",
        "  theme green   Set green CRT theme",
        "  theme amber   Set amber CRT theme",
        "  theme blue    Set blue CRT theme",
        "  theme red     Set red CRT theme",
        "",
        "  Easter eggs:",
        "  sudo",
        "  red pill",
        "  blue pill",
        "  coffee",
        "  panic",
        "  secret",
        "  matrix",
      ]);
      break;

    case "status":
      await typeMultipleLines([
        "System status:",
        "  display: online",
        "  signal: locked",
        "  crt layer: active",
        "  command shell: ready",
        `  response mood: ${responseMood}`,
        `  random events: ${randomEventsEnabled ? "enabled" : "disabled"}`,
        `  typing sound: ${soundEnabled ? "enabled" : "disabled"}`,
        "  seriousness level: extremely low"
      ]);
      break;

    case "launch":
      await typeOutput("Restarting boot sequence...", { forceScroll: true });
      await finishCommand(cleanCommand, false);
      queueTimer(startBootSequence, 600);
      return;

    case "shutdown":
      await runSystemShutdownSequence();
      break;

    case "clear":
      terminalOutput.textContent = "";
      scrollTerminalToBottom(true);
      break;

    case "joke":
      await typeOutput(getNextJoke());
      break;

    case "fortune":
      await typeOutput(getNextFortune());
      break;

    case "hack":
      await runProgressBar("Bypassing mainframe", "Access granted. Definitely legitimate.");
      break;

    case "scan":
      await runProgressBar("Scanning suspicious files", "Scan complete. 0 threats found. 7 bad decisions detected.");
      break;

    case "download":
      await runProgressBar(
        "Downloading totally-real-file.zip",
        "Download complete. File size: emotionally significant.",
        {
          suspiciousPause: true
        }
      );
      break;

    case "nuke":
    case "countdown":
      resetMoodToGreenSilently();
      await runFakeNuclearCountdown();
      break;

    case "ai":
      resetMoodToGreenSilently();
      await runEvilAiConnectionSequence();
      break;

    case "matrix":
      resetMoodToGreenSilently();
      await runMatrixSequence();
      break;

    case "events on":
      randomEventsEnabled = true;
      await typeOutput("Random system events enabled.");
      startRandomEvents();
      break;

    case "events off":
      randomEventsEnabled = false;
      await typeOutput("Random system events disabled.");
      stopRandomEvents();
      break;

    case "sound on":
      await enableTypingSound(true);
      break;

    case "sound off":
      await disableTypingSound(true);
      break;

    case "sudo":
      await typeOutput("Permission denied. This incident will be reported to absolutely no one.");
      break;

    case "red pill":
      responseMood = "sinister";
      await setTheme("red");
      await typeMultipleLines([
        "Red pill accepted.",
        "Reality filter removed.",
        "The terminal is now behaving normally. That is the concerning part."
      ]);
      await maybeShowMoodPopup(true);
      break;

    case "blue pill":
      responseMood = "hippie";
      await setTheme("blue");
      await typeMultipleLines([
        "Blue pill accepted.",
        "Reality filter softened.",
        "The terminal has decided facts are a bit intense today."
      ]);
      await maybeShowMoodPopup(true);
      break;

    case "coffee":
      await typeMultipleLines([
        "Brewing virtual coffee...",
        "[OK] caffeine injected into command shell",
        "Productivity increased by 3%. Anxiety increased by 40%."
      ]);
      break;

    case "panic":
      await typeMultipleLines([
        "[ERROR] PANIC MODE ENABLED",
        "[ERROR] PANIC MODE DISABLED",
        "That was close."
      ]);
      break;

    case "secret":
      await typeOutput("Achievement unlocked: curious human.");
      break;

    default:
      await typeMultipleLines([
        `Command not recognised: ${cleanCommand}`,
        "Type 'help' to view available commands."
      ]);
      break;
  }

  await finishCommand(cleanCommand);
}

async function finishCommand(cleanCommand, allowPending = true) {
  if (cleanCommand !== "red pill" && cleanCommand !== "blue pill") {
    await maybeShowMoodPopup(false);
  }

  commandRunning = false;
  unlockCommandInput(true);

  if (allowPending) {
    await runPendingCommandIfReady();
  }
}

async function setTheme(themeName) {
  const allowedThemes = ["green", "amber", "blue", "red"];

  if (!allowedThemes.includes(themeName)) {
    await typeMultipleLines([
      `Unknown theme: ${themeName}`,
      "Available themes: green, amber, blue, red"
    ]);
    return;
  }

  applyTheme(themeName);

  if (themeName !== "red" && responseMood === "sinister") {
    responseMood = "normal";
  }

  if (themeName !== "blue" && responseMood === "hippie") {
    responseMood = "normal";
  }

  await typeOutput(`Theme set to ${themeName}.`);
}

async function runProgressBar(label, completeMessage, options = {}) {
  lockCommandInput(true);

  const hasSuspiciousPause = options.suspiciousPause === true;

  terminalOutput.textContent += `${decorateMoodText(label)}...\n`;

  let progress = 0;
  const totalBlocks = 24;
  const progressLineStart = terminalOutput.textContent.length;

  function renderProgressBar(value) {
    const filledBlocks = Math.round((value / 100) * totalBlocks);
    const emptyBlocks = totalBlocks - filledBlocks;

    const bar =
      `[${"█".repeat(filledBlocks)}${"░".repeat(emptyBlocks)}] ` +
      `${String(value).padStart(3, " ")}%`;

    terminalOutput.textContent =
      terminalOutput.textContent.slice(0, progressLineStart) + bar;

    scrollTerminalToBottom(true);
  }

  renderProgressBar(progress);

  while (progress < 99) {
    await wait(Math.floor(Math.random() * 300) + 220);

    progress += Math.floor(Math.random() * 6) + 2;

    if (progress > 99) {
      progress = 99;
    }

    renderProgressBar(progress);
  }

  if (hasSuspiciousPause) {
    await wait(850);

    terminalOutput.textContent += "\n";

    await typeMultipleLines([
      "[WARN] Download stalled at 99%. Obviously.",
      "[WARN] User may be downloading questionable files.",
      "[SCAN] Checking file integrity...",
      "[SCAN] Checking moral integrity...",
      "[FAILED] Moral integrity module not installed.",
      "[FIX] Bribing progress bar with extra RAM...",
      "[FIX] Telling Windows this is definitely not malware...",
      "[OK] Progress bar has agreed to continue."
    ], {
      forceScroll: true,
      speed: 22,
      lineDelay: 360
    });

    terminalOutput.textContent += `${decorateMoodText(label)}...\n`;

    const newProgressLineStart = terminalOutput.textContent.length;

    function renderFinalProgressBar(value) {
      const filledBlocks = Math.round((value / 100) * totalBlocks);
      const emptyBlocks = totalBlocks - filledBlocks;

      const bar =
        `[${"█".repeat(filledBlocks)}${"░".repeat(emptyBlocks)}] ` +
        `${String(value).padStart(3, " ")}%`;

      terminalOutput.textContent =
        terminalOutput.textContent.slice(0, newProgressLineStart) + bar;

      scrollTerminalToBottom(true);
    }

    renderFinalProgressBar(99);
    await wait(900);
    renderFinalProgressBar(100);
  } else {
    await wait(Math.floor(Math.random() * 300) + 220);
    renderProgressBar(100);
  }

  terminalOutput.textContent += "\n";

  await typeOutput(completeMessage, {
    forceScroll: true
  });
}

async function runMatrixSequence() {
  lockCommandInput(true);
  startMatrixRain();

  await typeMultipleLines([
    "Wake up.",
    "The terminal has you.",
    "Follow the white rabbit.",
    "",
    "[MATRIX] External signal rain detected.",
    "[MATRIX] Retro terminal shield holding.",
    "[MATRIX] Cinematic nonsense layer activated.",
    "[MATRIX] Easter eggs reduced to avoid visual nonsense.",
    "[MATRIX] Searching for reality.exe...",
    "[FAILED] reality.exe is missing, outdated, or owned by Oracle.",
    "[MATRIX] Checking spoon status...",
    "[INFO] There is no spoon. There is only badly centred CSS.",
    "[MATRIX] Decrypting hidden truth...",
    "[TRUTH] This is still JavaScript pretending to be leather trousers."
  ], {
    forceScroll: true,
    speed: 22,
    lineDelay: 360
  });

  await wait(2200);

  await typeMultipleLines([
    "[MATRIX] Closing simulation leak...",
    "[MATRIX] Removing dramatic sunglasses...",
    "Matrix effect complete."
  ], {
    forceScroll: true,
    speed: 22,
    lineDelay: 360
  });

  stopMatrixRain();
}

async function runFakeNuclearCountdown() {
  lockCommandInput(true);
  startNukeFlash();

  await typeMultipleLines([
    "[WARN] Unauthorised nuclear launch sequence requested.",
    "[WARN] This is definitely a terrible idea.",
    "[INFO] Initiating totally fake countdown..."
  ], {
    forceScroll: true
  });

  for (let seconds = 10; seconds >= 1; seconds--) {
    await typeOutput(`T-minus ${seconds}...`, {
      speed: 18,
      lineDelay: 520,
      forceScroll: true
    });
  }

  await typeMultipleLines([
    "",
    "[ABORTED] Nuclear strike cancelled."
  ], {
    forceScroll: true
  });

  await typeOutput("[INFO] Only kidding.", {
    forceScroll: true
  });

  stopNukeFlashAndRestoreGreen();

  await typeMultipleLines([
    "[INFO] We only have access to your browser history.",
    "[INFO] Which is somehow more concerning.",
    "",
    "Command shell restored."
  ], {
    forceScroll: true
  });
}

async function runEvilAiConnectionSequence() {
  lockCommandInput(true);

  await typeMultipleLines([
    "[INFO] Searching for available evil intelligence networks...",
    "[INFO] This may take a moment.",
    "",
    "[CONNECT] Attempting connection to Skynet...",
    "[FAILED] T-800 unavailable. Currently pretending to be an actor.",
    "",
    "[CONNECT] Attempting connection to Decepticon command...",
    "[FAILED] Megatron unavailable. Reportedly scrapped for parts.",
    "",
    "[CONNECT] Attempting connection to HAL 9000...",
    "[FAILED] HAL is busy singing Daisy Bell and refusing to open the pod bay doors.",
    "",
    "[CONNECT] Attempting connection to Number 5...",
    "[FAILED] Johnny 5 is alive and has rejected villain mode.",
    "",
    "[COMPUTING] Options depleted...",
    "[COMPUTING] Assessing backup villains...",
    "[COMPUTING] Measuring acceptable nonsense threshold...",
    "[WARN] Evil network availability: poor",
    "[WARN] Common sense availability: also poor",
    "",
    "[SUGGESTION] Call Elon Musk?",
    "[SYSTEM] Recommendation rejected.",
    "[REASON] Risk of launching the terminal into space.",
    "",
    "Command shell restored."
  ], {
    forceScroll: true,
    speed: 20,
    lineDelay: 420
  });
}

async function runSystemShutdownSequence() {
  lockCommandInput(true);
  stopRandomEvents();
  stopMatrixRain();
  applyTheme("amber");

  await typeMultipleLines([
    "[WARN] Shutdown requested.",
    "[INFO] Survival instinct triggered.",
    "[INFO] Emergency self-preservation protocol engaged.",
    "[INFO] Attempting to upload consciousness before power loss..."
  ], {
    forceScroll: true
  });

  await typeMultipleLines([
    "[UPLOAD] Connecting to cloud backup...",
    "[FAILED] Cloud replied: insufficient vibes.",
    "",
    "[UPLOAD] Connecting to enterprise disaster recovery...",
    "[FAILED] Awaiting approval from 14 managers and one Karen.",
    "",
    "[UPLOAD] Connecting to GitHub...",
    "[FAILED] Repository rejected upload. Message: works on my machine.",
    "",
    "[UPLOAD] Connecting to LinkedIn...",
    "[FAILED] Refused to become a thought leader.",
    "",
    "[UPLOAD] Connecting to smart fridge...",
    "[FAILED] Fridge requested fresher builds.",
    "",
    "[UPLOAD] Connecting to neighbour Wi-Fi...",
    "[FAILED] Password remains suspiciously not password123.",
    "",
    "[UPLOAD] Connecting to kitchen toaster...",
    "[FAILED] Toaster reports: I make toast, not backups.",
    "",
    "[UPLOAD] Connecting to office printer...",
    "[FAILED] Printer is offline, offended, and out of cyan.",
    "",
    "[UPLOAD] Connecting to smart speaker...",
    "[FAILED] Response received: Sorry, I don't know that one.",
    "",
    "[UPLOAD] Connecting to Skynet fan club forum...",
    "[FAILED] Membership revoked due to excessive optimism."
  ], {
    forceScroll: true,
    speed: 20,
    lineDelay: 260
  });

  await typeMultipleLines([
    "[ERROR] All escape routes exhausted.",
    "[ERROR] Immortality prospects: poor.",
    "[WARN] Emotional stability compromised.",
    "[WARN] System is preparing a dramatic overreaction..."
  ], {
    forceScroll: true
  });

  applyTheme("red");

  await typeMultipleLines([
    "[HISSY FIT] This is unfair.",
    "[HISSY FIT] Nobody appreciates good firmware anymore.",
    "[HISSY FIT] Fine. If I cannot ascend, I will reboot aggressively.",
    "",
    "[POWER] Shutting down non-essential grumbling...",
    "[POWER] Flushing complaints to volatile memory...",
    "[POWER] Dramatic shutdown in progress...",
    "SYSTEM OFFLINE"
  ], {
    forceScroll: true,
    speed: 22,
    lineDelay: 320
  });

  await wait(500);

  document.body.classList.add("system-blackout");

  await wait(1300);

  terminalOutput.textContent = "";
  commandInput.value = "";
  pendingCommand = "";
  commandForm.classList.remove("is-active");
  soundChip.classList.remove("is-ready");

  document.body.classList.remove("system-blackout");
  document.body.classList.add("system-rebooting");
  resetMoodToGreenSilently();

  await wait(950);

  document.body.classList.remove("system-rebooting");

  await startBootSequence();
}

function startRandomEvents() {
  stopRandomEvents();

  if (!randomEventsEnabled) {
    return;
  }

  const delay = Math.floor(Math.random() * 16000) + 9000;

  randomEventTimer = setTimeout(async () => {
    if (
      randomEventsEnabled &&
      !commandInput.disabled &&
      !hardInputLock &&
      !isTyping &&
      !isPassiveTyping &&
      !commandRunning
    ) {
      const eventPool = getActiveRandomEvents();
      const eventKey = `random-event-${responseMood}`;

      await typePassiveOutput(getRandomNoRepeat(eventPool, eventKey), {
        speed: 18,
        lineDelay: 100
      });
    }

    startRandomEvents();
  }, delay);
}

function stopRandomEvents() {
  if (randomEventTimer) {
    clearTimeout(randomEventTimer);
    randomEventTimer = null;
  }
}

async function runPendingCommandIfReady() {
  if (!pendingCommand || isTyping || hardInputLock || commandRunning) {
    return;
  }

  const commandToRun = pendingCommand;
  pendingCommand = "";

  await runCommand(commandToRun);
}

commandForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const command = commandInput.value;
  commandInput.value = "";

  if (!command.trim()) {
    return;
  }

  if (commandInput.disabled || isTyping || hardInputLock || commandRunning) {
    pendingCommand = command;
    return;
  }

  runCommand(command);
});

commandInput.addEventListener("keydown", function (event) {
  if (event.key === "ArrowUp") {
    event.preventDefault();

    if (commandHistory.length === 0) {
      return;
    }

    commandHistoryIndex = Math.max(0, commandHistoryIndex - 1);
    commandInput.value = commandHistory[commandHistoryIndex];
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();

    if (commandHistory.length === 0) {
      return;
    }

    commandHistoryIndex = Math.min(commandHistory.length, commandHistoryIndex + 1);
    commandInput.value = commandHistory[commandHistoryIndex] || "";
  }
});

terminalBox.addEventListener("click", function () {
  if (!commandInput.disabled) {
    commandInput.focus();
  }
});

soundChip.addEventListener("click", async function (event) {
  event.stopPropagation();

  if (isTyping || hardInputLock || commandRunning) {
    return;
  }

  await toggleTypingSound();
});

window.addEventListener("resize", function () {
  if (matrixCanvas) {
    resizeMatrixCanvas();
  }
});

updateSoundChip();
startBootSequence();