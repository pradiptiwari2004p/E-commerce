import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { useToast } from './ToastContext';
import { useCart } from './CartContext';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'shopsphere_wishlist';

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => getStorageItem(STORAGE_KEY, []));
  const { showToast } = useToast();
  const { addToCart } = useCart();

  useEffect(() => {
    setStorageItem(STORAGE_KEY, wishlistItems);
  }, [wishlistItems]);

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (!product || !product.id) return;

    if (isInWishlist(product.id)) {
      setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
      showToast(`Removed "${product.title.slice(0, 20)}..." from Wishlist.`, 'info');
    } else {
      setWishlistItems((prev) => [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          category: product.category,
          rating: product.rating,
        },
      ]);
      showToast(`Added "${product.title.slice(0, 20)}..." to Wishlist! ❤️`, 'success');
    }
  };

  const removeFromWishlist = (productId) => {
    const item = wishlistItems.find((i) => i.id === productId);
    setWishlistItems((prev) => prev.filter((i) => i.id !== productId));
    if (item) {
      showToast(`Removed "${item.title.slice(0, 20)}..." from Wishlist.`, 'info');
    }
  };

  const moveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  const value = {
    wishlistItems,
    wishlistCount,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    moveToCart,
    clearWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
