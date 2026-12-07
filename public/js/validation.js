"use strict";

// Get the elements from the HTML.
const form = document.getElementById("registration_form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm_password");
const passwordMessage = document.getElementById("password_message");
const confirmMessage = document.getElementById("confirm_message");
const birthdate = document.getElementById("birthdate");
const result = document.getElementById("json_output");
const showButton = document.getElementById("toggle_password");

// Check the password (same logic as A2).
function checkPassword() {
    let text = password.value;
    let lowerText = text.toLowerCase();
    if (text === "") {
        passwordMessage.textContent = "";
        return "";
    }
    if (lowerText.includes("blood") || lowerText.includes("aima") ||
        lowerText.includes("hospital") || lowerText.includes("nosokomeio")) {
        passwordMessage.textContent = "Password contains a forbidden word.";
        return "forbidden";
    }
    let numbers = 0;
    let hasLower = false;
    let hasUpper = false;
    let hasSymbol = false;
    let mostRepeated = 0;
    for (let i = 0; i < text.length; i++) {
        let character = text[i];
        if (character >= "0" && character <= "9") numbers++;
        else if (character >= "a" && character <= "z") hasLower = true;
        else if (character >= "A" && character <= "Z") hasUpper = true;
        else hasSymbol = true;
        let count = 0;
        for (let j = 0; j < text.length; j++) {
            if (text[i] === text[j]) count++;
        }
        if (count > mostRepeated) mostRepeated = count;
    }
    let strength = "medium";
    if (numbers >= text.length / 2) strength = "weak";
    else if (mostRepeated >= text.length * 0.4) strength = "weak";
    else if (hasLower && hasUpper && numbers > 0 && hasSymbol) strength = "strong";
    passwordMessage.textContent = "Password strength: " + strength;
    return strength;
}

function checkConfirmation() {
    if (confirmPassword.value !== password.value) {
        confirmMessage.textContent = "Passwords do not match.";
        return false;
    }
    confirmMessage.textContent = "";
    return true;
}

function checkAge() {
    // Hospital registration doesn't have a birthdate.
    if (birthdate === null) return true;
    let message = document.getElementById("birthdate_message");
    if (birthdate.value === "") {
        message.textContent = "Please enter a birth date.";
        return false;
    }
    let today = new Date();
    let born = new Date(birthdate.value + "T00:00:00");
    let age = today.getFullYear() - born.getFullYear();
    if (today.getMonth() < born.getMonth() ||
        (today.getMonth() === born.getMonth() && today.getDate() < born.getDate())) age--;
    if (age < 18 || age > 65) {
        message.textContent = "You must be between 18 and 65 years old.";
        return false;
    }
    message.textContent = "";
    return true;
}

password.addEventListener("input", function () {
    checkPassword();
    checkConfirmation();
});
confirmPassword.addEventListener("input", checkConfirmation);
if (birthdate !== null) birthdate.addEventListener("change", checkAge);
showButton.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        confirmPassword.type = "text";
        showButton.textContent = "Hide passwords";
    } else {
        password.type = "password";
        confirmPassword.type = "password";
        showButton.textContent = "Show passwords";
    }
});
form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.textContent = "";
    let strength = checkPassword();
    let passwordsMatch = checkConfirmation();
    let ageValid = checkAge();
    if (strength === "weak" || strength === "forbidden" || strength === "") return;
    if (!passwordsMatch || !ageValid) return;
    let fields = new FormData(form);
    let data = {};
    for (let entry of fields) data[entry[0]] = entry[1];
    // TODO (local test): verify an address and confirm its coordinates in MySQL.
    data.lat = latitude;
    data.lon = longitude;
    registerUser(data);
});
