
const assessmentForm = document.getElementById("assessmentForm");

// ==========================================
// 1. ADD ANOTHER ACADEMIC UNIT
// ==========================================

const academicUnitsContainer = document.getElementById(
    "academicUnitsContainer"
);

const addUnitButton = document.getElementById("addUnitButton");

addUnitButton.addEventListener("click", function () {

    const firstEntry = academicUnitsContainer.querySelector(".unit-entry");
    const newEntry = firstEntry.cloneNode(true);

    newEntry.querySelector(".unit-name").value = "";
    newEntry.querySelector(".unit-grade").value = "";

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "secondary-button remove-entry";
    removeButton.textContent = "Remove Unit";

    removeButton.addEventListener("click", function () {
        newEntry.remove();
    });

    newEntry.appendChild(removeButton);
    academicUnitsContainer.appendChild(newEntry);

});


// ==========================================
// 2. ADD ANOTHER PROJECT
// ==========================================

const projectsContainer = document.getElementById("projectsContainer");

const addProjectButton = document.getElementById("addProjectButton");

addProjectButton.addEventListener("click", function () {

    const firstEntry = projectsContainer.querySelector(".project-entry");
    const newEntry = firstEntry.cloneNode(true);

    newEntry.querySelectorAll("input, select, textarea").forEach(field => {
        field.value = "";
    });

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "secondary-button remove-entry";
    removeButton.textContent = "Remove Project";

    removeButton.addEventListener("click", function () {
        newEntry.remove();
    });

    newEntry.appendChild(removeButton);
    projectsContainer.appendChild(newEntry);

});


// ==========================================
// 3. COLLECT ACADEMIC INFORMATION
// ==========================================


function collectAcademicInformation() {

    const programme = document.getElementById("programme").value;
    const yearOfStudy = document.getElementById("yearOfStudy").value;
    const cgpa = document.getElementById("gpa").value;

    const units = [];

    document.querySelectorAll(".unit-entry").forEach(entry => {

        const unitName = entry.querySelector(".unit-name").value.trim();
        const performance = entry.querySelector(".unit-grade").value;

        if (!unitName && !performance) {
            return;
        }

        units.push({
            unit_name: unitName,
            performance: performance
        });

    });

    return {
        programme: programme,
        year_of_study: yearOfStudy,
        cgpa: cgpa === "" ? null : Number(cgpa),
        units: units
    };

}



// ==========================================
// 4. COLLECT TECHNICAL SKILLS
// ==========================================

function collectTechnicalSkills() {

    const skills = {};

    document.querySelectorAll('select[name^="skill_"]').forEach(field => {

        if (field.value !== "") {

            const skillName = field.name.replace("skill_", "");

            skills[skillName] = field.value;

        }

    });

    return skills;

}


// ==========================================
// 5. COLLECT PROJECT INFORMATION
// ==========================================

function collectProjects() {

    const projects = [];

    document.querySelectorAll(".project-entry").forEach(entry => {

        const title = entry.querySelector(".project-title").value.trim();
        const category = entry.querySelector(".project-category").value;

        const technologiesInput = entry.querySelector(
            ".project-technologies"
        ).value.trim();

        const role = entry.querySelector(".project-role").value;
        const status = entry.querySelector(".project-status").value;

        const description = entry.querySelector(
            ".project-description"
        ).value.trim();

        if (!title && !category && !technologiesInput &&
            !role && !status && !description) {
            return;
        }

        const technologies = technologiesInput
            .split(",")
            .map(item => item.trim())
            .filter(item => item !== "");

        projects.push({
            title: title,
            category: category,
            technologies: technologies,
            role: role,
            status: status,
            description: description
        });

    });

    return projects;

}


// ==========================================
// 6. COLLECT COMPUTING INTERESTS
// ==========================================

function collectInterests() {

    return Array.from(
        document.querySelectorAll('input[name="interests"]:checked')
    ).map(input => input.value);

}


// ==========================================
// 7. COLLECT PREFERRED ACTIVITIES
// ==========================================

function collectActivities() {

    return Array.from(
        document.querySelectorAll('input[name="activities"]:checked')
    ).map(input => input.value);

}


// ==========================================
// 8. COLLECT CAREER ASPIRATIONS
// ==========================================

function collectCareerAspirations() {

    return Array.from(
        document.querySelectorAll(
            'input[name="career_aspirations"]:checked'
        )
    ).map(input => input.value);

}


// ==========================================
// 9. COLLECT OVERALL PROGRAMMING SKILL
// ==========================================

function collectProgrammingSkill() {

    const selectedSkill = document.querySelector(
        'input[name="programming_skill"]:checked'
    );

    return selectedSkill ? selectedSkill.value : "";

}


// ==========================================
// 10. COLLECT THE 14 ML MODEL ANSWERS
// ==========================================

function collectModelAnswers(academic) {

    function getBooleanValue(id) {

        const value = document.getElementById(id).value;

        if (value === "true") {
            return true;
        }

        if (value === "false") {
            return false;
        }

        return null;
    }

    return {

        // Numeric CGPA percentage
        cgpa: academic.cgpa,

        // Three-level proficiency
        reading_writing_skills: document.getElementById(
            "readingWritingSkills"
        ).value,

        // Twelve Boolean fields
        did_webdev: getBooleanValue("didWebdev"),

        good_at_data_analysis: getBooleanValue(
            "goodAtDataAnalysis"
        ),

        is_tech_person: getBooleanValue("isTechPerson"),

        non_tech_society: getBooleanValue("nonTechSociety"),

        good_at_coding: getBooleanValue("goodAtCoding"),

        developed_mobile_apps: getBooleanValue(
            "developedMobileApps"
        ),

        security_specialization: getBooleanValue(
            "securitySpecialization"
        ),

        handled_large_databases: getBooleanValue(
            "handledLargeDatabases"
        ),

        knows_stats_data_science: getBooleanValue(
            "knowsStatsDataScience"
        ),

        managed_event: getBooleanValue("managedEvent"),

        is_ml_expert: getBooleanValue("isMlExpert"),

        built_live_project: getBooleanValue("builtLiveProject")

    };

}


