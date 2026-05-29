"use client";
import { useState } from 'react';
import styles from './EmiCalculator.module.css';

export default function EmiCalculator({ price = 15000000 }) {
  const [loanAmount, setLoanAmount] = useState(Math.round(price * 0.8)); // Default 80%
  const [interestRate, setInterestRate] = useState(8.5); // Default 8.5%
  const [tenure, setTenure] = useState(20); // Default 20 years

  const P = loanAmount;
  const r = interestRate / 12 / 100;
  const n = tenure * 12;
  
  let emi = 0;
  if (n > 0) {
    if (r === 0) {
      emi = P / n;
    } else {
      emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
  }
  
  const monthlyEmi = Math.round(emi);
  const totalPayment = monthlyEmi * n;
  const totalInterest = Math.max(0, totalPayment - P);
  
  const principalPercent = totalPayment > 0 ? (P / totalPayment) * 100 : 100;
  const interestPercent = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  // Donut chart calculations
  // Radius r = 40, Circumference = 2 * PI * r = 251.2
  const circ = 251.2;
  const strokeDashoffset = circ - (interestPercent / 100) * circ;

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const formatLakhsCr = (num) => {
    if (num >= 10000000) {
      return (num / 10000000).toFixed(2) + ' Cr';
    } else if (num >= 100000) {
      return (num / 100000).toFixed(2) + ' Lac';
    }
    return formatCurrency(num);
  };

  return (
    <div className={styles.calculator}>
      <h3 className={styles.title}>Home Loan EMI Calculator</h3>
      
      <div className={styles.inputs}>
        {/* Loan Amount Slider */}
        <div className={styles.sliderGroup}>
          <div className={styles.sliderHeader}>
            <label className={styles.label}>Loan Amount</label>
            <span className={styles.valDisplay}>{formatLakhsCr(loanAmount)}</span>
          </div>
          <input 
            type="range" 
            min={Math.round(price * 0.1)} 
            max={price} 
            step={50000}
            value={loanAmount} 
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className={styles.rangeInput}
          />
          <div className={styles.sliderLabels}>
            <span>Min: {formatLakhsCr(Math.round(price * 0.1))}</span>
            <span>Max: {formatLakhsCr(price)}</span>
          </div>
        </div>
        
        {/* Interest Rate Slider */}
        <div className={styles.sliderGroup}>
          <div className={styles.sliderHeader}>
            <label className={styles.label}>Interest Rate</label>
            <span className={styles.valDisplay}>{interestRate}%</span>
          </div>
          <input 
            type="range" 
            min={5} 
            max={15} 
            step={0.1}
            value={interestRate} 
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className={styles.rangeInput}
          />
          <div className={styles.sliderLabels}>
            <span>5%</span>
            <span>15%</span>
          </div>
        </div>
        
        {/* Tenure Slider */}
        <div className={styles.sliderGroup}>
          <div className={styles.sliderHeader}>
            <label className={styles.label}>Tenure</label>
            <span className={styles.valDisplay}>{tenure} Years</span>
          </div>
          <input 
            type="range" 
            min={1} 
            max={30} 
            step={1}
            value={tenure} 
            onChange={(e) => setTenure(Number(e.target.value))}
            className={styles.rangeInput}
          />
          <div className={styles.sliderLabels}>
            <span>1 Yr</span>
            <span>30 Yrs</span>
          </div>
        </div>
      </div>

      {/* SVG Donut Visual Representation */}
      <div className={styles.visualization}>
        <div className={styles.chartWrapper}>
          <svg width="120" height="120" viewBox="0 0 100 100" className={styles.svgDonut}>
            {/* Principal Circle (Base) */}
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              fill="transparent" 
              stroke="var(--secondary)" 
              strokeWidth="10" 
            />
            {/* Interest Circle */}
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              fill="transparent" 
              stroke="var(--accent)" 
              strokeWidth="10" 
              strokeDasharray={circ}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              className={styles.donutInterest}
            />
          </svg>
          <div className={styles.chartCenter}>
            <span className={styles.chartCenterLabel}>Interest</span>
            <span className={styles.chartCenterVal}>{interestPercent.toFixed(0)}%</span>
          </div>
        </div>
        
        <div className={styles.chartLegend}>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.colorPrincipal}`}></span>
            <div>
              <span className={styles.legendLabel}>Principal Amount</span>
              <span className={styles.legendVal}>{formatLakhsCr(loanAmount)}</span>
            </div>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.colorInterest}`}></span>
            <div>
              <span className={styles.legendLabel}>Total Interest</span>
              <span className={styles.legendVal}>{formatLakhsCr(totalInterest)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.result}>
        <div className={styles.emiLabel}>Monthly EMI</div>
        <div className={styles.emiValue}>{formatCurrency(monthlyEmi)}</div>
        <button className={`btn-primary ${styles.applyBtn}`}>Apply for Loan</button>
      </div>
    </div>
  );
}
