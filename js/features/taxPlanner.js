import { callGeminiAPI } from '../api.js';

export function initTaxPlanner() {
    const planBtn = document.getElementById('plan-taxes-btn');
    const taxLoader = document.getElementById('tax-loader');
    const taxOutput = document.getElementById('tax-output');

    if (!planBtn) return;

    planBtn.addEventListener('click', async () => {
        taxLoader.classList.remove('hidden');
        taxOutput.classList.add('hidden');
        planBtn.disabled = true;

        const userQuery = "Provide comprehensive tax planning advice for Indian taxpayers. Include information about:
        1. Income tax slabs and deductions available
        2. Tax-saving investment options (ELSS, PPF, NPS, etc.)
        3. Capital gains tax implications
        4. GST considerations for business owners
        5. Strategies to optimize tax liability legally
        Focus on current tax laws and practical implementation strategies.";

        const taxAdviceText = await callGeminiAPI(userQuery);

        taxOutput.textContent = taxAdviceText;
        taxLoader.classList.add('hidden');
        taxOutput.classList.remove('hidden');
        planBtn.disabled = false;
    });
}
