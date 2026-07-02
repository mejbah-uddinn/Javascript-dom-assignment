const a = document.querySelector("#text");
const b = document.querySelector("#char-count");
const c = document.querySelector("#word-count");

a.addEventListener("input" , ()=> {
    b.textContent = text.value.length;

    const words = text.value.trim().split(/\s+/);

    if (a.value.trim() === "") {
        c.textContent = 0;
    }
    else{
        c.textContent = words.length;
    }
});