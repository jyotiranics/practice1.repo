// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrlnn-OmBIwlUp6NKs35OLtDKF8iHj3CE",
  authDomain: "jyoti-one.firebaseapp.com",
  projectId: "jyoti-one",
  storageBucket: "jyoti-one.firebasestorage.app",
  messagingSenderId: "364859593725",
  appId: "1:364859593725:web:8b2a4c74110fe267e9ff94"
};

// Initialize Firebase
export const APP = initializeApp(firebaseConfig);
export const AUTH = getAuth(APP);
export const FIRESTORE = getFirestore(APP);
export const DBNAME = "jyoti_users";
export const DBNAME2 ="new_users";