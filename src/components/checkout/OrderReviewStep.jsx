import React from 'react';
import { Edit3, MapPin, CreditCard, ShoppingBag, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import Button from '../common/Button';

const OrderReviewStep = ({
  shippingAddress,
  paymentInfo,
  cartItems = [],
  pricing = {},
  onEditShipping,
  onEditPayment,
  onPlaceOrder,
  isPlacingOrder = false,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <span>Shipping Details</span>
          </div>
          <button
            type="button"
            onClick={onEditShipping}
            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
          <div>
            <span className="text-xs text-slate-600 block">Recipient</span>
            <span className="font-semibold text-slate-900">
              {shippingAddress.firstName} {shippingAddress.lastName}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-600 block">Contact</span>
            <span className="font-medium text-slate-800">
              {shippingAddress.email} • {shippingAddress.phone}
            </span>
          </div>
          <div className="sm:col-span-2 pt-2">
            <span className="text-xs text-slate-600 block">Delivery Address</span>
            <span className="font-medium text-slate-800">
              {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.state}{' '}
              {shippingAddress.postalCode}, {shippingAddress.country}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <CreditCard className="w-4 h-4 text-indigo-600" />
            <span>Payment Method</span>
          </div>
          <button
            type="button"
            onClick={onEditPayment}
            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
        </div>

        <div className="text-sm font-semibold text-slate-800 flex items-center gap-2">
          <span>{paymentInfo.paymentSummary || 'Selected Payment Method'}</span>
          <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
            Verified
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center gap-2 font-bold text-slate-900 pb-4 border-b border-slate-100 mb-4">
          <ShoppingBag className="w-4 h-4 text-indigo-600" />
          <span>Order Items ({cartItems.length})</span>
        </div>

        <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
          {cartItems.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-contain rounded-lg p-1 bg-slate-50 border border-slate-100 shrink-0 mix-blend-multiply"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-slate-800 truncate max-w-xs">
                    {item.title}
                  </h4>
                  <span className="text-[11px] text-slate-600">
                    Qty: {item.quantity} × {formatCurrency(item.price)}
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-900 shrink-0">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block">Final Total (All inclusive)</span>
            <span className="text-2xl font-extrabold font-display text-white">
              {formatCurrency(pricing.total || 0)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onEditPayment}
            className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold transition-colors cursor-pointer"
          >
            Back
          </button>

          <Button
            type="button"
            size="lg"
            variant="primary"
            loading={isPlacingOrder}
            onClick={onPlaceOrder}
            className="flex-1 sm:flex-initial"
          >
            Place Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderReviewStep;
