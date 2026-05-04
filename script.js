let questions = [
    {q: "Capital of India?", options: ["Delhi","Mumbai","Chennai","Kolkata"], answer: 0},
    {q: "2 + 2?", options: ["3","4","5","6"], answer: 1},
    {q: "HTML stands for?", options: ["Hyper Text Markup Language","High Text","Hyper Tool","None"], answer: 0},
    {q: "CSS is used for?", options: ["Logic","Styling","Database","Server"], answer: 1},
    {q: "JS stands for?", options: ["Java","JavaScript","JScript","None"], answer: 1},
    {q: "5 * 3?", options: ["15","10","20","8"], answer: 0},
    {q: "Sun rises in?", options: ["West","East","North","South"], answer: 1},
    {q: "Water formula?", options: ["H2O","CO2","O2","NaCl"], answer: 0},
    {q: "Largest planet?", options: ["Earth","Mars","Jupiter","Venus"], answer: 2},
    {q: "Fastest animal?", options: ["Lion","Tiger","Cheetah","Dog"], answer: 2}
];

let current = 0;
let score = 0;
let time = 10;
let timer;

function loadQuestion() {

    if (current >= questions.length) {

        let result = "";

        if (score >= 5) {
            result = "🎉 YOU WIN!";
            document.body.style.background = "lightgreen";
        } else {
            result = "😢 YOU LOSE!";
            document.body.style.background = "lightcoral";
        }

        document.body.innerHTML = `
            <h1>${result}</h1>
            <h2>Your Score: ${score}/10</h2>
            <button onclick="location.reload()">Play Again</button>
        `;

        return;
    }

    document.getElementById("question").innerText = questions[current].q;

    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).innerText =
            questions[current].options[i];
    }

    startTimer();
}

function startTimer() {
    clearInterval(timer);
    time = 10;

    timer = setInterval(() => {
        document.getElementById("timer").innerText = "Time: " + time;
        time--;

        if (time < 0) {
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(i) {
    if (i === questions[current].answer) {
        score++;
    }
    nextQuestion();
}

function nextQuestion() {
    current++;
    loadQuestion();
}

loadQuestion();