import React from 'react';

export const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="error-message">
      ⚠️ {message}
      <button onClick={onClose} className="error-close">×</button>
    </div>
  );
};