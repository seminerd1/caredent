import React from 'react';

interface ToothVectorProps {
  className?: string;
  glow?: boolean;
}

export const ToothVector: React.FC<ToothVectorProps> = ({ 
  className = "w-12 h-12", 
  glow = false 
}) => {
  return (
    <div className={`relative inline-block ${glow ? 'drop-shadow-[0_0_25px_rgba(45,212,191,0.6)]' : ''}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M12 2C8.5 2 6 4.5 6 8c0 4 2 10 3.5 13 .5 1 1.5 1 2 .5L12 20l.5 1.5c.5.5 1.5.5 2-.5C16 18 18 12 18 8c0-3.5-2.5-6-6-6z" />
        <path d="M9 9c.5-1 1.5-1.5 3-1.5" />
      </svg>
    </div>
  );
};

export default ToothVector;