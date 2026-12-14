
// ======================================
// 1. GET HTML ELEMENTS
// ======================================

const createReportBtn = document.getElementById("createReportBtn");
const cancelReportBtn = document.getElementById("cancelReportBtn");
const reportFormSection = document.getElementById("reportFormSection");
const lostFoundForm = document.getElementById("lostFoundForm");

const reportsContainer = document.getElementById("reportsContainer");
const noReportsMessage = document.getElementById("noReportsMessage");
const reportSearch = document.getElementById("reportSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const STORAGE_KEY = "petConnectLostFoundReports";

let currentFilter = "all";
let editingReportId = null;

// ======================================
// 2. OPEN THE REPORT FORM
// ======================================

createReportBtn.addEventListener("click", function () {

    reportFormSection.hidden = false;

    reportFormSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ======================================
// 3. CLOSE THE REPORT FORM
// ======================================

cancelReportBtn.addEventListener("click", function () {

    reportFormSection.hidden = true;
editingReportId = null;

document.getElementById("reportFormTitle").textContent =
    "Create a Pet Report";

lostFoundForm.querySelector('button[type="submit"]').textContent =
    "Submit Report";
    lostFoundForm.reset();

});


// ======================================
// 4. GET SAVED REPORTS
// ======================================

function getReports() {

    try {

        const savedReports = localStorage.getItem(STORAGE_KEY);

        return savedReports ? JSON.parse(savedReports) : [];

    } catch (error) {

        console.error("Error reading reports:", error);

        return [];

    }

}


// ======================================
// 5. SAVE REPORTS
// ======================================

function saveReports(reports) {

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));

}


// ======================================
// 6. CONVERT PHOTO TO BASE64
// ======================================

function convertImageToBase64(file) {

    return new Promise(function (resolve, reject) {

        const reader = new FileReader();

        reader.onload = function () {
            resolve(reader.result);
        };

        reader.onerror = function () {
            reject(new Error("Could not read the selected image."));
        };

        reader.readAsDataURL(file);

    });

}


// ======================================
// 7. FORMAT DATE (DD/MM/YYYY)
// ======================================

function formatDate(dateString) {

    if (!dateString) {
        return "";
    }

    const parts = dateString.split("-");

    if (parts.length !== 3) {
        return dateString;
    }

    return parts[2] + "/" + parts[1] + "/" + parts[0];

}



 // ======================================
 // 8. SUBMIT THE REPORT FORM
 // ======================================

lostFoundForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const submitButton = lostFoundForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;

    try {

        // Get uploaded photo
        const photoFile = document.getElementById("petPhoto").files[0];

        // Get existing reports
        const reports = getReports();

        // Find the report being edited
        const existingReport = editingReportId !== null
            ? reports.find(function (report) {
                return report.id === editingReportId;
            })
            : null;

        if (editingReportId !== null && !existingReport) {
            throw new Error("The report could not be found.");
        }

        // Keep the old photo if no new photo is selected
        let photo = existingReport ? existingReport.photo : "";

        // Validate and convert new photo
        if (photoFile) {

            if (!photoFile.type.startsWith("image/")) {
                alert("Please select a valid image file.");
                return;
            }

            if (photoFile.size > 1024 * 1024) {
                alert("Please choose an image smaller than 1 MB.");
                return;
            }

            photo = await convertImageToBase64(photoFile);

        }

        // Create updated report object
        const reportData = {

            id: existingReport ? existingReport.id : Date.now(),

            type: document.getElementById("reportType").value,

            status: existingReport ? existingReport.status : "active",

            petName: document.getElementById("petName").value.trim(),

            animalType: document.getElementById("animalType").value,

            breed: document.getElementById("breed").value.trim(),

            photo: photo,

            location: document.getElementById("petLocation").value.trim(),

            date: document.getElementById("reportDate").value,

            description: document.getElementById("description").value.trim(),

            email: document.getElementById("contactEmail").value.trim(),

            phone: document.getElementById("contactPhone").value.trim()

        };

        // Check whether we are editing or creating
        if (existingReport) {

            const updatedReports = reports.map(function (report) {

                return report.id === editingReportId
                    ? reportData
                    : report;

            });

            saveReports(updatedReports);

        } else {

            reports.push(reportData);

            saveReports(reports);

        }

        // Reset editing mode
        editingReportId = null;

        // Reset form
        lostFoundForm.reset();

        // Restore original form title
        document.getElementById("reportFormTitle").textContent =
            "Create a Pet Report";

        // Restore submit button text
        submitButton.textContent = "Submit Report";

        // Close form
        reportFormSection.hidden = true;

        // Display updated reports
        displayReports();

        alert(existingReport
            ? "Your report has been updated successfully!"
            : "Your pet report has been submitted successfully!"
        );

    } catch (error) {

        console.error("Error saving report:", error);

        alert("Could not save the report. Your browser storage may be full.");

    } finally {

        submitButton.disabled = false;

    }

});



// ======================================
// 9. DISPLAY REPORTS
// ======================================

