const btn = document.querySelector("#btn-chng");
const code = document.querySelector("#code");

btn.addEventListener("click" , () => {
    const color1 = randomColor();
    const color2 = randomColor();
    const gradient = `linear-gradient(to right, ${color1}, ${color2})`;

    document.body.style.background= gradient;
    code.textContent = gradient;
});
 function randomColor () {
    const letters = "0123456789ABCDEF";

    let color = "#";
    for ( let i = 0; i < 6 ; i++) {
        const random = Math.floor(Math.random() * 16);

        color += letters[random];
    }
    return color;
 }