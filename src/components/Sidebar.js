import React from 'react';

const Sidebar = ({ balance, transactions }) => {
    // Calculate income and expenses
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return (
        <div className="sidebar">
            <h2>Finance Tracker</h2>

            <div className="stat">
                <h4>Balance</h4>
                <p>${balance.toFixed(2)}</p>
            </div>

            <div className="stat">
                <h4>Income</h4>
                <p style={{ color: 'green' }}>+${income.toFixed(2)}</p>
            </div>

            <div className="stat">
                <h4>Expenses</h4>
                <p style={{ color: 'red' }}>-${expenses.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default Sidebar;
