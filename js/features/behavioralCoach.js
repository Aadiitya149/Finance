import { callGeminiAPI } from '../api.js';

export function initBehavioralCoach() {
    const coachBtn = document.getElementById('get-coaching-btn');
    const coachLoader = document.getElementById('coach-loader');
    const coachOutput = document.getElementById('coach-output');

    if (!coachBtn) return;

    coachBtn.addEventListener('click', async () => {
        coachLoader.classList.remove('hidden');
        coachOutput.classList.add('hidden');
        coachBtn.disabled = true;

        const userQuery = "Act as a behavioral finance coach. Provide advice on common psychological biases that affect investment decisions, such as loss aversion, herd mentality, overconfidence, and anchoring. Give practical strategies to overcome these biases and make more rational financial decisions. Focus on actionable tips for Indian investors.";

        const coachingText = await callGeminiAPI(userQuery);

        coachOutput.textContent = coachingText;
        coachLoader.classList.add('hidden');
        coachOutput.classList.remove('hidden');
        coachBtn.disabled = false;
    });
}
