
document.addEventListener("DOMContentLoaded", () => {

    // Retrieve the student's assessment
    const savedData = sessionStorage.getItem("techPathAssessment");

    const projectCards = document.querySelectorAll(".project-card");

    // If no assessment exists, display all projects
    if (!savedData) {
        return;
    }

    const assessment = JSON.parse(savedData);

    // Get the student's selected interests
    const selectedInterests = assessment.interests || [];

    let matchingProjects = 0;

    // Filter projects according to selected interests
    projectCards.forEach(card => {

        const projectInterest = card.dataset.interest;

        if (selectedInterests.includes(projectInterest)) {
            card.style.display = "block";
            matchingProjects++;
        } else {
            card.style.display = "none";
        }

    });

    // Display a message if no projects match
    const projectsGrid = document.querySelector(".projects-grid");

    if (matchingProjects === 0) {
        projectsGrid.innerHTML = `
            <p>No matching projects found.
            Try updating your assessment interests.</p>
        `;
    }

});
