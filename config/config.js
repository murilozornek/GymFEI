// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWVUUFpAwMgGgYhI6qMSE2THACnpgg0PU",
  authDomain: "projeto-desen-aplicativos.firebaseapp.com",
  databaseURL: "https://projeto-desen-aplicativos-default-rtdb.firebaseio.com",
  projectId: "projeto-desen-aplicativos",
  storageBucket: "projeto-desen-aplicativos.firebasestorage.app",
  messagingSenderId: "957369751134",
  appId: "1:957369751134:web:6914101069d7c4aafa06cf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicializa os serviços de autentificação e banco de dados 
export const auth = getAuth(app);
export const db = getDatabase(app);