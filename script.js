const pages = [
  { chapter: 'Night watch', kicker: 'Page 1 · Look up', title: 'A red dot in the dark.', text: 'Johnny spotted Mars blinking above the rooftops. “I’m going there,” he whispered.', type: 'night', prompt: 'Watch the clouds cruise across the sky, then tap Mars.', icon: 'tap' },
  { chapter: 'Night watch', kicker: 'Page 2 · Pack up', title: 'He packed the important stuff.', text: 'A box, a blanket, and three shiny things from the kitchen. A rocket needs supplies!', type: 'room', prompt: 'Find the hidden supplies around Johnny’s room.', icon: 'pack' },
  { chapter: 'Garage lab', kicker: 'Page 3 · Make it', title: 'The garage became a lab.', text: 'Johnny rolled up his sleeves. His dog gave one serious look: “Are you sure?”', type: 'workshop', prompt: 'Draw your rocket, save it, then drag gas, tools, and wings onto it.', icon: 'drag' },
  { chapter: 'Garage lab', kicker: 'Page 4 · Check it', title: 'The rocket was almost ready.', text: 'Johnny tightened one last bolt. The rocket wobbled. The dog did not clap.', type: 'launch', prompt: 'Press and hold the launch button until it fills.', icon: 'hold' },
  { chapter: 'Up, up, up!', kicker: 'Page 5 · Draw a path', title: 'WHOOSH! Up they went.', text: 'Johnny drew a bright path through the stars. Mars was waiting.', type: 'flight', prompt: 'Draw a path from Johnny to Mars.', icon: 'draw' },
  { chapter: 'Red planet', kicker: 'Page 6 · Explore', title: 'Mars had dusty red toes.', text: 'Johnny landed with a soft plop and took two giant steps. The quiet felt enormous.', type: 'mars', prompt: 'Tap around the planet to find a surprise.', icon: 'search' },
  { chapter: 'Red planet', kicker: 'Page 7 · Uh-oh', title: 'One tiny problem.', text: 'Johnny opened his backpack. Tools? Check. Blanket? Check. Snacks? Oh no.', type: 'snack', prompt: 'Drag the snack to Johnny before his tummy rumbles.', icon: 'snack' },
  { chapter: 'The end… for now', kicker: 'Page 8 · High five', title: 'A small idea went far.', text: 'Johnny built a rocket, followed a star, and made it to Mars. What will you build next?', type: 'finale', prompt: 'You helped make the adventure. Tap the sparkle to play again.', icon: 'spark' }
];

let currentPage = 0;
let soundOn = true;
let audioContext;
let dragState = null;
let drawState = null;
let launchTimer = null;
let collectedSupplies = 0;
let narrationTimer = null;

const $ = (id) => document.getElementById(id);
const coverScreen = $('coverScreen');
const reader = $('reader');
const pageArt = $('pageArt');
const storyPage = $('storyPage');
const interactionCard = $('interactionCard');

function playTone(freq = 440, duration = .08, type = 'sine') {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
    osc.connect(gain).connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + duration);
  } catch (_) { /* sound is an enhancement */ }
}

function setToast(message) {
  const toast = $('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(setToast.timer); setToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function narratePage() {
  const status = $('narrationStatus');
  if (!soundOn) { status.innerHTML = '<span class="status-mark" aria-hidden="true"></span> Sound is off.'; return; }
  if (!('speechSynthesis' in window)) { status.innerHTML = '<span class="status-mark" aria-hidden="true"></span> Read this page together.'; return; }
  clearTimeout(narrationTimer);
  window.speechSynthesis.cancel();
  status.innerHTML = '<span class="status-mark" aria-hidden="true"></span> Reading this page aloud…';
  narrationTimer = setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(`${pages[currentPage].title} ${pages[currentPage].text}`);
    utterance.rate = .9; utterance.pitch = 1.05;
    utterance.onend = () => { status.innerHTML = '<span class="status-mark done" aria-hidden="true"></span> Page read. You can play now.'; };
    window.speechSynthesis.speak(utterance);
  }, 180);
}

function renderDots() {
  $('pageDots').innerHTML = pages.map((page, index) => `<button class="page-dot ${index === currentPage ? 'active' : ''}" aria-label="Go to page ${index + 1}" data-page="${index}"></button>`).join('');
  document.querySelectorAll('.page-dot').forEach(dot => dot.addEventListener('click', () => showPage(Number(dot.dataset.page))));
}

