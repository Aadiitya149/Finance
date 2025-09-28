// Advisor Dashboard JavaScript
class AdvisorDashboard {
    constructor() {
        this.currentTab = 'expert';
        this.init();
    }

    init() {
        this.setupTabSwitching();
        this.setupExpertGuidance();
        this.setupAIStrategy();
        this.setupClientCentric();
        this.setupMobileMenu();
    }

    setupTabSwitching() {
        const tabs = ['expert', 'ai', 'client'];
        
        tabs.forEach(tab => {
            const tabButton = document.getElementById(`${tab}-tab`);
            const tabContent = document.getElementById(`${tab}-content`);
            
            tabButton.addEventListener('click', () => {
                // Remove active class from all tabs
                tabs.forEach(t => {
                    const btn = document.getElementById(`${t}-tab`);
                    const content = document.getElementById(`${t}-content`);
                    btn.className = 'tab-button inactive';
                    content.classList.add('hidden');
                });
                
                // Add active class to clicked tab
                tabButton.className = 'tab-button active';
                tabContent.classList.remove('hidden');
                this.currentTab = tab;
            });
        });
    }

    setupExpertGuidance() {
        const getAdviceBtn = document.getElementById('get-expert-advice');
        const loader = document.getElementById('expert-loader');
        const output = document.getElementById('expert-output');

        getAdviceBtn.addEventListener('click', async () => {
            const question = document.getElementById('expert-question').value;
            const age = document.getElementById('expert-age').value;
            const income = document.getElementById('expert-income').value;
            const experience = document.getElementById('expert-experience').value;

            if (!question.trim()) {
                alert('Please enter your financial question.');
                return;
            }

            loader.classList.remove('hidden');
            output.classList.add('hidden');
            getAdviceBtn.disabled = true;

            try {
                const userProfile = {
                    age: parseInt(age) || 30,
                    annualIncome: parseInt(income) || 1000000,
                    investmentExperience: experience
                };

                const response = await fetch('/api/expert-guidance', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userProfile, question })
                });

                const data = await response.json();
                
                if (data.result) {
                    output.textContent = `Advisor: ${data.advisor}\nExperience: ${data.experience}\nSpecialization: ${data.specialization}\n\n${data.result}`;
                } else {
                    output.textContent = 'Sorry, there was an error getting expert advice. Please try again.';
                }
            } catch (error) {
                output.textContent = `Error: ${error.message}`;
            }

            loader.classList.add('hidden');
            output.classList.remove('hidden');
            getAdviceBtn.disabled = false;
        });
    }

    setupAIStrategy() {
        const getStrategyBtn = document.getElementById('get-ai-strategy');
        const loader = document.getElementById('ai-loader');
        const output = document.getElementById('ai-output');

        getStrategyBtn.addEventListener('click', async () => {
            const portfolioValue = document.getElementById('ai-portfolio-value').value;
            const riskProfile = document.getElementById('ai-risk-profile').value;
            const horizon = document.getElementById('ai-horizon').value;
            const holdings = document.getElementById('ai-holdings').value;

            if (!portfolioValue.trim()) {
                alert('Please enter your portfolio value.');
                return;
            }

            loader.classList.remove('hidden');
            output.classList.add('hidden');
            getStrategyBtn.disabled = true;

            try {
                const portfolio = {
                    value: parseInt(portfolioValue),
                    holdings: holdings,
                    horizon: horizon
                };

                const marketData = {
                    timestamp: new Date().toISOString(),
                    analysisType: 'comprehensive'
                };

                const response = await fetch('/api/ai-strategy', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ portfolio, marketData, riskProfile })
                });

                const data = await response.json();
                
                if (data.result) {
                    output.textContent = `AI Model: ${data.aiModel}\nData Points: ${data.dataPoints}\nAccuracy: ${data.accuracy}\n\n${data.result}`;
                } else {
                    output.textContent = 'Sorry, there was an error generating AI strategy. Please try again.';
                }
            } catch (error) {
                output.textContent = `Error: ${error.message}`;
            }

            loader.classList.add('hidden');
            output.classList.remove('hidden');
            getStrategyBtn.disabled = false;
        });
    }

    setupClientCentric() {
        const getPlanBtn = document.getElementById('get-client-plan');
        const loader = document.getElementById('client-loader');
        const output = document.getElementById('client-output');

        getPlanBtn.addEventListener('click', async () => {
            const goals = document.getElementById('client-goals').value;
            const timeline = document.getElementById('client-timeline').value;
            const communication = document.getElementById('client-communication').value;
            const requirements = document.getElementById('client-requirements').value;

            if (!goals.trim()) {
                alert('Please enter your financial goals.');
                return;
            }

            loader.classList.remove('hidden');
            output.classList.add('hidden');
            getPlanBtn.disabled = true;

            try {
                const clientData = {
                    goals: goals,
                    timeline: timeline,
                    communication: communication,
                    requirements: requirements
                };

                const response = await fetch('/api/client-centric', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        goals: clientData.goals,
                        preferences: { communication: clientData.communication, requirements: clientData.requirements },
                        timeline: clientData.timeline
                    })
                });

                const data = await response.json();
                
                if (data.result) {
                    output.textContent = `Approach: ${data.approach}\nCommitment: ${data.commitment}\nRelationship: ${data.relationship}\n\n${data.result}`;
                } else {
                    output.textContent = 'Sorry, there was an error creating your personalized plan. Please try again.';
                }
            } catch (error) {
                output.textContent = `Error: ${error.message}`;
            }

            loader.classList.add('hidden');
            output.classList.remove('hidden');
            getPlanBtn.disabled = false;
        });
    }

    setupMobileMenu() {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
            mobileMenu.classList.toggle('hidden');
            mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
        });
    }
}

// Initialize the dashboard when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdvisorDashboard();
});