// ==========================================
// 11. VALIDATE ASSESSMENT INFORMATION
// ==========================================

function validateAssessment(data) {

    if (!data.academic.programme) {
        alert("Please select your degree programme.");
        return false;
    }

    if (!data.academic.year_of_study) {
        alert("Please select your year of study.");
        return false;
    }
console.log("Academic CGPA:", data.academic.cgpa);
console.log("ML CGPA:", data.answers.cgpa);
console.log("CGPA type:", typeof data.answers.cgpa);
    if (
        data.answers.cgpa === null ||
        !Number.isFinite(data.answers.cgpa) ||
        data.answers.cgpa < 0 ||
        data.answers.cgpa > 100
    ) {
        alert("Please enter a valid CGPA percentage between 0 and 100.");
        return false;
    }

    if (
        !["poor", "medium", "excellent"].includes(
            data.answers.reading_writing_skills
        )
    ) {
        alert("Please select your reading and writing proficiency.");
        return false;
    }

    // Validate all twelve Boolean answers

    const booleanFields = [
        "did_webdev",
        "good_at_data_analysis",
        "is_tech_person",
        "non_tech_society",
        "good_at_coding",
        "developed_mobile_apps",
        "security_specialization",
        "handled_large_databases",
        "knows_stats_data_science",
        "managed_event",
        "is_ml_expert",
        "built_live_project"
    ];

    const missingAnswer = booleanFields.some(field =>
        typeof data.answers[field] !== "boolean"
    );

    if (missingAnswer) {
        alert("Please answer all twelve Yes/No ML questions.");
        return false;
    }

    const incompleteUnit = data.academic.units.some(unit =>
        !unit.unit_name || !unit.performance
    );

    if (incompleteUnit) {
        alert("Please complete both fields for each academic unit entered.");
        return false;
    }

    if (data.interests.length === 0) {
        alert("Please select at least one computing interest.");
        return false;
    }

    if (!data.programming_skill) {
        alert("Please select your overall programming skill level.");
        return false;
    }

    if (data.activities.length === 0) {
        alert("Please select at least one preferred activity.");
        return false;
    }

    const incompleteProject = data.projects.some(project =>
        !project.title ||
        !project.category ||
        project.technologies.length === 0 ||
        !project.role ||
        !project.status
    );

    if (incompleteProject) {
        alert(
            "Please complete the title, category, technologies, " +
            "role and status for each project entered."
        );
        return false;
    }

    return true;

}



/* ==========================================
   12. SUBMIT ASSESSMENT TO ML BACKEND
========================================== */


assessmentForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Prevent duplicate submissions
    const generateButton = document.getElementById("generateButton");

    if (generateButton.disabled) {
        return;
    }

    // Collect student information
    const academic = collectAcademicInformation();
    const technicalSkills = collectTechnicalSkills();
    const projects = collectProjects();
    const interests = collectInterests();
    const programmingSkill = collectProgrammingSkill();
    const activities = collectActivities();
    const careerAspirations = collectCareerAspirations();

    // Collect the 14 ML model answers
    const answers = collectModelAnswers(academic);

    // Keep additional student information separate
    const studentProfile = {
        academic: academic,
        technical_skills: technicalSkills,
        projects: projects,
        interests: interests,
        programming_skill: programmingSkill,
        activities: activities,
        career_aspirations: careerAspirations
    };

    // Prepare complete student data
    const studentData = {
        academic: academic,
        technical_skills: technicalSkills,
        projects: projects,
        interests: interests,
        programming_skill: programmingSkill,
        activities: activities,
        career_aspirations: careerAspirations,
        answers: answers,
        student_profile: studentProfile
    };

    // Validate assessment information
    if (!validateAssessment(studentData)) {
        return;
    }

    // Save assessment information temporarily
    sessionStorage.setItem(
        "techPathAssessment",
        JSON.stringify(studentData)
    );

    // Remove any previous recommendation
    sessionStorage.removeItem("techPathRecommendations");

    console.log("TechPath Student Assessment:", studentData);
    console.log("ML Model Answers:", answers);

    // Activate loading state
    const originalButtonText = generateButton.innerHTML;

    generateButton.disabled = true;
    generateButton.innerHTML = "Analyzing Your Responses...";

    generateButton.style.opacity = "0.7";
    generateButton.style.cursor = "not-allowed";

    // Send assessment answers to the ML backend
    try {

        const recommendationData =
            await getCareerRecommendations(answers);

        // Save the backend response
        sessionStorage.setItem(
            "techPathRecommendations",
            JSON.stringify(recommendationData)
        );

        console.log(
            "TechPath ML Recommendations:",
            recommendationData
        );

        // Navigate to results page
        window.location.href = "results.html";


    } catch (error) {

        console.error(
            "Career recommendation failed:",
            error
        );

        const errorMessage = document.getElementById("assessmentError");

        errorMessage.textContent =
            "We couldn't generate your recommendations. Please check your internet connection and try again.";

        errorMessage.hidden = false;

    } finally {

        // Restore button if the page remains open
        generateButton.disabled = false;
        generateButton.innerHTML = originalButtonText;

        generateButton.style.opacity = "1";
        generateButton.style.cursor = "pointer";

    }

});
