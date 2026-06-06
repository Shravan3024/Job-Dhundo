import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    // Check initial dark mode state
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    setIsDarkMode(isDark);
  };

  const notifications = [
    { id: 1, text: 'New match: React Lead at Stripe (92%)', time: '5m ago', unread: true },
    { id: 2, text: 'Interview scheduled with Microsoft', time: '1h ago', unread: true },
    { id: 3, text: 'Resume score improved to 92/100', time: '3h ago', unread: false },
    { id: 4, text: 'Offer received from Razorpay!', time: '1d ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface shadow-sm border-b border-outline-variant transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-4 lg:px-6 py-3 max-w-container-max mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-on-primary font-bold text-sm">JD</span>
            </div>
            <span className="font-headline-md text-headline-md font-bold text-primary hidden sm:block">Job Dhundo</span>
          </Link>
        </div>

        {/* Center Nav (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-6">
            <Link to="/dashboard" className="text-primary font-bold border-b-2 border-primary font-body-md py-1">Dashboard</Link>
            <Link to="/jobs" className="text-on-surface-variant hover:text-primary transition-colors font-body-md py-1">Job Search</Link>
            <Link to="/resume" className="text-on-surface-variant hover:text-primary transition-colors font-body-md py-1">Resume Studio</Link>
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 text-on-surface-variant hover:text-primary transition-all rounded-full hover:bg-surface-container"
            aria-label="Toggle Dark Mode"
          >
            <span className="material-symbols-outlined">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* AI Sparkles */}
          <button className="hidden sm:block p-2 text-on-surface-variant hover:text-primary transition-all rounded-full hover:bg-surface-container">
            <span className="material-symbols-outlined text-accent">sparkles</span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-on-surface-variant hover:text-primary transition-all rounded-full hover:bg-surface-container"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: unreadCount > 0 ? "'FILL' 1" : "'FILL' 0" }}>
                notifications
              </span>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full ring-2 ring-surface"></span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-lg z-50"
                >
                  <div className="p-4 border-b border-outline-variant">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Notifications</h3>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`px-4 py-3 border-b border-outline-variant hover:bg-surface-container transition-colors cursor-pointer ${
                          notif.unread ? 'bg-primary-fixed text-on-primary-fixed' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {notif.unread && (
                            <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          )}
                          <div className={notif.unread ? '' : 'ml-5'}>
                            <p className="font-body-sm text-body-sm text-on-surface">{notif.text}</p>
                            <p className="font-label-md text-label-md text-on-surface-variant mt-1">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-outline-variant bg-surface">
                    <button className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors">
                      View All Notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-surface-container transition-colors duration-200 border border-transparent hover:border-outline-variant"
            >
              <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-sm overflow-hidden border border-outline-variant">
                 {user?.initials || getInitials(user?.name || 'U')}
              </div>
            </button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-56 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-lg z-50"
                >
                  <div className="p-4 border-b border-outline-variant bg-surface">
                    <p className="font-body-md text-body-md font-bold text-on-surface">{user?.name}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{user?.email}</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-[20px]">person</span>
                      <span className="font-body-sm">Profile</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-[20px]">settings</span>
                      <span className="font-body-sm">Settings</span>
                    </button>
                  </div>
                  <div className="p-2 border-t border-outline-variant">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 text-error hover:bg-error-container rounded-lg transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">logout</span>
                      <span className="font-body-sm font-medium">Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
