const scene = document.querySelector(".scene");
const car = document.querySelector(".car");
const typingText = document.querySelector(".typing-text p");
const inpField = document.querySelector(".input-field");
const timeTag = document.querySelector(".time span b");
const mistakeTag = document.querySelector(".mistake span");
const wpmTag = document.querySelector(".wpm span");
const cpmTag = document.querySelector(".cpm span");
const tryAgainBtn = document.querySelector("button");
const message = document.querySelector(".message");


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

  };

// moves the car when typed
function moveCar(total) {
  let progress = charIndex / total;
let maxMove = scene.offsetWidth - car.offsetWidth - 40;   // how far it can go
  car.style.left = (20 + progress * maxMove) + "px";
}

function endGame(won) {
  gameOver = true;
  clearInterval(timer);
  if (won) {
    message.innerText = "You made it! You win!";
  } else {
    message.innerText = "Time's up! You lose.";
  }
}


function initTyping() {
  const characters = typingText.querySelectorAll("span");
  const typedChar = inpField.value.split("")[charIndex];

  if (charIndex < characters.length && timeLeft > 0 && !gameOver) {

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

    let timePassed = maxTime - timeLeft;
    let wpm = Math.round(((charIndex - mistakes) / 5 / timePassed) * 60);

    if (wpm < 0 || !wpm || wpm === Infinity) {
      wpm = 0;
    }

    mistakeTag.innerText = mistakes;
    wpmTag.innerText = wpm;
    cpmTag.innerText = charIndex - mistakes; // cpm does not count mistakes
  } else 
    
    {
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
  car.style.left = "20px";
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
tryAgainBtn.addEventListener("click", resetGame);

