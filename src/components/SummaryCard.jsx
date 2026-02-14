import React from 'react';

const SummaryCard = ({ title, value, subtitle, icon: Icon, color }) => {
    return (
        <div className="glass-panel summary-card" style={{ borderLeft: `4px solid ${color}` }}>
            <div className="card-content">
                <div>
                    <h3 className="card-title">{title}</h3>
                    <div className="card-value">{value}</div>
                    <div className="card-subtitle">{subtitle}</div>
                </div>
                {Icon && <Icon className="card-icon" size={32} style={{ color: color, opacity: 0.8 }} />}
            </div>
        </div>
    );
};

export default SummaryCard;
