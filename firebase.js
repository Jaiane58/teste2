// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEgMpqdPrMzTqdASDi_dTgCRJulpH-JiE",
  authDomain: "planejaflow.firebaseapp.com",
  projectId: "planejaflow",
  storageBucket: "planejaflow.firebasestorage.app",
  messagingSenderId: "752976520583",
  appId: "1:752976520583:web:292a0172ba6f1a0fa19f22",
  measurementId: "G-VMSSC0QPS7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);