import { callGeminiAPI } from '../api.js';

export function initPortfolioAdvisor() {
    const analyzeBtn = document.getElementById('analyze-portfolio-btn');
    const portfolioLoader = document.getElementById('portfolio-loader');
    const portfolioOutput = document.getElementById('portfolio-output');

    if (!analyzeBtn) return;

    analyzeBtn.addEventListener('click', async () => {
        portfolioLoader.classList.remove('hidden');
        portfolioOutput.classList.add('hidden');
        analyzeBtn.disabled = true;

        const userQuery = "Provide general portfolio diversification advice for Indian investors. Include recommendations for different asset classes like equity mutual funds, debt funds, gold, real estate, and government securities. Focus on risk management and long-term wealth building strategies suitable for the Indian market.";

        const adviceText = await callGeminiAPI(userQuery);

        portfolioOutput.textContent = adviceText;
        portfolioLoader.classList.add('hidden');
        portfolioOutput.classList.remove('hidden');
        analyzeBtn.disabled = false;
    });
}
