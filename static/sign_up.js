const form = document.getElementById("registerForm");
const messageDiv = document.getElementById("message");
const userError = document.getElementById("userError");
const passError = document.getElementById("passError");
const samePassError = document.getElementById("samePassError");
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");


const userNameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const samePassword = document.getElementById("samePassword");
const toggleSameBtn = document.getElementById("toggleSameBtn");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");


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
    let isEmailValid = checkEmail();
    if(isUserValid && isPassValid && isSamePassValid && isFirstNameValid && isLastNameValid && isEmailValid){
        messageDiv.style.color = "#4ade80";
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
    emailError.innerText = "";

}

function checkUserName() {
    if (userNameInput.value.trim() === "") {
        userError.innerText = "אנא מלא את שם המשתמש";
        return false;
    }
    if(userNameInput.value.length < 7 )
    {
        userError.innerText = "שם משתמש יכיל 7 תווים לפחות";
        return false;
    }
    if (!/^[a-zA-Z0-9]+$/.test(userNameInput.value)) {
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


function toggleSamePassword(){
    if (samePassword.type === "password") {
        samePassword.type = "text";
        toggleSameBtn.innerText = "הסתר";
    }
    else {
        samePassword.type = "password";
        toggleSameBtn.innerText = "הצג";
    }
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

function checkEmail() {
    if (email.value.trim() === ""){
        emailError.innerText = "אנא מלא כתובת מייל";
        return false;
    }
    if (!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+\.[a-zA-Z0-9_.-]+$/.test(email.value.trim())) {
        emailError.innerText = "כתובת המייל לא תקינה";
        return false;
    }
    return true;
}

form.addEventListener("reset", function() {
    clearErrors();
    passwordInput.type = "password";
    toggleBtn.innerText = "הצג";
    samePassword.type = "password";
    toggleSameBtn.innerText = "הצג";
});
