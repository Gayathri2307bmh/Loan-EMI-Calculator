// DOM Elements
const loanAmountInput = document.getElementById('loanAmount');
const interestRateInput = document.getElementById('interestRate');
const tenureInput = document.getElementById('tenure');

const emiResult = document.getElementById('emiResult');
const totalAmountResult = document.getElementById('totalAmount');
const totalInterestResult = document.getElementById('totalInterest');

const principalBreakdown = document.getElementById('principalBreakdown');
const interestBreakdown = document.getElementById('interestBreakdown');

const tableBody = document.getElementById('tableBody');
const showAllBtn = document.getElementById('showAllBtn');
const showYearlyBtn = document.getElementById('showYearlyBtn');

let chart = null;
let amortizationData = [];
let isYearlyView = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeChart();
    calculateAndUpdate();
    
    // Add event listeners for real-time updates
    loanAmountInput.addEventListener('input', calculateAndUpdate);
    interestRateInput.addEventListener('input', calculateAndUpdate);
    tenureInput.addEventListener('input', calculateAndUpdate);

    // View toggle buttons
    showAllBtn.addEventListener('click', () => {
        isYearlyView = false;
        showAllBtn.classList.add('active');
        showYearlyBtn.classList.remove('active');
        populateTable();
    });

    showYearlyBtn.addEventListener('click', () => {
        isYearlyView = true;
        showYearlyBtn.classList.add('active');
        showAllBtn.classList.remove('active');
        populateTable();
    });
});

/**
 * Calculate EMI and Update all UI elements
 * EMI Formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * Where:
 *   P = Loan Principal
 *   r = Monthly Interest Rate
 *   n = Number of months
 */
function calculateAndUpdate() {
    const loanAmount = parseFloat(loanAmountInput.value) || 0;
    const annualRate = parseFloat(interestRateInput.value) || 0;
    const years = parseFloat(tenureInput.value) || 0;

    // Validate inputs
    if (loanAmount <= 0 || annualRate < 0 || years <= 0) {
        resetUI();
        return;
    }

    // Calculate monthly values
    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = years * 12;

    // Calculate EMI using the formula
    let emi = 0;
    if (monthlyRate === 0) {
        // If interest rate is 0, simple division
        emi = loanAmount / numberOfMonths;
    } else {
        const numerator = monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths);
        const denominator = Math.pow(1 + monthlyRate, numberOfMonths) - 1;
        emi = loanAmount * (numerator / denominator);
    }

    // Calculate totals
    const totalAmount = emi * numberOfMonths;
    const totalInterest = totalAmount - loanAmount;

    // Update result displays
    emiResult.textContent = formatCurrency(emi);
    totalAmountResult.textContent = formatCurrency(totalAmount);
    totalInterestResult.textContent = formatCurrency(totalInterest);

    principalBreakdown.textContent = formatCurrency(loanAmount);
    interestBreakdown.textContent = formatCurrency(totalInterest);

    // Generate amortization schedule
    generateAmortizationSchedule(loanAmount, monthlyRate, emi, numberOfMonths);

    // Update chart
    updateChart(loanAmount, totalInterest);

    // Populate table
    populateTable();
}

/**
 * Generate complete amortization schedule
 */
function generateAmortizationSchedule(principal, monthlyRate, emi, months) {
    amortizationData = [];
    let balance = principal;

    for (let month = 1; month <= months; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = emi - interestPayment;
        const newBalance = balance - principalPayment;

        amortizationData.push({
            month: month,
            openingBalance: balance,
            emiPayment: emi,
            principalPayment: principalPayment,
            interestPayment: interestPayment,
            closingBalance: Math.max(0, newBalance) // Avoid negative due to rounding
        });

        balance = Math.max(0, newBalance);
    }
}

/**
 * Populate amortization table with monthly or yearly view
 */
function populateTable() {
    tableBody.innerHTML = '';

    let displayData = amortizationData;

    // Convert to yearly view if needed
    if (isYearlyView && amortizationData.length > 0) {
        displayData = convertToYearlyView(amortizationData);
    }

    // Add rows to table
    displayData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.month}</td>
            <td>${formatCurrency(row.openingBalance)}</td>
            <td>${formatCurrency(row.emiPayment)}</td>
            <td>${formatCurrency(row.principalPayment)}</td>
            <td>${formatCurrency(row.interestPayment)}</td>
            <td>${formatCurrency(row.closingBalance)}</td>
        `;
        tableBody.appendChild(tr);
    });
}

/**
 * Convert monthly amortization data to yearly view
 */
function convertToYearlyView(monthlyData) {
    const yearlyData = [];
    let currentYear = 1;
    let yearStartBalance = monthlyData[0].openingBalance;
    let yearPrincipalSum = 0;
    let yearInterestSum = 0;
    let yearEndBalance = 0;
    let yearEmiCount = 0;

    monthlyData.forEach((month, index) => {
        yearPrincipalSum += month.principalPayment;
        yearInterestSum += month.interestPayment;
        yearEndBalance = month.closingBalance;
        yearEmiCount++;

        // Check if we've completed a year or reached the last month
        const isYearEnd = (index + 1) % 12 === 0;
        const isLastMonth = index === monthlyData.length - 1;

        if (isYearEnd || isLastMonth) {
            yearlyData.push({
                month: `Year ${currentYear}`,
                openingBalance: yearStartBalance,
                emiPayment: yearPrincipalSum + yearInterestSum,
                principalPayment: yearPrincipalSum,
                interestPayment: yearInterestSum,
                closingBalance: yearEndBalance
            });

            currentYear++;
            yearStartBalance = yearEndBalance;
            yearPrincipalSum = 0;
            yearInterestSum = 0;
        }
    });

    return yearlyData;
}

/**
 * Initialize Chart.js pie chart
 */
function initializeChart() {
    const ctx = document.getElementById('breakdownChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Principal Amount', 'Total Interest Paid'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#667eea', '#ed8936'],
                borderColor: ['#667eea', '#ed8936'],
                borderWidth: 3,
                borderRadius: 8,
                hoverBorderWidth: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const value = context.parsed;
                            const percentage = ((value / total) * 100).toFixed(1);
                            return context.label + ': ' + formatCurrency(value) + ' (' + percentage + '%)';
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14 },
                    bodyFont: { size: 13 },
                    cornerRadius: 8,
                    displayColors: true
                },
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: { size: 13, weight: '600' },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            }
        }
    });
}

/**
 * Update pie chart with new data
 */
function updateChart(principal, interest) {
    if (chart) {
        chart.data.datasets[0].data = [principal, interest];
        chart.update('none'); // Update without animation for smooth real-time updates
    }
}

/**
 * Format number as currency
 */
function formatCurrency(amount) {
    if (!isFinite(amount)) return '₹0';
    
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    }).format(amount);
}

/**
 * Reset UI when inputs are invalid
 */
function resetUI() {
    emiResult.textContent = '₹0';
    totalAmountResult.textContent = '₹0';
    totalInterestResult.textContent = '₹0';
    principalBreakdown.textContent = '₹0';
    interestBreakdown.textContent = '₹0';
    tableBody.innerHTML = '';
    if (chart) {
        chart.data.datasets[0].data = [0, 0];
        chart.update('none');
    }
}
