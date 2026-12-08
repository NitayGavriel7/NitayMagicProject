const form = document.getElementById("registerForm");
const messageDiv = document.getElementById("message");
const userError = document.getElementById("userError");
const passError = document.getElementById("passError");
const samePassError = document.getElementById("samePassError");
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");


const nameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const samePassword = document.getElementById("samePassword");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");


form.addEventListener("submit", function(event) {
    event.preventDefault();


    // איפוס הודעה
    clearErrors();


    // בדיקה לפי פונקציות נפרדות
    let isUserValid = checkUserName();
    let isPassValid = checkPassword();
    let isSamePassValid = checkSamePassword();
    let isFirstNameValid = checkName();
    let isLastNameValid = checkLastName();
    if(isUserValid && isPassValid && isSamePassValid && isFirstNameValid && isLastNameValid){
        messageDiv.style.color = "green";
        messageDiv.innerText = "✅ הנתונים תקינים, ההרשמה בוצעה בהצלחה!";

    }


});


/* ===== פונקציות בדיקה ===== */
function clearErrors(){
    messageDiv.innerText = "";
    userError.innerText = "";
    passError.innerText = "";
    samePassError.innerText = "";
    firstNameError.innerText = "";
    lastNameError.innerText = "";

}

function checkUserName() {
    if (nameInput.value.trim() === "") {
        userError.innerText = "אנא מלא את שם המשתמש";
        return false;
    }
    if(nameInput.value.length < 7 )
    {
        userError.innerText = "שם משתמש יכיל 7 תווים לפחות";
        return false;
    }
    if (!/^[a-zA-Z0-9]+$/.test(nameInput.value)) {
        userError.innerText = "שם משתמש יכיל אותיות באנגלית או מספרים בלבד ללא רווחים";
        return false;
    }
    return true;
}

function checkPassword() {
    if (passwordInput.value === ""){
        passError.innerText = "אנא מלא את הסיסמה";
        return false;
    }
    if (passwordInput.value.length < 6 || passwordInput.value.length > 12) {
        passError.innerText = "הסיסמה חייבת להכיל בין 6 ל- 12 תווים";
        return false;
    }
    if (!/^[a-zA-Z0-9!@#$%^&*]+$/.test(passwordInput.value)) {
        passError.innerText = "הסיסמה חייבת להכיל רק אותיות באנגלית, תווים מיוחדים ומספרים";
        return false;
    }
    if(!/[A-Z]/.test(passwordInput.value)){
        passError.innerText = "הסיסמה חייבת להכיל לפחות אות גדולה אחת";
        return false;
    }
    if (!/\d/.test(passwordInput.value)){
        passError.innerText = "הסיסמה חייבת להכיל לפחות ספרה אחת";
        return false;
    }
    if (!/[!@#$%^&*]/.test(passwordInput.value)){
        passError.innerText = "הסיסמה חייבת להכיל לפחות תו מיוחד אחד";
        return false;
    }
    return true;
}


function togglePassword(){
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.innerText = "הסתר";
    }
    else {
        passwordInput.type = "password";
        toggleBtn.innerText = "הצג";
    }
}

function checkSamePassword(){
    if (samePassword.value === "") {
        samePassError.innerText = "אנא אמת את הסיסמה";
        return false;
    }
    if (samePassword.value !== passwordInput.value){
        samePassError.innerText = "הסיסמאות אינן תואמות";
        return false;
    }
    return true;
}

function checkName() {
    if (firstName.value.trim() === "") {
        firstNameError.innerText = "יש למלא את השם";
        return false;
    }
    if (firstName.value.trim().length < 2) {
        firstNameError.innerText = "השם חייב להכיל לפחות 2 תווים";
        return false;
    }
    return true;
}

function checkLastName() {
    if (lastName.value.trim() === "") {
        lastNameError.innerText = "יש למלא את שם המשפחה";
        return false;
    }
    if (lastName.value.trim().length < 2) {
        lastNameError.innerText = "שם המשפחה חייב להכיל לפחות 2 תווים";
        return false;
    }
    return true;
}

form.addEventListener("reset", function() {
    clearErrors();
    passwordInput.type = "password";
    toggleBtn.innerText = "הצג";
});
