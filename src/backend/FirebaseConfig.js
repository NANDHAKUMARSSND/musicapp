// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7lywzcT366mldHta4jWB5jm3TxIwl804",
  authDomain: "innovators-hub-music-15a16.firebaseapp.com",
  projectId: "innovators-hub-music-15a16",
  storageBucket: "innovators-hub-music-15a16.firebasestorage.app",
  messagingSenderId: "997242984689",
  appId: "1:997242984689:web:3bd56ec62ea54741bdf150",
  measurementId: "G-8FWFHQ1483"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig)
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)