import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "tribal-trail-gszp9",
  appId: "1:44114308540:web:ce042627f3afc62f900fb9",
  apiKey: "AIzaSyAtQogbj80qDP8K-e_YZhrKFKsoViVytUs",
  authDomain: "tribal-trail-gszp9.firebaseapp.com",
  storageBucket: "tribal-trail-gszp9.firebasestorage.app",
  messagingSenderId: "44114308540"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-styleforge-0b45a6ca-0564-42d8-8e13-1f26e6ca6550");
