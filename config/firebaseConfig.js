// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBL8fXR45IQPRFCYAkqB8y3BfzvIWecJTk",
  authDomain: "fir-2339e.firebaseapp.com",
  projectId: "fir-2339e",
  storageBucket: "fir-2339e.firebasestorage.app",
  messagingSenderId: "782550617495",
  appId: "1:782550617495:web:5c28637e244bf0ef1c88d2",
  measurementId: "G-3FV5LTJ9PW"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
