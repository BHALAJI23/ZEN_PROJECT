import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { siteService } from '../services/siteService';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, staggerContainer, staggerItem, HoverCard } from '../utils/animations';
import { ExternalLink, Copy, Check, Trash2, LayoutDashboard, Plus, Loader2 } from 'lucide-react';

import { API_BASE_URL } from '../config';

function SiteCard({ site, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const fullUrl = `${API_BASE_URL}${site.siteUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${site.projectName}?`)) return;
    setDeleting(true);
    try {
      await siteService.deleteSite(site.projectName);
      onDelete(site.id);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete site');
      setDeleting(false);
    }
  };

  return (
    <motion.div variants={staggerItem} layout>
      <HoverCard className="p-6 flex flex-col h-full border-stone-100 group relative">
        <div className="flex justify-between items-start mb-5">
          <div>
            <h3 className="text-xl font-bold text-stone-900 tracking-tight group-hover:text-rose-600 transition-colors">{site.projectName}</h3>
            <p className="text-xs font-semibold text-stone-400 mt-1 uppercase tracking-wider">
              {new Date(site.uploadDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg text-xs font-bold border border-teal-100">
            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></span>
            LIVE
          </div>
        </div>

        <div className="flex-1">
          <div className="group/url bg-[#FFF9F2]/80 border border-stone-100 rounded-xl p-3 flex justify-between items-center mb-6 cursor-pointer hover:bg-[#FFFCF9] hover:border-stone-200 transition-colors" onClick={handleCopy} title="Copy to clipboard">
            <span className="text-sm font-medium text-stone-600 truncate mr-4">
              {site.siteUrl}
            </span>
            <button className="text-stone-400 group-hover/url:text-rose-600 transition-colors flex-shrink-0">
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center pt-5 border-t border-stone-50">
          <a
            href={fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-600 hover:text-rose-600 transition-colors"
          >
            Visit <ExternalLink size={16} />
          </a>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            title="Delete project"
          >
            {deleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
          </button>
        </div>
      </HoverCard>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSites = useCallback(async () => {
    try {
      const res = await siteService.listSites();
      setSites(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSites(); }, [fetchSites]);

  const handleDelete = (id) => setSites(prev => prev.filter(s => s.id !== id));

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-4 sm:p-8 lg:p-10 w-full"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4 border-b border-stone-100 pb-6 border-dashed">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FFF9F2] border border-stone-100 rounded-2xl flex items-center justify-center text-stone-600">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Dashboard</h1>
            <p className="text-stone-500 font-medium text-sm mt-0.5">Welcome back, {user?.username}</p>
          </div>
        </div>
        <Link to="/upload" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 text-white font-bold hover:bg-stone-800 hover:shadow-md hover:-translate-y-0.5 transition-all text-sm shadow-[0_4px_14px_0_rgb(0,0,0,0.1)]">
          <Plus size={18} /> New Project
        </Link>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center text-rose-600">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : sites.length === 0 ? (
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-md mx-auto mt-20 text-center">
          <motion.div variants={staggerItem} className="w-20 h-20 bg-[#FFF9F2] border-2 border-dashed border-stone-200 rounded-3xl flex items-center justify-center mx-auto mb-6 text-stone-400">
            <LayoutDashboard size={32} />
          </motion.div>
          <motion.h3 variants={staggerItem} className="text-xl font-bold text-stone-900 mb-2 tracking-tight">Your dashboard is empty</motion.h3>
          <motion.p variants={staggerItem} className="text-stone-500 font-medium mb-8">You haven't deployed any projects yet. Upload a ZIP file to get started in seconds.</motion.p>
          <motion.div variants={staggerItem}>
            <Link to="/upload" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-50/60 text-rose-600 font-bold hover:bg-rose-100 hover:-translate-y-0.5 transition-all outline-rose-200">
              Deploy your first site
            </Link>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {sites.map(site => (
              <SiteCard key={site.id} site={site} onDelete={handleDelete} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
