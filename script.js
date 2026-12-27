function calculateAge() {

    const dobValue = document.getElementById("dob").value;
    const result = document.getElementById("result");

    if (!dobValue) {
        result.textContent = "Please select your date of birth";
        return;
    }

    const [year, month, day] = dobValue.split("-").map(Number);

    const dob = new Date(year, month - 1, day);
    const today = new Date();

    if (dob > today) {
        result.textContent = "Date of birth cannot be in the future";
        return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() + 1 - month;
    let days = today.getDate() - day;

    if (days < 0) {
        months--;
        days += new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.textContent =
        `Your Age: ${years} Years, ${months} Months, ${days} Days`;
}
