const firebaseStatus = document.getElementById('firebaseStatus');

const firebaseConfig = {
  apiKey: 'AIzaSyBh5LaSQhP47EkMDsqv-8vjjGWqqQ7S4fk',
  authDomain: 'smart-6f268.firebaseapp.com',
  databaseURL: 'https://smart-6f268-default-rtdb.firebaseio.com',
  projectId: 'smart-6f268',
  storageBucket: 'smart-6f268.firebasestorage.app',
  messagingSenderId: '450943300078',
  appId: '1:450943300078:web:59c76dc68cd12c13c05eff'
};

let lastFirebaseKey = '';
let isListeningForCurrentGame = false;

window.resetMatInput = function () {
  lastFirebaseKey = '';
  isListeningForCurrentGame = true;
};

function initMatSimulator() {
  try {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    const database = firebase.database();

    database.ref('.info/connected').on('value', snapshot => {
      firebaseStatus.textContent = snapshot.val() ? '模擬器已連線' : '模擬器未連線';
    });

    database.ref('mat_presses').limitToLast(1).on('child_added', snapshot => {
      if (!isListeningForCurrentGame) return;

      const press = snapshot.val();
      if (!press || snapshot.key === lastFirebaseKey) return;
      lastFirebaseKey = snapshot.key;

      const groupId = Number(press.groupId);
      const matNumber = Number(press.matNumber);

      if (groupId === 1 && matNumber >= 1 && matNumber <= 9) {
        window.pressTile?.(matNumber - 1);
      }
    });
  } catch (error) {
    firebaseStatus.textContent = '模擬器無法連線';
    console.error(error);
  }
}

initMatSimulator();
