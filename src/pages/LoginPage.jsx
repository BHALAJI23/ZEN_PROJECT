import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, HoverCard } from '../utils/animations';
import { KeyRound, Loader2, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await authService.login(form);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center justify-center flex-1 py-12 px-4"
    >
      <HoverCard className="w-full max-w-sm p-8 pb-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-stone-900/5">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 bg-rose-50/60 text-rose-600 rounded-xl flex items-center justify-center mb-4">
            <KeyRound size={24} strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-bold text-stone-900 tracking-tight">Welcome back</h2>
          <p className="mt-1.5 text-sm text-stone-500 font-medium">Log in to manage your static sites</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0, scale: 0.9 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-semibold flex items-center justify-center border border-red-100/50"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 ml-1">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="e.g. dev_guru"
              required
              className="w-full px-4 py-3 bg-[#FFF9F2]/50 border border-stone-200 rounded-xl text-stone-900 text-sm font-medium focus:bg-[#FFFCF9] focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all placeholder:text-stone-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 ml-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 bg-[#FFF9F2]/50 border border-stone-200 rounded-xl text-stone-900 text-sm font-medium focus:bg-[#FFFCF9] focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all placeholder:text-stone-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-600 hover:to-orange-500 text-white shadow-lg shadow-rose-500/20 border-0 hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:opacity-70 disabled:hover:translate-y-0 transition-all active:scale-[0.98] mt-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : (
              <span className="flex items-center gap-2">Log In <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-stone-500 font-medium">
          New to Zeno?{' '}
          <Link to="/register" className="font-bold text-rose-600 hover:text-rose-500 transition-colors">
            Create an account
          </Link>
        </p>
      </HoverCard>
    </motion.div>
  );
}
