import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { formatINR } from '../utils/calculations';

export default function AmortizationTable({ schedule }) {
  const [showAll, setShowAll] = useState(false);

  if (!schedule || schedule.length === 0) {
    return null;
  }

  // Show first 12 rows by default
  const visibleSchedule = showAll ? schedule : schedule.slice(0, 12);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/50 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-800">
            Amortization Schedule
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Month-on-month principal and interest breakdown
          </p>
        </div>
        <div className="text-xs bg-slate-50 border border-slate-200/60 rounded-full px-3.5 py-1 font-semibold text-slate-500 w-fit">
          Tenure: {schedule.length} Months
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full text-left border-collapse text-xs md:text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
              <th className="py-3.5 px-4 font-semibold text-slate-700">Month</th>
              <th className="py-3.5 px-4 font-semibold text-slate-700 text-right">EMI</th>
              <th className="py-3.5 px-4 font-semibold text-slate-700 text-right">Principal Paid</th>
              <th className="py-3.5 px-4 font-semibold text-slate-700 text-right">Interest Paid</th>
              <th className="py-3.5 px-4 font-semibold text-slate-700 text-right text-slate-800">Remaining Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
            {visibleSchedule.map((row) => (
              <tr 
                key={row.month} 
                className="hover:bg-slate-50/50 transition-colors duration-150"
              >
                <td className="py-3.5 px-4 text-slate-800 font-semibold">
                  Month {row.month}
                </td>
                <td className="py-3.5 px-4 text-right">
                  {formatINR(row.emi)}
                </td>
                <td className="py-3.5 px-4 text-right text-slate-800 font-semibold">
                  {formatINR(row.principalPaid)}
                </td>
                <td className="py-3.5 px-4 text-right text-blue-600">
                  {formatINR(row.interestPaid)}
                </td>
                <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                  {formatINR(row.remainingBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Show More / Show Less CTA */}
      {schedule.length > 12 && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:text-primary hover:border-primary/50 transition-smooth shadow-sm bg-white hover:bg-slate-50 cursor-pointer"
          >
            <span>{showAll ? 'Show Less' : `Show More (${schedule.length - 12} months)`}</span>
            {showAll ? (
              <FiChevronUp className="h-4 w-4" />
            ) : (
              <FiChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
