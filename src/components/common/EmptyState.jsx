import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionText,
  actionLink,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 sm:p-12 max-w-md mx-auto ${className}`}>
      {Icon && (
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 shadow-inner">
          <Icon className="w-8 h-8 sm:w-10 sm:h-10 stroke-[1.5]" />
        </div>
      )}

      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6">{description}</p>

      {actionText && (
        <>
          {actionLink ? (
            <Link to={actionLink}>
              <Button size="lg" variant="primary">
                {actionText}
              </Button>
            </Link>
          ) : (
            <Button size="lg" variant="primary" onClick={onAction}>
              {actionText}
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default EmptyState;
