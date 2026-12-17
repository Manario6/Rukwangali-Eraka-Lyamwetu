
function showMessage(subject) {
    alert("Welcome to " + subject +
        "! Learning materials coming soon.");
}

function checkMathAnswer() {
    const answer = document.querySelector(
        'input[name="answer"]:checked'
    );

    const feedback = document.getElementById("feedback");

    if (!answer) {
        feedback.textContent = "Please select an answer.";
        return;
    }

    if (answer.value === "8") {
        feedback.textContent =
            "CORRECT! Excellent work! 2 x 2 x 2 = 8.";
    } else {
        feedback.textContent =
            "INCORRECT. Try again! 2 x 2 x 2 = 8.";
    }
}



// TOPIC CONTENT CONNECTIONS
const topicSections = {
    "NONDANDA": "nondandaContent",
    "KURESA": "kuresaContent",
    "KUTJANGA": "kutjangaContent",
    "Ediwonkango": "ediwonkangoContent",
    "Ndongeraka": "grammarContent",
    "KUUYUNGA": "kuuyungaContent",
    "NOMUTANGO": "nomutangoContent",
    "MASIMWITITI": "masimwititiContent",
    "Nonkango doRukwangali VS English": "vocabularyTable"
};

// CONNECT LEARNING AREA AND RETURN BUTTON
const learningArea = document.getElementById("learningArea");
const returnButton = document.getElementById("returnButton");


function openTopic(title, description) {
    const subjectContainer =
        document.querySelector(".subject-container");

    const terminology =
        document.getElementById("terminologySection");

    if (subjectContainer) {
        subjectContainer.style.display = "none";
    }

    if (terminology) {
        terminology.style.display = "none";
    }

    if (learningArea) {
        learningArea.style.display = "block";
    }

    if (returnButton) {
        returnButton.style.display = "block";
        returnButton.style.visibility = "visible";
    }

    document.getElementById("lessonTitle").textContent = title;

    document.getElementById("lessonDescription").textContent =
        description;


    // Hide all lesson content
    Object.values(topicSections).forEach(id => {
        const section = document.getElementById(id);

        if (section) {
            section.style.display = "none";
        }
    });


    // Show selected lesson
    const selectedSectionId = topicSections[title];

    if (selectedSectionId) {

        const selectedSection =
            document.getElementById(selectedSectionId);

        if (selectedSection) {
            selectedSection.style.display =
                selectedSectionId === "vocabularyTable"
                    ? "table"
                    : "block";
        }

    } else {

        // Topics without content yet
        let message = document.getElementById("topicPlaceholder");

        if (!message) {
            message = document.createElement("p");
            message.id = "topicPlaceholder";
            learningArea.insertBefore(message, returnButton);
        }

        message.textContent =
            "Learning materials for " + title +
            " are being prepared.";

        message.style.display = "block";
    }

    const placeholder =
        document.getElementById("topicPlaceholder");

    if (selectedSectionId && placeholder) {
        placeholder.style.display = "none";
    }

    window.scrollTo(0, 0);
}


function goHome() {

    if (learningArea) {
        learningArea.style.display = "none";
    }

    const subjectContainer =
        document.querySelector(".subject-container");

    if (subjectContainer) {
        subjectContainer.style.display = "";
    }

    const terminology =
        document.getElementById("terminologySection");

    if (terminology) {
        terminology.style.display = "";
    }

    window.scrollTo(0, 0);
}




// =====================================
// GLOBAL SEARCH - PAPARA
// =====================================

function searchWebsite() {

    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");

    if (!input || !results) return;

    const query = input.value.trim().toLowerCase();

    results.replaceChildren();

    if (!query) return;

    // Search actual lesson content across the website
    const elements = Array.from(
        document.querySelectorAll(
            "h2, h3, h4, p, li, td, th, .letter-display"
        )
    );

    const matches = elements.filter(element => {

        if (element.closest("#globalSearch")) return false;

        return element.textContent
            .trim()
            .toLowerCase()
            .includes(query);

    });

    if (matches.length === 0) {

        const message = document.createElement("p");

        message.textContent = "Papara nkango siparatjangwa.";

        results.appendChild(message);

        return;
    }

    matches.slice(0, 30).forEach(element => {

        const result = document.createElement("div");

        result.className = "search-result";

        result.textContent =
            element.textContent.trim().substring(0, 180);

        result.addEventListener("click", function() {

            openSearchMatch(element);

            results.replaceChildren();

            input.value = "";

        });

        results.appendChild(result);

    });

}


// =====================================
// OPEN EXACT SEARCH RESULT
// =====================================

function openSearchMatch(element) {

    // Identify the topic containing the result
    const matchingTopic = Object.keys(topicSections).find(title => {

        const section = document.getElementById(
            topicSections[title]
        );

        return section && section.contains(element);

    });

    if (matchingTopic) {

        // Open the correct topic
        openTopic(
            matchingTopic,
            matchingTopic
        );

    } else {

        // Check whether result belongs to a main topic card
        const card = element.closest(".subject-card");

        if (card) {

            const title = card.querySelector("h2");
            const description = card.querySelector("p");

            if (title) {

                openTopic(
                    title.textContent.trim(),
                    description ? description.textContent.trim() : ""
                );

                return;
            }
        }

    }

    // Scroll to the exact matching content
    setTimeout(() => {

        element.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Temporarily highlight the matching content
        element.style.outline = "3px solid #087e8b";
        element.style.backgroundColor = "#e5f3f4";

        setTimeout(() => {

            element.style.outline = "";
            element.style.backgroundColor = "";

        }, 2500);

    }, 200);

}


// =====================================
// ENTER KEY SEARCH
// =====================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchWebsite();

        }

    });

}
