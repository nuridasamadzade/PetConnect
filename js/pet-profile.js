
// Get the selected pet's index from the URL
const params = new URLSearchParams(window.location.search);

const petIndex = Number(params.get("index"));

// Get saved pets
const pets = JSON.parse(localStorage.getItem("pets")) || [];

// Find the selected pet
const pet = pets[petIndex];

// Get HTML elements
const photoContainer = document.getElementById("petPhotoContainer");


// Check whether the pet exists
if (!pet || !Number.isInteger(petIndex) || petIndex < 0) {

    document.querySelector(".pet-profile-card").innerHTML = `
        <h1>Pet Not Found 🐾</h1>
        <p>This pet profile does not exist.</p>
        <a href="dashboard.html" class="primary-btn">
            Back to Dashboard
        </a>
    `;

} else {

    // Display pet name
    document.getElementById("petName").textContent = pet.name;

    // Display pet type
    document.getElementById("petType").textContent = pet.type;

    // Display breed
    document.getElementById("petBreed").textContent = pet.breed;

    // Display age
    document.getElementById("petAge").textContent =
        pet.age + " years old";

    // Display pet photo
    if (pet.photo) {

        const image = document.createElement("img");

        image.src = pet.photo;
        image.alt = pet.name;
        image.className = "pet-profile-image";

        photoContainer.appendChild(image);

    } else {

        const placeholder = document.createElement("div");

        placeholder.className = "pet-profile-placeholder";
        placeholder.textContent = "🐾";

        photoContainer.appendChild(placeholder);

    }

}
