// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
// import { getAuth,} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
// import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js"; // ✅ ADD THIS

  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
import { getAuth,} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js"; // ✅ ADD THIS
  
  const firebaseConfig = {
    apiKey: "AIzaSyBsgQdxPlgUUWjmnbe_me_6Ni5Wayhfx-o",
    authDomain: "e-commerce-mobile-2be52.firebaseapp.com",
    projectId: "e-commerce-mobile-2be52",
    storageBucket: "e-commerce-mobile-2be52.firebasestorage.app",
    messagingSenderId: "675430692270",
    appId: "1:675430692270:web:9a110f9e8c6de00b36443f",
    measurementId: "G-E52TCBF41W"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);



const auth = getAuth(app);
const db = getFirestore(app);

// ✅ ONLY EXPORT THIS
export { auth, db };