// ── EMOJI RAIN ──
const EMOJIS = ['💛','👀','😳','💌','🫶','✨','🥹','😈','🎯','💘','🤭','🔥'];
const rainContainer = document.getElementById('emoji-rain');

function spawnEmoji() {
  const el = document.createElement('div');
  el.className = 'rain-emoji';
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (Math.random() * 1.4 + 0.9) + 'rem';
  const dur = Math.random() * 8 + 6;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay = (Math.random() * 4) + 's';
  rainContainer.appendChild(el);
  setTimeout(() => el.remove(), (dur + 4) * 1000);
}
// spawn a batch and keep refreshing
for (let i = 0; i < 18; i++) setTimeout(spawnEmoji, i * 400);
setInterval(spawnEmoji, 1200);


// ── SCREEN TRANSITIONS ──
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  if (screenId !== 'screen-question') noBtn.style.display = 'none';
  const next = document.getElementById(screenId);
  next.style.display = 'flex';
  requestAnimationFrame(() => next.classList.add('active'));
  if (screenId === 'screen-question') positionNoBtn();
}


// ── NO BUTTON ESCAPE ──
const noBtn = document.getElementById('no-btn');
const noTaunt = document.getElementById('no-taunt');
const yesBtn = document.getElementById('yes-btn');

const taunts = [
  "lol nice try",
  "too slow 😂",
  "are you even trying",
  "the button is faster than you",
  "i trained for this",
  "okay this is embarrassing",
  "just click yes omg",
  "the yes button is RIGHT THERE",
  "i will do this forever",
  "what is your strategy here exactly",
  "skill issue honestly",
  "have you considered... yes?",
  "this could have been over already",
  "the button has legs apparently",
  "you're making this weird 😭",
  "my lawyer says i can keep going",
];

let noCount = 0;
let noSpeed = 1;

function positionNoBtn() {
  noBtn.style.display = 'block';
  noBtn.style.transition = 'none';
  noBtn.style.left = (window.innerWidth / 2 + 80) + 'px';
  noBtn.style.top  = (window.innerHeight / 2 + 80) + 'px';
}

function escapeBtn() {
  noCount++;
  noSpeed = Math.min(noSpeed + 0.06, 3);

  // safe zone: keep 150px away from every edge (more than enough for the button)
  const pad = 150;
  const maxX = window.innerWidth  - pad;
  const maxY = window.innerHeight - pad;

  const curX = parseFloat(noBtn.style.left)  || window.innerWidth  / 2;
  const curY = parseFloat(noBtn.style.top)   || window.innerHeight / 2;

  let newX, newY, attempts = 0;
  do {
    newX = pad + Math.random() * (maxX - pad);
    newY = pad + Math.random() * (maxY - pad);
    attempts++;
  } while (Math.abs(newX - curX) < 100 && Math.abs(newY - curY) < 60 && attempts < 15);

  noBtn.style.transition = `left ${0.25 / noSpeed}s ease, top ${0.25 / noSpeed}s ease`;
  noBtn.style.left = newX + 'px';
  noBtn.style.top  = newY + 'px';

  // taunt message
  const msg = taunts[(noCount - 1) % taunts.length];
  noTaunt.style.opacity = '0';
  setTimeout(() => {
    noTaunt.textContent = msg;
    noTaunt.style.opacity = '1';
  }, 150);

  // yes button grows slightly each time
  const scale = Math.min(1 + noCount * 0.05, 2.0);
  yesBtn.style.transform = `scale(${scale})`;
  if (noCount > 5) {
    yesBtn.style.boxShadow = `0 0 ${noCount * 4}px rgba(255,225,77,0.5)`;
  }
}

// prevent accidental right-click on no button
noBtn.addEventListener('contextmenu', e => { e.preventDefault(); escapeBtn(); });


// ── DATE FORMATTING ──
function formatDate(val) {
  if (!val) return '';
  const [y, m, d] = val.split('-');
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

// ── CHIP SELECTION ──
const selections = {};

function selectChip(chip, group) {
  document.querySelectorAll(`#${group}-group .chip`).forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
  selections[group] = chip.textContent.trim();
}


// ── SUBMIT PLANNER ──
function submitPlan(e) {
  e.preventDefault();

  const special = document.getElementById('special-req').value.trim();
  if (special) selections.special = special;

  const submitBtn = document.querySelector('.submit-btn');
  submitBtn.textContent = 'sending... 📨';
  submitBtn.disabled = true;

  const templateParams = {
    day:     selections.day     || 'not picked',
    time:    selections.time    || 'not picked',
    vibe:    selections.vibe    || 'not picked',
    food:    selections.food    || 'not picked',
    special: selections.special || 'none',
  };

  emailjs.send('service_s2lvt8w', 'template_fe4jzps', templateParams)
    .then(() => {
      buildSummary();
      launchConfetti();
      goTo('screen-confirmed');
    })
    .catch((err) => {
      console.error('EmailJS error status:', err.status);
      console.error('EmailJS error text:', err.text);
      console.error('Full error:', JSON.stringify(err));
      submitBtn.textContent = `failed (${err.status}: ${err.text}) — try again`;
      submitBtn.disabled = false;
    });
}

function buildSummary() {
  const card = document.getElementById('summary-card');
  const rows = [
    { label: '📅 when', key: 'day' },
    { label: '🕐 time', key: 'time' },
    { label: '✨ vibe', key: 'vibe' },
    { label: '🍕 food', key: 'food' },
    { label: '📝 notes', key: 'special' },
  ];
  card.innerHTML = rows
    .filter(r => selections[r.key])
    .map(r => `<div class="row"><span class="row-label">${r.label}</span><span>${selections[r.key]}</span></div>`)
    .join('');

  if (!card.innerHTML) {
    card.innerHTML = '<div class="row"><span style="color:var(--muted)">you left everything to fate. bold.</span></div>';
  }
}


// ── CONFETTI ──
const confettiLayer = document.getElementById('confetti-layer');
const CF_COLORS = ['#FFE14D', '#FFD000', '#F5F5F0', '#FF6B6B', '#6BFFB8', '#6BB5FF'];

function launchConfetti() {
  for (let i = 0; i < 120; i++) {
    setTimeout(() => {
      const cp = document.createElement('div');
      cp.className = 'cp';
      cp.style.left = Math.random() * 100 + 'vw';
      cp.style.width = (Math.random() * 8 + 5) + 'px';
      cp.style.height = (Math.random() * 8 + 5) + 'px';
      cp.style.background = CF_COLORS[Math.floor(Math.random() * CF_COLORS.length)];
      cp.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      const dur = Math.random() * 2.5 + 2;
      cp.style.animationDuration = dur + 's';
      confettiLayer.appendChild(cp);
      setTimeout(() => cp.remove(), dur * 1000 + 500);
    }, i * 22);
  }
}