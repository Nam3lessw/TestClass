// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRvrIYHVvGKk0NY_kWvlK1Mwe8H02WGfk",
  authDomain: "appnoticias-15623.firebaseapp.com",
  projectId: "appnoticias-15623",
  storageBucket: "appnoticias-15623.firebasestorage.app",
  messagingSenderId: "548603684717",
  appId: "1:548603684717:web:7e2bf2b1d1984e0ea0dc64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };