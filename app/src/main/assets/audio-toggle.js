document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("toggleButton");

    if (!toggle) return;

    let musicOn = localStorage.getItem("musicOn") === "true";

    const updateUI = () => {
        toggle.classList.toggle("active", musicOn);
    };

    updateUI();

    toggle.addEventListener("click", () => {

        musicOn = !musicOn;
        localStorage.setItem("musicOn", musicOn);

        updateUI();

        if (window.Android) {
            if (musicOn) {
                Android.resumeMusic();
            } else {
                Android.pauseMusic();
            }
        }

    });

});