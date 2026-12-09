import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAfNbBzDNuyJa0nyW0sBzynRYh0pf-FrLY',
  authDomain: 'careernest-48e83.firebaseapp.com',
  projectId: 'careernest-48e83',
  storageBucket: 'careernest-48e83.firebasestorage.app',
  messagingSenderId: '900932219693',
  appId: '1:900932219693:web:d53da6da4c7918974e99a4',
  measurementId: 'G-SW6EPM6JKF',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const deviceAuthPersistence = getReactNativePersistence(AsyncStorage);

let auth;
try {
  auth = initializeAuth(app, {
    persistence: deviceAuthPersistence,
  });
} catch (error) {
  if (error.code !== 'auth/already-initialized') throw error;
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);
