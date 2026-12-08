const paragraphs = [
    "Dreams are the beginning of every great achievement. They give us hope, inspire us to work hard, and encourage us to overcome difficulties. A person without dreams has no destination, but a person with dreams always has a reason to move forward.",

    "Knowledge is the greatest wealth a person can possess. Money and material things may disappear, but knowledge stays with us forever. Education helps us understand the world, make better decisions, and create a brighter future."
];

const scene = document.querySelector(".scene");
const car = document.querySelector(".car");
const typingText = document.querySelector(".typing-text p");
const inpField = document.querySelector(".input-field");
const timeTag = document.querySelector(".time span b");
const mistakeTag = document.querySelector(".mistake span");
const wpmTag = document.querySelector(".wpm span");
const cpmTag = document.querySelector(".cpm span");
const startBtn = document.querySelector("#start");
const tryAgainBtn = document.querySelector("#restart");
const message = document.querySelector(".message");


let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0; 
let mistakes = 0;
let gameOver = true;

function randomParagraph() {
  
  let randIndex = Math.floor(Math.random() * paragraphs.length);
  typingText.innerHTML = "";

  paragraphs[randIndex].split("").forEach(function (letter) {
    typingText.innerHTML += "<span>" + letter + "</span>";
  });

   typingText.querySelectorAll("span")[0].classList.add("active");

  };

// moves the car when typed
function moveCar(total) {
  let progress = charIndex / total;
  let maxMove = scene.offsetWidth - car.offsetWidth - 40;   // how far it can go
  car.style.left = (20 + progress * maxMove) + "px";
}

//start the game and restart
function startGame() {
  clearInterval(timer);
  randomParagraph();

  inpField.value = "";
  inpField.disabled = false;
  inpField.focus();

  timeLeft = maxTime;
  charIndex = 0;
  mistakes = 0;
  gameOver = false;

  timeTag.innerText = timeLeft + " sec";
  mistakeTag.innerText = mistakes;
  wpmTag.innerText = 0;
  cpmTag.innerText = 0;
  message.innerText = "";
  car.style.left = "20px";

  timer = setInterval(initTimer, 1000);
}


function endGame(won) {
  gameOver = true;
  clearInterval(timer);
   inpField.disabled = true;

  if (won) {
    message.innerText = "You made it! You win!";
  } else {
    message.innerText = "Time's up! You lose.";
  }
}


function initTyping() {
  if (gameOver) return;   // do nothing if game is not running

  const characters = typingText.querySelectorAll("span");
  const typedChar = inpField.value.split("")[charIndex];

    
    
    if (typedChar == null) {
      // user pressed Backspace
      if (charIndex > 0) {
        charIndex--;
        // if the letter was wrong, take one mistake away
        if (characters[charIndex].classList.contains("incorrect"))
           {
            mistakes--;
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
      charIndex++
    }

    // move the blinking cursor to the next letter
    characters.forEach(function (span) {
      span.classList.remove("active");
    });
    if  (charIndex < characters.length) {
      characters[charIndex].classList.add("active");
    }

    moveCar(characters.length);

//this is the speed cart here
    let timePassed = maxTime - timeLeft;
    let wpm = Math.round(((charIndex - mistakes) / 5 / timePassed) * 60);

    if (wpm < 0 || !wpm || wpm === Infinity) {
      wpm = 0;
    }

    mistakeTag.innerText = mistakes;
    wpmTag.innerText = wpm;
    cpmTag.innerText = charIndex - mistakes; // cpm does not count mistakes
  
//if whole paragraph is done
    if (charIndex === characters.length) {
      endGame(true);
    }
  }

function initTimer(){
  if (timeLeft > 0) {
    timeLeft--;
    timeTag.innerText = timeLeft + " sec";

    if (timeLeft === 0) {
    endGame(false);
  }
}
}

//it will send typing to the hidden input
document.addEventListener("keydown", function () {
  inpField.focus();
});

// click the paragraph to focus the typing box
typingText.addEventListener("click", function () {
  inpField.focus();
});

randomParagraph();
inpField.addEventListener("input", initTyping);
startBtn.addEventListener("click", startGame);
tryAgainBtn.addEventListener("click", startGame);