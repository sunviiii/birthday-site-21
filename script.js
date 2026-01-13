const CORRECT_KEY = "011405";
let attempts = 0;

function checkKey() {
  const input = document.getElementById("keyInput").value;
  const message = document.querySelector(".message");

  if (input === CORRECT_KEY) {

    if (attempts === 0) {
      message.innerText = "woah, that was quick";
    } else if (attempts === 1) {
      message.innerText = "took you long enough";
    } else {
      message.innerText = "welcome babyy 🤍";
    }

    setTimeout(() => {
      document.getElementById("lockScreen").classList.remove("active");
      document.getElementById("birthdayPage").classList.add("active");
      const music = document.getElementById("bgMusic");
music.muted = false;
music.volume = 1;
setTimeout(() => music.play(), 300);
    }, 3000);

    return;
  }

  attempts++;

  if (attempts === 1) {
    message.innerText = "babyy, think well na baby po, its your birthday after all";
  } else if (attempts === 2) {
    message.innerText = "nah nah yar babyy po";
  } else if (attempts === 3) {
    message.innerText = "haha pretty, cmonnn";
  }

  setTimeout(() => {
    message.innerText = "";
  }, 3000);
}