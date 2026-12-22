import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD6a6ZMftEWmKurtafjo76pO8CnMIPLEyo",
  authDomain: "zonamanga-25355.firebaseapp.com",
  projectId: "zonamanga-25355",
  storageBucket: "zonamanga-25355.firebasestorage.app",
  messagingSenderId: "280211659507",
  appId: "1:280211659507:web:520f2786182ffdef4a3586",
  measurementId: "G-03Z9SB9J2G",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
