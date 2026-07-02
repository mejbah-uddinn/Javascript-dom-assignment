const g_qoute = document.querySelector("#quotetext");
const btn = document.querySelector("#newqoute");

const quotes = [
   "Believe you can and you're halfway there.",
    "Success is not final. Failure is not fatal.",
    "The best way to predict the future is to create it.",
    "Hard work beats talent when talent doesn't work hard.",
    "Everything you can imagine is real.",
    "Your only limit is your mind.",
    "Honesty is the best policy.",
    "Unity is strengh",
    "Do something today that your future self will thank you for.",
]

btn.addEventListener("click" , () => {
    const randomquote = Math.floor(Math.random() * quotes.length);
    g_qoute.textContent = quotes[randomquote];
})