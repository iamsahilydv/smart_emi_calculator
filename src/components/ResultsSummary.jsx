import React, { useState } from 'react';
import { FiCopy, FiDownload, FiCheck } from 'react-icons/fi';
import { formatINR } from '../utils/calculations';

export default function ResultsSummary({
  results,
  onCopy,
  onDownload
}) {
  const { monthlyEMI, totalInterest, totalPayment, principal } = results;
  const [copied, setCopied] = useState(false);

  const handleCopyClick = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 md:p-8 text-white flex flex-col justify-between h-full">
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="font-display text-lg font-bold text-slate-200">
            Calculation Results
          </h2>
          <div className="flex items-center gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopyClick}
              className="flex items-center justify-center p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors duration-200 cursor-pointer"
              title="Copy Summary to Clipboard"
            >
              {copied ? (
                <FiCheck className="h-4 w-4 text-green-400" />
              ) : (
                <FiCopy className="h-4 w-4" />
              )}
            </button>
            {/* Download Button */}
            <button
              onClick={onDownload}
              className="flex items-center justify-center p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors duration-200 cursor-pointer"
              title="Download Summary Report"
            >
              <FiDownload className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Highlighted EMI Box */}
        <div className="bg-gradient-to-br from-blue-900/40 to-slate-800/40 rounded-xl p-6 border border-blue-500/20 text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Monthly EMI Repayment
          </p>
          <p className="font-display text-3xl md:text-4xl font-extrabold text-blue-400 mt-2 select-all">
            {formatINR(monthlyEMI)}
          </p>
        </div>

        {/* Detailed Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Principal */}
          <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Principal Amount
            </p>
            <p className="font-display text-lg font-bold mt-1 text-slate-100">
              {formatINR(principal)}
            </p>
          </div>

          {/* Interest */}
          <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Interest Payable
            </p>
            <p className="font-display text-lg font-bold mt-1 text-blue-400">
              {formatINR(totalInterest)}
            </p>
          </div>

          {/* Total Payment */}
          <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-800">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Amount
            </p>
            <p className="font-display text-lg font-bold mt-1 text-slate-100">
              {formatINR(totalPayment)}
            </p>
          </div>
        </div>
      </div>

      {/* Copy notification text */}
      {copied && (
        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-green-400 font-semibold bg-green-950/20 border border-green-500/20 py-2 rounded-lg">
          <FiCheck className="h-3.5 w-3.5" />
          <span>Calculation summary copied to clipboard!</span>
        </div>
      )}
    </div>
  );
}
