# 💰 Loan EMI Calculator

A modern, interactive web-based Loan EMI (Equated Monthly Installment) calculator with real-time calculations and detailed amortization schedules.

## Features

### Core Functionality
- **Real-time EMI Calculation**: Instantly calculates EMI as you adjust loan amount, interest rate, or tenure
- **Comprehensive Results Display**:
  - Monthly EMI amount
  - Total amount to be paid
  - Total interest payable

### Bonus Features
1. **Principal vs Interest Breakdown**
   - Interactive pie chart showing the proportion of principal to interest
   - Detailed breakdown with exact amounts
   - Hover tooltips for detailed information

2. **Amortization Schedule**
   - Complete month-by-month breakdown showing:
     - Opening balance
     - EMI payment
     - Principal portion
     - Interest portion
     - Closing balance
   - **Toggle View**: Switch between monthly and yearly views
   - Scrollable table with sticky headers

## How to Use

1. **Open the Calculator**
   - Simply open `index.html` in any modern web browser
   - No installation or server setup required

2. **Enter Loan Details**
   - **Loan Amount (₹)**: Enter the principal amount you want to borrow
   - **Annual Interest Rate (%)**: Enter the yearly interest rate
   - **Tenure (Years)**: Enter the loan duration in years

3. **View Results**
   - The EMI and totals update instantly as you change values
   - Pie chart updates in real-time
   - Amortization schedule refreshes automatically

4. **Analyze Amortization**
   - View detailed monthly or yearly breakdown
   - See how each payment is split between principal and interest
   - Understand how your loan balance decreases over time

## Mathematical Formula

The EMI is calculated using the standard amortization formula:

```
EMI = P × r × (1+r)^n / ((1+r)^n - 1)

Where:
  P = Loan Principal Amount
  r = Monthly Interest Rate (Annual Rate / 12 / 100)
  n = Number of months (Tenure in years × 12)
```

## System Requirements

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or dependencies needed
- Works on desktop, tablet, and mobile devices

## Technical Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern responsive design with gradients and animations
- **JavaScript (ES6+)**: Real-time calculations and DOM manipulation
- **Chart.js**: Interactive pie chart for visualization

## Features Breakdown

### 1. Input Section
- Three input fields with validation
- Currency symbols and helpful labels
- Sensible default values included

### 2. Results Cards
- **EMI Card**: Monthly payment amount
- **Total Amount Card**: Total amount to be repaid
- **Interest Card**: Total interest paid over the loan period

### 3. Breakdown Chart
- Interactive doughnut chart showing principal vs interest ratio
- Color-coded legend for easy understanding
- Hover tooltips with percentage breakdown

### 4. Amortization Schedule
- **All Months View**: See every single month's details
- **Yearly View**: Aggregated view showing yearly summaries
- **Sticky Header**: Table header remains visible while scrolling
- **Responsive Design**: Table scrolls horizontally on small screens

## Example Calculation

**Input:**
- Loan Amount: ₹50,00,000 (50 Lakhs)
- Interest Rate: 8.5% per annum
- Tenure: 10 years

**Output:**
- Monthly EMI: ₹580,360 (approximately)
- Total Amount: ₹69,64,320
- Total Interest: ₹19,64,320

You can see in the amortization schedule how the interest portion decreases and principal portion increases with each payment.

## Responsive Design

The calculator is fully responsive and works seamlessly on:
- 🖥️ Desktop computers (1920px and above)
- 💻 Laptops and tablets (768px - 1920px)
- 📱 Mobile phones (320px - 768px)

## Notes

- All calculations are done in the browser (client-side)
- No data is sent to any server
- Results are accurate to the nearest rupee
- The amortization schedule accounts for rounding differences

## Future Enhancements (Optional)

- Export amortization schedule as PDF/Excel
- Compare multiple loan scenarios side-by-side
- Prepayment calculation feature
- Support for different payment frequencies
- Multi-currency support

## Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

**Made with ❤️ for financial literacy**

*This calculator is for informational purposes only. Actual EMI may vary based on specific bank terms and conditions.*
