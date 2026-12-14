
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("signupMessage");

    // Check empty fields
    if (
        fullname === "" ||
        username === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    // Check password length
    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    // Create user profile information
    const userProfile = {
        fullname: fullname,
        username: username,
        email: email,
        bio: "",
        photo: ""
    };

    // Save profile information
    localStorage.setItem("userProfile", JSON.stringify(userProfile));

    message.textContent = "Registration successful!";
    message.style.color = "green";

});
