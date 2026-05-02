import React, { createContext, useState, useEffect } from 'react';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [balance, setBalance] = useState(0);

    // Load transactions from localStorage on mount
    useEffect(() => {
        const savedTransactions = localStorage.getItem('transactions');
        if (savedTransactions) {
            const parsed = JSON.parse(savedTransactions);
            setTransactions(parsed);
            calculateBalance(parsed);
        }
    }, []);

    // Save transactions to localStorage whenever they change
    useEffect(() => {
        if (transactions.length > 0) {
            localStorage.setItem('transactions', JSON.stringify(transactions));
        }
    }, [transactions]);

    const calculateBalance = (transactionList) => {
        const newBalance = transactionList.reduce((acc, transaction) => {
            const amount = parseFloat(transaction.amount) || 0;
            return transaction.type === 'income' ? acc + amount : acc - amount;
        }, 0);
        setBalance(newBalance);
    };

    const addTransaction = (transaction) => {
        const newTransaction = {
            ...transaction,
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            amount: parseFloat(transaction.amount) || 0
        };
        const updatedTransactions = [...transactions, newTransaction];
        setTransactions(updatedTransactions);
        calculateBalance(updatedTransactions);
    };

    const deleteTransaction = (id) => {
        const updatedTransactions = transactions.filter(t => t.id !== id);
        setTransactions(updatedTransactions);
        calculateBalance(updatedTransactions);
    };

    const editTransaction = (id, updatedData) => {
        const updatedTransactions = transactions.map(t =>
            t.id === id ? { ...t, ...updatedData, amount: parseFloat(updatedData.amount) || 0 } : t
        );
        setTransactions(updatedTransactions);
        calculateBalance(updatedTransactions);
    };

    return (
        <TransactionContext.Provider value={{ transactions, balance, addTransaction, deleteTransaction, editTransaction }}>
            {children}
        </TransactionContext.Provider>
    );
};
