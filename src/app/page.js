"use client";

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import CalculatorInput from '../components/CalculatorInput';
import ResultsSummary from '../components/ResultsSummary';
import LoanSummaryCard from '../components/LoanSummaryCard';
import ChartSection from '../components/ChartSection';
import AmortizationTable from '../components/AmortizationTable';
import Footer from '../components/Footer';
import { calculateLoanDetails, formatINR } from '../utils/calculations';

export default function Home() {
  // 1. Initial State Definitions
  const [loanAmount, setLoanAmount] = useState(1000000); // 10 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5% p.a.
  const [tenure, setTenure] = useState(10); // 10 Years
  const [tenureUnit, setTenureUnit] = useState('years'); // Years unit

  // Calculation Results state
  const [results, setResults] = useState({
    monthlyEMI: 0,
    totalInterest: 0,
    totalPayment: 0,
    principal: 1000000,
    schedule: [],
  });

  // Calculation function
  const runCalculation = () => {
    const data = calculateLoanDetails(loanAmount, interestRate, tenure, tenureUnit);
    setResults(data);
  };

  // 2. Reactivity: Recalculate instantly on input changes
  useEffect(() => {
    runCalculation();
  }, [loanAmount, interestRate, tenure, tenureUnit]);

  // Reset handler
  const handleReset = () => {
    setLoanAmount(1000000);
    setInterestRate(8.5);
    setTenure(10);
    setTenureUnit('years');
  };

  // Copy Summary to Clipboard
  const handleCopySummary = () => {
    const tenureMonths = tenureUnit === 'years' ? tenure * 12 : tenure;
    const tenureDisplay = tenureUnit === 'years' 
      ? `${tenure} Years (${tenureMonths} Months)` 
      : `${tenure} Months`;

    const summaryText = `--- Smart Loan EMI Summary ---
Principal Amount: ${formatINR(Number(loanAmount))}
Interest Rate: ${interestRate}% p.a.
Tenure: ${tenureDisplay}
Monthly EMI: ${formatINR(results.monthlyEMI)}
Total Interest Payable: ${formatINR(results.totalInterest)}
Total Amount Payable: ${formatINR(results.totalPayment)}
-----------------------------
Generated via Smart EMI Calculator
Developed by Sahil Yadav (100nukhola123@gmail.com)
Built for Digital Heroes: https://digitalheroesco.com
`;

    navigator.clipboard.writeText(summaryText);
  };

  // Download Text Report
  const handleDownloadReport = () => {
    const tenureMonths = tenureUnit === 'years' ? tenure * 12 : tenure;
    const tenureDisplay = tenureUnit === 'years' 
      ? `${tenure} Years (${tenureMonths} Months)` 
      : `${tenure} Months`;

    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    let reportText = `=====================================================
          SMART EMI CALCULATOR - LOAN REPORT
=====================================================
Developed by: Sahil Yadav
Email: 100nukhola123@gmail.com
Generated on: ${dateStr}

LOAN PARAMETERS:
-----------------------------------------------------
Principal Loan Amount : ${formatINR(Number(loanAmount))}
Annual Interest Rate  : ${interestRate}% p.a.
Loan Tenure           : ${tenureDisplay}

REPAYMENT STRUCTURE:
-----------------------------------------------------
Monthly Repayment (EMI): ${formatINR(results.monthlyEMI)}
Total Interest Paid    : ${formatINR(results.totalInterest)}
Total Amount Paid      : ${formatINR(results.totalPayment)}

=====================================================
          AMORTIZATION BREAKDOWN (First 12 Months)
=====================================================
Month    | EMI          | Principal    | Interest     | Balance
-----------------------------------------------------
`;

    // Add first 12 months or full schedule if shorter
    const limit = Math.min(results.schedule.length, 12);
    for (let i = 0; i < limit; i++) {
      const row = results.schedule[i];
      const mStr = `Month ${row.month}`.padEnd(8, ' ');
      const emiStr = formatINR(row.emi).padEnd(12, ' ');
      const prStr = formatINR(row.principalPaid).padEnd(12, ' ');
      const intStr = formatINR(row.interestPaid).padEnd(12, ' ');
      const balStr = formatINR(row.remainingBalance);
      reportText += `${mStr} | ${emiStr} | ${prStr} | ${intStr} | ${balStr}\n`;
    }

    if (results.schedule.length > 12) {
      reportText += `... and ${results.schedule.length - 12} more months (view online)\n`;
    }

    reportText += `=====================================================
Thank you for using the Smart EMI Calculator.
Built for Digital Heroes: https://digitalheroesco.com
=====================================================`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `loan_report_${loanAmount}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      {/* 1. Header Section */}
      <Header />

      {/* 2. Main Dashboard Container */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Calculator Configuration */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 h-full">
            <CalculatorInput
              loanAmount={loanAmount}
              setLoanAmount={setLoanAmount}
              interestRate={interestRate}
              setInterestRate={setInterestRate}
              tenure={tenure}
              setTenure={setTenure}
              tenureUnit={tenureUnit}
              setTenureUnit={setTenureUnit}
              onCalculate={runCalculation}
              onReset={handleReset}
            />
          </div>

          {/* Right Column: Calculations and Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Results Display */}
            <div className="flex-1">
              <ResultsSummary
                results={results}
                onCopy={handleCopySummary}
                onDownload={handleDownloadReport}
              />
            </div>
            
            {/* Secondary Parameter Card */}
            <div>
              <LoanSummaryCard
                principal={loanAmount}
                interestRate={interestRate}
                tenure={tenure}
                tenureUnit={tenureUnit}
                monthlyEMI={results.monthlyEMI}
              />
            </div>
          </div>
        </div>

        {/* Breakdown Visualization & Amortization Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pie Chart Section */}
          <div className="lg:col-span-5">
            <ChartSection results={results} />
          </div>

          {/* Detailed Amortization List */}
          <div className="lg:col-span-7">
            <AmortizationTable schedule={results.schedule} />
          </div>
        </div>
      </main>

      {/* 3. Footer with branding details */}
      <Footer />
    </div>
  );
}
