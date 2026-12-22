// CHRISTMAS SURPRISE WEBSITE

// QUIZ QUESTIONS

const questions = [
    {
        question: "Em que ano fomos ver Harry Styles? 🎤",
        answers: [
            "2022",
            "2023",
            "2024"
        ],
        correct: 1
    },
    {
        question: "Dos seguintes Mares, qual nunca mergulhamos? 🌊",
        answers: [
            "Mar Mediterrâneo",
            "Oceano Pacífico",
            "Oceano Atlântico"
        ],
        correct: 1
    },
    {
        question: "Qual destes artistas chegou ao 1º lugar da Billboard Hot 100? 🎶",
        answers: [
            "Ne Yo",
            "Dua Lipa",
            "Hozier"
        ],
        correct: 0
    },
    {
        question: "Quantos concertos vamos ver para o ano? 🎵",
        answers: [
            "1",
            "2",
            "3"
        ],
        correct: 2
    }
];

// VARIABLES

let currentQuestion = 0;
let countdownInterval = null;
let nextQuestionTimeout = null;

// ELEMENTS

const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("start-btn");
const giftBtn = document.getElementById("gift-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");
const countdownElement = document.getElementById("countdown");

// SHOW SCREEN

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

}

// START QUIZ

startBtn.addEventListener("click", () => {

    currentQuestion = 0;

    showScreen("quiz-screen");

    loadQuestion();

});

// LOAD QUESTION

function loadQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = current.question;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answersContainer.innerHTML = "";

    feedback.textContent = "";

    current.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.classList.add("answer-btn");

        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersContainer.appendChild(button);

    });

}

// CHECK ANSWER

function checkAnswer(selectedIndex, selectedButton) {

    const current = questions[currentQuestion];

    // Last question accepts every answer
    const isCorrect =
        current.correct === -1 ||
        selectedIndex === current.correct;

    if (isCorrect) {

        selectedButton.classList.add("correct");

        feedback.textContent =
            "Correto! Já tens alguma ideia do que será?";

        // Prevent multiple clicks
        document.querySelectorAll(".answer-btn").forEach(button => {
            button.disabled = true;
        });

        nextQuestionTimeout = setTimeout(() => {

            nextQuestionTimeout = null;

            currentQuestion++;

            if (currentQuestion < questions.length) {

                loadQuestion();

            } else {

                progress.style.width = "100%";

                startCountdown();

            }

        }, 1200);

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent =
            "Não era assim tão complicado.... Tenta outra vez! Agora é 50/50!";

        selectedButton.disabled = true;

    }

}

// COUNTDOWN

function startCountdown() {

    showScreen("countdown-screen");

    let count = 15;

    countdownElement.textContent = count;

    countdownInterval = setInterval(() => {

        count--;

        if (count > 0) {

            countdownElement.textContent = count;

        } else {

            clearInterval(countdownInterval);
            countdownInterval = null;

            showScreen("surprise-screen");

        }

    }, 1000);

}

// OPEN GIFT

giftBtn.addEventListener("click", () => {

    showScreen("ticket-screen");

});

// RESTART EXPERIENCE

restartBtn.addEventListener("click", () => {

    clearInterval(countdownInterval);
    clearTimeout(nextQuestionTimeout);

    countdownInterval = null;
    nextQuestionTimeout = null;

    currentQuestion = 0;

    showScreen("welcome-screen");

});

// CREATE FALLING SNOW

function createSnow() {

    const snowContainer =
        document.getElementById("snow-container");

    for (let i = 0; i < 45; i++) {

        const snowflake = document.createElement("div");

        snowflake.classList.add("snowflake");

        snowflake.textContent = "❄";

        // Random horizontal position
        snowflake.style.left =
            Math.random() * 100 + "%";

        // Random size
        snowflake.style.fontSize =
            (Math.random() * 15 + 10) + "px";

        // Random falling speed
        snowflake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        // Start at different positions
        snowflake.style.animationDelay =
            -(Math.random() * 10) + "s";

        snowflake.style.opacity =
            Math.random() * 0.7 + 0.3;

        snowContainer.appendChild(snowflake);

    }

}

// START SNOW

createSnow();