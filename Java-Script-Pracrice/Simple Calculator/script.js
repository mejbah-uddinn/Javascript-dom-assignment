const firstInput = document.querySelector("#input1");
const secondInput = document.querySelector("#input2");
const displayIndex = document.querySelector("#display");
const addBtn = document.querySelector("#addition");
const subBtn = document.querySelector("#sub");
const multiBtn = document.querySelector("#multi");
const divideBtn = document.querySelector("#divide");

addBtn.addEventListener("click" , () => {
    const addition2 =
     Number(firstInput.value) + Number(secondInput.value) ;
    displayIndex.textContent = addition2;
});

subBtn.addEventListener("click" , () => {
    const subtraction = Number(firstInput.value) - Number(secondInput.value);
    displayIndex.textContent = subtraction;
    });

multiBtn.addEventListener("click" , () => {
    const multipication = Number(firstInput.value) * Number(secondInput.value);
    displayIndex.textContent = multipication;
    });

divideBtn.addEventListener("click" , () => {
    const division = Number(firstInput.value) / Number(secondInput.value);
    displayIndex.textContent = division;
    });