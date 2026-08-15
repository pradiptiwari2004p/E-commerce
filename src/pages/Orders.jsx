import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Calendar, MapPin, RotateCcw, CheckCircle2, Clock, Truck } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import EmptyState from '../components/common/EmptyState';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';

const getStatusBadge = (status) => {
  switch (status?.toLowerCase()) {
    case 'delivered':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Delivered</span>
        </span>
      );
    case 'shipped':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
          <Truck className="w-3.5 h-3.5 text-indigo-600" />
          <span>Shipped / In Transit</span>
        </span>
      );
    case 'processing':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Processing</span>
        </span>
      );
  }
};

const Orders = () => {
  const { orders } = useOrders();
  const { addToCart } = useCart();

  const handleReorder = (order) => {
    if (order && order.items) {
      order.items.forEach((item) => {
        addToCart(item, item.quantity || 1);
      });
    }
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          icon={Package}
          title="No Orders Found"
          description="You haven't placed any orders yet. Once you complete a purchase, your order history and tracking details will appear here."
          actionText="Start Shopping"
          actionLink="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'My Orders' }]} className="mb-6" />

      <div className="pb-6 border-b border-slate-200 mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Order History ({orders.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Track shipments, review past invoices, and reorder your favorite products.
        </p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:border-slate-300 transition-colors"
          >
            <div className="p-4 sm:p-6 bg-slate-50/70 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-600 block text-xs">Order ID</span>
                  <span className="font-mono font-bold text-slate-900">{order.id}</span>
                </div>
                <div>
                  <span className="text-slate-600 block text-xs">Date Placed</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {formatDate(order.createdAt)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block text-xs">Total Amount</span>
                  <span className="font-extrabold text-slate-900 font-display text-sm sm:text-base">
                    {formatCurrency(order.pricing?.total || 0)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {getStatusBadge(order.status)}
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="divide-y divide-slate-100">
                {order.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-14 h-14 object-contain rounded-xl p-1 bg-slate-50 border border-slate-100 shrink-0 mix-blend-multiply"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        <span className="text-xs text-slate-600 block mt-0.5">
                          Quantity: {item.quantity} × {formatCurrency(item.price)}
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 font-display">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 truncate max-w-md">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">
                    Delivered to: {order.shippingAddress?.address}, {order.shippingAddress?.city}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    icon={RotateCcw}
                    onClick={() => handleReorder(order)}
                  >
                    Reorder Items
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