function showPage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));
  const page = pages[currentPage];
  if (currentPage === 0 && reader.classList.contains('hidden')) return;
  storyPage.classList.remove('pageIn'); void storyPage.offsetWidth; storyPage.classList.add('pageIn');
  $('chapterLabel').textContent = page.chapter; $('pageCount').textContent = `${currentPage + 1} / ${pages.length}`;
  $('progressBar').style.width = `${((currentPage + 1) / pages.length) * 100}%`;
  $('chapterDot').style.background = currentPage > 4 ? 'var(--yellow)' : currentPage > 1 ? 'var(--mint)' : 'var(--pink)';
  $('pageKicker').textContent = page.kicker; $('pageTitle').textContent = page.title; $('storyText').textContent = page.text;
  interactionCard.innerHTML = `<span class="action-icon ${page.icon}" aria-hidden="true"></span><span><strong>Try this page.</strong> ${page.prompt}</span>`;
  $('prevButton').disabled = currentPage === 0; $('prevButton').style.opacity = currentPage === 0 ? '.35' : '1';
  $('nextButton').innerHTML = currentPage === pages.length - 1 ? '<span>Again</span>' : '<span>Next</span>';
  renderDots(); renderScene(page.type);
  narratePage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderScene(type) {
  if (type === 'night') renderNight();
  if (type === 'room') renderRoom();
  if (type === 'workshop') renderWorkshop();
  if (type === 'launch') renderLaunch();
  if (type === 'flight') renderFlight();
  if (type === 'mars') renderMars();
  if (type === 'snack') renderSnack();
  if (type === 'finale') renderFinale();
}

function baseScene(className, html) { pageArt.className = `page-art scene-${className}`; pageArt.innerHTML = html; }

function getRocketDesign() {
  try { return localStorage.getItem('johnnyRocketBlueprint') || ''; } catch (_) { return ''; }
}

function rocketDesignMarkup(className = 'rocket-design') {
  const design = getRocketDesign();
  return design ? `<img class="${className}" src="${design}" alt="The rocket you drew" />` : '';
}

