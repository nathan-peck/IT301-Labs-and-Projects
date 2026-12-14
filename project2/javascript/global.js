// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCgSCCzjayXefQe2ZX_rUHJc-uJqVMlhpo",
    authDomain: "it-301-project-2.firebaseapp.com",
    projectId: "it-301-project-2",
    storageBucket: "it-301-project-2.firebasestorage.app",
    messagingSenderId: "802607082856",
    appId: "1:802607082856:web:2750c049ff548c4c9afadd"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Connect to Firestore
const db = firebase.firestore();

// For User Login
const auth = firebase.auth();


//Theme Change, add functionality and more colors

const themeBtn = document.getElementById("theme-button");
const themeMenu = document.getElementById("theme-menu");

themeBtn.addEventListener("click", (event) => {
  event.stopPropagation(); 
  themeMenu.classList.toggle("show");
});

// Closes the menu when clicking anywhere outside the button
window.addEventListener("click", () => {
  if (themeMenu.classList.contains("show")) {
    themeMenu.classList.remove("show");
  }
});

// Helper function to update the page and save to localStorage
function setTheme(themeName) {
  if (themeName === "default") {
    // Removes data-theme so the browser falls back to my base :root variables
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("theme");
  } else {
    document.documentElement.setAttribute("data-theme", themeName);
    localStorage.setItem("theme", themeName);
  }
}

document.getElementById("default-theme").addEventListener("click", () => {
  setTheme("default");
});

document.getElementById("parchment-theme").addEventListener("click", () => {
  setTheme("parchment");
});

document.getElementById("pastel-theme").addEventListener("click", () => {
  setTheme("pastel");
});

document.getElementById("hacker-theme").addEventListener("click", () => {
  setTheme("hacker");
});

// document.documentElement.setAttribute("data-theme", "parchment");
// document.documentElement.setAttribute("data-theme", "pastel");
// document.documentElement.setAttribute("data-theme", "hacker");