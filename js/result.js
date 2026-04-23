window.onload = () => {
    const score = localStorage.getItem("score");
    document.getElementById("result").innerText = `Your Score: ${score}`;
};

function restartQuiz() {
    window.location.href = "quiz.html";
}