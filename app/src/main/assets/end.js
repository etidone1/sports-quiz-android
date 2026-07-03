// === Score Elements ===
const username = document.getElementById("username");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const finalScore = document.getElementById("finalScore");

const mostRecentScore = localStorage.getItem("mostRecentScore") || 0;
finalScore.innerText = mostRecentScore;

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

// === Share Modal ===
//const shareBtn = document.getElementById("shareBtn");
//const shareModal = document.getElementById("shareModal");
//const closeModal = document.getElementById("closeModal");

const shareText = `🔥 I just scored ${mostRecentScore} in this Sports Quiz! Can you beat me?`;
const gameURL = "";


    function shareGame() {
        const fullText = shareText + " " + gameURL;

        if (window.Android) {
            Android.share(fullText); // 🔥 calls Kotlin
        } else {
            alert("Sharing not supported");
        }
    }

// Open modal
//shareBtn.onclick = () => { shareModal.style.display = "flex"; };

// Close modal
//closeModal.onclick = () => { shareModal.style.display = "none"; };

// Click outside modal content to close
//shareModal.onclick = (e) => { if(e.target === shareModal) shareModal.style.display = "none"; };

// Social buttons
//document.getElementById("wa").onclick = () => { window.open(`https:wa.me/?text=${encodeURIComponent(shareText + " " + gameURL)}`, "_blank"); };
//document.getElementById("fb").onclick = () => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${gameURL}`, "_blank"); };
//document.getElementById("tw").onclick = () => { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(gameURL)}`, "_blank"); };
//document.getElementById("ln").onclick = () => { window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(gameURL)}`, "_blank"); };
//document.getElementById("cp").onclick = () => { navigator.clipboard.writeText(gameURL); alert("Link copied!"); };
