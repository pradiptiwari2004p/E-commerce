import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight, CheckCircle2, X, Truck, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import Button from '../common/Button';

const OrderSummary = ({
  subtotal = 0,
  shipping = 0,
  tax = 0,
  discountAmount = 0,
  coupon = null,
  total = 0,
  onApplyCoupon,
  onRemoveCoupon,
  showCheckoutButton = true,
  checkoutButtonText = 'Proceed to Checkout',
  checkoutLink = '/checkout',
  onCheckoutClick,
  isLoading = false,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    if (onApplyCoupon) {
      const res = onApplyCoupon(couponInput);
      if (res && !res.success) {
        setCouponError(res.message);
      } else {
        setCouponInput('');
      }
    }
  };

  const freeShippingThreshold = 100;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col gap-5">
      <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
        Order Summary
      </h3>

      {subtotal > 0 && (
        <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs">
          <div className="flex items-center gap-2 text-indigo-900 font-semibold mb-1.5">
            <Truck className="w-4 h-4 text-indigo-600 shrink-0" />
            {amountNeededForFreeShipping > 0 ? (
              <span>
                Add <strong className="text-indigo-600">{formatCurrency(amountNeededForFreeShipping)}</strong> more to get <strong>FREE Express Shipping</strong>!
              </span>
            ) : (
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" /> You unlocked FREE Express Shipping!
              </span>
            )}
          </div>
          <div className="w-full bg-indigo-200/50 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${freeShippingPercent}%` }}
            />
          </div>
        </div>
      )}

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-800">{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>Estimated Shipping</span>
          <span className="font-semibold text-slate-800">
            {shipping === 0 ? (
              <span className="text-emerald-600 font-bold uppercase text-xs">FREE</span>
            ) : (
              formatCurrency(shipping)
            )}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>Estimated Sales Tax (8%)</span>
          <span className="font-semibold text-slate-800">{formatCurrency(tax)}</span>
        </div>

        {coupon && discountAmount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 font-medium">
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              <span>Discount ({coupon.code})</span>
            </span>
            <span className="font-bold">-{formatCurrency(discountAmount)}</span>
          </div>
        )}
      </div>

      {onApplyCoupon && (
        <div className="pt-2 border-t border-slate-100">
          {coupon ? (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                <Tag className="w-3.5 h-3.5 text-emerald-600" />
                <span>Code <strong>{coupon.code}</strong> applied ({coupon.discountPercent}% OFF)</span>
              </div>
              <button
                type="button"
                onClick={onRemoveCoupon}
                className="p-1 hover:bg-emerald-100 rounded-md text-emerald-700"
                aria-label="Remove coupon"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value.toUpperCase());
                      setCouponError('');
                    }}
                    placeholder="Coupon (e.g. SAVE10)"
                    className="w-full text-xs bg-slate-50 uppercase border border-slate-200 focus:border-indigo-500 focus:bg-white pl-8 pr-3 py-2 rounded-xl outline-none transition-all"
                  />
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors shrink-0"
                >
                  Apply
                </button>
              </div>
              {couponError && (
                <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>
              )}
            </form>
          )}
        </div>
      )}

      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-base font-bold text-slate-900 block font-display">Total Amount</span>
            <span className="text-[11px] text-slate-600">Includes all applicable taxes & shipping</span>
          </div>
          <span className="text-2xl font-extrabold text-indigo-600 font-display">
            {formatCurrency(total)}
          </span>
        </div>

        {showCheckoutButton && (
          <>
            {checkoutLink ? (
              <Link to={checkoutLink} className="block">
                <Button fullWidth size="lg" icon={ArrowRight}>
                  {checkoutButtonText}
                </Button>
              </Link>
            ) : (
              <Button
                fullWidth
                size="lg"
                loading={isLoading}
                onClick={onCheckoutClick}
                icon={ArrowRight}
              >
                {checkoutButtonText}
              </Button>
            )}
          </>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-100">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>Safe & Encrypted 256-bit Checkout</span>
      </div>
    </div>
  );
};

export default OrderSummary;
