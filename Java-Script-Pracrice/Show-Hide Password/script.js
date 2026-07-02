const exitingpass = document.querySelector("#e-password");
const showPass = document.querySelector("#showpass");
const hidePass = document.querySelector("#hidepass");

showPass.addEventListener("click" , () =>{
    exitingpass.type = "text";
});

hidePass.addEventListener("click" , () =>{
    exitingpass.type = "password";
});