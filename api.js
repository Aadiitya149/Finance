// API integration for Gemini AI through our Express server
export async function callGeminiAPI(prompt) {
    try {
        const response = await fetch('/api/gemini', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        return data.result;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return `Sorry, there was an error fetching the AI response: ${error.message}`;
    }
}