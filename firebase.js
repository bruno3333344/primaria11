// Inicializar Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB0vd0AoAFKeFoiZs4ZKFvFbpbIdhNZxs8",
  authDomain: "escuela-primaria-web.firebaseapp.com",
  databaseURL: "https://escuela-primaria-web-default-rtdb.firebaseio.com",
  projectId: "escuela-primaria-web",
  storageBucket: "escuela-primaria-web.firebasestorage.app",
  messagingSenderId: "853256641645",
  appId: "1:853256641645:web:83a11164d128761ef27364",
  measurementId: "G-5EGH0H6PMS"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const database = firebase.database();
