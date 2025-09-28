// Investment Planning JavaScript
class InvestmentPlanning {
    constructor() {
        this.currentTab = 'profile-goals';
        this.userProfile = {};
        this.goals = [];
        this.googleApiKey = 'AIzaSyAJzTFDur1PC0bM4zhg3QRqxqIAbSTppyA';
        this.init();
    }

    init() {
        this.setupTabSwitching();
        this.setupProfileGoals();
        this.setupProductSelection();
        this.setupMobileMenu();
    }

    setupTabSwitching() {
        const tabs = ['profile-goals', 'products', 'education'];
        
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

    setupProfileGoals() {
        const form = document.getElementById('profile-goals-form');
        const loader = document.getElementById('profile-goals-loader');
        const results = document.getElementById('profile-goals-results');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            loader.classList.remove('hidden');
            results.innerHTML = '';

            const formData = new FormData(form);
            const profile = {
                age: parseInt(document.getElementById('age').value),
                income: parseInt(document.getElementById('income').value),
                experience: document.getElementById('experience').value,
                riskTolerance: formData.get('risk-tolerance')
            };

            const goal = {
                type: document.getElementById('goal-type').value,
                targetAmount: parseInt(document.getElementById('target-amount').value),
                timeHorizon: parseInt(document.getElementById('time-horizon').value),
                currentSavings: parseInt(document.getElementById('current-savings').value),
                monthlyContribution: parseInt(document.getElementById('monthly-contribution').value)
            };

            this.userProfile = profile;
            this.goals.push(goal);

            try {
                const response = await fetch('/api/investment-profile-goals', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ profile, goal })
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const responseText = await response.text();
                console.log('Raw response:', responseText); // Debug log
                
                let data;
                try {
                    data = JSON.parse(responseText);
                } catch (parseError) {
                    console.error('JSON parse error:', parseError);
                    console.error('Response text:', responseText);
                    throw new Error('Invalid JSON response from server');
                }
                
                if (data.result) {
                    results.innerHTML = this.renderProfileGoalsResults(data);
                } else {
                    results.innerHTML = '<div class="text-red-600">Error analyzing profile and goals. Please try again.</div>';
                }
            } catch (error) {
                console.error('API Error:', error);
                results.innerHTML = `<div class="text-red-600">Error: ${error.message}</div>`;
            }

            loader.classList.add('hidden');
        });
    }

    renderRiskResults(data) {
        const riskLevel = data.riskLevel || 'moderate';
        const riskClass = `risk-${riskLevel}`;
        
        return `
            <div class="space-y-4">
                <div class="text-center">
                    <div class="text-3xl font-bold text-gray-800 mb-2">${data.riskScore || 75}/100</div>
                    <div class="risk-indicator ${riskClass}">${riskLevel.toUpperCase()}</div>
                </div>
                <div class="space-y-3">
                    <div>
                        <h4 class="font-semibold text-gray-800">Recommended Asset Allocation:</h4>
                        <div class="mt-2 space-y-2">
                            <div class="flex justify-between">
                                <span>Equity:</span>
                                <span class="font-semibold">${data.equityAllocation || 60}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Debt:</span>
                                <span class="font-semibold">${data.debtAllocation || 30}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Cash:</span>
                                <span class="font-semibold">${data.cashAllocation || 10}%</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-800">Risk Capacity:</h4>
                        <p class="text-sm text-gray-600">${data.riskCapacity || 'Moderate risk capacity based on your profile'}</p>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-800">Investment Recommendations:</h4>
                        <ul class="text-sm text-gray-600 list-disc list-inside">
                            ${(data.recommendations || ['Diversified mutual funds', 'Government securities', 'Corporate bonds']).map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    renderProfileGoalsResults(data) {
        const riskClass = `risk-${data.riskLevel}`;
        
        return `
            <div class="space-y-6">
                <!-- Risk Assessment -->
                <div class="bg-gray-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800 mb-2">Risk Assessment</h4>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">Risk Score:</span>
                        <div class="flex items-center">
                            <div class="w-32 bg-gray-200 rounded-full h-2 mr-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: ${data.riskScore}%"></div>
                            </div>
                            <span class="text-sm font-semibold">${data.riskScore}/100</span>
                        </div>
                    </div>
                    <div class="mt-2">
                        <span class="text-sm text-gray-600">Risk Level: </span>
                        <span class="risk-indicator ${riskClass}">${data.riskLevel.charAt(0).toUpperCase() + data.riskLevel.slice(1)}</span>
                    </div>
                </div>

                <!-- Financial Calculations -->
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800 mb-3">Financial Calculations</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Future Value (SIP):</span>
                            <span class="font-semibold text-green-600">₹${data.futureValue.toLocaleString()}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Present Value Needed:</span>
                            <span class="font-semibold text-blue-600">₹${data.presentValueNeeded.toLocaleString()}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Required Monthly Contribution:</span>
                            <span class="font-semibold text-purple-600">₹${data.requiredMonthlyContribution.toLocaleString()}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Years to Double Investment:</span>
                            <span class="font-semibold text-orange-600">${data.yearsToDouble} years</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Expected ROI:</span>
                            <span class="font-semibold text-green-600">${data.roi}%</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Annualized ROI:</span>
                            <span class="font-semibold text-blue-600">${data.annualizedROI}%</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Effective Annual Rate:</span>
                            <span class="font-semibold text-purple-600">${data.effectiveAnnualRate}%</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Goal Feasibility:</span>
                            <span class="font-semibold ${data.feasibility === 'Achievable' ? 'text-green-600' : data.feasibility === 'Challenging' ? 'text-yellow-600' : 'text-red-600'}">${data.feasibility}</span>
                        </div>
                    </div>
                </div>

                <!-- Asset Allocation -->
                <div class="bg-green-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800 mb-3">Recommended Asset Allocation</h4>
                    <div class="space-y-2">
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Equity:</span>
                            <div class="flex items-center">
                                <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${data.equityAllocation}%"></div>
                                </div>
                                <span class="text-sm font-semibold">${data.equityAllocation}%</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Debt:</span>
                            <div class="flex items-center">
                                <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                    <div class="bg-green-600 h-2 rounded-full" style="width: ${data.debtAllocation}%"></div>
                                </div>
                                <span class="text-sm font-semibold">${data.debtAllocation}%</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Cash:</span>
                            <div class="flex items-center">
                                <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                    <div class="bg-yellow-600 h-2 rounded-full" style="width: ${data.cashAllocation}%"></div>
                                </div>
                                <span class="text-sm font-semibold">${data.cashAllocation}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- AI Analysis -->
                <div class="bg-white border border-gray-200 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800 mb-2">AI Analysis & Recommendations</h4>
                    <div class="text-sm text-gray-700 whitespace-pre-line">${data.result}</div>
                </div>

                <!-- Investment Recommendations -->
                <div class="bg-purple-50 p-4 rounded-lg">
                    <h4 class="font-semibold text-gray-800 mb-3">Investment Recommendations</h4>
                    <ul class="space-y-2 text-sm">
                        ${data.recommendations.map(rec => `<li class="flex items-start"><span class="text-purple-600 mr-2">•</span><span>${rec}</span></li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    setupGoalSetting() {
        const form = document.getElementById('goals-form');
        const loader = document.getElementById('goal-loader');
        const results = document.getElementById('goal-results');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            loader.classList.remove('hidden');
            results.innerHTML = '';

            const goal = {
                type: document.getElementById('goal-type').value,
                targetAmount: parseInt(document.getElementById('target-amount').value),
                timeHorizon: parseInt(document.getElementById('time-horizon').value),
                currentSavings: parseInt(document.getElementById('current-savings').value),
                monthlyContribution: parseInt(document.getElementById('monthly-contribution').value)
            };

            this.goals.push(goal);

            try {
                const response = await fetch('/api/investment-goal-analysis', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ goal, userProfile: this.userProfile })
                });

                const data = await response.json();
                
                if (data.result) {
                    results.innerHTML = this.renderGoalResults(data, goal);
                } else {
                    results.innerHTML = '<div class="text-red-600">Error analyzing goal. Please try again.</div>';
                }
            } catch (error) {
                results.innerHTML = `<div class="text-red-600">Error: ${error.message}</div>`;
            }

            loader.classList.add('hidden');
        });
    }

    renderGoalResults(data, goal) {
        const requiredReturn = data.requiredReturn || 12;
        const feasibility = data.feasibility || 'Achievable';
        const feasibilityClass = feasibility === 'Achievable' ? 'text-green-600' : 'text-red-600';
        
        return `
            <div class="space-y-4">
                <div class="text-center">
                    <div class="text-2xl font-bold text-gray-800 mb-2">${feasibility}</div>
                    <div class="${feasibilityClass} font-semibold">Goal Feasibility</div>
                </div>
                <div class="space-y-3">
                    <div>
                        <h4 class="font-semibold text-gray-800">Required Annual Return:</h4>
                        <p class="text-lg font-semibold text-blue-600">${requiredReturn}%</p>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-800">Projected Value:</h4>
                        <p class="text-lg font-semibold text-green-600">₹${data.projectedValue?.toLocaleString('en-IN') || '0'}</p>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-800">Monthly Investment Needed:</h4>
                        <p class="text-lg font-semibold text-purple-600">₹${data.monthlyInvestment?.toLocaleString('en-IN') || '0'}</p>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-800">Recommendations:</h4>
                        <ul class="text-sm text-gray-600 list-disc list-inside">
                            ${(data.recommendations || ['Consider increasing monthly contribution', 'Review investment horizon', 'Diversify across asset classes']).map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    setupProductSelection() {
        const searchBtn = document.getElementById('search-investments');
        const loader = document.getElementById('products-loader');
        const productsContainer = document.getElementById('investment-products');

        searchBtn.addEventListener('click', async () => {
            loader.classList.remove('hidden');
            productsContainer.innerHTML = '';

            try {
                // Search for best mutual funds
                const mutualFunds = await this.searchGoogle('best mutual funds India 2024');
                
                // Search for best fixed deposits
                const fixedDeposits = await this.searchGoogle('best fixed deposit rates India 2024');
                
                // Search for best stocks
                const stocks = await this.searchGoogle('best stocks to buy India 2024');

                productsContainer.innerHTML = this.renderInvestmentProducts({
                    mutualFunds,
                    fixedDeposits,
                    stocks
                });
            } catch (error) {
                productsContainer.innerHTML = `<div class="text-red-600">Error searching for investment products: ${error.message}</div>`;
            }

            loader.classList.add('hidden');
        });
    }

    async searchGoogle(query) {
        try {
            const response = await fetch(`https://www.googleapis.com/customsearch/v1?key=${this.googleApiKey}&cx=017576662512468239146:omuauf_lfve&q=${encodeURIComponent(query)}`);
            const data = await response.json();
            
            return data.items ? data.items.slice(0, 5) : [];
        } catch (error) {
            console.error('Google Search API Error:', error);
            return [];
        }
    }

    renderInvestmentProducts(data) {
        let html = '';

        // Mutual Funds - Top 5 Results
        if (data.mutualFunds.length > 0) {
            html += `
                <div class="col-span-full mb-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">📈 Top 5 Mutual Funds (India 2024)</h3>
                    <div class="space-y-3">
            `;
            
            data.mutualFunds.forEach((fund, index) => {
                html += `
                    <div class="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                        <div class="flex justify-between items-start">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-800 mb-1">${index + 1}. ${fund.title}</h4>
                                <p class="text-sm text-gray-600 mb-2">${fund.snippet}</p>
                                <div class="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>Risk: Moderate</span>
                                    <span>Min: ₹500</span>
                                    <span>Expected Return: 12-15%</span>
                                </div>
                            </div>
                            <div class="ml-4">
                                <a href="${fund.link}" target="_blank" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm">
                                    View Details
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        }

        // Fixed Deposits - Top 5 Results
        if (data.fixedDeposits.length > 0) {
            html += `
                <div class="col-span-full mb-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">🏦 Top 5 Fixed Deposits (India 2024)</h3>
                    <div class="space-y-3">
            `;
            
            data.fixedDeposits.forEach((fd, index) => {
                html += `
                    <div class="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                        <div class="flex justify-between items-start">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-800 mb-1">${index + 1}. ${fd.title}</h4>
                                <p class="text-sm text-gray-600 mb-2">${fd.snippet}</p>
                                <div class="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>Risk: Conservative</span>
                                    <span>Min: ₹1,000</span>
                                    <span>Interest Rate: 6-7%</span>
                                </div>
                            </div>
                            <div class="ml-4">
                                <a href="${fd.link}" target="_blank" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm">
                                    View Details
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        }

        // Stocks - Top 5 Results
        if (data.stocks.length > 0) {
            html += `
                <div class="col-span-full mb-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">📊 Top 5 Stocks to Buy (India 2024)</h3>
                    <div class="space-y-3">
            `;
            
            data.stocks.forEach((stock, index) => {
                html += `
                    <div class="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                        <div class="flex justify-between items-start">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-800 mb-1">${index + 1}. ${stock.title}</h4>
                                <p class="text-sm text-gray-600 mb-2">${stock.snippet}</p>
                                <div class="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>Risk: Aggressive</span>
                                    <span>Min: ₹100</span>
                                    <span>Expected Return: 15-20%</span>
                                </div>
                            </div>
                            <div class="ml-4">
                                <a href="${stock.link}" target="_blank" class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition text-sm">
                                    View Details
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        }

        return html || '<div class="text-center text-gray-500">No investment products found. Please try again.</div>';
    }

    setupAssetAllocation() {
        // Asset allocation logic will be implemented here
        console.log('Asset allocation setup');
    }

    renderAllocationChart() {
        const ctx = document.getElementById('allocation-chart');
        if (!ctx) return;

        if (this.charts.allocation) {
            this.charts.allocation.destroy();
        }

        const allocationData = this.userProfile.riskTolerance === 'conservative' ? 
            { equity: 30, debt: 50, cash: 20 } :
            this.userProfile.riskTolerance === 'aggressive' ?
            { equity: 80, debt: 15, cash: 5 } :
            { equity: 60, debt: 30, cash: 10 };

        this.charts.allocation = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Equity', 'Debt', 'Cash'],
                datasets: [{
                    data: [allocationData.equity, allocationData.debt, allocationData.cash],
                    backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    setupTracking() {
        // Tracking logic will be implemented here
        console.log('Tracking setup');
    }

    renderTrackingChart() {
        const ctx = document.getElementById('tracking-chart');
        if (!ctx) return;

        if (this.charts.tracking) {
            this.charts.tracking.destroy();
        }

        // Sample data for tracking chart
        const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const data = [100000, 105000, 110000, 108000, 115000, 120000];

        this.charts.tracking = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Portfolio Value',
                    data: data,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString('en-IN');
                            }
                        }
                    }
                }
            }
        });
    }

    setupSimulations() {
        const form = document.getElementById('simulation-form');
        const results = document.getElementById('simulation-results');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const marketShock = parseFloat(document.getElementById('market-shock').value);
            const drawdownDuration = parseInt(document.getElementById('drawdown-duration').value);

            try {
                const response = await fetch('/api/investment-simulation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        marketShock, 
                        drawdownDuration, 
                        portfolio: this.portfolio,
                        userProfile: this.userProfile 
                    })
                });

                const data = await response.json();
                
                if (data.result) {
                    results.innerHTML = this.renderSimulationResults(data);
                } else {
                    results.innerHTML = '<div class="text-red-600">Error running simulation. Please try again.</div>';
                }
            } catch (error) {
                results.innerHTML = `<div class="text-red-600">Error: ${error.message}</div>`;
            }
        });
    }

    renderSimulationResults(data) {
        return `
            <div class="space-y-4">
                <div>
                    <h4 class="font-semibold text-gray-800">Scenario Impact:</h4>
                    <p class="text-sm text-gray-600">${data.scenarioDescription || 'Market shock scenario analysis'}</p>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-red-50 p-3 rounded">
                        <h5 class="font-semibold text-red-800">Worst Case</h5>
                        <p class="text-lg font-bold text-red-600">₹${data.worstCase?.toLocaleString('en-IN') || '0'}</p>
                    </div>
                    <div class="bg-green-50 p-3 rounded">
                        <h5 class="font-semibold text-green-800">Best Case</h5>
                        <p class="text-lg font-bold text-green-600">₹${data.bestCase?.toLocaleString('en-IN') || '0'}</p>
                    </div>
                </div>
                <div>
                    <h4 class="font-semibold text-gray-800">Recommendations:</h4>
                    <ul class="text-sm text-gray-600 list-disc list-inside">
                        ${(data.recommendations || ['Consider hedging strategies', 'Review risk tolerance', 'Diversify further']).map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    setupAlerts() {
        // Alerts logic will be implemented here
        console.log('Alerts setup');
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

// Initialize the investment planning when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new InvestmentPlanning();
});
