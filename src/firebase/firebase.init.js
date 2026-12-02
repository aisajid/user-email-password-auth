// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhrWGPaoN2UKavbZdhqEHnlR353lEMJf0",
  authDomain: "user-email-password-auth-1872e.firebaseapp.com",
  projectId: "user-email-password-auth-1872e",
  storageBucket: "user-email-password-auth-1872e.firebasestorage.app",
  messagingSenderId: "197536761743",
  appId: "1:197536761743:web:d239464efdbba92723adfa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;