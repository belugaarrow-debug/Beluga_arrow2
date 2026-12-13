
import { db } from "./firebase.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const statusRef = ref(db, "status");
const dot = document.querySelector(".status-dot");


onValue(statusRef, (snapshot) => {
    console.log("Firebase status:", snapshot.val());
    
    const status = snapshot.val();

    if (!dot) {
        console.error("Status dot not found!");
        return;
    }

    if (status === "online") {
        dot.style.backgroundColor = "#22c55e";
        dot.style.boxShadow = "0 0 10px #22c55e";
    } else {
        dot.style.backgroundColor = "#888888";
        dot.style.boxShadow = "0 0 10px #888888";
    }
}, (error) => {
    console.error("Firebase read error:", error);
});
const userID = "1370980349521301587";

async function updateDiscordStatus() {

    try {
        const response = await fetch(
            `https://api.lanyard.rest/v1/users/${userID}`
        );

        const result = await response.json();

        if (!result.success) {
            throw new Error("Discord data unavailable");
        }

        const data = result.data;

        // Username
        document.getElementById("discord-name").textContent =
            data.discord_user.display_name;

        // Avatar
        const avatar = data.discord_user.avatar;

        if (avatar) {
            document.getElementById("discord-avatar").src =
                `https://cdn.discordapp.com/avatars/${userID}/${avatar}.png?size=128`;
        }

        // Status
        const status = data.discord_status;

        const statusText = {
            online: "Online",
            idle: "Idle",
            dnd: "Do Not Disturb",
            offline: "Offline"
        };

        const statusColors = {
            online: "#23a55a",
            idle: "#f0b232",
            dnd: "#f23f43",
            offline: "#80848e"
        };

        document.getElementById("discord-status-text").textContent =
            statusText[status] || "Unknown";

         const dot = document.getElementById("discord-dot");

          dot.className = "status-icon " + status;

    } catch (error) {
        console.log("Discord API Error:", error);
        document.getElementById("discord-status-text").textContent =
            "Unavailable";
    }
}

// First update
updateDiscordStatus();

// Update every 15 seconds
setInterval(updateDiscordStatus, 15000);
const audio = document.getElementById("myAudio");
const volumeSlider = document.getElementById("volumeSlider");
const playBtn = document.getElementById("playBtn");

volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;

    const value = Number(volumeSlider.value);

    let color;

    if (value <= 0.5) {
        const t = value * 2;
        color = `rgb(${33 + 137*t}, ${150 - 67*t}, ${255 - 16*t})`;
    } else {
    const t = (value - 0.5) * 2;

    color = `rgb(${170 + 26 * t}, ${83 - 53 * t}, ${239 - 181 * t})`;
}

    volumeSlider.style.setProperty("--thumb-color", color);
});
window.showDomain = function(character) {

    const overlay = document.getElementById("domainOverlay");
    const title = document.getElementById("domainTitle");
    const description = document.getElementById("domainDescription");

    if (character === "gojo") {

        title.innerText = "Unlimited Void";

        description.innerText =
        "Gojo Satoru's Domain Expansion. It overwhelms its target with endless information.";

        title.style.color = "#2196ff";
    }

    else if (character === "sukuna") {

        title.innerText = "Malevolent Shrine";

        description.innerText =
        "Sukuna's Domain Expansion. A unique open-barrier domain.";

        title.style.color = "rgb(196, 30, 58)";
    }

    overlay.style.display = "flex";
};


window.closeDomain = function() {

    document.getElementById("domainOverlay").style.display = "none";

};
window.toggleDomain = function(character) {

    const selected = document.querySelector("." + character);
    const fighters = document.querySelectorAll(".fighter");

    const wasActive = selected.classList.contains("active");

    // Close both characters
    fighters.forEach(function(fighter) {
        fighter.classList.remove("active");
    });

    // Open selected character
    if (!wasActive) {
        selected.classList.add("active");
    }

};