document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.getElementById("toggleButton");

  // 💾 STATE (MUST BE FIRST)
  let musicOn = localStorage.getItem("musicOn") === "true";
  let savedTime = parseFloat(localStorage.getItem("musicTime")) || 0;

  // 🎧 AUDIO
  const bgMusic = new Audio("backgroundmusicmaster-quiz-master-382651.mp3");
  const correctSound = new Audio("correct-472358.mp3");
  const wrongSound = new Audio("buzzer-or-wrong-answer-20582.mp3");

  bgMusic.loop = true;
  bgMusic.volume = 0.4;
  bgMusic.currentTime = isNaN(savedTime) ? 0 : savedTime;

  // 🔥 MASTER AUDIO CHECK
  function canPlayAudio(){
    return musicOn === true;
  }

  // 🔊 MASTER SOUND FUNCTION
  function playSound(sound) {
    if (!canPlayAudio()) return;

    try {
      sound.pause();
      sound.currentTime = 0;
      sound.play().catch(err => console.log("Sound blocked:", err));
    } catch (e) {
      console.log("Sound error:", e);
    }
  }

  // 🌍 MAKE IT GLOBAL FOR QUIZ FILES
  window.playSound = playSound;
  window.correctSound = correctSound;
  window.wrongSound = wrongSound;

  // 💾 SAVE MUSIC POSITION
  setInterval(() => {
    if (!bgMusic.paused) {
      localStorage.setItem("musicTime", bgMusic.currentTime);
    }
  }, 1000);

  // 🎛 TOGGLE BUTTON
  if (toggle) {
    toggle.addEventListener("click", () => {

      musicOn = !musicOn;
      localStorage.setItem("musicOn", musicOn);

      toggle.classList.toggle("active");

      if (musicOn) {
        bgMusic.play().catch(err => console.log("Play error:", err));
      } else {
        bgMusic.pause();

        // 🔥 STOP ALL AUDIO IMMEDIATELY
        correctSound.pause();
        wrongSound.pause();
      }
    });
  }

  // 👆 FIRST USER INTERACTION FIX (Android/WebView)
  document.addEventListener("click", () => {
    if (musicOn && bgMusic.paused) {
      bgMusic.play().catch(() => {});
    }
  }, { once: true });

  // 🔁 AUTO RESUME MUSIC
  if (musicOn) {
    bgMusic.play().catch(err => console.log("Autoplay blocked:", err));
    toggle?.classList.add("active");
  }

});