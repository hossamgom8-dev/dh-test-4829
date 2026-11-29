import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZsj8j9AD9mnj05Wjikx6l--idxLOsTTc",
  authDomain: "darhameeeed.firebaseapp.com",
  projectId: "darhameeeed",
  storageBucket: "darhameeeed.firebasestorage.app",
  messagingSenderId: "697953200778",
  appId: "1:697953200778:web:d6d808df333883d04d5b73"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
