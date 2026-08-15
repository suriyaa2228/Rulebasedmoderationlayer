import React from 'react';

export const Button = ({ children, variant = 'primary', size = 'md', isLoading = false, ...props }) => {
  return (
    <button 
      className={`btn btn-${variant} btn-${size} ${isLoading ? 'loading' : ''}`} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <span className="spinner"></span> : children}
    </button>
  );
};
