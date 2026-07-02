const hourDisplay = document.querySelector("#hour");
const minuteDisplay = document.querySelector("#minute");
const secondDisplay = document.querySelector("#second");

const startbtn = document.querySelector("#start");
const stopbtn = document.querySelector("#stop");
const resetbtn = document.querySelector("#reset");

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

startbtn.addEventListener("click", () => {

    if (timer !== null) return;

    timer = setInterval(updateTime, 1000);

});

stopbtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

});

resetbtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    hourDisplay.textContent = "00";
    minuteDisplay.textContent = "00";
    secondDisplay.textContent = "00";

});

function updateTime() {

    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    hourDisplay.textContent = String(hours).padStart(2, "0");
    minuteDisplay.textContent = String(minutes).padStart(2, "0");
    secondDisplay.textContent = String(seconds).padStart(2, "0");

}