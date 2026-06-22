
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "bell-8h3qx",
  "appId": "1:596681135718:web:39fff817e33d0af504bfa7",
  "storageBucket": "bell-8h3qx.firebasestorage.app",
  "apiKey": "AIzaSyD0UV5Lt6rcBCKJI6AcY5B3OMQz9bGxwDs",
  "authDomain": "bell-8h3qx.firebaseapp.com",
  "messagingSenderId": "596681135718"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
