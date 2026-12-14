
const profileForm = document.getElementById("profileForm");

const profilePhoto = document.getElementById("profilePhoto");
const profilePhotoPreview = document.getElementById("profilePhotoPreview");
const profileMessage = document.getElementById("profileMessage");

// Get saved profile information
let userProfile = JSON.parse(localStorage.getItem("userProfile")) || {
    fullname: "",
    username: "",
    email: "",
    bio: "",
    photo: ""
};

// Display saved information in the form
function displayProfile() {
    document.getElementById("fullname").value = userProfile.fullname;
    document.getElementById("username").value = userProfile.username;
    document.getElementById("email").value = userProfile.email;
    document.getElementById("bio").value = userProfile.bio;

    // Display saved profile photo
    if (userProfile.photo) {
        profilePhotoPreview.innerHTML = "";

        const image = document.createElement("img");
        image.src = userProfile.photo;
        image.alt = "Profile Photo";
        image.className = "profile-photo";

        profilePhotoPreview.appendChild(image);
    }
}

// Load profile information when page opens
displayProfile();


// Preview a newly selected photo
profilePhoto.addEventListener("change", function() {

    const file = profilePhoto.files[0];

    if (!file) {
        return;
    }

    // Check image type
    if (!file.type.startsWith("image/")) {
        profileMessage.textContent = "Please select an image.";
        profileMessage.style.color = "red";
        profilePhoto.value = "";
        return;
    }

    // Check image size (maximum 1 MB)
    if (file.size > 1024 * 1024) {
        profileMessage.textContent =
            "Image size must be less than 1 MB.";

        profileMessage.style.color = "red";
        profilePhoto.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        profilePhotoPreview.innerHTML = "";

        const image = document.createElement("img");
        image.src = reader.result;
        image.alt = "Profile Photo";
        image.className = "profile-photo";

        profilePhotoPreview.appendChild(image);

        // Store the selected photo temporarily
        userProfile.photo = reader.result;

        profileMessage.textContent = "";
    };

    reader.readAsDataURL(file);
});


// Save profile changes
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    userProfile.fullname =
        document.getElementById("fullname").value.trim();

    userProfile.username =
        document.getElementById("username").value.trim();

    userProfile.email =
        document.getElementById("email").value.trim();

    userProfile.bio =
        document.getElementById("bio").value.trim();

    // Save updated information
    localStorage.setItem("userProfile", JSON.stringify(userProfile));

    profileMessage.textContent = "Profile updated successfully!";
    profileMessage.style.color = "green";
    // Redirect to dashboard after 1 second
    setTimeout(function() {
         window.location.href = "dashboard.html";

},1000);});

