import React from 'react';

export const Badge = ({ children, variant = 'default' }) => {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
};
