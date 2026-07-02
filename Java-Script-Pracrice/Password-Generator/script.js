const generatedpass = document.querySelector("#g-password");
const gen_button = document.querySelector("#btn-gen");
const show_pass = document.querySelector("#showpass");

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

gen_button.addEventListener("click" , () => {

    let generate_pass = "";

    for (let i = 0; i < 12 ; i++) {
        
        const final_pass = Math.floor(Math.random() * characters.length);

        generate_pass+=characters[final_pass];

    }

    generatedpass.value=generate_pass;
});

show_pass.addEventListener("click" , () => {
    if (generatedpass.type === "password") {
        generatedpass.type = "text";
        show_pass.textContent="Hide"
    }
    else {
        generatedpass.type = "password";
        show_pass.textContent="Show"
    }
    }) ;  