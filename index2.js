import { auth } from "./fb.js";

// ✅ correct import
import { signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
      signOut,
      GoogleAuthProvider,
      signInWithPopup,
       onAuthStateChanged

 } 
from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

let lemail = document.getElementById("lemail");
let lpassword = document.getElementById("lpassword");
let form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  console.log("Login form submitted:", lemail.value);

  signInWithEmailAndPassword(auth, lemail.value, lpassword.value)
    .then((userCredential) => {
      alert("Login Success ✅");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
      console.error("Login error:", error);
    });
});