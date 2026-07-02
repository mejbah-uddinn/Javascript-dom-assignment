const guessValue = document.querySelector("#guessInput");
const checkBtn = document.querySelector("#check");
const restartBtn = document.querySelector("#restart") ;
const showMessage = document.querySelector("#message") ;
const showAttempts = document.querySelector("#attempts") ;

let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0 ;

checkBtn.addEventListener("click" , () => {
    const userGuess = Number(guessValue.value);
    if (userGuess < 1 || userGuess > 100){
        showMessage.textContent = "Enter a number between 1 and 100";
        return;
    }

    attempts++;
    showAttempts.textContent = `Attempts : ${attempts}`;

    if (userGuess === randomNumber){
        showMessage.textContent = `Correct! The number was ${randomNumber}`;
        showMessage.style.color = "green";
        checkBtn.disabled = true;
    }

    else if ( userGuess < randomNumber ){
        showMessage.textContent = "Too Low!";
        showMessage.style.color = "blue";
    }

    else {
        showMessage.textContent = "Too High!!";
        showMessage.style.color = "red";
    }

    guessValue.value = "";

});

restartBtn.addEventListener("click" , ()=> {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    showAttempts.textContent = "Attemps : 0";
    showMessage.textContent = "";

    checkBtn.disabled = false;
    guessValue.value = "";
});

