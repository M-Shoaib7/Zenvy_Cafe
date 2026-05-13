'use client';
import { useState, useEffect, useCallback } from 'react';
import { Order, CartItem } from '@/types';

const ORDERS_KEY = 'zenvy_orders';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) setOrders(JSON.parse(stored));
    } catch {}
  }, []);

  const placeOrder = useCallback((
    items: CartItem[],
    orderType: Order['orderType'],
    options: {
      tableNumber?: string;
      deliveryAddress?: string;
      specialInstructions?: string;
      subtotal: number;
      deliveryFee: number;
      tax: number;
      total: number;
    }
  ): Order => {
    const order: Order = {
      id: `ZC-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
      items,
      orderType,
      ...options,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => {
      const newOrders = [order, ...prev];
      try { localStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders)); } catch {}
      return newOrders;
    });
    return order;
  }, []);

  return { orders, placeOrder };
}
