import React from 'react';

const Chart = ({ data }) => {
    // Calculate spending by category
    const categorySpending = data
        .filter(t => t.type === 'expense')
        .reduce((acc, transaction) => {
            const existing = acc.find(cat => cat.name === transaction.category);
            if (existing) {
                existing.amount += parseFloat(transaction.amount);
            } else {
                acc.push({
                    name: transaction.category,
                    amount: parseFloat(transaction.amount)
                });
            }
            return acc;
        }, [])
        .sort((a, b) => b.amount - a.amount);

    const totalExpenses = categorySpending.reduce((sum, cat) => sum + cat.amount, 0);

    return (
        <div className="chart">
            <h3>Spending by Category</h3>
            {categorySpending.length > 0 ? (
                <div className="chart-container">
                    {categorySpending.map((category) => {
                        const percentage = (category.amount / totalExpenses) * 100;
                        return (
                            <div key={category.name} className="chart-item">
                                <div className="chart-label">
                                    <span className="category-name">{category.name}</span>
                                    <span className="category-amount">${category.amount.toFixed(2)}</span>
                                </div>
                                <div className="chart-bar">
                                    <div
                                        className="chart-progress"
                                        style={{
                                            width: `${percentage}%`,
                                            backgroundColor: getCategoryColor(category.name)
                                        }}
                                    />
                                </div>
                                <span className="percentage">{percentage.toFixed(1)}%</span>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="no-data">No expense data to display</p>
            )}
        </div>
    );
};

const getCategoryColor = (category) => {
    const colors = {
        'Food': '#FF6B6B',
        'Transport': '#4ECDC4',
        'Entertainment': '#45B7D1',
        'Utilities': '#FFA07A',
        'Healthcare': '#98D8C8',
        'Shopping': '#F7DC6F',
        'Other': '#BB8FCE'
    };
    return colors[category] || '#95A5A6';
};

export default Chart;