function setupBlueprint() {
  const canvas = $('blueprintCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  const bounds = () => canvas.getBoundingClientRect();
  const point = event => { const box = bounds(); return { x: (event.clientX - box.left) * canvas.width / box.width, y: (event.clientY - box.top) * canvas.height / box.height }; };
  ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#d5664f';
  const saved = getRocketDesign();
  if (saved) { const image = new Image(); image.onload = () => ctx.drawImage(image, 0, 0, canvas.width, canvas.height); image.src = saved; }
  const start = event => { drawing = true; canvas.setPointerCapture(event.pointerId); const p = point(event); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
  const move = event => { if (!drawing) return; const p = point(event); ctx.lineTo(p.x, p.y); ctx.stroke(); };
  const end = event => { if (!drawing) return; drawing = false; canvas.releasePointerCapture?.(event.pointerId); try { localStorage.setItem('johnnyRocketBlueprint', canvas.toDataURL('image/png')); } catch (_) {} document.querySelectorAll('.rocket-design, .landed-design').forEach(image => { image.src = canvas.toDataURL('image/png'); }); playTone(760, .1, 'triangle'); setToast('Your rocket design is saved!'); };
  canvas.addEventListener('pointerdown', start); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
}

function renderNight() {
  baseScene('night', '<div class="cloud cloud-one" aria-hidden="true"><span></span></div><div class="cloud cloud-two" aria-hidden="true"><span></span></div><div class="cloud cloud-three" aria-hidden="true"><span></span></div><button class="moon" aria-label="Tap Mars"></button><div class="forest" aria-hidden="true"><i class="tree tree-one"></i><i class="tree tree-two"></i><i class="tree tree-three"></i><i class="tree tree-four"></i><i class="tree tree-five"></i></div><svg class="river" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="river-water" d="M0 24 C18 8 28 32 44 42 S72 72 100 50 L100 70 C72 92 55 68 40 57 S18 24 0 42 Z"></path><path class="river-shine" d="M2 31 C18 18 28 39 43 49 S72 81 98 59"></path></svg>');
  document.querySelector('.moon').addEventListener('click', (event) => { const moon = event.currentTarget; moon.classList.add('ping'); playTone(560, .16, 'triangle'); setToast('Mars says hello!'); document.querySelectorAll('.cloud').forEach(cloud => cloud.classList.add('cloud-drift')); setTimeout(() => { moon.classList.remove('ping'); document.querySelectorAll('.cloud').forEach(cloud => cloud.classList.remove('cloud-drift')); }, 700); });
}

function renderRoom() {
  baseScene('room', '<div class="room-wall"></div><div class="window"><span class="window-latch"></span></div><div class="bed"><span class="pillow"></span><span class="blanket-fold"></span></div><div class="room-shelf"><span class="shelf-book"></span><span class="shelf-jar"></span></div><div class="drawer-unit"><span></span><span></span><span></span></div><div class="desk"><span class="desk-leg left"></span><span class="desk-leg right"></span><span class="desk-lamp"></span></div><button class="supply supply-gas" style="left:68%;bottom:53%" aria-label="Find the red gas canister"><span class="supply-label">GAS</span><span class="supply-illustration gas-icon"></span></button><button class="supply supply-tools" style="left:78%;bottom:35%" aria-label="Find the tool box"><span class="supply-label">TOOLS</span><span class="supply-illustration tool-box-icon"></span></button><button class="supply supply-blanket" style="left:39%;bottom:28%" aria-label="Find the folded blanket"><span class="supply-label">BLANKET</span><span class="supply-illustration blanket-icon"></span></button><button class="supply supply-box" style="left:17%;bottom:31%" aria-label="Find the supply box"><span class="supply-label">BOX</span><span class="supply-illustration box-icon"></span></button><button class="supply supply-spoon" style="left:48%;bottom:58%" aria-label="Find the shiny spoon"><span class="supply-label">SPOON</span><span class="supply-illustration spoon-icon"></span></button>');
  let found = 0;
  const supplies = document.querySelectorAll('.supply');
  supplies.forEach(supply => supply.addEventListener('click', () => { if (supply.classList.contains('collected')) return; found++; supply.classList.add('collected'); playTone(420 + found * 70, .1, 'triangle'); setToast(found === supplies.length ? 'Room packed! Nice spotting.' : `${supplies.length - found} hidden supplies remain`); }));
}

function renderWorkshop() {
  baseScene('workshop', '<div class="garage-door"></div><div class="workbench"></div><div class="blueprint-card"><strong>DRAW YOUR ROCKET</strong><canvas id="blueprintCanvas" width="180" height="112" aria-label="Draw your rocket blueprint"></canvas><small>Your design travels with you.</small></div><div class="rocket-body">' + rocketDesignMarkup() + '<span class="rocket-window"></span><span class="fuel-tank"><span class="fuel-level"></span><strong>FUEL</strong></span><span class="rocket-fin fin-left"></span><span class="rocket-fin fin-right"></span></div><div class="tool tool-gas" data-tool="gas" style="left:7%;top:58%"><span class="tool-glyph gas-part-icon"></span><strong>GAS</strong></div><div class="tool tool-tools" data-tool="tools" style="left:72%;top:54%"><span class="tool-glyph wrench-icon"></span><strong>TOOLS</strong></div><div class="tool tool-wings" data-tool="wings" style="left:82%;top:15%"><span class="tool-glyph wings-icon"></span><strong>WINGS</strong></div>');
  setupBlueprint();
  document.querySelectorAll('.tool').forEach(tool => { tool.addEventListener('pointerdown', startToolDrag); });
}

function startToolDrag(event) {
  const tool = event.currentTarget;
  const startLeft = tool.offsetLeft;
  const startTop = tool.offsetTop;
  tool.setPointerCapture(event.pointerId); dragState = {tool, startX:event.clientX, startY:event.clientY}; tool.style.zIndex = 10; tool.style.animation = 'none';
  const move = e => { if (!dragState) return; tool.style.left = `${startLeft + e.clientX - event.clientX}px`; tool.style.top = `${startTop + e.clientY - event.clientY}px`; };
  const end = () => { if (!dragState) return; const rocket = document.querySelector('.rocket-body'); const r = rocket.getBoundingClientRect(); const t = tool.getBoundingClientRect(); const hit = t.left < r.right && t.right > r.left && t.top < r.bottom && t.bottom > r.top; if (hit) { const kind = tool.dataset.tool; tool.classList.add('placed'); tool.setAttribute('aria-hidden', 'true'); if (kind === 'gas') { tool.classList.add('used'); rocket.classList.add('fuel-loaded'); } if (kind === 'wings') rocket.classList.add('wings-ready'); const placedParts = document.querySelectorAll('.tool.placed').length; rocket.classList.add('built'); playTone(300 + placedParts * 90, .14, 'square'); setToast(placedParts === 3 ? 'Fuel, tools, and wings ready!' : kind === 'gas' ? 'Fuel tank filled!' : kind === 'wings' ? 'Wings locked in!' : 'Part secured. Find the next label.'); } else { tool.style.left = `${startLeft}px`; tool.style.top = `${startTop}px`; setToast('Drop it on the rocket body.'); } dragState = null; tool.removeEventListener('pointermove', move); tool.removeEventListener('pointerup', end); };
  tool.addEventListener('pointermove', move); tool.addEventListener('pointerup', end, {once:true});
}

function renderLaunch() {
  baseScene('launch', '<div class="launch-pad"></div><div class="launch-rocket">' + rocketDesignMarkup() + '<span class="launch-window"></span><span class="launch-flame"></span></div><button class="launch-button" aria-label="Press and hold to launch">HOLD<br />TO LAUNCH</button>');
  const button = document.querySelector('.launch-button'); const rocket = document.querySelector('.launch-rocket'); let started = 0;
  const start = () => { if (button.classList.contains('done')) return; started = Date.now(); button.textContent = 'KEEP\nHOLDING'; button.classList.add('holding'); rocket.classList.add('shaking'); launchTimer = setTimeout(() => { button.classList.add('done'); button.innerHTML = 'LIFTOFF!'; rocket.classList.remove('shaking'); rocket.classList.add('liftoff-ready'); playTone(150, .3, 'sawtooth'); setToast('Liftoff! Draw the path on the next page.'); }, 1200); };
  const stop = () => { if (button.classList.contains('done')) return; clearTimeout(launchTimer); rocket.classList.remove('shaking'); button.textContent = started && Date.now() - started > 350 ? 'ALMOST!' : 'HOLD<br />TO LAUNCH'; button.innerHTML = button.textContent; if (started && Date.now() - started > 350) setToast('Keep holding!'); };
  button.addEventListener('pointerdown', start); button.addEventListener('pointerup', stop); button.addEventListener('pointerleave', stop); button.addEventListener('pointercancel', stop);
}

function renderFlight() {
  baseScene('flight', '<div class="flight-line"></div><div class="flight-rocket">' + rocketDesignMarkup() + '</div><div class="flight-mars"></div><canvas id="flightCanvas" aria-label="Draw a path for the rocket"></canvas>');
  const canvas = $('flightCanvas'); canvas.width = pageArt.clientWidth; canvas.height = pageArt.clientHeight; canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;z-index:5'; const ctx = canvas.getContext('2d'); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = '#ffe27d';
  let pathLength = 0; let lastX = 0; let lastY = 0;
  const drawStart = e => { drawState = true; pathLength = 0; lastX = e.offsetX; lastY = e.offsetY; ctx.beginPath(); ctx.moveTo(e.offsetX, e.offsetY); playTone(600,.05); }; const drawMove = e => { if (!drawState) return; pathLength += Math.hypot(e.offsetX - lastX, e.offsetY - lastY); lastX = e.offsetX; lastY = e.offsetY; ctx.lineTo(e.offsetX,e.offsetY); ctx.stroke(); }; const drawEnd = () => { if (!drawState) return; drawState = false; if (pathLength < 24) { setToast('Draw a longer path to Mars.'); return; } pageArt.classList.add('path-complete'); playTone(840,.14,'triangle'); setToast('A golden path to Mars! The rocket is on its way.'); };
  canvas.addEventListener('pointerdown', drawStart); canvas.addEventListener('pointermove', drawMove); canvas.addEventListener('pointerup', drawEnd); canvas.addEventListener('pointerleave', drawEnd);
}

function renderMars() { baseScene('mars', '<div class="mars-ground"></div><div class="mars-sky-rock" style="right:8%;bottom:33%;transform:scale(.7)"></div><div class="mars-flag"></div><div class="landed-design-wrap">' + rocketDesignMarkup('landed-design') + '</div><div class="mars-person" aria-label="Johnny on Mars"><span class="person-head"></span><span class="person-body"></span><span class="person-arm left"></span><span class="person-arm right"></span><span class="person-leg left"></span><span class="person-leg right"></span></div><button class="snack stone" aria-label="Find a surprise"><span class="space-stone"></span></button>'); document.querySelector('.snack').addEventListener('click', e => { e.currentTarget.classList.add('saved'); e.currentTarget.classList.add('crystal'); playTone(830,.15,'triangle'); setToast('A space pebble!'); }); }
function renderSnack() { baseScene('mars', '<div class="mars-ground"></div><div class="mars-flag"></div><div class="mars-person" aria-label="Johnny on Mars"><span class="person-head"></span><span class="person-body"></span><span class="person-arm left"></span><span class="person-arm right"></span><span class="person-leg left"></span><span class="person-leg right"></span></div><div class="snack cookie" style="right:20%;bottom:28%" aria-label="Drag the cookie to Johnny"><span></span></div><div class="finale-card">Johnny’s tummy says: “Please?”</div>'); const snack = document.querySelector('.snack'); let dragging = false; let offsetX = 0; let offsetY = 0; const move = ev => { if (!dragging) return; const bounds = pageArt.getBoundingClientRect(); const maxX = bounds.width - snack.offsetWidth; const maxY = bounds.height - snack.offsetHeight; const x = Math.max(8, Math.min(maxX - 8, ev.clientX - bounds.left - offsetX)); const y = Math.max(8, Math.min(maxY - 8, ev.clientY - bounds.top - offsetY)); snack.style.right = 'auto'; snack.style.bottom = 'auto'; snack.style.left = `${x}px`; snack.style.top = `${y}px`; }; const end = event => { if (!dragging) return; dragging = false; snack.classList.remove('dragging'); snack.releasePointerCapture?.(event.pointerId); snack.removeEventListener('pointermove', move); snack.removeEventListener('pointerup', end); snack.removeEventListener('pointercancel', end); snack.classList.add('saved'); snack.classList.add('cookie-happy'); playTone(620,.15,'triangle'); setToast('Snack delivered!'); }; snack.addEventListener('pointerdown', event => { dragging = true; const rect = snack.getBoundingClientRect(); offsetX = event.clientX - rect.left; offsetY = event.clientY - rect.top; snack.setPointerCapture(event.pointerId); snack.classList.add('dragging'); snack.addEventListener('pointermove', move); snack.addEventListener('pointerup', end, {once:true}); snack.addEventListener('pointercancel', end, {once:true}); }); }
function renderFinale() { baseScene('finale', '<div class="finale-burst" aria-hidden="true"></div><div class="reward-star" aria-hidden="true">★</div><div class="reward-badge">MARS<br />CREW</div><div class="finale-card">You were part of the crew. Come back and build a new path.</div><button class="restart-mini" id="restartMini">Read again</button>'); $('restartMini').addEventListener('click', () => showPage(0)); }

$('startButton').addEventListener('click', () => { coverScreen.classList.add('hidden'); reader.classList.remove('hidden'); showPage(0); playTone(520,.15,'triangle'); });
$('homeButton').addEventListener('click', () => { window.speechSynthesis?.cancel(); clearTimeout(narrationTimer); reader.classList.add('hidden'); coverScreen.classList.remove('hidden'); window.scrollTo({top:0,behavior:'smooth'}); });
$('libraryButton').addEventListener('click', () => { window.speechSynthesis?.cancel(); clearTimeout(narrationTimer); reader.classList.add('hidden'); coverScreen.classList.remove('hidden'); window.scrollTo({top:0,behavior:'smooth'}); });
$('menuButton').addEventListener('click', () => { window.speechSynthesis?.cancel(); clearTimeout(narrationTimer); reader.classList.add('hidden'); coverScreen.classList.remove('hidden'); window.scrollTo({top:0,behavior:'smooth'}); });
$('prevButton').addEventListener('click', () => { if (currentPage > 0) { playTone(320,.06); showPage(currentPage - 1); } });
$('nextButton').addEventListener('click', () => { playTone(510,.07); showPage(currentPage === pages.length - 1 ? 0 : currentPage + 1); });
$('soundButton').addEventListener('click', () => { soundOn = !soundOn; $('soundButton').setAttribute('aria-pressed', soundOn); $('soundButton').setAttribute('aria-label', soundOn ? 'Turn narration and sound off' : 'Turn narration and sound on'); $('soundLabel').textContent = soundOn ? 'Sound on' : 'Sound off'; if (soundOn) { playTone(520,.08); if (!reader.classList.contains('hidden')) narratePage(); } else { window.speechSynthesis?.cancel(); clearTimeout(narrationTimer); $('narrationStatus').innerHTML = '<span class="status-mark" aria-hidden="true"></span> Sound is off.'; } });
$('helpButton').addEventListener('click', () => $('helpModal').classList.remove('hidden')); $('closeHelp').addEventListener('click', () => $('helpModal').classList.add('hidden')); $('helpModal').addEventListener('click', e => { if (e.target === $('helpModal')) $('helpModal').classList.add('hidden'); });
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('nextButton').click(); if (e.key === 'ArrowLeft') $('prevButton').click(); if (e.key === 'Escape') $('helpModal').classList.add('hidden'); });
