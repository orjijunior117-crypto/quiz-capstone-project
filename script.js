const questions = [
    {
        question:"what country has the largest number of internet users?",
        options:["china","Nigeria","Brazil","USA"],
        answer:0
    },
    
     {
        question:"what is the largest continent?",
        options:["Africa","Asia","Europe","Australia"],
        answer:1
    },

     {
        question:"what is the world's most populated city?",
        options:["Delhi","shanghai","Tokyo","indian"],
        answer:2
    },

     {
        question:"what is the largest desert in the world?",
        options:["sahara Desert","Gobi Desert","Arabian Desert","Antarctic Desert"],
        answer:3
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionText = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const optionsBox = document.querySelector(".options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");
const quizBox = document.getElementById("quiz");

function loadQuestion(){
    selectedAnswer = null;

    const q = questions[currentQuestion];

    questionNumber.textContent = "question"+ (currentQuestion + 1)+ "of" + questions.length;

    questionText.textContent = q.question;

    optionsBox.innerHTML = "";

    for (let i =0; i< q.options.length; i++) {
        const button = document.createElement("button");
        button.classList.add("option");
        button.textContent= q.options[i];

        button.onclick= function () {
            checkAnswer(i);
        };
        optionsBox.appendChild(button);
    }
    nextBtn.disabled = true;
}

function checkAnswer(index){
    const correctAnswer = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    for(let i =0;i <buttons.length;i++){
        buttons[i].disabled = true;

        if(i===correctAnswer){
            buttons[i].style.backgroundColor ="green";
            buttons[i].style.color = "white";
        }

        if(i===index&& i!== correctAnswer){
            buttons[i].style.backgroundColor = "red";
            buttons[i].style.color = "white";
      }
    }

    if(index===correctAnswer){
        score++;
    }

    nextBtn.disabled = false;
}

nextBtn.onclick = function (){
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    }else{
        showResult();
 }
};

function showResult(){
    quizBox.style.display = "none";
    resultBox.classList.remove("hide");
    scoreText.textContent=score + "/" +
questions.length;
}

let timeLeft = 10; // seconds
let timer = document.getElementById("timer");

let countdown = setInterval(function () {
    timeLeft--;
    timer.textContent = "Time:  " + timeLeft;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        alert("Time is up!");
        endQuiz(); // function to finish quiz
    }
}, 
   1000);

   function startTimer() {
    timeLeft = 10;
    countdown = setInterval(updateTimer, 1000);
   }

   function updateTimer() {
    timeLeft--;
    timer.textContent = "Time: " + timeLeft;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        nextQuestion(); //move to next question
    }
   }

function endQuiz() {
    // Disable answers or show score
    alert("Quiz ended!");
}

loadQuestion();
