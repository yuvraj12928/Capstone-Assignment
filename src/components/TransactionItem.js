import React from 'react';

const TransactionItem = ({ transaction, onDelete }) => {
  return (
    <div className="transaction-item">
      <div className="transaction-info">
        <h4>{transaction.description}</h4>
        <p>{transaction.date}</p>
      </div>
      <div className="transaction-actions">
        <span className={`amount ${transaction.type}`}>
          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
        </span>
        <button onClick={() => onDelete(transaction.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;
