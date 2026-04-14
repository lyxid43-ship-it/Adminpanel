// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBRjLLRjVd6m-BZqVqzf2Nrnl9yHfyiXDQ",
  authDomain: "bgs-cheats-v1-f1021.firebaseapp.com",
  databaseURL: "https://bgs-cheats-v1-f1021-default-rtdb.firebaseio.com",
  projectId: "bgs-cheats-v1-f1021",
  storageBucket: "bgs-cheats-v1-f1021.firebasestorage.app",
  messagingSenderId: "93121948368",
  appId: "1:93121948368:web:4de67ab4216fb2b7558cd5",
  measurementId: "G-NXDM45L426"

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };