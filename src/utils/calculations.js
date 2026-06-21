/**
 * Formats a number as Indian Rupee (INR) currency.
 * Example: 1000000 -> ₹10,00,000
 * 
 * @param {number} value - The numeric value to format
 * @param {boolean} includeDecimals - Whether to include decimal points (default: false)
 * @returns {string} Formatted currency string
 */
export const formatINR = (value, includeDecimals = false) => {
  if (value === undefined || value === null || isNaN(value)) {
    return '₹0';
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: includeDecimals ? 2 : 0,
    maximumFractionDigits: includeDecimals ? 2 : 0,
  }).format(value);
};

/**
 * Calculates EMI, Total Interest, Total Amount, and Amortization Schedule.
 * 
 * @param {number} principal - Principal Loan Amount (P)
 * @param {number} annualRate - Annual Interest Rate in % (R_annual)
 * @param {number} tenure - Loan Tenure (N)
 * @param {string} tenureUnit - 'years' or 'months'
 * @returns {object} Calculated EMI results and schedule
 */
export const calculateLoanDetails = (principal, annualRate, tenure, tenureUnit) => {
  const P = Number(principal);
  const annualR = Number(annualRate);
  let N = Number(tenure);

  // Convert tenure to months if it is in years
  if (tenureUnit === 'years') {
    N = N * 12;
  }

  // Edge cases
  if (P <= 0 || N <= 0) {
    return {
      monthlyEMI: 0,
      totalInterest: 0,
      totalPayment: 0,
      principal: P,
      schedule: [],
    };
  }

  // Monthly Interest Rate (R = annualRate / 12 / 100)
  const R = annualR / 12 / 100;
  
  let monthlyEMI = 0;

  if (R === 0) {
    // 0% Interest Rate
    monthlyEMI = P / N;
  } else {
    // EMI = P * R * (1+R)^N / ((1+R)^N - 1)
    monthlyEMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
  }

  const totalPayment = monthlyEMI * N;
  const totalInterest = totalPayment - P;

  // Generate Amortization Schedule
  const schedule = [];
  let remainingBalance = P;

  for (let month = 1; month <= N; month++) {
    let interestPaid = remainingBalance * R;
    let principalPaid = monthlyEMI - interestPaid;

    if (R === 0) {
      interestPaid = 0;
      principalPaid = monthlyEMI;
    }

    // Adjust for the last month to prevent rounding errors
    if (month === N) {
      principalPaid = remainingBalance;
      remainingBalance = 0;
    } else {
      remainingBalance = remainingBalance - principalPaid;
      // In case floating point arithmetic causes remainingBalance to dip below 0
      if (remainingBalance < 0) remainingBalance = 0;
    }

    schedule.push({
      month,
      emi: monthlyEMI,
      principalPaid,
      interestPaid,
      remainingBalance,
    });
  }

  return {
    monthlyEMI,
    totalInterest,
    totalPayment,
    principal: P,
    schedule,
  };
};
