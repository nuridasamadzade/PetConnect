
// Get HTML elements
const questionForm = document.getElementById("questionForm");

const questionTitle = document.getElementById("questionTitle");
const questionCategory = document.getElementById("questionCategory");
const questionDescription = document.getElementById("questionDescription");

const questionMessage = document.getElementById("questionMessage");
const questionsContainer = document.getElementById("questionsContainer");

// Get current user profile
const currentUser = JSON.parse(
    localStorage.getItem("userProfile")
) || {};

const currentUsername = currentUser.username || "";

// Get saved questions
let questions = JSON.parse(
    localStorage.getItem("communityQuestions")
) || [];

// Save questions to localStorage
function saveQuestions() {
    localStorage.setItem(
        "communityQuestions",
        JSON.stringify(questions)
    );
}

// Display all questions
function displayQuestions() {

    questionsContainer.innerHTML = "";

    if (questions.length === 0) {
        questionsContainer.innerHTML =
            "<p>No questions yet. Be the first to ask!</p>";
        return;
    }

    questions.forEach(function(question, index) {

        const questionCard = document.createElement("div");
        questionCard.className = "question-card";

        const title = document.createElement("h3");
        title.textContent = question.title;

        const category = document.createElement("span");
        category.className = "question-category";
        category.textContent = question.category;

        const description = document.createElement("p");
        description.textContent = question.description;

        const author = document.createElement("p");
        author.textContent = question.authorUsername
            ? "Posted by: @" + question.authorUsername
            : "Posted by: Unknown";

        const answersCount = document.createElement("p");
        answersCount.textContent =
            "Answers: " + question.answers.length;

        // View Question button
        const viewButton = document.createElement("button");

        viewButton.textContent = "View Question";
        viewButton.className = "primary-btn";

        viewButton.addEventListener("click", function() {

            window.location.href =
                "question-details.html?index=" + index;

        });

        questionCard.appendChild(title);
        questionCard.appendChild(category);
        questionCard.appendChild(description);
        questionCard.appendChild(author);
        questionCard.appendChild(answersCount);
        questionCard.appendChild(viewButton);

        // Show Delete button only to the question owner
        if (
            currentUsername &&
            question.authorUsername === currentUsername
        ) {

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete Question";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function() {

                const confirmed = confirm(
                    "Are you sure you want to delete this question and all its answers?"
                );

                if (!confirmed) {
                    return;
                }

                questions.splice(index, 1);

                saveQuestions();

                displayQuestions();

            });

            questionCard.appendChild(deleteButton);
        }

        questionsContainer.appendChild(questionCard);

    });
}

// Handle question form submission
questionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newQuestion = {

        title: questionTitle.value.trim(),

        category: questionCategory.value,

        description: questionDescription.value.trim(),

        date: new Date().toLocaleDateString(),

        authorUsername: currentUsername,

        answers: []

    };

    // Save the new question
    questions.push(newQuestion);

    saveQuestions();

    // Clear the form
    questionForm.reset();

    // Show success message
    questionMessage.textContent =
        "Your question has been posted successfully!";

    questionMessage.style.color = "green";

    // Update displayed questions
    displayQuestions();

});

// Display saved questions when the page loads
displayQuestions();
