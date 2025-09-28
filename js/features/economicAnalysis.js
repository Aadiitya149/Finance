import { callGeminiAPI } from '../api.js';

export function initEconomicAnalysis(getTotalSavings) {
    const analyzeBtn = document.getElementById('analyze-economy-btn');
    const economyLoader = document.getElementById('economy-loader');
    const economyOutput = document.getElementById('economy-output');

    if (!analyzeBtn) return;

    analyzeBtn.addEventListener('click', async () => {
        economyLoader.classList.remove('hidden');
        economyOutput.classList.add('hidden');
        analyzeBtn.disabled = true;

        const totalSavings = getTotalSavings ? getTotalSavings() : 0;
        
        const userQuery = `Analyze the current economic environment in India and its impact on personal savings of ₹${totalSavings.toLocaleString('en-IN')}. 
        Provide insights on:
        1. Current inflation trends and their impact on purchasing power
        2. Interest rate environment and its effect on savings
        3. Economic growth prospects and investment opportunities
        4. Recommendations for protecting and growing wealth in the current economic climate
        Keep the analysis practical and actionable for an individual investor.`;

        const analysisText = await callGeminiAPI(userQuery);

        economyOutput.textContent = analysisText;
        economyLoader.classList.add('hidden');
        economyOutput.classList.remove('hidden');
        analyzeBtn.disabled = false;
    });
}
