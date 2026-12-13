
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. RETRIEVE ASSESSMENT DATA
    // =====================================

    const savedData = sessionStorage.getItem("techPathAssessment");

    if (!savedData) {
        alert("No assessment data found. Please complete the assessment first.");
        window.location.href = "assessment.html";
        return;
    }

    const assessment = JSON.parse(savedData);


    // =====================================
    // 2. HELPER FUNCTIONS
    // =====================================

    // Prevent user-entered text from being interpreted as HTML
    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    };

    // Convert values into readable labels
    const formatLabel = (value) => {
        return String(value ?? "")
            .replaceAll("_", " ")
            .replace(/\b\w/g, letter => letter.toUpperCase());
    };

    const displayValue = (value) => {
        return value ? escapeHTML(formatLabel(value)) : "Not provided";
    };


    // =====================================
    // 3. STUDENT PROFILE
    // =====================================

    const profileContainer =
        document.getElementById("submittedProfile");

    const academic = assessment.academic || {};
    const units = academic.units || [];
    const skills = assessment.technical_skills || {};
    const projects = assessment.projects || [];
    const interests = assessment.interests || [];
    const activities = assessment.activities || [];

    if (profileContainer) {

        profileContainer.innerHTML = `

            <div class="profile-card">
                <h3>Academic Background</h3>

                <p><strong>Programme:</strong>
                    ${displayValue(academic.programme)}
                </p>

                <p><strong>Year of Study:</strong>
                    ${displayValue(academic.year_of_study)}
                </p>

                <p><strong>CGPA:</strong>
                    ${
                        academic.cgpa !== undefined &&
                        academic.cgpa !== null &&
                        academic.cgpa !== ""
                            ? Number(academic.cgpa).toFixed(2) + " / 100"
                            : "Not provided"
                    }
                </p>

                <h4>Academic Units</h4>

                ${
                    units.length
                    ? units.map(unit => `
                        <p>
                            <strong>${escapeHTML(unit.unit_name)}:</strong>
                            ${displayValue(unit.performance)}
                        </p>
                    `).join("")
                    : "<p>No academic units added.</p>"
                }
            </div>

            <div class="profile-card">
                <h3>Technical Skills</h3>

                ${
                    Object.keys(skills).length
                    ? Object.entries(skills).map(([skill, level]) => `
                        <p>
                            <strong>${escapeHTML(formatLabel(skill))}:</strong>
                            ${displayValue(level)}
                        </p>
                    `).join("")
                    : "<p>No additional technical skills provided.</p>"
                }

                <p><strong>Overall Programming Level:</strong>
                    ${displayValue(assessment.programming_skill)}
                </p>
            </div>

            <div class="profile-card">
                <h3>Completed Projects</h3>

                ${
                    projects.length
                    ? projects.map(project => `
                        <div class="project-summary">

                            <h4>${escapeHTML(project.title)}</h4>

                            <p><strong>Category:</strong>
                                ${displayValue(project.category)}
                            </p>

                            <p><strong>Technologies:</strong>
                                ${escapeHTML((project.technologies || []).join(", ") || "Not provided")}
                            </p>

                            <p><strong>Your Role:</strong>
                                ${displayValue(project.role)}
                            </p>

                            <p><strong>Status:</strong>
                                ${displayValue(project.status)}
                            </p>

                            ${
                                project.description
                                ? `<p><strong>Description:</strong>
                                    ${escapeHTML(project.description)}
                                   </p>`
                                : ""
                            }

                        </div>
                    `).join("")
                    : "<p>No projects added.</p>"
                }
            </div>

            <div class="profile-card">
                <h3>Computing Interests</h3>

                <p>
                    ${
                        interests.length
                        ? interests.map(item => escapeHTML(formatLabel(item))).join(", ")
                        : "No interests provided."
                    }
                </p>
            </div>

            <div class="profile-card">
                <h3>Preferred Activities</h3>

                <p>
                    ${
                        activities.length
                        ? activities.map(item => escapeHTML(formatLabel(item))).join(", ")
                        : "No activities provided."
                    }
                </p>
            </div>

            <div class="profile-card">
                <h3>Career Aspirations</h3>
                <p>${displayValue(assessment.career_aspirations)}</p>
            </div>

        `;
    }


    // =====================================
    // 4. COMPUTING FIELD DESCRIPTIONS
    // =====================================

    const fieldDescriptions = {

        software_development: {
            name: "Software Development",
            description: "Explore building applications, software systems and digital solutions."
        },

        networking: {
            name: "Computer Networking",
            description: "Explore network infrastructure, routers, switches and communication systems."
        },

        cybersecurity: {
            name: "Cybersecurity",
            description: "Explore protecting computer systems, networks and digital information."
        },

        artificial_intelligence: {
            name: "Artificial Intelligence & Machine Learning",
            description: "Explore intelligent systems, data analysis and machine learning."
        },

        ai_ml: {
            name: "Artificial Intelligence & Machine Learning",
            description: "Explore intelligent systems, data analysis and machine learning."
        },

        database_management: {
            name: "Database Management",
            description: "Explore storing, organizing and managing information using databases."
        },

        web_development: {
            name: "Web Development",
            description: "Explore creating interactive websites and web applications."
        }
    };


    // =====================================
    // 5. MATCHING COMPUTING FIELDS
    // =====================================

    const matchingContainer =
        document.getElementById("matchingFields");

    const matchedFields = [
        ...new Set(interests)
    ]
        .filter(interest => fieldDescriptions[interest])
        .map(interest => fieldDescriptions[interest]);

    if (matchingContainer) {

        matchingContainer.innerHTML = matchedFields.length
            ? matchedFields.map(field => `
                <div class="career-card">
                    <h3>${escapeHTML(field.name)}</h3>
                    <p>${escapeHTML(field.description)}</p>
                </div>
            `).join("")
            : "<p>No matching computing fields found.</p>";
    }


    // =====================================
    // 6. AI-POWERED CAREER RECOMMENDATIONS
    // =====================================

    const careerContainer =
        document.getElementById("careerRecommendations");

    const savedRecommendations =
        sessionStorage.getItem("techPathRecommendations");

    const aiElements = {

        name: document.getElementById("specializationName"),

        description: document.getElementById("specializationDescription"),

        status: document.getElementById("recommendationStatus"),

        confidence: document.getElementById("predictionConfidence"),

        confidenceValue: document.getElementById("confidenceValue"),

        skills: document.getElementById("recommendedSkills"),

        explanation: document.getElementById("recommendationExplanation")

    };


    // =====================================
    // 7. HANDLE MISSING AI RECOMMENDATIONS
    // =====================================

    if (!savedRecommendations) {

        if (careerContainer) {
            careerContainer.innerHTML = `
                <p>
                    AI recommendations are not available.
                    Please complete the assessment again.
                </p>
            `;
        }

        if (aiElements.status) {
            aiElements.status.textContent =
                "AI recommendations unavailable";
        }

    } else {

        try {

            const recommendationData =
                JSON.parse(savedRecommendations);

            const recommendations =
                recommendationData.recommendations;

            if (!Array.isArray(recommendations) ||
                recommendations.length === 0) {

                throw new Error(
                    "No AI recommendations were returned."
                );

            }


            // =====================================
            // 8. DISPLAY TOP AI RECOMMENDATION
            // =====================================

            const topCareer = recommendations[0];

            const matchPercent =
                Number(topCareer.match_percent) || 0;

            if (aiElements.name) {

                aiElements.name.textContent =
                    topCareer.career || "Career recommendation";

            }

            if (aiElements.description) {

                aiElements.description.textContent =
                    topCareer.description || "";

            }

            if (aiElements.status) {

                aiElements.status.textContent =
                    "AI recommendations generated successfully";

            }

            if (aiElements.confidenceValue) {

                aiElements.confidenceValue.textContent =
                    `${matchPercent.toFixed(1)}%`;

            }

            if (aiElements.confidence) {

                aiElements.confidence.style.width =
                    `${Math.min(100, Math.max(0, matchPercent))}%`;

            }

            if (aiElements.explanation) {

                aiElements.explanation.textContent =
                    topCareer.why || "No explanation provided.";

            }


            // =====================================
            // 9. DISPLAY SKILLS TO BUILD
            // =====================================

            const skillsToBuild =
                Array.isArray(topCareer.skills_to_build)
                    ? topCareer.skills_to_build
                    : [];

            if (aiElements.skills) {

                aiElements.skills.innerHTML =
                    skillsToBuild.length
                        ? skillsToBuild.map(skill => `
                            <li>${escapeHTML(skill)}</li>
                        `).join("")
                        : "<li>No additional skills specified.</li>";

            }


            // =====================================
            // 10. DISPLAY ALL AI CAREER RESULTS
            // =====================================

            if (careerContainer) {

                careerContainer.innerHTML =
                    recommendations.map(career => {

                        const percentage =
                            Number(career.match_percent) || 0;

                        const careerSkills =
                            Array.isArray(career.skills_to_build)
                                ? career.skills_to_build
                                : [];

                        return `

                            <div class="career-card">

                                <h3>
                                    ${escapeHTML(career.career)}
                                </h3>

                                <p>
                                    <strong>AI Match:</strong>
                                    ${percentage.toFixed(1)}%
                                </p>

                                <p>
                                    ${escapeHTML(career.description)}
                                </p>

                                <p>
                                    <strong>Why this career?</strong>
                                    ${escapeHTML(career.why)}
                                </p>

                                <h4>Skills to Build</h4>

                                ${
                                    careerSkills.length
                                        ? `<ul>
                                            ${careerSkills.map(skill => `
                                                <li>${escapeHTML(skill)}</li>
                                            `).join("")}
                                           </ul>`
                                        : "<p>No additional skills specified.</p>"
                                }

                                <h4>Starter Learning Path</h4>

                                <p>
                                    ${escapeHTML(career.starter_path)}
                                </p>

                            </div>

                        `;

                    }).join("");

            }


            // =====================================
            // 11. DEBUGGING INFORMATION
            // =====================================

            console.log(
                "TechPath AI Recommendations:",
                recommendationData
            );

        } catch (error) {

            console.error(
                "Error displaying AI recommendations:",
                error
            );

            if (careerContainer) {

                careerContainer.innerHTML = `
                    <p>
                        We received a response, but could not
                        display the AI recommendations.
                    </p>
                `;

            }

            if (aiElements.status) {

                aiElements.status.textContent =
                    "Unable to display AI recommendations";

            }

        }

    }

});
