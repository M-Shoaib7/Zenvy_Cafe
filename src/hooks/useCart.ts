'use client';
import { useState, useEffect, useCallback } from 'react';
import { Cart, CartItem, MenuItem } from '@/types';

const CART_KEY = 'zenvy_cart';

const defaultCart: Cart = {
  items: [],
  orderType: 'dine-in',
};

export function useCart() {
  const [cart, setCart] = useState<Cart>(defaultCart);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  const saveCart = useCallback((newCart: Cart) => {
    setCart(newCart);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(newCart));
    } catch {
      // ignore
    }
  }, []);

  const addItem = useCallback((item: MenuItem, quantity = 1) => {
    setCart(prev => {
      const existing = prev.items.find(ci => ci.item.id === item.id);
      let newItems: CartItem[];
      if (existing) {
        newItems = prev.items.map(ci =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      } else {
        newItems = [...prev.items, { item, quantity }];
      }
      const newCart = { ...prev, items: newItems };
      try { localStorage.setItem(CART_KEY, JSON.stringify(newCart)); } catch {}
      return newCart;
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCart(prev => {
      const newCart = { ...prev, items: prev.items.filter(ci => ci.item.id !== itemId) };
      try { localStorage.setItem(CART_KEY, JSON.stringify(newCart)); } catch {}
      return newCart;
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setCart(prev => {
      let newItems: CartItem[];
      if (quantity <= 0) {
        newItems = prev.items.filter(ci => ci.item.id !== itemId);
      } else {
        newItems = prev.items.map(ci =>
          ci.item.id === itemId ? { ...ci, quantity } : ci
        );
      }
      const newCart = { ...prev, items: newItems };
      try { localStorage.setItem(CART_KEY, JSON.stringify(newCart)); } catch {}
      return newCart;
    });
  }, []);

  const clearCart = useCallback(() => {
    const newCart = { ...defaultCart };
    saveCart(newCart);
  }, [saveCart]);

  const setOrderType = useCallback((orderType: Cart['orderType']) => {
    setCart(prev => {
      const newCart = { ...prev, orderType };
      try { localStorage.setItem(CART_KEY, JSON.stringify(newCart)); } catch {}
      return newCart;
    });
  }, []);

  const updateCart = useCallback((updates: Partial<Cart>) => {
    setCart(prev => {
      const newCart = { ...prev, ...updates };
      try { localStorage.setItem(CART_KEY, JSON.stringify(newCart)); } catch {}
      return newCart;
    });
  }, []);

  const totalItems = cart.items.reduce((sum, ci) => sum + ci.quantity, 0);
  const subtotal = cart.items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const deliveryFee = cart.orderType === 'delivery' ? 150 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  return {
    cart,
    isLoaded,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    setOrderType,
    updateCart,
    totalItems,
    subtotal,
    deliveryFee,
    tax,
    total,
  };
}
