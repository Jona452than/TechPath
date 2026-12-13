
/* ==========================================
   TECHPATH - BACKEND API CONNECTION
========================================== */

// Backend configuration
const API_BASE_URL =
    "https://careerspecializationadvisor.onrender.com";

const RECOMMENDATION_ENDPOINT =
    `${API_BASE_URL}/api/v1/recommendations`;


/* ==========================================
   1. REQUEST CAREER RECOMMENDATIONS
========================================== */

async function getCareerRecommendations(answers) {

    try {

        // Prepare the request data
        const requestData = {
            answers: answers,
            top_k: 2
        };

        // Send assessment data to the backend
        const response = await fetch(RECOMMENDATION_ENDPOINT, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(requestData)

        });


        // Read the server response
        const data = await response.json();


        // Handle unsuccessful responses
        if (!response.ok) {

            throw new Error(
                data.message ||
                data.error ||
                `Request failed with status ${response.status}`
            );

        }


        // Validate the response structure
        if (!Array.isArray(data.recommendations)) {

            throw new Error(
                "Invalid response: recommendations array not found."
            );

        }


        // Return successful recommendations
        console.log("TechPath AI Recommendations:", data);

        return data;


    } catch (error) {

        console.error("TechPath API Error:", error);

        throw error;

    }

}
