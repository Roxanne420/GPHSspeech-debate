const dateEl = document.getElementById('liveDate');
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
dateEl.textContent = `Jessup, MD • ${new Date().toLocaleDateString('en-US', options)}`;

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? 'Dark Charcoal' : 'Newsprint Mode';
});

function openTab(evt, tabId) {
  document.querySelectorAll('.event-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}
let defaultSeconds = 240;
let remainingSeconds = 240;
let timerInterval = null;

function updateDisplay() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const display = document.getElementById('timerDisplay');
  display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  display.style.color = remainingSeconds <= 15 && remainingSeconds > 0 ? '#b91c1c' : 'inherit';
}

function setTimer(seconds, label) {
  pauseTimer();
  defaultSeconds = seconds;
  remainingSeconds = seconds;
  document.getElementById('timerLabel').textContent = label;
  updateDisplay();
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (remainingSeconds > 0) { remainingSeconds--; updateDisplay(); }
    else { pauseTimer(); document.getElementById('timerLabel').textContent = "GAVEL — TIME EXPIRED"; }
  }, 1000);
}

function pauseTimer() { clearInterval(timerInterval); timerInterval = null; }
function resetTimer() { pauseTimer(); remainingSeconds = defaultSeconds; updateDisplay(); }

function handleJoin(e) {
  e.preventDefault();
  const name = document.getElementById('studentName').value;
  document.getElementById('formFeedback').textContent = `RECORDED: Welcome, ${name}. Stop by Mr. Robinson's room ([Room #]) or DM @gphs_speechanddebate.`;
  e.target.reset();
}
