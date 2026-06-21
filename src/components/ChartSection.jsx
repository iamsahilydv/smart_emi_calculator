"use client";

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatINR } from '../utils/calculations';

export default function ChartSection({ results }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { principal, totalInterest, totalPayment } = results;

  // Hydration fallback
  if (!mounted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xl shadow-slate-100/50 flex flex-col justify-center items-center h-[340px]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-40 w-40 rounded-full bg-slate-100" />
          <div className="h-4 w-32 bg-slate-100 rounded" />
        </div>
      </div>
    );
  }

  // Handle empty state gracefully
  const hasValues = principal > 0 || totalInterest > 0;
  
  const data = hasValues
    ? [
        { name: 'Principal Amount', value: principal },
        { name: 'Interest Amount', value: totalInterest },
      ]
    : [
        { name: 'Principal Amount', value: 1 },
        { name: 'Interest Amount', value: 0 },
      ];

  // Theme colors
  const COLORS = ['#2563EB', '#60A5FA']; // Primary, Accent

  const principalPercent = totalPayment > 0 ? ((principal / totalPayment) * 100).toFixed(1) : '0.0';
  const interestPercent = totalPayment > 0 ? ((totalInterest / totalPayment) * 100).toFixed(1) : '0.0';

  // Custom tooltips
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const isPrincipal = payload[0].name === 'Principal Amount';
      return (
        <div className="bg-slate-900 text-white p-3 rounded-lg border border-slate-800 shadow-lg text-xs font-semibold">
          <p className="text-slate-400">{payload[0].name}</p>
          <p className="text-sm font-bold mt-1 text-slate-100">
            {formatINR(payload[0].value)} ({isPrincipal ? principalPercent : interestPercent}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xl shadow-slate-100/50 flex flex-col h-full">
      <div className="border-b border-slate-100 pb-4 mb-4">
        <h2 className="font-display text-lg font-bold text-slate-800">
          Payment Breakdown
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Visual representation of principal vs interest paid
        </p>
      </div>

      <div className="flex-1 min-h-[220px] flex items-center justify-center relative">
        {!hasValues ? (
          <div className="text-center text-sm font-medium text-slate-400">
            Configure loan inputs to view breakdown chart
          </div>
        ) : (
          <div className="w-full h-full">
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={data}
                  cx="55%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Centered Total inside Donut */}
            <div className="absolute top-[50%] left-[55%] -translate-x-[50%] -translate-y-[50%] flex flex-col items-center pointer-events-none text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Total Payment
              </span>
              <span className="text-sm font-extrabold text-slate-800 mt-0.5">
                {formatINR(totalPayment)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Custom Legend */}
      {hasValues && (
        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-around text-xs">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-primary block" />
            <div className="text-left">
              <p className="font-semibold text-slate-700">Principal</p>
              <p className="text-slate-400 font-medium">{principalPercent}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-accent block" />
            <div className="text-left">
              <p className="font-semibold text-slate-700">Interest</p>
              <p className="text-slate-400 font-medium">{interestPercent}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
