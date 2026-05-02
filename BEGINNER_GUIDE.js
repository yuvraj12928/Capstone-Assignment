// BEGINNER FRIENDLY FINANCE TRACKER
// This is a simple React app to track your money

// App.js - Main app component
import React from 'react';
import './styles/App.css';
import Dashboard from './pages/Dashboard';

function App() {
    return (
        <div className="app">
            <Dashboard />
        </div>
    );
}

export default App;

// Dashboard.js - Main page with all the features
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Balance from '../components/Balance';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import '../styles/Dashboard.css';

const Dashboard = () => {
    // Store all transactions in state
    const [transactions, setTransactions] = useState([]);

    // Add a new transaction
    const handleAddTransaction = (newTransaction) => {
        const transaction = {
            id: Date.now(), // Simple ID using timestamp
            date: new Date().toISOString().split('T')[0], // Today's date
            ...newTransaction
        };
        setTransactions([...transactions, transaction]);
    };

    // Delete a transaction
    const handleDeleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    // Calculate total balance (income - expenses)
    const balance = transactions.reduce((total, t) => {
        const amount = parseFloat(t.amount) || 0;
        return t.type === 'income' ? total + amount : total - amount;
    }, 0);

    return (
        <div className="dashboard">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar balance={balance} transactions={transactions} />
                <main className="main-content">
                    <Balance balance={balance} />
                    <TransactionForm onAddTransaction={handleAddTransaction} />
                    <TransactionList
                        transactions={transactions}
                        onDeleteTransaction={handleDeleteTransaction}
                    />
                </main>
            </div>
        </div>
    );
};

export default Dashboard;

// TransactionForm.js - Form to add new transactions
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

// TransactionList.js - Show all transactions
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

// TransactionItem.js - Single transaction display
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

// Sidebar.js - Shows balance and stats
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

// Balance.js - Shows current balance
import React from 'react';

const Balance = ({ balance }) => {
    return (
        <div className="balance">
            <h3>Your Balance</h3>
            <p className="balance-amount">${balance.toFixed(2)}</p>
        </div>
    );
};

export default Balance;

// Navbar.js - Top navigation
import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <h1>Personal Finance Tracker</h1>
        </nav>
    );
};

export default Navbar;
