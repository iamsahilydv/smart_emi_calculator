import React from 'react';
import { FiMail, FiExternalLink } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-10 mt-auto border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Developer Information */}
          <div className="text-center md:text-left space-y-1.5">
            <p className="text-sm font-semibold text-slate-200">
              Developed by <span className="text-white">Sahil</span>
            </p>
            <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs">
              <FiMail className="h-3.5 w-3.5 text-slate-500" />
              <a 
                href="mailto:iamsahilydv@gmail.com" 
                className="hover:text-blue-400 transition-colors duration-200"
              >
                iamsahilydv@gmail.com
              </a>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              &copy; {currentYear} Smart EMI Calculator. All rights reserved.
            </p>
          </div>

          {/* Mandatory CTA Button */}
          <div>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 transition-smooth shadow-lg shadow-blue-500/10 cursor-pointer"
            >
              <span>Built for Digital Heroes</span>
              <FiExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
