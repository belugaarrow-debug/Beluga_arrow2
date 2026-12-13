
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBRxTYGEdKn_Sylr9Vize-P64xEBkeZQnA",
    authDomain: "beluga-arrow-profile.firebaseapp.com",
    databaseURL: "https://beluga-arrow-profile-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "beluga-arrow-profile",
    storageBucket: "beluga-arrow-profile.firebasestorage.app",
    messagingSenderId: "651482963840",
    appId: "1:651482963840:web:6945dd2593b5c870462b65"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
