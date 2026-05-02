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
