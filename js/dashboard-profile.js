
// Get profile information from localStorage
const userProfile = JSON.parse(
    localStorage.getItem("userProfile")
);

// Get dashboard profile elements
const dashboardFullname =
    document.getElementById("dashboardFullname");

const dashboardUsername =
    document.getElementById("dashboardUsername");

const dashboardProfilePhoto =
    document.getElementById("dashboardProfilePhoto");

// Display saved profile information
if (userProfile) {

    dashboardFullname.textContent =
        "Welcome, " + userProfile.fullname + "!";

    dashboardUsername.textContent =
        "@" + userProfile.username;

    // Display profile photo if available
    if (userProfile.photo) {

        dashboardProfilePhoto.innerHTML = "";

        const image = document.createElement("img");

        image.src = userProfile.photo;
        image.alt = "Profile Photo";
        image.className = "dashboard-profile-image";

        dashboardProfilePhoto.appendChild(image);
    }

}
