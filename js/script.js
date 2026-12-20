const welcomePage = document.getElementById("welcome");
const instructionsPage = document.getElementById("instructions");
const startButton = document.getElementById("start-btn");
const quizPage = document.getElementById("quiz");
const continueButton = document.getElementById("continue-btn");
const resultPage = document.getElementById("result");
const nextButton = document.getElementById("next-btn");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const previousButton = document.getElementById("previous-btn");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const restartButton = document.getElementById("restart-btn");
const usernameInput = document.getElementById("username");
let userName = "";


let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;

let userAnswers = Array(questions.length).fill(null);

let timeLeft = 10;
let timerInterval = null;
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");




startButton.addEventListener("click" ,function(){
    welcomePage.style.display = "none";
    instructionsPage.style.display = "flex";
});

continueButton.addEventListener("click", function(){
    userName = usernameInput.value.trim();
    if(userName === ""){
        alert("Please enter your name!");
        return;
    }
    instructionsPage.style.display = "none";
    quizPage.style.display = "flex";

    loadQuestion();
});


function startTimer(){
    clearInterval(timerInterval);

    timeLeft = 10;
    timerElement.textContent = timeLeft;

    progressBar.style.width = "100%";

    timerInterval = setInterval(function(){
        timeLeft--;

        timerElement.textContent = timeLeft;

        progressBar.style.width = (timeLeft / 15)*100 + "%";

        if(timeLeft === 0){
            clearInterval(timerInterval);

            if(currentQuestionIndex < questions.length-1){
                currentQuestionIndex++;
                loadQuestion();
            }else{
                nextButton.disabled = false;
                nextButton.click();
            }
        }
    },1000);
}

function loadQuestion(){

    selectedAnswer = userAnswers[currentQuestionIndex];
    nextButton.disabled = selectedAnswer===null;
    previousButton.disabled = currentQuestionIndex === 0;

    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(function(option, index){
        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        if(index === selectedAnswer){
            button.classList.add("Selected");
        }

        optionsContainer.appendChild(button);

        button.addEventListener("click", function(){
            optionsContainer.querySelectorAll(".option").forEach(function(btn){
                btn.classList.remove("selected");
            });
            button.classList.add("selected");

            selectedAnswer=index;
            userAnswers[currentQuestionIndex] = index;
            nextButton.disabled = false;

        });
    });

    startTimer();
};



nextButton.addEventListener("click", function(){

    if(currentQuestionIndex < questions.length-1){
         currentQuestionIndex++;
    loadQuestion();
    }
    else{
        score = userAnswers.filter((answer, index)=>{
            return answer === questions[index].answer;
        }).length;

        quizPage.style.display="none";
        resultPage.style.display="flex";

        finalScore.textContent = `${score}/${questions.length}`;

        if(score === questions.length){
            resultMessage.textContent =`Excellent ${userName}! Perfect Score!`;
        }else if(score >= 7){
            resultMessage.textContent =  `Great Job ${userName}! Keep it up!`;
        }else if(score >=4){
            resultMessage.textContent = `Good try ${userName}! You can do better.`;
        }else{
            resultMessage.textContent = `Keep practicing ${userName}! You will improve!`;

        }
    } 
});

previousButton.addEventListener("click", function(){
    if(currentQuestionIndex > 0){
        currentQuestionIndex--;
        loadQuestion();
    }
});

restartButton.addEventListener("click", function(){

    clearInterval(timerInterval);
    currentQuestionIndex = 0;
    selectedAnswer = null;
    score = 0;
    
    userName = "";
    usernameInput.value="";
    
    userAnswers = Array(questions.length).fill(null);

    resultPage.style.display="none";
    welcomePage.style.display="flex";

    loadQuestion();
});