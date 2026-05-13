'use client';
import { useState, useEffect, useCallback } from 'react';
import { Booking } from '@/types';

const BOOKINGS_KEY = 'zenvy_bookings';

export function useBooking() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(BOOKINGS_KEY);
      if (stored) setBookings(JSON.parse(stored));
    } catch {}
    setIsLoaded(true);
  }, []);

  const addBooking = useCallback((bookingData: Omit<Booking, 'id' | 'status' | 'createdAt'>): Booking => {
    const booking: Booking = {
      ...bookingData,
      id: `ZC-BK-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => {
      const newBookings = [booking, ...prev];
      try { localStorage.setItem(BOOKINGS_KEY, JSON.stringify(newBookings)); } catch {}
      return newBookings;
    });
    return booking;
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings(prev => {
      const newBookings = prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b);
      try { localStorage.setItem(BOOKINGS_KEY, JSON.stringify(newBookings)); } catch {}
      return newBookings;
    });
  }, []);

  return { bookings, isLoaded, addBooking, cancelBooking };
}
