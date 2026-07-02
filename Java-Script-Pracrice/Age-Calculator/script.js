const inputage = document.querySelector("#dob");
const calculation = document.querySelector("#cal-btn");
const showresult = document.querySelector("#result");

calculation.addEventListener("click" , () => {
    if ( inputage.value === ""){
        showresult.textContent = "Please Insert Your Age First. Then Click the Calculate Button."
        return ;
    }

    const birthDate = new Date(inputage.value);
    const present = new Date();

    let age = present.getFullYear() - birthDate.getFullYear();

    const month = present.getMonth() - birthDate.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
        age --;
    }

    showresult.textContent = `Your Age is ${age} years.`;
})
