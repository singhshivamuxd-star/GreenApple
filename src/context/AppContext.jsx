import { createContext, useContext, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
} from '../data/bookings';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addBooking = (newBooking) => {
    const id = `GA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      ...newBooking,
      id,
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setBookings((prev) => [record, ...prev]);

    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Service Request Received',
        message: `Your demo request ${id} for ${newBooking.serviceName} has been submitted.`,
        time: 'Just now',
        type: 'request',
        read: false,
      },
      ...prev,
    ]);

    return record;
  };

  const updateBooking = (id, updates) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
    );
  };

  const cancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b))
    );
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Request Cancelled',
        message: `Demo request ${id} has been marked as cancelled.`,
        time: 'Just now',
        type: 'review',
        read: false,
      },
      ...prev,
    ]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const updateProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider
      value={{
        bookings,
        addBooking,
        updateBooking,
        cancelBooking,
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        profile,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
