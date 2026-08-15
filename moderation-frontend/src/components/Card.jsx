import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`glass-panel card ${className}`}>
      {children}
    </div>
  );
};
