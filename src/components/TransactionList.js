import React from 'react';
import TransactionItem from './TransactionItem';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
    // Sort by most recent first
    const sortedTransactions = [...transactions].reverse();

    return (
        <div className="transaction-list">
            <h3>All Transactions</h3>
            {sortedTransactions.length > 0 ? (
                <div className="transactions">
                    {sortedTransactions.map((transaction) => (
                        <TransactionItem
                            key={transaction.id}
                            transaction={transaction}
                            onDelete={onDeleteTransaction}
                        />
                    ))}
                </div>
            ) : (
                <p className="empty-message">No transactions yet</p>
            )}
        </div>
    );
};

export default TransactionList;
