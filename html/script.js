const palette = [
  '#ff3b30', // 紅
  '#ff8a1f', // 橙
  '#ffd84d', // 黃
  '#48cf91', // 綠
  '#4a90e2', // 藍
  '#6256d9', // 靛
  '#9b4dcc'  // 紫
];

const leftGrid = document.getElementById('leftGrid');
const targetGrid = document.getElementById('targetGrid');
const status = document.getElementById('status');
const timerDisplay = document.getElementById('timer');
const firebaseStatus = document.getElementById('firebaseStatus');
const complete = document.getElementById('complete');

let leftSteps = Array(9).fill(0);
let targetSteps = [];
let moves = 0;
let elapsedSeconds = 0;
let timer = null;
let timerStartedAt = 0;
let lastFirebaseKey = '';
let hasSeenFirebaseRecord = false;

const firebaseConfig = {
  apiKey: 'AIzaSyBh5LaSQhP47EkMDsqv-8vjjGWqqQ7S4fk',
  authDomain: 'smart-6f268.firebaseapp.com',
  databaseURL: 'https://smart-6f268-default-rtdb.firebaseio.com',
  projectId: 'smart-6f268',
  storageBucket: 'smart-6f268.firebasestorage.app',
  messagingSenderId: '450943300078',
  appId: '1:450943300078:web:59c76dc68cd12c13c05eff'
};

function initFirebase() {
  try {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    const database = firebase.database();

    database.ref('.info/connected').on('value', snapshot => {
      firebaseStatus.textContent = snapshot.val() ? '模擬器已連線' : '模擬器未連線';
    });

    database.ref('mat_presses').limitToLast(1).on('child_added', snapshot => {
      const press = snapshot.val();
      if (!press || snapshot.key === lastFirebaseKey) return;

      lastFirebaseKey = snapshot.key;
      if (!hasSeenFirebaseRecord) {
        hasSeenFirebaseRecord = true;
        return;
      }

      const groupId = Number(press.groupId);
      const matNumber = Number(press.matNumber);
      if (groupId === 1 && matNumber >= 1 && matNumber <= 9) {
        pressTile(matNumber - 1);
      }
    });
  } catch (error) {
    firebaseStatus.textContent = '模擬器無法連線';
    console.error(error);
  }
}

function createGrid(container, isTarget) {
  container.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const tile = document.createElement(isTarget ? 'div' : 'button');
    tile.className = 'tile';
    tile.dataset.index = i;

    if (!isTarget) {
      tile.type = 'button';
      tile.setAttribute('aria-label', `第 ${i + 1} 格地墊`);
      tile.addEventListener('click', () => pressTile(i));
    }

    container.appendChild(tile);
  }
}

function startGame() {
  stopTimer();
  targetSteps = Array.from({ length: 9 }, () => 1 + Math.floor(Math.random() * 6));
  leftSteps = Array(9).fill(0);
  moves = 0;
  elapsedSeconds = 0;
  lastFirebaseKey = '';
  hasSeenFirebaseRecord = false;

  document.querySelector('#complete h2').textContent = '配對成功！';
  complete.classList.remove('show');
  createGrid(leftGrid, false);
  createGrid(targetGrid, true);
  render();
  updateStatus();
  startTimer();
}

function getLeftColorIndex(step) {
  return step % palette.length;
}

function getTargetColorIndex(step) {
  return step % palette.length;
}

function colorsMatch(index) {
  return getLeftColorIndex(leftSteps[index]) === getTargetColorIndex(targetSteps[index]);
}

function render() {
  [...leftGrid.children].forEach((tile, i) => {
    tile.style.backgroundColor = palette[getLeftColorIndex(leftSteps[i])];
    tile.classList.toggle('correct', colorsMatch(i));
    tile.title = `已呈現：${palette[getLeftColorIndex(leftSteps[i])]}`;
  });

  [...targetGrid.children].forEach((tile, i) => {
    tile.style.backgroundColor = palette[getTargetColorIndex(targetSteps[i])];
    tile.title = `目標顏色`;
  });
}

function pressTile(index) {
  if (complete.classList.contains('show')) return;

  leftSteps[index] = (leftSteps[index] + 1) % palette.length;
  moves++;
  render();
  updateStatus();

  if (leftSteps.every((step, i) => colorsMatch(i))) {
    finishGame(true);
  }
}

function updateStatus() {
  const matched = leftSteps.filter((step, i) => colorsMatch(i)).length;
  status.textContent = `${matched} / 9 配對`;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return minutes > 0
    ? `${minutes} 分 ${rest.toString().padStart(2, '0')} 秒`
    : `${rest} 秒`;
}

function startTimer() {
  elapsedSeconds = 0;
  timerStartedAt = Date.now();
  timerDisplay.textContent = '花費時間：0 秒';

  timer = setInterval(() => {
    elapsedSeconds = Math.floor((Date.now() - timerStartedAt) / 1000);
    timerDisplay.textContent = `花費時間：${formatTime(elapsedSeconds)}`;
  }, 250);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function finishGame(completed) {
  elapsedSeconds = Math.floor((Date.now() - timerStartedAt) / 1000);
  stopTimer();
  timerDisplay.textContent = `花費時間：${formatTime(elapsedSeconds)}`;

  document.querySelector('#complete h2').textContent = completed ? '配對成功！' : '挑戰結束';
  document.getElementById('resultText').textContent = `花費 ${formatTime(elapsedSeconds)}，共操作 ${moves} 次`;
  complete.classList.add('show');
}

document.getElementById('shuffleBtn').addEventListener('click', startGame);
document.getElementById('againBtn').addEventListener('click', startGame);

initFirebase();
startGame();
