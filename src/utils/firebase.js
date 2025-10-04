// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAIwdp4iZyywSRlGEo-gCRKABglrOHhwgc",
  authDomain: "netflix-gpt-5a3e7.firebaseapp.com",
  projectId: "netflix-gpt-5a3e7",
  storageBucket: "netflix-gpt-5a3e7.firebasestorage.app",
  messagingSenderId: "227061534621",
  appId: "1:227061534621:web:bbbc10c5df89184ea46974",
  measurementId: "G-Y8PQRQTQBM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();