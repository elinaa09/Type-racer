const scene = document.querySelector(".scene");
const typingText = document.querySelector(".typing-text p");
const inpField = document.querySelector(".input-field");
const timeTag = document.querySelector(".time span b");
const mistakeTag = document.querySelector(".mistake span");
const wpmTag = document.querySelector(".wpm span");
const cpmTag = document.querySelector(".cpm span");
const tryAgainBtn = document.querySelector("button");
const message = document.querySelector(".message");

const TRACK_LENGTH = 3000; // how far the background moves in total (px)

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;

function randomParagraph() {
  
  let randIndex = Math.floor(Math.random() * paragraphs.length);
  typingText.innerHTML = "";

  paragraphs[randIndex].split("").forEach(function (letter) {
    typingText.innerHTML += "<span>" + letter + "</span>";
  });

   typingText.querySelectorAll("span")[0].classList.add("active");

   document.addEventListener("keydown", function () {
     inpField.focus();
  });
  typingText.addEventListener("click", function () {
    inpField.focus();
  });
}

function initTyping() {
  const characters = typingText.querySelectorAll("span");
  const typedchar = inpField.value.split("")[charIndex];

  if (charIndex < characters.length - 1 && timeLeft > 0) {


    // this starts timer on first key press
    if (!isTyping) {
      timer = setInterval(initTimer, 1000);
      isTyping = true;
    }

     if (typedChar == null) {
      // user pressed Backspace
      if (charIndex > 0) {
        charIndex--;
        // if the letter was wrong, take one mistake away
        if (characters[charIndex].classList.contains("incorrect")) {
          mistakes--;
        }

        

function newSentence() {
  var number = Math.floor(Math.random() * sentences.length);
  currentSentence = sentences[number];
  sentenceBox.textContent = currentSentence;
}

characters[charIndex].classList.remove("correct", "incorrect");
      }
    } else {
      // check if the typed letter matches
      if (characters[charIndex].innerText == typedChar) {
        characters[charIndex].classList.add("correct");
      } else {
        mistakes++;
        characters[charIndex].classList.add("incorrect");
      }
      charIndex++;
    }

    let timePassed = maxTime - timeLeft;
    let wpm = Math.round(((charIndex - mistakes) / 5 / timePassed) * 60);

    if (wpm < 0 || !wpm || wpm === Infinity) {
      wpm = 0;
    }

    mistakeTag.innerText = mistakes;
    wpmTag.innerText = wpm;
    cpmTag.innerText = charIndex - mistakes; // cpm does not count mistakes
  } else {
    // finished or time is over
    inpField.value = "";
    clearInterval(timer);
  }
}

function initTimer(){
  if (timeLeft > 0) {
    timeLeft--;
    timeTag.innerText = timeLeft;
  } else {
    clearInterval(timer);
  }
}

function resetGame() {
  randomParagraph();
  inpField.value = "";
  clearInterval(timer);

  timeLeft = maxTime;
  charIndex = 0;
  mistakes = 0;
  isTyping = false;

  timeTag.innerText = timeLeft;
  mistakeTag.innerText = 0;
  wpmTag.innerText = 0;
  cpmTag.innerText = 0;
  message.innerText = "";
  scene.style.backgroundPositionX = "0px";
  inpField.focus();
}

randomParagraph();
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);

