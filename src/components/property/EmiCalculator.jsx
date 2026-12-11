import React, { useState, useId } from 'react';
import { Calculator, Info } from 'lucide-react';

export const EmiCalculator = ({ propertyPrice = 10000000 }) => {
  const isRent = propertyPrice < 500000;
  const initialBasePrice = isRent ? 10000000 : propertyPrice;
  const initialLoan = Math.round(initialBasePrice * 0.8);

  const [loanAmount, setLoanAmount] = useState(initialLoan);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const loanAmountId = useId();
  const interestRateId = useId();
  const tenureYearsId = useId();

  // EMI Formula
  const calculateEmi = () => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) return Math.round(loanAmount / months);
    
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - loanAmount;

    return {
      monthlyEmi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    };
  };

  const results = calculateEmi();
  const principalPercentage = Math.round((loanAmount / results.totalPayment) * 100);
  const interestPercentage = 100 - principalPercentage;

  const formatLakhsCr = (val) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    }
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy-950 dark:text-white">Home Loan EMI Calculator</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Calculate estimated monthly installments and interest</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left: Sliders */}
        <div className="space-y-6">
          
          {/* Loan Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={loanAmountId} className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Loan Amount
              </label>
              <span className="text-sm font-black text-navy-950 font-sans">
                {formatLakhsCr(loanAmount)}
              </span>
            </div>
            <input
              id={loanAmountId}
              type="range"
              min="500000"
              max="50000000"
              step="100000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              aria-label="Loan Amount"
              className="w-full accent-brand-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-600 mt-1">
              <span>₹5 Lakh</span>
              <span>₹5 Cr</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={interestRateId} className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Interest Rate (% p.a.)
              </label>
              <span className="text-sm font-black text-navy-950 font-sans">
                {interestRate}%
              </span>
            </div>
            <input
              id={interestRateId}
              type="range"
              min="7.0"
              max="14.0"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              aria-label="Interest Rate (% p.a.)"
              className="w-full accent-brand-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-600 mt-1">
              <span>7.0% (SBI / HDFC)</span>
              <span>14.0%</span>
            </div>
          </div>

          {/* Loan Tenure */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={tenureYearsId} className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Loan Tenure (Years)
              </label>
              <span className="text-sm font-black text-navy-950 font-sans">
                {tenureYears} Years ({tenureYears * 12} Months)
              </span>
            </div>
            <input
              id={tenureYearsId}
              type="range"
              min="5"
              max="30"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              aria-label="Loan Tenure (Years)"
              className="w-full accent-brand-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-600 mt-1">
              <span>5 Yrs</span>
              <span>30 Yrs</span>
            </div>
          </div>

        </div>

        {/* Right: Results Card */}
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-100 dark:border-navy-800 flex flex-col justify-between space-y-6">
          <div className="text-center pb-5 border-b border-slate-200 dark:border-navy-800">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Estimated Monthly EMI
            </span>
            <span className="text-3xl sm:text-4xl font-black text-brand-600 dark:text-brand-500 tracking-tight block mt-1">
              ₹{results.monthlyEmi.toLocaleString('en-IN')}<span className="text-sm font-semibold text-slate-500 dark:text-slate-400">/mo</span>
            </span>
          </div>

          {/* Breakdown progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-navy-900 dark:bg-white" />
                Principal: {principalPercentage}%
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                Interest: {interestPercentage}%
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex">
              <div 
                className="bg-navy-900 dark:bg-white h-full transition-all duration-300"
                style={{ width: `${principalPercentage}%` }}
              />
              <div 
                className="bg-brand-500 h-full transition-all duration-300"
                style={{ width: `${interestPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-white dark:bg-navy-900 rounded-xl border border-slate-100 dark:border-navy-800">
              <span className="text-slate-500 dark:text-slate-400 block">Total Interest</span>
              <span className="font-bold text-navy-950 dark:text-white text-sm">{formatLakhsCr(results.totalInterest)}</span>
            </div>
            <div className="p-3 bg-white dark:bg-navy-900 rounded-xl border border-slate-100 dark:border-navy-800">
              <span className="text-slate-500 dark:text-slate-400 block">Total Amount</span>
              <span className="font-bold text-navy-950 dark:text-white text-sm">{formatLakhsCr(results.totalPayment)}</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
            <span>Subject to bank terms and credit score eligibility.</span>
          </div>
        </div>

      </div>
    </div>
  );
};
