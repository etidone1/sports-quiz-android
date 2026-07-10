const reviewList = document.getElementById("reviewList");

const missed =
    JSON.parse(localStorage.getItem("missedQuestions")) || [];

// =======================
// SCORE SUMMARY
// =======================

const score = Number(localStorage.getItem("mostRecentScore")) || 0;

const correct = score / 10;

document.getElementById("reviewSummary").innerHTML =
    `🏆 ${correct}/10 Correct`;

// =======================
// REVIEW CONTENT
// =======================

if (missed.length === 0) {

    reviewList.innerHTML = `
        <h2>🎉 Perfect Game!</h2>
        <p>No mistakes to review.</p>
    `;

}
else {

    missed.forEach((q, index) => {

        reviewList.innerHTML += `

            <div class="review-card">

                <h3>Question ${index + 1}</h3>

                <p><strong>Question:</strong></p>

                <p>${q.question}</p>

                <br>

                <p style="color:red">
                    ❌ ${q.yourAnswer}
                </p>

                <p style="color:green">
                    ✅ ${q.correctAnswer}
                </p>

            </div>

        `;

    });

}