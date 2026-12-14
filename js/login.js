
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from input fields
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    // Check if fields are empty
    if (email === "" || password === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    // Temporary message
    message.textContent = "Login successful! Redirecting to dashboard...";
    message.style.color = "green";
    setTimeout(function() {
    window.location.href = "dashboard.html";
}, 1000);

});
