let compnum = 1 + Math.floor(Math.random() * 100); // random number from 1 to 100
let lives = 0;
let guesses = [];
const previousg = document.querySelector(".guesses");
const hint = document.querySelector(".hint");
const mess = document.querySelector(".hide");
const submit = document.querySelector(".accept");
const reset = document.querySelector(".reset");
function resetgame() {
    compnum = 1 + Math.floor(Math.random() * 100);
    lives = 0;
    guesses = [];
    document.getElementById("user-num").value = '';
    previousg.textContent = "Previous guesses:";
    hint.textContent = "";
    mess.style.display = "none";
}
function wingame() {
    mess.style.display = "block";
    mess.textContent = " You guessed it right!! Click on reset to play again.";
}
function endgame() {
    mess.style.display = "block";
    mess.textContent = " Oops! You ran out of lives. Click on reset to play again.";
}
submit.addEventListener("click", () => {
    const usernum = Number(document.getElementById("user-num").value);
    lives++;
    guesses.push(usernum);
    if (lives <= 7) {
        previousg.textContent = "Previous guesses: " + guesses.join(", ");
        if (usernum === compnum) {
            wingame();
            submit.disabled = true;
        } else if (usernum < compnum) {
            hint.textContent = "Your guess is less than the number";
        } else {
            hint.textContent = "Your guess is greater than the number";
        }
    }
    if (lives === 7 && usernum !== compnum) {
        endgame();
        submit.disabled = true;
    }
    document.getElementById("user-num").value = "";
});
reset.addEventListener("click", () => {
    submit.disabled = false;
    resetgame();
});
