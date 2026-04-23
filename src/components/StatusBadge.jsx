import React from 'react';

const StatusBadge = ({ status }) => {
  return (
    <div className={`status-badge ${status.toLowerCase()}`}>
      {status}
    </div>
  );
};

export default StatusBadge;
