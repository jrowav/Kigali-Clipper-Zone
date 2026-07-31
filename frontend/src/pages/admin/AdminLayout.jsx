import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, CalendarCheck, Users, Settings, LogOut, Scissors, Menu, X,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--color-admin-bg))] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[rgb(var(--color-admin-card))] border-r border-[rgb(var(--color-admin-border))] 
                    transform transition-transform duration-300 lg:transform-none
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[rgb(var(--color-admin-border))]">
          <div className="flex items-center gap-2">
            <Scissors className="text-primary-gold" size={20} />
            <span className="font-display text-primary-white font-bold tracking-wider text-sm">KCZ ADMIN</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-primary-gray hover:text-primary-white">
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded transition-colors ${
                  isActive
                    ? 'bg-primary-gold/10 text-primary-gold border-l-2 border-primary-gold'
                    : 'text-primary-gray hover:bg-[rgb(var(--color-admin-bg))] hover:text-primary-white'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[rgb(var(--color-admin-border))]">
          <div className="flex items-center gap-3 px-4 py-3 text-primary-gray text-xs mb-2">
            <div className="w-8 h-8 bg-primary-gold/20 rounded-full flex items-center justify-center">
              <span className="text-primary-gold font-bold text-sm">
                {admin?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-primary-white text-sm font-medium">{admin?.username}</p>
              <p className="text-[rgb(var(--color-admin-text))] capitalize">{admin?.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm text-primary-gray hover:text-red-400 hover:bg-red-500/5 rounded transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b border-[rgb(var(--color-admin-border))] bg-[rgb(var(--color-admin-card))] flex items-center justify-between px-4 lg:px-8">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-primary-gray hover:text-primary-white">
            <Menu size={22} />
          </button>
          <div className="hidden lg:block text-sm text-primary-gray">
            Welcome back, <span className="text-primary-white font-semibold">{admin?.username}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-primary-gray">
            <a href="/" className="hover:text-primary-gold transition-colors">View Site</a>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
