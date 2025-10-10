import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// your existing config
const firebaseConfig = {
  apiKey: 'AIzaSyAMgvYm1VWXW2T4hFrlrlzj9DyKX6Js_D0',
  authDomain: 'hustleledger-88cbe.firebaseapp.com',
  projectId: 'hustleledger-88cbe', 
  storageBucket: 'hustleledger-88cbe.appspot.com',
  messagingSenderId: '972621244722',
  appId: '1:972621244722:web:0b488af8fb656cc7d00f2b',
};

// initialize firebase app
const app = initializeApp(firebaseConfig);

// ✅ persist auth state properly for React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export { app, auth };