const form = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");
const userError = document.getElementById("userError");
const passError = document.getElementById("passError");


const nameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");


form.addEventListener("submit", function(event) {
    event.preventDefault();


    // איפוס הודעה
    messageDiv.innerText = "";
    messageDiv.style.color = "red";
    clearErrors();


    // בדיקה לפי פונקציות נפרדות
    let isUserValid = checkUserName();
    let isPassValid = checkPassword();
    if(isUserValid && isPassValid){
        messageDiv.style.color = "green";
        messageDiv.innerText = "✅ הנתונים תקינים, הכניסה בוצעה בהצלחה!";

    }


});


/* ===== פונקציות בדיקה ===== */
function clearErrors(){
    nameInput.classList.remove("error");
    passwordInput.classList.remove("error");
    messageDiv.innerText = "";
    userError.innerText = "";
    passError.innerText = "";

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
    let passwordInput = document.getElementById("password");
    let toggleBtn = document.getElementById("toggleBtn");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.innerText = "🙈";
    }
    else {
        passwordInput.type = "password";
        toggleBtn.innerText = "👁️";
    }


}
form.addEventListener("reset", function() {
    clearErrors();
    passwordInput.type = "password";
    toggleBtn.innerText = "👁️";
});
