const highScoresList = document.getElementById("highScoresList");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

highScoresList.innerHTML = highScores
.map((score, index) => {
    if(index === 0){
        return `<li class="high-score">🏆 ${score.name} - ${score.score}</li>`;
    }
    return `<li class="high-score">No. ${index + 1} ${score.name} - ${score.score}</li>`;
})
.join("");

function clearScores(){
localStorage.removeItem("highScores");
location.reload();
}