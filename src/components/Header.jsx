import React from 'react';
import { FiPercent, FiTrendingUp } from 'react-icons/fi';

export default function Header() {
  return (
    <header className="relative w-full overflow-hidden bg-white border-b border-slate-100 py-8 md:py-12">
      {/* Decorative gradient blur background */}
      <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="absolute -left-10 top-20 -z-10 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-primary mb-4 border border-blue-100 shadow-sm transition-transform hover:scale-105 duration-300">
            <FiTrendingUp className="h-4.5 w-4.5 text-primary" />
            <span>FINTECH SUITE</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Smart <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">EMI Calculator</span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-500 leading-relaxed font-sans">
            Plan your finances, visualize your amortization breakdown, and calculate monthly repayments instantly. Simple, fast, and secure.
          </p>
        </div>
      </div>
    </header>
  );
}
