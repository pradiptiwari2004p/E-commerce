import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import QuantitySelector from '../common/QuantitySelector';
import Badge from '../common/Badge';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  if (!item) return null;

  const itemTotal = item.price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <Link
          to={`/product/${item.id}`}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center shrink-0 overflow-hidden hover:opacity-90 transition-opacity"
        >
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain mix-blend-multiply"
          />
        </Link>

        <div className="flex flex-col min-w-0 flex-1">
          <Badge variant="slate" size="sm" className="w-fit mb-1">
            {item.category}
          </Badge>
          <Link
            to={`/product/${item.id}`}
            className="font-semibold text-slate-900 text-sm sm:text-base hover:text-indigo-600 transition-colors line-clamp-2"
          >
            {item.title}
          </Link>
          <span className="text-xs font-semibold text-slate-600 mt-1">
            Unit Price: {formatCurrency(item.price)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <QuantitySelector
          quantity={item.quantity}
          onQuantityChange={(newQty) => onUpdateQuantity(item.id, newQty)}
          size="sm"
        />

        <div className="text-right min-w-[80px]">
          <span className="text-xs text-slate-600 block">Subtotal</span>
          <span className="text-base font-bold text-slate-900 font-display">
            {formatCurrency(itemTotal)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
          aria-label="Remove item from cart"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
