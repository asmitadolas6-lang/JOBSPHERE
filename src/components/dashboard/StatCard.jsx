import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({
  icon: Icon,
  label,
  value,
  trend = null, // e.g. "+12%" or "-5%"
  isUp = true,
  subtext = 'vs last month',
  theme = 'blue' // 'blue', 'green', 'red', 'amber', 'navy'
}) => {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <div className={`stat-icon-box stat-icon-${theme}`}>
          {Icon && <Icon size={22} />}
        </div>
      </div>
      <div className="stat-value">{value}</div>
      {trend && (
        <div className="stat-footer">
          {isUp ? (
            <TrendingUp size={14} className="stat-trend-up" />
          ) : (
            <TrendingDown size={14} className="stat-trend-down" />
          )}
          <span className={isUp ? 'stat-trend-up' : 'stat-trend-down'}>{trend}</span>
          <span>{subtext}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
