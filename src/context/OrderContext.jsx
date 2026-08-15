import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { generateOrderId } from '../utils/helpers';
import { useToast } from './ToastContext';

const OrderContext = createContext(null);

const STORAGE_KEY = 'shopsphere_orders';

const INITIAL_MOCK_ORDERS = [
  {
    id: 'SS-2026-9A7F',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Delivered',
    shippingAddress: {
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 (555) 234-5678',
      address: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'OR',
      postalCode: '97477',
      country: 'United States',
    },
    paymentMethod: 'Credit / Debit Card (Ending in 4242)',
    items: [
      {
        id: 1,
        title: 'Fjallraven - Foldsack No. 1 Backpack',
        price: 109.95,
        image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
        category: "men's clothing",
        quantity: 1,
      },
    ],
    pricing: {
      subtotal: 109.95,
      shipping: 0.0,
      tax: 8.8,
      discount: 0.0,
      total: 118.75,
    },
  },
];

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => getStorageItem(STORAGE_KEY, INITIAL_MOCK_ORDERS));
  const { showToast } = useToast();

  useEffect(() => {
    setStorageItem(STORAGE_KEY, orders);
  }, [orders]);

  const createOrder = ({ items, shippingAddress, paymentMethod, pricing }) => {
    const newOrder = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'Processing',
      shippingAddress,
      paymentMethod,
      items: [...items],
      pricing,
    };

    setOrders((prev) => [newOrder, ...prev]);
    showToast('Order placed successfully! 🎉', 'success');
    return newOrder;
  };

  const getOrderById = (orderId) => {
    return orders.find((order) => order.id === orderId) || null;
  };

  const value = {
    orders,
    createOrder,
    getOrderById,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
