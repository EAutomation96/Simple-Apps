document.addEventListener("DOMContentLoaded", () => {
  //************************** Variables
  const quizContainer = document.querySelector("#quiz-container");
  const questionContainer = document.querySelector("#question-container");
  const questionText = document.querySelector("#question-text");
  const choicesList = document.querySelector("#choices-list");
  const nextBtn = document.querySelector("#next-btn");
  const resultContainer = document.querySelector("#result-container");
  const scoreResult = document.querySelector("#score");
  const resetBtn = document.querySelector("#restart-btn");
  const startBtn = document.querySelector("#start-btn");

  const questions = [
    {
      question: "Capital of India?",
      options: ["Kolkata", "Bengaluru", "Delhi", "Chennai"],
      answer: "Delhi",
    },
    {
      question: "First planet in our solar system?",
      options: ["Mercury", "Saturn", "Earth", "Jupitor"],
      answer: "Mercury",
    },
    {
      question: "Which is the biggest Ocean?",
      options: [
        "Pacific ocean",
        "Atlantic ocean",
        "India Ocean",
        "Arctic ocean",
      ],
      answer: "Pacific ocean",
    },
  ];

  let index = 0;
  let score = 0;


  //************************** Core function

  function renderQuestion(index){
    questionText.innerText = questions[index].question;
    choicesList.innerHTML = `
    <li id="0">${questions[index].options[0]}</li>
    <li id="1">${questions[index].options[1]}</li>
    <li id="2">${questions[index].options[2]}</li>
    <li id="3">${questions[index].options[3]}</li>
    `;
  }

  function startQuiz(){
    renderQuestion(index);
    questionContainer.classList.remove("hidden")
    startBtn.classList.add("hidden")
  }

  function answerSelected(id) {
    const selectedIndex = Number(id);
    const selectedLi = document.querySelectorAll("li");
    if(questions[index].options[selectedIndex] === questions[index].answer){
        score += 1
        selectedLi[id].classList.add("correct")
    }
    else{
        selectedLi[id].classList.add("wrong");
    }
    choicesList.classList.add("disabled-list");
    nextBtn.classList.remove("hidden");
  }

  function nextQuestion() {
    index +=1
    if(index < questions.length){
        nextBtn.classList.add("hidden");
        choicesList.classList.remove("disabled-list");
        renderQuestion(index)
    }
    else{
        quizScore();
    }

  }

  function quizScore(){
    scoreResult.innerText = `${score} out of ${questions.length}`;
    questionContainer.classList.add("hidden");
    nextBtn.classList.add("hidden");
    resetBtn.classList.remove("hidden")
    resultContainer.classList.remove("hidden")
  }

  function resetQuiz() {
    index = 0
    score = 0
    resetBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    startBtn.classList.remove("hidden");
  }

  //************************** Event listeners

  startBtn.addEventListener("click", startQuiz);

  choicesList.addEventListener("click", (e) => {
    if(e.target.tagName === "LI"){
    const id = e.target.getAttribute("id");
    answerSelected(id);}
  })

  nextBtn.addEventListener("click", nextQuestion);

  resetBtn.addEventListener("click", resetQuiz);

})