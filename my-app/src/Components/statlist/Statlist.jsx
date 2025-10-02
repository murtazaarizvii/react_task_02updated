import React from 'react';
import './Statlist.css';

const stats = [
  { label: 'Total Earning', amount: '$22k', percent: '+10.80%' },
  { label: 'Withdraw', amount: '$10k', percent: '+05.80%' },
  { label: 'Total Projects', amount: '15', percent: '+10.80%' },
];

const StatsList = () => {
  return (
    <div className="stats-list">
      {stats.map(({ label, amount, percent }, index) => (
        <div className="stat-card" key={index}>
          <div className="stat-icon">💰</div> {/* You can replace this with real icons */}
          <div className="stat-info">
            <p className="stat-amount">{amount}</p>
            <p className="stat-label">{label}</p>
            <p className="stat-percent">{percent}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsList;

