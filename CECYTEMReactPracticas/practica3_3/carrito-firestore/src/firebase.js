// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 👇 Aquí debes pegar tu configuración de Firebase (firebaseConfig)
const firebaseConfig = {
  apiKey: "AIzaSyBXtGI0MM1yVEWuCzMJplyCySu23RC3T_c",
  authDomain: "cecytemreactpracticas-3fd94.firebaseapp.com",
  projectId: "cecytemreactpracticas-3fd94",
  storageBucket: "cecytemreactpracticas-3fd94.firebasestorage.app",
  messagingSenderId: "215499486525",
  appId: "1:215499486525:web:1b76754fefbcab9c96c154",
  measurementId: "G-J658FQ5PWE"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta servicios de Firebase
export const db = getFirestore(app);
export const auth = getAuth(app);
