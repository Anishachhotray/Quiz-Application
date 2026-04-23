let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizData[currentQuestion];

    document.getElementById("question").innerText = q.question;
    document.getElementById("progress").innerText = `Question ${currentQuestion + 1} / ${quizData.length}`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.onclick = () => {
            if (option === q.correct) score++;
            nextQuestion();
        };

        optionsDiv.appendChild(div);
    });
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        localStorage.setItem("score", score);
        window.location.href = "result.html";
    }
}

window.onload = loadQuestion;