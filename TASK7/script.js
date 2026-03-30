// Validate Name
function validateName() {
    let name = document.getElementById("name").value;
    let error = document.getElementById("nameError");

    if (name.length < 3) {
        error.textContent = "Name must be at least 3 characters";
        return false;
    } else {
        error.textContent = "";
        return true;
    }
}

// Validate Email
function validateEmail() {
    let email = document.getElementById("email").value;
    let error = document.getElementById("emailError");
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(pattern)) {
        error.textContent = "Enter a valid email";
        return false;
    } else {
        error.textContent = "";
        return true;
    }
}

// Validate Feedback
function validateFeedback() {
    let feedback = document.getElementById("feedback").value;
    let error = document.getElementById("feedbackError");

    if (feedback.length < 10) {
        error.textContent = "Feedback must be at least 10 characters";
        return false;
    } else {
        error.textContent = "";
        return true;
    }
}

// Submit Form (Double Click Event)
function submitForm() {
    if (validateName() && validateEmail() && validateFeedback()) {
        alert("✅ Feedback submitted successfully!");
    } else {
        alert("❌ Please fix errors before submitting");
    }
}