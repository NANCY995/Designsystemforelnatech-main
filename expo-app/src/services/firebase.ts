import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import Constants from 'expo-constants';

const config = Constants.manifest?.extra?.firebaseConfig || {};

export const app = initializeApp(config);
export const auth = getAuth(app);
