// Firebase setup
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBRGAfBxtlEpPeaf_5RXIYX9h_e0ORtL9I",
  authDomain: "resume-bulider-fd004.firebaseapp.com",
  projectId: "resume-bulider-fd004",
  storageBucket: "resume-bulider-fd004.appspot.com", // ✅ Fixed
  messagingSenderId: "54646635371",
  appId: "1:54646635371:web:db40d9e8a46c699fd22a2e",
  measurementId: "G-5T8LVTV4HJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
