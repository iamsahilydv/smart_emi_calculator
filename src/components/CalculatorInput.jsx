import React from 'react';
import { BsCurrencyRupee } from 'react-icons/bs';
import { FiPercent, FiCalendar, FiRefreshCw } from 'react-icons/fi';
import { formatINR } from '../utils/calculations';

export default function CalculatorInput({
  loanAmount,
  setLoanAmount,
  interestRate,
  setInterestRate,
  tenure,
  setTenure,
  tenureUnit,
  setTenureUnit,
  onCalculate,
  onReset
}) {
  
  // Custom handlers to enforce boundaries
  const handleAmountChange = (val) => {
    const num = Number(val);
    if (num > 100000000) {
      setLoanAmount(100000000);
    } else {
      setLoanAmount(val);
    }
  };

  const handleRateChange = (val) => {
    const num = Number(val);
    if (num > 50) {
      setInterestRate(50);
    } else {
      setInterestRate(val);
    }
  };

  const handleTenureChange = (val) => {
    const num = Number(val);
    const maxTenure = tenureUnit === 'years' ? 40 : 480;
    if (num > maxTenure) {
      setTenure(maxTenure);
    } else {
      setTenure(val);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-100/50 border border-slate-100 p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="font-display text-lg font-bold text-slate-800">
          Configure Loan Details
        </h2>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors duration-200"
          title="Reset calculations to default"
        >
          <FiRefreshCw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* 1. Loan Amount */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="loanAmount" className="text-sm font-semibold text-slate-700">
              Loan Amount
            </label>
            <span className="text-xs font-medium text-slate-400">
              Min: 1K • Max: 10Cr
            </span>
          </div>
          <div className="relative rounded-lg shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <BsCurrencyRupee className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              name="loanAmount"
              id="loanAmount"
              min="1000"
              max="100000000"
              value={loanAmount}
              onChange={(e) => handleAmountChange(e.target.value)}
              className="block w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-base text-slate-800 font-semibold focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-smooth"
              placeholder="e.g. 1000000"
            />
          </div>
          {/* Live Indian Rupee formatting help */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-blue-600">
              In Words: {formatINR(Number(loanAmount))}
            </span>
          </div>
          {/* Slider */}
          <input
            type="range"
            min="1000"
            max="10000000"
            step="10000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* 2. Interest Rate */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="interestRate" className="text-sm font-semibold text-slate-700">
              Interest Rate (% p.a.)
            </label>
            <span className="text-xs font-medium text-slate-400">
              Max: 50%
            </span>
          </div>
          <div className="relative rounded-lg shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <FiPercent className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="number"
              name="interestRate"
              id="interestRate"
              step="0.1"
              min="0.1"
              max="50"
              value={interestRate}
              onChange={(e) => handleRateChange(e.target.value)}
              className="block w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-base text-slate-800 font-semibold focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-smooth"
              placeholder="e.g. 8.5"
            />
          </div>
          {/* Slider */}
          <input
            type="range"
            min="1"
            max="30"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* 3 & 4. Tenure & Tenure Unit */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="loanTenure" className="text-sm font-semibold text-slate-700">
              Loan Tenure
            </label>
            <div className="relative rounded-lg shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <FiCalendar className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="number"
                name="loanTenure"
                id="loanTenure"
                min="1"
                max={tenureUnit === 'years' ? 40 : 480}
                value={tenure}
                onChange={(e) => handleTenureChange(e.target.value)}
                className="block w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-base text-slate-800 font-semibold focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-smooth"
                placeholder="e.g. 15"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="tenureUnit" className="text-sm font-semibold text-slate-700">
              Tenure Unit
            </label>
            <select
              id="tenureUnit"
              value={tenureUnit}
              onChange={(e) => setTenureUnit(e.target.value)}
              className="block w-full rounded-lg border border-slate-200 bg-white py-3 px-3 text-base text-slate-800 font-semibold focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-smooth"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>

        {/* Dynamic Tenure Slider */}
        <div className="space-y-2">
          <input
            type="range"
            min="1"
            max={tenureUnit === 'years' ? 30 : 360}
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Calculate EMI CTA */}
        <button
          onClick={onCalculate}
          className="w-full rounded-lg bg-primary py-3.5 px-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-secondary focus:outline-hidden focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition-smooth flex justify-center items-center gap-2 cursor-pointer"
        >
          Calculate EMI
        </button>
      </div>
    </div>
  );
}
