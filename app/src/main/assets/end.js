


window.onerror = function(message, source, line) {
    alert("JS Error:\n" + message + "\nLine: " + line);
};

    // ALL your existing end.js code goes here
// === Score Elements ===
const username = document.getElementById("username");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const finalScore = document.getElementById("finalScore");

const mostRecentScore = Number(localStorage.getItem("mostRecentScore")) || 0;
finalScore.innerText =  `${mostRecentScore} Points`;

const correct = mostRecentScore / 10;
const missed = 10 - correct;

document.getElementById("correctText").innerText =
    `✅ Correct Answers: ${correct}/10`;

document.getElementById("missedText").innerText =
    `❌ Missed Questions: ${missed}`;

username.addEventListener("keyup", () => {
    saveScoreBtn.disabled = !username.value.trim();
});

// === Save High Score ===
function saveHighScore(e) {
    e.preventDefault();
    const name = username.value.trim();
    if (!name) return;

    const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
    highScores.push({ score: parseInt(mostRecentScore), name });
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(10);
    localStorage.setItem("highScores", JSON.stringify(highScores));

    window.location.assign("index.html");
}



const shareText = `VERSION 2 TEST`;
const gameURL = "";


    function shareGame() {
        const fullText = shareText + " " + gameURL;

        if (window.Android) {
            Android.share(fullText); // 🔥 calls Kotlin
        } else {
            alert("Sharing not supported");
        }
    }

const popup = document.getElementById("reviewPopup");

const reviewBtn = document.getElementById("reviewBtn");

const cancelBtn = document.getElementById("cancelReview");

const watchBtn = document.getElementById("watchReview");

reviewBtn.onclick = function () {

    popup.style.display = "flex";

};

cancelBtn.onclick = function () {

    popup.style.display = "none";

};

watchBtn.onclick = function () {

    popup.style.display = "none";

    if (window.Android) {

        Android.showRewardedAd();

    } else {

        window.location.href = "review.html";

    }

};
