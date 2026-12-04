import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import SplashScreen from './components/common/SplashScreen';
import AppShell from './components/layout/AppShell';
import { AppProvider } from './context/AppContext';
import AboutPage from './pages/About/AboutPage';
import BookingPage from './pages/Booking/BookingPage';
import ContactPage from './pages/Contact/ContactPage';
import ExplorePage from './pages/Explore/ExplorePage';
import HomePage from './pages/Home/HomePage';
import MyBookingsPage from './pages/MyBookings/MyBookingsPage';
import NotificationsPage from './pages/Notifications/NotificationsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import ServiceDetailPage from './pages/ServiceDetails/ServiceDetailPage';

function AppRoutes() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/bookings" element={<MyBookingsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppProvider>
      <BrowserRouter>
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
