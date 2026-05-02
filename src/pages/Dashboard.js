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
