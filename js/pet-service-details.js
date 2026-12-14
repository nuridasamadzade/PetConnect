
const params = new URLSearchParams(window.location.search);
const serviceIndex = Number(params.get("index"));
const service = petServices[serviceIndex];

const detailsContainer = document.getElementById("serviceDetails");

if (
    !Number.isInteger(serviceIndex) ||
    serviceIndex < 0 ||
    !service
) {
    detailsContainer.textContent = "Pet service not found.";
} else {
    const name = document.createElement("h1");
    name.textContent = service.name;

    const category = document.createElement("span");
    category.className = "place-category";
    category.textContent = service.category;

    const description = document.createElement("p");
    description.textContent = service.description;

    const address = document.createElement("p");
    address.textContent = "📍 Address: " + service.address;

    const phone = document.createElement("p");
    phone.textContent = "☎ Phone: " + service.phone;

    const backButton = document.createElement("a");
    backButton.href = "dashboard.html#places";
    backButton.className = "primary-btn";
    backButton.textContent = "Back to Pet Services";

    detailsContainer.innerHTML = "";

    detailsContainer.appendChild(name);
    detailsContainer.appendChild(category);
    detailsContainer.appendChild(description);
    detailsContainer.appendChild(address);
    detailsContainer.appendChild(phone);
    detailsContainer.appendChild(backButton);
}
