

  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
  import {getAuth } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
    import{GoogleAuthProvider,
          singInWithEmailAndPassword,    
      signInWithPopup, signOut, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
    const firebaseConfig = {
    apiKey: "AIzaSyBsgQdxPlgUUWjmnbe_me_6Ni5Wayhfx-o",
    authDomain: "e-commerce-mobile-2be52.firebaseapp.com",
    projectId: "e-commerce-mobile-2be52",
    storageBucket: "e-commerce-mobile-2be52.firebasestorage.app",
    messagingSenderId: "675430692270",
    appId: "1:675430692270:web:42fc2b86caf6935c36443f",
    measurementId: "G-5FZSWP7TJE"
  };

  // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    console.log("Firebase Initialized", app);
    const analytics = getAnalytics(app);
    console.log("Analytics Initialized", analytics);
  
    const auth = getAuth(app);
    const db = getFirestore(app);
    const provider = new GoogleAuthProvider();
    console.log("Auth and Firestore Initialized auth and db", auth, db);


export {
    getAuth,
    auth,
    db,
    signInWithPopup,
    signInWithEmailAndPassword,
    // createUserWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    
  onAuthStateChanged,
    provider,
}