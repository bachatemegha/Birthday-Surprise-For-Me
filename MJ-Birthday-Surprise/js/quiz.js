
/* =================================
   MJ BIRTHDAY - FRIENDSHIP QUIZ
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const questions = [
        {
            question: "What makes our friendship special? 💗",
            options: [
                "Our crazy conversations",
                "Our endless laughter",
                "Our unforgettable memories",
                "All of these ❤️"
            ],
            answer: 3
        },
        {
            question: "What is the best thing about our friendship?",
            options: [
                "Trust",
                "Understanding",
                "Fun and craziness",
                "Everything together 💕"
            ],
            answer: 3
        },
        {
            question: "What should we never run out of?",
            options: [
                "Memories",
                "Laughter",
                "Conversations",
                "All of these 🥰"
            ],
            answer: 3
        },
        {
            question: "What do I wish for you on your birthday? 🎂",
            options: [
                "Lots of happiness",
                "Success in everything",
                "A lifetime of smiles",
                "All of these ❤️"
            ],
            answer: 3
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("quizOptions");
    const feedbackElement = document.getElementById("quizFeedback");
    const nextButton = document.getElementById("nextQuestionButton");
    const resultElement = document.getElementById("quizResult");

    // Stop if quiz elements are not present
    if (
        !questionElement ||
        !optionsElement ||
        !feedbackElement ||
        !nextButton ||
        !resultElement
    ) {
        return;
    }

    // Display question
    function showQuestion() {

        answered = false;

        const question = questions[currentQuestion];

        questionElement.textContent =
            `Question ${currentQuestion + 1}: ${question.question}`;

        optionsElement.innerHTML = "";
        feedbackElement.textContent = "";
        nextButton.hidden = true;

        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.classList.add("quiz-option");
            button.textContent = option;

            button.addEventListener("click", function () {
                checkAnswer(index, button);
            });

            optionsElement.appendChild(button);

        });

    }

    // Check selected answer
    function checkAnswer(selectedIndex, selectedButton) {

        if (answered) {
            return;
        }

        answered = true;

        const correctAnswer = questions[currentQuestion].answer;
        const allOptions = optionsElement.querySelectorAll(".quiz-option");

        allOptions.forEach(function (button) {
            button.disabled = true;
        });

        if (selectedIndex === correctAnswer) {

            score++;

            selectedButton.classList.add("correct");

            feedbackElement.textContent =
                "Correct answer! You know our friendship so well! ❤️";

        } else {

            selectedButton.classList.add("wrong");

            allOptions[correctAnswer].classList.add("correct");

            feedbackElement.textContent =
                "Oops! No worries, every memory is special! 💗";

        }

        nextButton.hidden = false;

        if (currentQuestion === questions.length - 1) {
            nextButton.textContent = "See My Result 🎉";
        } else {
            nextButton.textContent = "Next Question →";
        }

    }

    // Move to next question
    nextButton.addEventListener("click", function () {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            showResult();

        }

    });

    // Show final score
    function showResult() {

        questionElement.hidden = true;
        optionsElement.hidden = true;
        feedbackElement.hidden = true;
        nextButton.hidden = true;

        resultElement.hidden = false;

        let message = "";

        if (score === 4) {
            message = "Perfect! You know our friendship by heart! 🥹❤️";
        } else if (score >= 2) {
            message = "Amazing! Our memories are unforgettable! 💕";
        } else {
            message = "Looks like we need to create more memories together! 😄";
        }

        resultElement.textContent =
            `Your Score: ${score}/${questions.length} — ${message}`;

    }

    // Start quiz
    showQuestion();

});
