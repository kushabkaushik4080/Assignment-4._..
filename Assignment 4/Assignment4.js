const quizQuestions = [
    { question: "Which language defines the structure of a web page?", answer: "HTML" },
    { question: "Which language styles a web page?", answer: "CSS" },
    { question: "Which language adds interactivity to a web page?", answer: "JavaScript" },
    { question: "Which JavaScript function displays a pop-up message? (Name only)", answer: "alert" },
    { question: "Which JavaScript function asks the user to type an answer? (Name only)", answer: "prompt" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const currentQuestion = quizQuestions[i];
        const response = prompt(`Question ${i + 1} of ${quizQuestions.length}\n${currentQuestion.question}`);
        const userAnswer = (response ?? "").toLowerCase().trim();
        const correctAnswer = currentQuestion.answer.toLowerCase().trim();

        if (userAnswer === correctAnswer) {
            score += 1;
            alert("Correct!");
        } else {
            alert(`Incorrect. The correct answer is ${currentQuestion.answer}.`);
        }
    }

    alert(`Quiz complete! Final score: ${score} out of ${quizQuestions.length}.`);
}

runQuiz();