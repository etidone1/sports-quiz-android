// =======================
// DOM ELEMENTS
// =======================
const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("score");
const progressBarFull = document.getElementById("progressBarFull");
const loader = document.getElementById("loader");
const game = document.getElementById("game");
const timerText = document.getElementById("timer");
const toggle = document.getElementById("toggleButton");





// =======================
// AUDIO (GLOBAL SAFE)
// =======================
window.correctSound = new Audio("correct-472358.mp3");
window.wrongSound = new Audio("buzzer-or-wrong-answer-20582.mp3");

// =======================
// MASTER AUDIO CONTROL
// =======================
function canPlayAudio() {
    return localStorage.getItem("musicOn") === "true";
}

function playSound(sound) {
    if (!canPlayAudio()) return;

    try {
        sound.pause();
        sound.currentTime = 0;
        sound.play().catch(() => {});
    } catch (e) {
        console.log("Sound error:", e);
    }
}

// =======================
// GAME VARIABLES
// =======================
let currentQuestion = {};
let acceptingAnswers = false;
let questionLocked = false;

let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let questions = [];

// =======================
// MISSED QUESTIONS
// =======================
let missedQuestions = [];

// =======================
// CONSTANTS
// =======================
const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 10;
const QUESTION_TIME = 15;

// =======================
// TIMER
// =======================
let timer;
let timeLeft = QUESTION_TIME;

function startTimer() {
    clearInterval(timer);
    timeLeft = QUESTION_TIME;
    timerText.innerText = timeLeft;

    document.body.classList.remove("time-warning", "time-up");

    timer = setInterval(() => {
        timeLeft--;
        timerText.innerText = timeLeft;

        if (timeLeft === 5) {
            document.body.classList.add("time-warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timer);

            if (questionLocked) return;
            questionLocked = true;

            acceptingAnswers = false;
            document.body.classList.add("time-up");

            playSound(window.wrongSound);

            setTimeout(() => {
                document.body.classList.remove("time-up");
                getNewQuestion();
            }, 2000);
        }
    }, 1000);
}

// =======================
// START GAME
// =======================
function startGame() {
    if (!questions || questions.length === 0) {
        console.error("No questions found!");
        return;
    }

    questionCounter = 0;
    score = 0;
    missedQuestions = [];
    availableQuestions = [...questions];

    loader.classList.add("hidden");
    game.classList.remove("hidden");

    getNewQuestion();
}

// =======================
// GET NEW QUESTION
// =======================
function getNewQuestion() {
    questionLocked = false;

    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {

        localStorage.setItem("mostRecentScore", score);

        localStorage.setItem(
            "missedQuestions",
            JSON.stringify(missedQuestions)
        );

        // Running inside Android app?
        if (window.Android && typeof Android.showInterstitial === "function") {
            Android.showInterstitial();
        } else {
            // Fallback when running in a browser
            window.location.assign("end.html");
        }

        return;
    }
    questionCounter++;
    progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];

    question.innerText = currentQuestion.question;

    choices.forEach(choice => {
        const number = choice.dataset["number"];
        choice.innerText = currentQuestion["choice" + number];
    });

    availableQuestions.splice(questionIndex, 1);

    acceptingAnswers = true;

    startTimer();
}

// =======================
// ANSWER CLICK
// =======================
choices.forEach(choice => {
    choice.addEventListener("click", e => {
        if (!acceptingAnswers || questionLocked) return;

        acceptingAnswers = false;
        questionLocked = true;

        clearInterval(timer);

        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset["number"];

        const classToApply =
            selectedAnswer == currentQuestion.answer ? "correct" : "incorrect";

        if (classToApply === "correct") {
            incrementScore(CORRECT_BONUS);
            playSound(window.correctSound);
        } else {

              playSound(window.wrongSound);

              missedQuestions.push({

                  question: currentQuestion.question,

                  yourAnswer: currentQuestion["choice" + selectedAnswer],

                  correctAnswer: currentQuestion["choice" + currentQuestion.answer]

              });

          }

        selectedChoice.parentElement.classList.add(classToApply);

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestion();
        }, 2000);
    });
});

// =======================
// SCORE
// =======================
function incrementScore(num) {
    score += num;
    scoreText.innerText = score;
}

// =======================
// INIT GAME
// =======================
document.addEventListener("DOMContentLoaded", () => {
    if (window.questions && window.questions.length > 0) {
        questions = [...window.questions];
        startGame();
    } else {
        console.error("Questions not loaded!");
    }
});