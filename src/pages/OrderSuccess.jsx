import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, ArrowRight, Truck, Calendar } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import Button from '../components/common/Button';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const { getOrderById } = useOrders();

  const order = orderId ? getOrderById(orderId) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xl text-center">
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-inner animate-in zoom-in-75 duration-300">
          <CheckCircle2 className="w-12 h-12 stroke-[2]" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1 block">
          Order Verified & Confirmed
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-2">
          Thank you for your purchase!
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-8">
          We have received your order and are getting it ready for dispatch. A confirmation email has been sent to your inbox.
        </p>

        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-6 mb-8 text-left grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <span className="text-xs text-slate-600 block">Order Identifier</span>
            <span className="text-base font-mono font-bold text-slate-900">
              {order ? order.id : orderId || 'SS-2026-9A7F'}
            </span>
          </div>

          <div>
            <span className="text-xs text-slate-600 block">Order Date</span>
            <span className="text-sm font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {order ? formatDate(order.createdAt) : formatDate(new Date().toISOString())}
            </span>
          </div>

          <div>
            <span className="text-xs text-slate-600 block">Estimated Delivery</span>
            <span className="text-sm font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <Truck className="w-3.5 h-3.5 text-emerald-600" />
              2 - 3 Business Days
            </span>
          </div>
        </div>

        {order && order.items && (
          <div className="border-t border-slate-100 pt-6 mb-8 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              Items Purchased ({order.items.length})
            </h4>
            <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto pr-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-8 h-8 object-contain rounded-md bg-slate-50 border border-slate-200 shrink-0"
                    />
                    <span className="truncate max-w-xs font-medium text-slate-800">
                      {item.title} (x{item.quantity})
                    </span>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 mt-2 flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Total Paid:</span>
              <span className="text-indigo-600 font-display text-base font-extrabold">
                {formatCurrency(order.pricing?.total || 0)}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link to="/orders" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" fullWidth icon={PackageCheck}>
              View Order History
            </Button>
          </Link>

          <Link to="/shop" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" fullWidth icon={ArrowRight}>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
