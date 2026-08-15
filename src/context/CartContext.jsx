import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

const STORAGE_KEY = 'shopsphere_cart';
const COUPON_STORAGE_KEY = 'shopsphere_coupon';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => getStorageItem(STORAGE_KEY, []));
  const [coupon, setCoupon] = useState(() => getStorageItem(COUPON_STORAGE_KEY, null));
  const { showToast } = useToast();

  // Save to local storage whenever cartItems change
  useEffect(() => {
    setStorageItem(STORAGE_KEY, cartItems);
  }, [cartItems]);

  // Save coupon to local storage
  useEffect(() => {
    setStorageItem(COUPON_STORAGE_KEY, coupon);
  }, [coupon]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    if (!product || !product.id) return;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            id: product.id,
            title: product.title,
            price: Number(product.price),
            image: product.image,
            category: product.category,
            quantity: Math.max(1, quantity),
          },
        ];
      }
    });

    showToast(`Added "${product.title.slice(0, 24)}..." to cart!`, 'success');
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    const itemToRemove = cartItems.find((item) => item.id === productId);
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    if (itemToRemove) {
      showToast(`Removed "${itemToRemove.title.slice(0, 20)}..." from cart.`, 'info');
    }
  };

  // Update item quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Clear cart completely
  const clearCart = () => {
    setCartItems([]);
    setCoupon(null);
  };

  // Apply discount coupon (e.g., 'SAVE10', 'WELCOME20')
  const applyCoupon = (code) => {
    const trimmed = code?.trim().toUpperCase();
    if (trimmed === 'SAVE10') {
      const couponData = { code: 'SAVE10', discountPercent: 10, description: '10% Off Entire Order' };
      setCoupon(couponData);
      showToast('Coupon "SAVE10" applied successfully! 10% off', 'success');
      return { success: true, message: 'Coupon applied!' };
    } else if (trimmed === 'WELCOME20') {
      const couponData = { code: 'WELCOME20', discountPercent: 20, description: '20% Off First Purchase' };
      setCoupon(couponData);
      showToast('Coupon "WELCOME20" applied successfully! 20% off', 'success');
      return { success: true, message: 'Coupon applied!' };
    } else {
      showToast('Invalid promo code. Try "SAVE10" or "WELCOME20"', 'error');
      return { success: false, message: 'Invalid coupon code.' };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  // Derived financial calculations
  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (!coupon || !coupon.discountPercent || subtotal === 0) return 0;
    return (subtotal * coupon.discountPercent) / 100;
  }, [coupon, subtotal]);

  const shipping = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return subtotal >= 100 ? 0 : 10.0; // Free shipping over $100
  }, [cartItems.length, subtotal]);

  const tax = useMemo(() => {
    if (cartItems.length === 0) return 0;
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    return taxableAmount * 0.08; // 8% estimated sales tax
  }, [cartItems.length, subtotal, discountAmount]);

  const total = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return Math.max(0, subtotal - discountAmount) + shipping + tax;
  }, [cartItems.length, subtotal, discountAmount, shipping, tax]);

  const value = {
    cartItems,
    cartCount,
    subtotal,
    discountAmount,
    coupon,
    shipping,
    tax,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
