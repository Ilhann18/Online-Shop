import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCI27il88uRIKVAA1OfUW-m83AfhTRze1Y",
  authDomain: "fasco-online-shop.firebaseapp.com",
  projectId: "fasco-online-shop",
  storageBucket: "fasco-online-shop.firebasestorage.app",
  messagingSenderId: "698601173392",
  appId: "1:698601173392:web:36042a02d290197216c315",
  measurementId: "G-PN41ETQV18"
  
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)