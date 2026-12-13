function continuePage() {
    window.location.href = "home.html";
}
let lastActive = Date.now();

volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;

    const value = Number(volumeSlider.value);

    let color;

    if (value <= 0.5) {
        const t = value * 2;

        color = `rgb(${33 + 137 * t}, ${150 - 67 * t}, ${255 - 16 * t})`;
    } else {
        const t = (value - 0.5) * 2;

        color = `rgb(170, ${83 - 83 * t}, ${239 - 239 * t})`;
    }

    volumeSlider.style.setProperty("--thumb-color", color);
});
