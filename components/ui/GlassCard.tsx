import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div 
      className={`glass rounded-3xl p-6 transition-all duration-300 ${
        hoverEffect ? 'hover:bg-slate-800/50 hover:border-slate-700 hover:shadow-lg hover:shadow-indigo-500/10' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
