// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// `https://firebase.google.com/docs/web/setup#available-libraries`

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2D_nZgakuhD74OC1GxH8WV_VAG6J0dvA",
  authDomain: "glamour-7f845.firebaseapp.com",
  projectId: "glamour-7f845",
  storageBucket: "glamour-7f845.firebasestorage.app",
  messagingSenderId: "327260363418",
  appId: "1:327260363418:web:59cfdb9369203fb800dd23",
  measurementId: "G-LPFF9EDF95",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
