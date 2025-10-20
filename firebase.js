import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArud28yIcNdC7QAmoTqiNIq0Wx9r-1bw0",
  authDomain: "webclinic-tracker.firebaseapp.com",
  projectId: "webclinic-tracker",
  storageBucket: "webclinic-tracker.firebasestorage.app",
  messagingSenderId: "282796326695",
  appId: "1:282796326695:web:2513c557be25ac096a3302"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
