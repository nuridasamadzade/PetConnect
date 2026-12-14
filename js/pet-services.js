
const placesContainer = document.getElementById("placesContainer");
const placeSearch = document.getElementById("placeSearch");
const categoryFilter = document.getElementById("categoryFilter");
const noPlacesMessage = document.getElementById("noPlacesMessage");

// Create a safe external link
function createServiceLink(url, text, className) {
    if (!url || !url.trim()) {
        return null;
    }

    try {
        const parsedURL = new URL(url);

        if (
            parsedURL.protocol !== "https:" &&
            parsedURL.protocol !== "http:"
        ) {
            return null;
        }

        const link = document.createElement("a");

        link.href = parsedURL.href;
        link.textContent = text;
        link.className = className;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;

    } catch (error) {
        return null;
    }
}

// Display and filter pet services
function displayPlaces() {
    placesContainer.innerHTML = "";

    const searchText = placeSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredPlaces = petServices.filter(function(place) {
        const matchesSearch =
            place.name.toLowerCase().includes(searchText) ||
            place.address.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            place.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredPlaces.length === 0) {
        noPlacesMessage.hidden = false;
        return;
    }

    noPlacesMessage.hidden = true;

    filteredPlaces.forEach(function(place) {
        const card = document.createElement("div");
        card.className = "place-card";

        // Business name
        const name = document.createElement("h3");
        name.textContent = place.name;

        // Category
        const category = document.createElement("span");
        category.className = "place-category";
        category.textContent = place.category;

        // Address
        const address = document.createElement("p");
        address.className = "place-address";
        address.textContent = "📍 " + place.address;

        // Phone number
        const phone = document.createElement("p");
        phone.className = "place-phone";

        const phoneLink = document.createElement("a");
        phoneLink.href = "tel:" + place.phone.replace(/[^+\d]/g, "");
        phoneLink.textContent = "📞 " + place.phone;

        phone.appendChild(phoneLink);

        // Website and Instagram
        const linksContainer = document.createElement("div");
        linksContainer.className = "place-links";

        const websiteLink = createServiceLink(
            place.website,
            "🌐 Visit Website",
            "place-link website-link"
        );

        const instagramLink = createServiceLink(
            place.instagram,
            "📷 Instagram",
            "place-link instagram-link"
        );

        if (websiteLink) {
            linksContainer.appendChild(websiteLink);
        }

        if (instagramLink) {
            linksContainer.appendChild(instagramLink);
        }

        // Add all information to the card
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(address);
        card.appendChild(phone);

        if (linksContainer.children.length > 0) {
            card.appendChild(linksContainer);
        }

        // Add card to the page
        placesContainer.appendChild(card);
    });
}

// Search when the user types
placeSearch.addEventListener("input", displayPlaces);

// Filter when category changes
categoryFilter.addEventListener("change", displayPlaces);

// Display services when page opens
displayPlaces();
