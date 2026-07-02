const bangla = document.querySelector("#bangla");
const math = document.querySelector("#math");
const english = document.querySelector("#english");

const total = document.querySelector("#total");
const average = document.querySelector("#average");
const grade = document.querySelector("#grade");

const calculateBtn = document.querySelector("#calculate");

calculateBtn.addEventListener("click", () => {

    const banglaMarks = Number(bangla.value);
    const mathMarks = Number(math.value);
    const englishMarks = Number(english.value);

    // Empty input check
    if (
        bangla.value === "" ||
        math.value === "" ||
        english.value === ""
    ) {
        alert("Please enter all subject marks.");
        return;
    }

    // Range check
    if (
        banglaMarks < 0 || banglaMarks > 100 ||
        mathMarks < 0 || mathMarks > 100 ||
        englishMarks < 0 || englishMarks > 100
    ) {
        alert("Marks must be between 0 and 100.");
        return;
    }

    const totalMarks = banglaMarks + mathMarks + englishMarks;
    const avg = totalMarks / 3;

    let resultGrade;

    if (avg >= 80) {
        resultGrade = "A+";
    }
    else if (avg >= 70) {
        resultGrade = "A";
    }
    else if (avg >= 60) {
        resultGrade = "A-";
    }
    else if (avg >= 50) {
        resultGrade = "B";
    }
    else if (avg >= 40) {
        resultGrade = "C";
    }
    else if (avg >= 33) {
        resultGrade = "D";
    }
    else {
        resultGrade = "F";
    }

    total.value = totalMarks;
    average.value = avg.toFixed(2);
    grade.value = resultGrade;

});