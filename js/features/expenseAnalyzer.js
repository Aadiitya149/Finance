import { callGeminiAPI } from '../api.js';

export function initExpenseAnalyzer() {
    const analyzeBtn = document.getElementById('analyze-expenses-btn');
    const expenseLoader = document.getElementById('expense-loader');
    const expenseOutput = document.getElementById('expense-output');

    if (!analyzeBtn) return;

    analyzeBtn.addEventListener('click', async () => {
        expenseLoader.classList.remove('hidden');
        expenseOutput.classList.add('hidden');
        analyzeBtn.disabled = true;

        const userQuery = "Provide general expense analysis and budgeting advice for Indian households. Include tips on tracking expenses, identifying spending patterns, reducing unnecessary costs, and creating effective budgets. Focus on practical strategies that can help improve financial health and increase savings.";

        const adviceText = await callGeminiAPI(userQuery);

        expenseOutput.textContent = adviceText;
        expenseLoader.classList.add('hidden');
        expenseOutput.classList.remove('hidden');
        analyzeBtn.disabled = false;
    });
}

export function updateExpenseDashboard() {
    // Placeholder for expense dashboard updates
    console.log('Expense dashboard updated');
}
