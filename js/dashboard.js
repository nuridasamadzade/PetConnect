const addPetBtn = document.getElementById("addPetBtn");
const petFormCard = document.getElementById("petFormCard");
const petForm = document.getElementById("petForm");
const cancelPetBtn = document.getElementById("cancelPetBtn");
const petsContainer = document.getElementById("petsContainer");
const petMessage = document.getElementById("petMessage");

const petFormTitle = document.getElementById("petFormTitle");
const petSubmitBtn = document.getElementById("petSubmitBtn");

let pets = JSON.parse(localStorage.getItem("pets")) || [];

// null means we are adding a new pet.
// A number means we are editing an existing pet.
let editingIndex = null;

// Save pets
function savePets() {
    localStorage.setItem("pets", JSON.stringify(pets));
}

// Reset the form
function resetPetForm() {
    petForm.reset();
    petFormCard.hidden = true;
    petMessage.textContent = "";

    editingIndex = null;

    petFormTitle.textContent = "Add a New Pet";
    petSubmitBtn.textContent = "Save Pet";
}

// Open the form for adding a pet
addPetBtn.addEventListener("click", function() {
    resetPetForm();
    petFormCard.hidden = false;
});

// Cancel
cancelPetBtn.addEventListener("click", function() {
    resetPetForm();
});

// Display pets
function displayPets() {
    petsContainer.innerHTML = "";

    pets.forEach(function(pet, index) {
        const card = document.createElement("div");
        card.className = "dashboard-card";

        // Pet photo
        if (pet.photo) {
            const image = document.createElement("img");
            image.src = pet.photo;
            image.alt = pet.name;
            image.className = "pet-image";
            card.appendChild(image);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "pet-placeholder";
            placeholder.textContent = "🐾";
            card.appendChild(placeholder);
        }

        // Pet name
        const name = document.createElement("h3");
        name.textContent = pet.name;
        card.appendChild(name);

        // Pet information
        const information = document.createElement("p");
        information.textContent =
            pet.type + " | " + pet.breed + " | " +
            pet.age + " years old";

        card.appendChild(information);

        // View Profile button
        const viewBtn = document.createElement("button");
        viewBtn.textContent = "View Profile";
        viewBtn.className = "add-btn";

        viewBtn.addEventListener("click", function() {
            window.location.href = "pet-profile.html?index=" + index;
        });

        card.appendChild(viewBtn);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "add-btn";

        editBtn.addEventListener("click", function() {
            editingIndex = index;

            petFormCard.hidden = false;

            petFormTitle.textContent = "Edit Pet";
            petSubmitBtn.textContent = "Update Pet";

            // Fill the form with existing information
            document.getElementById("petName").value = pet.name;
            document.getElementById("petType").value = pet.type;
            document.getElementById("petBreed").value = pet.breed;
            document.getElementById("petAge").value = pet.age;

            // The existing photo will stay unless a new one is selected
            document.getElementById("petPhoto").value = "";

            petMessage.textContent = "";
        });

        card.appendChild(editBtn);

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "pet-card-delete";

        deleteBtn.addEventListener("click", function() {
            pets.splice(index, 1);

            resetPetForm();
            savePets();
            displayPets();
        });

        card.appendChild(deleteBtn);

        petsContainer.appendChild(card);
    });
}

// Read uploaded photo
function readPhoto(file) {
    return new Promise(function(resolve, reject) {
        if (!file) {
            resolve("");
            return;
        }

        if (!file.type.startsWith("image/")) {
            reject(new Error("Please select an image file."));
            return;
        }

        if (file.size > 1024 * 1024) {
            reject(new Error("Image must be smaller than 1 MB."));
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            resolve(reader.result);
        };

        reader.onerror = function() {
            reject(new Error("Could not read the image."));
        };

        reader.readAsDataURL(file);
    });
}

// Handle form submission
petForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("petName").value.trim();
    const type = document.getElementById("petType").value;
    const breed = document.getElementById("petBreed").value.trim();
    const age = document.getElementById("petAge").value;
    const photoFile = document.getElementById("petPhoto").files[0];

    try {
        // Keep the old photo if the user doesn't select a new one
        let oldPhoto = "";

        if (editingIndex !== null) {
            oldPhoto = pets[editingIndex].photo;
        }

        const newPhoto = photoFile
            ? await readPhoto(photoFile)
            : oldPhoto;

        const petData = {
            name: name,
            type: type,
            breed: breed || "Unknown breed",
            age: Number(age),
            photo: newPhoto
        };

        if (editingIndex === null) {
            // Add a new pet
            pets.push(petData);
        } else {
            // Update an existing pet
            pets[editingIndex] = petData;
        }

        savePets();
        displayPets();
        resetPetForm();

    } catch (error) {
        petMessage.textContent = error.message;
        petMessage.style.color = "red";
    }
});

// Display saved pets when the page opens
displayPets();