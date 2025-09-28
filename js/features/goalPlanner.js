import { callGeminiAPI } from '../api.js';

export function initGoalPlanner() {
    const generatePlanBtn = document.getElementById('generate-plan');
    const planLoader = document.getElementById('plan-loader');
    const planOutput = document.getElementById('plan-output');

    if (!generatePlanBtn) return;

    generatePlanBtn.addEventListener('click', async () => {
        planLoader.classList.remove('hidden');
        planOutput.classList.add('hidden');
        generatePlanBtn.disabled = true;

        const goal = document.getElementById('financial-goal').value;
        const target = parseFloat(document.getElementById('target-amount').value);
        const timeframe = parseInt(document.getElementById('timeframe').value);
        const current = parseFloat(document.getElementById('current-goal-savings').value);

        if (!goal || !target || !timeframe) {
            planOutput.textContent = "Please fill in all the fields for your financial goal.";
            planLoader.classList.add('hidden');
            planOutput.classList.remove('hidden');
            generatePlanBtn.disabled = false;
            return;
        }

        const userQuery = `Act as an Indian financial planner. A user has a financial goal: "${goal}".
        - Target Amount: ₹${target}
        - Timeframe: ${timeframe} years
        - Current Savings for this goal: ₹${current}
        
        Please generate a simple, step-by-step savings plan. The plan should include:
        1. The required monthly investment to reach the goal.
        2. A suggested asset allocation strategy (e.g., percentage in equities, debt, etc.) suitable for this timeframe in India.
        3. Mention 1-2 specific types of investment products available in India (like SIPs in mutual funds, recurring deposits, etc.) that would be appropriate.
        The tone should be encouraging and motivational.`;

        const planText = await callGeminiAPI(userQuery);

        planOutput.textContent = planText;
        planLoader.classList.add('hidden');
        planOutput.classList.remove('hidden');
        generatePlanBtn.disabled = false;
    });
}
