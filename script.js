const questions = [
    {
        question:"who is president of Nigeria?",
        options:["Tinubu","orji","ibim","mrs hope"],
        answer:0
    },
    
     {
        question:"who is the CEO of apple?",
        options:["ibim","tim cook","orji","mrs hope"],
        answer:1
    },

     {
        question:"how much does an AMG cost?",
        options:["10million","20million","80-600million","6million"],
        answer:2
    },

     {
        question:"who is the CEO of Telsa?",
        options:["mark zurgerbeg","orji","ibim","Elon musk"],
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

loadQuestion();
