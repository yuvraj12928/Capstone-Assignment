import React, { useState } from 'react';

const TransactionForm = ({ onAddTransaction }) => {
  // Form state
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('expense');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!amount || !description) {
      alert('Please fill in all fields');
      return;
    }

    // Create new transaction
    const newTransaction = {
      amount: parseFloat(amount),
      description: description,
      type: type,
      category: 'General'
    };

    // Add transaction
    onAddTransaction(newTransaction);

    // Clear form
    setAmount('');
    setDescription('');
    setType('expense');
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <h3>Add Transaction</h3>
      
      <div className="form-group">
        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div className="form-group">
        <label>Amount</label>
        <input
          type="number"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <input
          type="text"
          placeholder="What did you buy?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button type="submit" className="submit-btn">
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
