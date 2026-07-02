let count = 0;

const a = document.querySelector("#increase");
const b = document.querySelector("#decrease");
const c = document.querySelector("#restart");
const display = document.querySelector("#countdisplay");

a.addEventListener("click" , function()
{
    count++;
    display.textContent = count;
});

b.addEventListener('click' , function()
{
    count--;
    display.textContent = count;
});

c.addEventListener('click' , function()
{
    count=0;
    display.textContent = count;
});