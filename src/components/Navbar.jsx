import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className="relative px-3 py-2 text-sm font-medium transition-colors">
      <span className={`relative z-10 ${isActive ? 'text-rose-600 dark:text-rose-400' : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'}`}>
        {children}
      </span>
      {isActive && (
        <motion.div
          layoutId="navbar-indicator"
          className="absolute inset-0 bg-rose-50/80 dark:bg-rose-900/20 rounded-lg -z-0"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
    </Link>
  );
};

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-[#FFFCF9]/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-100 dark:border-stone-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-orange-400 text-white rounded-xl flex items-center justify-center font-bold font-mono shadow-[0_4px_14px_0_rgb(0,0,0,0.1)] group-hover:scale-105 transition-transform">
            Z
          </div>
          <span className="font-bold tracking-tight text-stone-900 dark:text-stone-100">Zeno</span>
        </Link>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <div className="hidden md:flex items-center gap-2 mr-2">
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/upload">Upload</NavLink>
                <NavLink to="/explore">Explore</NavLink>
              </div>
              <div className="flex items-center gap-4 pl-4 border-l border-stone-200 dark:border-stone-800">
                <span className="text-sm font-medium text-stone-600 dark:text-stone-400 hidden sm:block">@{user?.username}</span>
                <button 
                  onClick={logout} 
                  className="text-sm font-medium text-stone-500 dark:text-stone-500 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/explore">Explore</NavLink>
              <div className="flex items-center gap-2 ml-4">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 rounded-lg transition-colors">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-600 hover:to-orange-500 text-white shadow-lg shadow-rose-500/20 border-0 hover:-translate-y-0.5 rounded-lg transition-all">
                  Sign Up
                </Link>
              </div>
            </>
          )}

          <div className="ml-2 pl-4 border-l border-stone-200 dark:border-stone-800 flex items-center">
            <button
              onClick={toggleTheme}
              className="p-2 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
