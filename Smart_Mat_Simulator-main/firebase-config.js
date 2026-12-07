// Firebase 配置檔案
// Firebase Configuration File
// 
// ⚠️ 警告：此檔案包含敏感資訊，不應推送到 GitHub
// ⚠️ Warning: This file contains sensitive information and should NOT be pushed to GitHub
// 
// 本檔案已加入 .gitignore，請勿移除
// This file is included in .gitignore, do not remove it

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBh5LaSQhP47EkMDsqv-8vjjGWqqQ7S4fk",
  authDomain: "smart-6f268.firebaseapp.com",
  databaseURL: "https://smart-6f268-default-rtdb.firebaseio.com",
  projectId: "smart-6f268",
  storageBucket: "smart-6f268.firebasestorage.app",
  messagingSenderId: "450943300078",
  appId: "1:450943300078:web:59c76dc68cd12c13c05eff"
};


// 匯出配置供其他檔案使用
// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = firebaseConfig;
}