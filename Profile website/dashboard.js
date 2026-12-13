
import { auth, db } from "./firebase.js";
const ADMIN_UID = "9BWZz1QRFJgnR31P3iPB0IVMeDD2";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    ref,
    set
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const onlineBtn = document.getElementById("onlineBtn");
const offlineBtn = document.getElementById("offlineBtn");

const statusRef = ref(db, "status");

// Check login


onAuthStateChanged(auth, (user) => {
    if (!user || user.uid !== ADMIN_UID) {
        window.location.href = "admin.html";
        return;
    }

    document.body.style.display = "block";
});



// Set Offline
offlineBtn.addEventListener("click", async () => {
    try {
        await set(statusRef, "offline");
        alert("Status changed to Offline!");
    } catch (error) {
        alert("Error: " + error.message);
    }
});
