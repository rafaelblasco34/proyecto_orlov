import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { firebaseConfig } from './firebaseConfig'
import { getStorage } from 'firebase/storage';


const app = initializeApp(firebaseConfig);
export default app;
export const db = getFirestore(app);
export const auth = getAuth(app);

let storage;
try {
  storage = getStorage(app, firebaseConfig.storageBucket);
  console.log('Firebase Storage inicializado correctamente:', firebaseConfig.storageBucket);
} catch (error) {
  console.error('Error inicializando Firebase Storage:', error);
  storage = getStorage(app);
}

export { storage };