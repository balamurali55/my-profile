import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDt3FVnGDcFWPN4C7m4ZwXdhxqnhzqEQZ0",
  authDomain: "bala-profile-d8ab3.firebaseapp.com",
  projectId: "bala-profile-d8ab3",
  storageBucket: "bala-profile-d8ab3.firebasestorage.app",
  messagingSenderId: "85889601529",
  appId: "1:85889601529:web:3a28834ff5c3dc7c9c3728",
  measurementId: "G-RXMPTNP33X",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;
