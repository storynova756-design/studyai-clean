import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {

  apiKey: "AIzaSyBaYkP-syx-gIBGvTTFov6snyK8QXIsQ3A",

  authDomain: "study-ai-209b5.firebaseapp.com",

  projectId: "study-ai-209b5",

  storageBucket: "study-ai-209b5.firebasestorage.app",

  messagingSenderId: "814394030210",

  appId: "1:814394030210:web:c0f31f1b3ecd82e0399c9b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);