import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// 1. The Sanity Check (This will print to your browser console)
console.log("FIREBASE KEY CHECK:", process.env.NEXT_PUBLIC_FIREBASE_API_KEY);

// 2. The Safe Revert (Only the API key is hidden, everything else is hardcoded)
const firebaseConfig = {
  apiKey: "AIzaSyBB5w9M3TkMnEAZh5286PUaZWVUN8k-SN4",
  authDomain: "project-f35c2606-4468-474a-9ca.firebaseapp.com",
  projectId: "project-f35c2606-4468-474a-9ca",
  storageBucket: "project-f35c2606-4468-474a-9ca.firebasestorage.app",
  messagingSenderId: "1097810767104",
  appId: "1:1097810767104:web:577ee992974aa34f8157e5"
};

// Initialize Firebase safely for Next.js SSR / Client loops
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };