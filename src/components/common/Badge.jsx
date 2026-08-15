import React from 'react';

const Badge = ({
  children,
  variant = 'indigo',
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-semibold',
    lg: 'text-sm px-3 py-1.5 font-semibold',
  };

  const variantStyles = {
    indigo: 'bg-indigo-50 text-indigo-700 border border-indigo-100',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200',
    emerald: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border border-rose-200',
    purple: 'bg-purple-50 text-purple-700 border border-purple-200',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full capitalize ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.indigo} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
