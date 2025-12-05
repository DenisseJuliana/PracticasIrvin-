import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBXtGI0MM1yVEWuCzMJplyCySu23RC3T_c",
  authDomain: "cecytemreactpracticas-3fd94.firebaseapp.com",
  projectId: "cecytemreactpracticas-3fd94",
  storageBucket: "cecytemreactpracticas-3fd94.firebasestorage.app",
  messagingSenderId: "215499486525",
  appId: "1:215499486525:web:1b76754fefbcab9c96c154",
  measurementId: "G-J658FQ5PWE"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);