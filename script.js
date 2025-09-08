const questions = [
  {
    question: "Which is the largest animal in the world?",
    answers: [
      { text: "Shark", correct: false },
      { text: "Blue whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false },
    ],
  },
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
      { text: "Paris", correct: true },
      { text: "Lisbon", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "Who developed the theory of relativity?",
    answers: [
      { text: "Isaac Newton", correct: false },
      { text: "Albert Einstein", correct: true },
      { text: "Galileo Galilei", correct: false },
      { text: "Nikola Tesla", correct: false },
    ],
  },
  {
    question: "Which is the smallest prime number?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
    ],
  },
  {
    question: "Which ocean is the largest?",
    answers: [
      { text: "Indian Ocean", correct: false },
      { text: "Atlantic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Arctic Ocean", correct: false },
    ],
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false },
    ],
  },
  {
    question: "What is the largest continent in the world?",
    answers: [
      { text: "Africa", correct: false },
      { text: "Asia", correct: true },
      { text: "Europe", correct: false },
      { text: "North America", correct: false },
    ],
  },
  {
    question: "Which is the fastest land animal?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Cheetah", correct: true },
      { text: "Horse", correct: false },
      { text: "Tiger", correct: false },
    ],
  },
  {
    question: "Which instrument is used to measure temperature?",
    answers: [
      { text: "Barometer", correct: false },
      { text: "Thermometer", correct: true },
      { text: "Hygrometer", correct: false },
      { text: "Anemometer", correct: false },
    ],
  },
];
let quection = document.getElementById("quection");
const next = document.getElementById("next");
const ask = document.getElementById("ask");
let currentQueationIndex = 0;
let score = 0;
function startQueation() {
  currentQueationIndex = 0;
  score = 0;
  next.innerHTML = "NEXT";
  showQueation();
}

function showQueation() {
  resetanswer();
  let currentQueation = questions[currentQueationIndex];
  let quectionNo = currentQueationIndex + 1;
  quection.innerHTML = quectionNo + "." + currentQueation.question;

  currentQueation.answers.forEach((answe) => {
    const button = document.createElement("button");
    button.innerHTML = answe.text;
    ask.appendChild(button);
    if (answe.correct) {
      button.dataset.correct = answe.correct;
    }
    button.addEventListener("click", selectAnwser);
  });
}

function resetanswer() {
  next.style.display = "none";
  while (ask.firstChild) {
    ask.removeChild(ask.firstChild);
  }
}
function selectAnwser(e) {
  const selectbtn = e.target;
  const iscorect = selectbtn.dataset.correct === "true";
  if (iscorect) {
    selectbtn.classList.add("corectAnwser");
    score ++;
  } else {
    selectbtn.classList.add("NotcorectAnwser");
  }
  Array.from(ask.children).forEach((button) => {
    if (button.dataset.correct === true) {
      selectbtn.classList.add("corectAnwser");
    }
    button.disabled = "true";
  });next.style.display ="block"
}
function handelnext(){
    currentQueationIndex++
    if(currentQueationIndex < questions.length){
        showQueation()

    }else{
        showscore()
    }
}
function showscore(){
    ask.innerHTML = `Your  score is ${score} / ${questions.length}`
    ask.classList.add("score")
}
next.addEventListener("click",()=>{
    if(currentQueationIndex < questions.length){
        handelnext()
    }else{
        startQueation()
    }
})
startQueation();
