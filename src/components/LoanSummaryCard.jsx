import React from 'react';
import { BsInfoCircleFill } from 'react-icons/bs';
import { formatINR } from '../utils/calculations';

export default function LoanSummaryCard({
  principal,
  interestRate,
  tenure,
  tenureUnit,
  monthlyEMI
}) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 rounded-xl p-5 border border-blue-100 flex flex-col justify-between h-full">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <BsInfoCircleFill className="h-4 w-4" />
          <span>Quick Loan Summary</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-400 font-medium">Loan Amount</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">{formatINR(principal)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Interest Rate</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">{interestRate}% p.a.</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Loan Tenure</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">
              {tenure} {tenureUnit === 'years' ? (tenure === 1 ? 'Year' : 'Years') : (tenure === 1 ? 'Month' : 'Months')}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Estimated EMI</p>
            <p className="text-sm font-bold text-primary mt-0.5">{formatINR(monthlyEMI)} / mo</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 border-t border-blue-100 pt-3 text-[11px] text-slate-400 leading-relaxed">
        * Calculation is based on the Reducing Balance Method and assumes constant interest rates.
      </div>
    </div>
  );
}
