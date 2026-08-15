import React from 'react';
import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({
  quantity = 1,
  onQuantityChange,
  min = 1,
  max = 99,
  size = 'md',
  disabled = false,
  className = '',
}) => {
  const handleDecrement = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const sizeClasses = {
    sm: {
      container: 'h-8 text-xs',
      btn: 'w-7 h-7',
      input: 'w-8 text-xs',
      icon: 'w-3 h-3',
    },
    md: {
      container: 'h-10 text-sm',
      btn: 'w-9 h-9',
      input: 'w-10 text-sm',
      icon: 'w-4 h-4',
    },
    lg: {
      container: 'h-12 text-base',
      btn: 'w-11 h-11',
      input: 'w-12 text-base',
      icon: 'w-5 h-5',
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div
      className={`inline-flex items-center border border-slate-200 rounded-xl bg-white p-0.5 shadow-sm select-none ${currentSize.container} ${className}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || quantity <= min}
        className={`flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer ${currentSize.btn}`}
        aria-label="Decrease quantity"
      >
        <Minus className={currentSize.icon} />
      </button>

      <span
        className={`flex items-center justify-center font-semibold text-slate-800 text-center ${currentSize.input}`}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || quantity >= max}
        className={`flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer ${currentSize.btn}`}
        aria-label="Increase quantity"
      >
        <Plus className={currentSize.icon} />
      </button>
    </div>
  );
};

export default QuantitySelector;
