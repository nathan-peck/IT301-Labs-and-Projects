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
// document.documentElement.setAttribute("data-theme", "parchment");
// document.documentElement.setAttribute("data-theme", "pastel");
// document.documentElement.setAttribute("data-theme", "hacker");