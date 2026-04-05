import { auth } from "./fb.js";

// ✅ correct import
import { signInWithEmailAndPassword,
   createUserWithEmailAndPassword,
  passwordprovider,  
 } 
from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";



const signup= document.getElementById("signup-btn");



signup.addEventListener("click", singup);
function singup(){
  const sname = document.getElementById("sname").value.trim();
  const semail = document.getElementById("semail").value.trim();  // <- email defined yahan
  const spassword = document.getElementById("spassword").value.trim();
  console.log(sname, semail, spassword);
createUserWithEmailAndPassword(auth, semail.value, spassword.value)
  .then((userCredential) => {
    // Signed in 
   alert("User created successfully: " + semail);
    // ...
      if (!semail.includes("@")) return alert("Enter valid email");
  if (spassword.length < 6) return alert("Password must be 6+ chars");

    alert("User created successfully");
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert("Error: " + errorMessage);
    // window.location.href = "index2.html";
    // ..
})};


// login

let login = document.getElementById("login-btn");
login.addEventListener("click", singin);


function singin(){
  let lname = document.getElementById("lname")
  let lemail = document.getElementById("lemail")
  let lpassword = document.getElementById("lpassword")
  console.log( lname, lemail, lpassword);

signInWithEmailAndPassword(auth, lemail.value, lpassword.value)
  .then((userCredential) => {
    // Signed in 
    var user = userCredential.user;
    // ...
      if (!email.includes("@")) return alert("Enter valid email");
  if (password.length < 6) return alert("Password must be 6+ chars");

    alert("User created successfully");
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert("Error: " + errorMessage);
    window.location.href = "index.html";
    // ..
})};