function displayReports() {

    const reports = getReports();

    const searchText = reportSearch.value.toLowerCase().trim();

    reportsContainer.innerHTML = "";


    // Filter reports

    const filteredReports = reports.filter(function (report) {

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "reunited"
                ? report.status === "reunited"
                : report.type === currentFilter);


        const searchableText = [

            report.petName,
            report.breed,
            report.location,
            report.animalType,
            report.description

        ].join(" ").toLowerCase();


        const matchesSearch = searchableText.includes(searchText);

        return matchesFilter && matchesSearch;

    });


    // Show message if no reports exist

    noReportsMessage.hidden = filteredReports.length > 0;

    if (filteredReports.length === 0) {
        return;
    }


    // Create a card for each report

    filteredReports.forEach(function (report) {

        const card = document.createElement("div");

        card.className = "dashboard-card report-card";


        // ======================================
        // REPORT STATUS
        // ======================================

        const status = document.createElement("span");

        if (report.status === "reunited") {

            status.className = "report-status status-reunited";

            status.textContent = "Reunited";

        } else {

            status.className = "report-status status-" + report.type;

            status.textContent =
                report.type === "lost" ? "Lost Pet" : "Found Pet";

        }

        card.appendChild(status);


        // ======================================
        // PET PHOTO
        // ======================================

        if (report.photo) {

            const image = document.createElement("img");

            image.src = report.photo;

            image.alt = report.petName;

            image.className = "report-image";

            card.appendChild(image);

        }


        // ======================================
        // PET INFORMATION
        // ======================================

        const name = document.createElement("h3");

        name.textContent = report.petName;

        card.appendChild(name);

        addCardText(card, "Animal: " + report.animalType);

        addCardText(card, "Breed: " + (report.breed || "Unknown"));

        addCardText(card, "Location: " + report.location);

        addCardText(card, "Date: " + formatDate(report.date));

        addCardText(card, "Description: " + report.description);


        // ======================================
        // CONTACT INFORMATION
        // ======================================

        addCardText(card, "Email: " + report.email);

        addCardText(card, "Phone: " + report.phone);
// ======================================
// EDIT REPORT BUTTON
// ======================================

const editButton = document.createElement("button");

editButton.textContent = "Edit Report";

editButton.className = "edit-report-btn";

editButton.addEventListener("click", function () {

    editingReportId = report.id;

    // Open the form
    reportFormSection.hidden = false;

    // Fill the form with existing information
    document.getElementById("reportType").value = report.type;

    document.getElementById("petName").value = report.petName;

    document.getElementById("animalType").value = report.animalType;

    document.getElementById("breed").value = report.breed;

    document.getElementById("petLocation").value = report.location;

    document.getElementById("reportDate").value = report.date;

    document.getElementById("description").value = report.description;

    document.getElementById("contactEmail").value = report.email;

    document.getElementById("contactPhone").value = report.phone;

    // Change form title
    document.getElementById("reportFormTitle").textContent =
        "Edit Pet Report";

    // Change submit button text
    lostFoundForm.querySelector('button[type="submit"]').textContent =
        "Save Changes";

    // Scroll to form
    reportFormSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

card.appendChild(editButton);

        // ======================================
        // MARK AS REUNITED BUTTON
        // ======================================

        if (report.status !== "reunited") {

            const reunitedButton = document.createElement("button");

            reunitedButton.textContent = "Mark as Reunited";

            reunitedButton.className = "reunited-btn";

            reunitedButton.addEventListener("click", function () {

                const confirmReunited = confirm(
                    "Has this pet been reunited with its owner?"
                );

                if (confirmReunited) {

                    const reports = getReports();

                    const updatedReports = reports.map(function (item) {

                        if (item.id === report.id) {

                            item.status = "reunited";

                        }

                        return item;

                    });

                    saveReports(updatedReports);

                    displayReports();

                }

            });

            card.appendChild(reunitedButton);

        }


        // ======================================
        // DELETE REPORT BUTTON
        // ======================================

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Report";

        deleteButton.className = "delete-report-btn";

        deleteButton.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete this report?"
            );

            if (confirmDelete) {

                const updatedReports = getReports().filter(function (item) {

                    return item.id !== report.id;

                });

                saveReports(updatedReports);

                displayReports();

            }

        });

        card.appendChild(deleteButton);


        // Add card to page

        reportsContainer.appendChild(card);

    });

}


// ======================================
// 10. CREATE TEXT INSIDE REPORT CARDS
// ======================================

function addCardText(card, text) {

    const paragraph = document.createElement("p");

    paragraph.textContent = text;

    card.appendChild(paragraph);

}


// ======================================
// 11. FILTER REPORTS
// ======================================

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;


        // Update active button

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        displayReports();

    });

});


// ======================================
// 12. SEARCH REPORTS
// ======================================

reportSearch.addEventListener("input", function () {

    displayReports();

});


// ======================================
// 13. LOAD REPORTS WHEN PAGE OPENS
// ======================================

displayReports();
