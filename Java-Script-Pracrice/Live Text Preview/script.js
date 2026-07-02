const inputtext = document.querySelector("#text");
const livetext = document.querySelector("#livetext");

inputtext.addEventListener("input" , () => {
    livetext.textContent = inputtext.value
})