// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9ubRu5xMtxXLajJXloc5_Wvrq8JRS39A",
  authDomain: "agri-7cb95.firebaseapp.com",
  projectId: "agri-7cb95",
  storageBucket: "agri-7cb95.firebasestorage.app",
  messagingSenderId: "289073235179",
  appId: "1:289073235179:web:8727232884f47b11b3aaae",
  measurementId: "G-C9K7FZ2BVC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Storage and get a reference to the service
export const storage = getStorage(app);

export default app;
