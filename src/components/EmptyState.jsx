import React from 'react';

const EmptyState = () => {
  return (
    <div className="empty-state">
      <img src="https://raw.githubusercontent.com/fm-challenges/invoice-app/main/assets/illustration-empty.svg" alt="Empty illustration" />
      <h2>There is nothing here</h2>
      <p>Create an invoice by clicking the <br/><strong>New</strong> button and get started</p>
    </div>
  );
};

export default EmptyState;
