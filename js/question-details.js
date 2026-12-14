
// Get the question index from the URL
const urlParams = new URLSearchParams(window.location.search);

const questionIndex = Number(urlParams.get("index"));

// Get saved questions
let questions = JSON.parse(
    localStorage.getItem("communityQuestions")
) || [];

// Get current user profile
const currentUser = JSON.parse(
    localStorage.getItem("userProfile")
) || {};

const currentUsername = currentUser.username || "";

// Find the selected question
const question = questions[questionIndex];

// Get HTML elements
const detailTitle = document.getElementById("detailTitle");
const detailCategory = document.getElementById("detailCategory");
const detailDescription = document.getElementById("detailDescription");
const detailDate = document.getElementById("detailDate");

const answersContainer = document.getElementById("answersContainer");

const answerForm = document.getElementById("answerForm");
const answerContent = document.getElementById("answerContent");
const answerMessage = document.getElementById("answerMessage");

const detailsCard = document.querySelector(".question-details-card");

// Check whether the question exists
if (
    !Number.isInteger(questionIndex) ||
    questionIndex < 0 ||
    !question
) {

    detailsCard.textContent = "Question not found.";

    answerForm.hidden = true;

} else {

    // Display question information
    detailTitle.textContent = question.title;
    detailCategory.textContent = question.category;
    detailDescription.textContent = question.description;
    detailDate.textContent = "Posted on: " + question.date;

    // Delete Question button
    if (
        currentUsername &&
        question.authorUsername === currentUsername
    ) {

        const deleteQuestionButton = document.createElement("button");

        deleteQuestionButton.textContent = "Delete Question";
        deleteQuestionButton.className = "delete-btn";

        deleteQuestionButton.addEventListener("click", function() {

            const confirmed = confirm(
                "Are you sure you want to delete this question and all its answers?"
            );

            if (!confirmed) {
                return;
            }

            questions.splice(questionIndex, 1);

            localStorage.setItem(
                "communityQuestions",
                JSON.stringify(questions)
            );

            alert("Question deleted successfully!");

            window.location.href = "dashboard.html#ask-community";

        });

        detailsCard.appendChild(deleteQuestionButton);
    }

    // Display all answers
    function displayAnswers() {

        answersContainer.innerHTML = "";

        if (question.answers.length === 0) {

            answersContainer.innerHTML =
                "<p>No answers yet. Be the first to answer!</p>";

            return;
        }

        question.answers.forEach(function(answer, index) {

            const answerCard = document.createElement("div");
            answerCard.className = "answer-card";

            const answerText = document.createElement("p");
            answerText.textContent = answer.content;

            const answerDate = document.createElement("p");
            answerDate.textContent = "Posted on: " + answer.date;

            answerCard.appendChild(answerText);
            answerCard.appendChild(answerDate);

            // Delete Answer button
            if (
                currentUsername &&
                answer.authorUsername === currentUsername
            ) {

                const deleteAnswerButton = document.createElement("button");

                deleteAnswerButton.textContent = "Delete Answer";
                deleteAnswerButton.className = "delete-btn";

                deleteAnswerButton.addEventListener("click", function() {

                    const confirmed = confirm(
                        "Are you sure you want to delete this answer?"
                    );

                    if (!confirmed) {
                        return;
                    }

                    question.answers.splice(index, 1);

                    localStorage.setItem(
                        "communityQuestions",
                        JSON.stringify(questions)
                    );

                    displayAnswers();

                });

                answerCard.appendChild(deleteAnswerButton);
            }

            answersContainer.appendChild(answerCard);

        });
    }

    // Save a new answer
    answerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const content = answerContent.value.trim();

        if (content === "") {

            answerMessage.textContent = "Please write an answer.";
            answerMessage.style.color = "red";

            return;
        }

        const newAnswer = {

            content: content,

            date: new Date().toLocaleDateString(),

            authorUsername: currentUsername

        };

        // Add answer to the selected question
        question.answers.push(newAnswer);

        // Save updated questions
        localStorage.setItem(
            "communityQuestions",
            JSON.stringify(questions)
        );

        // Clear the form
        answerForm.reset();

        answerMessage.textContent =
            "Your answer has been submitted successfully!";

        answerMessage.style.color = "green";

        // Refresh the answer list
        displayAnswers();

    });

    // Display existing answers when page loads
    displayAnswers();
}
