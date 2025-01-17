import {initializeApp} from "firebase/app";
import {browserLocalPersistence} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
import { initializeAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyCHRj9qs7hwWj0T0Gf8x4xEVJUZ42s9w7U",
  authDomain: "eam-3-5c346.firebaseapp.com",
  databaseURL: "https://eam-3-5c346-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "eam-3-5c346",
  storageBucket: "eam-3-5c346.firebasestorage.app",
  messagingSenderId: "802316833242",
  appId: "1:802316833242:web:35c86e4663bcc439be30e3",
  measurementId: "G-V1G88LZMHE"
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = initializeAuth(FIREBASE_APP, {
  persistence: browserLocalPersistence,
});
export const FIREBASE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_ANALYTICS = getAnalytics(FIREBASE_APP);