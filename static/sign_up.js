const form = document.getElementById("registerForm");
const messageDiv = document.getElementById("message");


const nameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const samePassword = document.getElementById("samePassword");
const birthDateInput = document.getElementById("birthDate");
const termsInput = document.getElementById("terms");


form.addEventListener("submit", function(event) {
    event.preventDefault();


    // איפוס הודעה
    messageDiv.innerText = "";
    messageDiv.style.color = "red";
    clearErrors();


    // בדיקה לפי פונקציות נפרדות
    if (!checkName()) return;
    if (!checkEmail()) return;
    if (!checkPassword()) return;
    if (!checkSamePassword()) return;
    if (!checkAge()) return;
    if (!agreementToTerms()) return;

    // אם הכול תקין
    messageDiv.style.color = "green";
    messageDiv.innerText = "✅ הנתונים תקינים, ההרשמה בוצעה בהצלחה!";
});


/* ===== פונקציות בדיקה ===== */
function clearErrors(){
    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    passwordInput.classList.remove("error");
    samePassword.classList.remove("error");
    birthDateInput.classList.remove("error");
    termsInput.classList.remove("error");

}

function checkName() {
    if (nameInput.value.trim() === "") {
        messageDiv.innerText = "יש למלא את השם";
        nameInput.classList.add("error");
        return false;
    }
    return true;
}


function checkEmail() {
    if (!emailInput.value.includes("@")||!emailInput.value.includes('.')) {
        messageDiv.innerText = "האימייל לא חוקי";
        emailInput.classList.add("error");
        return false;
    }
    return true;
}


function checkPassword() {
    let passwordPattern = /^(?=.*\d).{6,}$/;
    if (!passwordPattern.test(passwordInput.value)) {
        messageDiv.innerText = "הסיסמה חייבת להכיל לפחות 6 תווים וספרה אחת";
        passwordInput.classList.add("error");
        return false;
    }
    if (passwordInput.value.length < 6) {
        messageDiv.innerText = "הסיסמה חייבת להכיל לפחות 6 תווים";
        passwordInput.classList.add("error");
        return false;
    }
    if(!/[a-z]/.test(passwordInput.value)){
        messageDiv.innerText = "הסיסמה חייבת להכיל לפחות אות אחת קטנה";
        passwordInput.classList.add("error");
        return false;
    }
    return true;
}
function checkSamePassword(){
    if (samePassword.value !== passwordInput.value){
        messageDiv.innerText = "הסיסמאות אינן תואמות";
        samePassword.classList.add("error");
        return false;
    }
    return true;
}
function checkAge(){
    const birthDateInput = document.getElementById("birthDate");
    if(!birthDateInput.value){
        messageDiv.innerText = "חובה להכניס גיל";
        birthDateInput.classList.add("error");
        return false;
    }
    let birthYear = new Date(birthDateInput.value).getFullYear();
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    if (age < 13) {
        messageDiv.innerText = "ההרשמה מותרת מגיל 13 ומעלה";
        birthDateInput.classList.add("error");
        return false;
    }
    return true;
}

function togglePassword(){
    let passwordInput = document.getElementById("password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }

}

function agreementToTerms(){
    if (!termsInput.checked) {
        messageDiv.innerText = "חובה לאשר את תנאי השימוש";
        termsInput.classList.add("error");
        return false;
    }
    return true;
}
