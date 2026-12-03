// Lab 4: Prompt Quizzer - JavaScript Console Quiz Game
// Student Name: Mayank Tiwari
// Roll Number: 2601730349
// University: KR Mangalam University

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        answer: "color"
    },
    {
        question: "Which JavaScript method converts a string to lowercase letters?",
        answer: "tolowercase"
    },
    {
        question: "What symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        answer: "script"
    }
];

function runQuiz() {
    let score = 0;

    alert("Welcome to Prompt Quizzer, Mayank Tiwari! Answer the following " + quizQuestions.length + " questions.");

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled! Your current score is: " + score + " / " + quizQuestions.length);
            return;
        }

        let cleanedAnswer = userAnswer.toLowerCase().trim();

        if (cleanedAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over!\nYour Final Score: " + score + " out of " + quizQuestions.length);
    console.log("Final Score for Mayank Tiwari (2601730349): " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();
