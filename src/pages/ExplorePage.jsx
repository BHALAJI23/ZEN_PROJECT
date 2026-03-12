import { useState, useEffect } from 'react';
import { siteService } from '../services/siteService';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, staggerContainer, staggerItem, HoverCard } from '../utils/animations';
import { Search, Globe2, ArrowRight, Loader2, Compass } from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function ExplorePage() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    siteService.getPublicSites()
      .then(res => setSites(res.data || []))
      .catch(() => setSites([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = sites.filter(s =>
    s.projectName.toLowerCase().includes(search.toLowerCase()) ||
    s.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-4 sm:p-8 lg:p-10 w-full max-w-7xl mx-auto flex-1"
    >
      <div className="flex flex-col items-center text-center mb-12 mt-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-16 h-16 bg-rose-50/60 text-rose-600 rounded-3xl flex items-center justify-center mb-6 shadow-sm ring-1 ring-rose-100"
        >
          <Compass size={32} strokeWidth={2.5} />
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
          Explore Projects
        </h1>
        <p className="text-lg text-stone-500 max-w-2xl mx-auto font-medium">
          Discover lightning-fast websites and applications deployed by the Project Zeno community.
        </p>
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="max-w-2xl mx-auto mb-16 relative"
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
          <Search size={20} strokeWidth={2.5} />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by project name or user..."
          className="w-full pl-12 pr-4 py-4 bg-[#FFFCF9] border border-stone-200 rounded-2xl text-stone-900 font-medium focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all shadow-[0_4px_20px_rgb(0,0,0,0.03)] placeholder:text-stone-400"
        />
      </motion.div>

      {loading ? (
        <div className="py-20 flex justify-center text-rose-600">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : filtered.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center py-20 text-stone-400 bg-[#FFF9F2] rounded-3xl border border-dashed border-stone-200"
        >
          <Globe2 size={48} className="mx-auto mb-4 opacity-20" />
          <p className="text-lg font-bold text-stone-500">No projects found</p>
          <p className="text-sm font-medium mt-1">Try adjusting your search terms.</p>
        </motion.div>
      ) : (
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          animate="show" 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
// ... inside the component ...
          <AnimatePresence mode="popLayout">
            {filtered.map((site) => {
              return (
              <motion.div key={site.id} variants={staggerItem} layout>
                <a
                  href={`${API_BASE_URL}${site.siteUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full group outline-none"
                >
                  <HoverCard className="p-6 h-full border-stone-100 flex flex-col justify-between relative overflow-hidden group-focus-visible:ring-2 group-focus-visible:ring-rose-500">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50/60 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform origin-top-right"></div>
                    
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-[#FFFCF9] border border-stone-100 rounded-xl flex items-center justify-center text-stone-400 group-hover:text-rose-600 group-hover:border-rose-100 group-hover:bg-rose-50/60 transition-colors shadow-sm mb-4">
                          <Globe2 size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 bg-[#FFF9F2] px-2.5 py-1 rounded-lg">
                          {new Date(site.uploadDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-stone-900 mb-1 truncate tracking-tight group-hover:text-rose-600 transition-colors">
                        {site.projectName}
                      </h3>
                      <p className="text-sm font-medium text-stone-500 mb-6 flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-rose-500 to-purple-500"></span>
                        {site.username}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-5 border-t border-stone-50 mt-auto">
                      <span className="text-sm font-bold text-stone-400 group-hover:text-rose-600 transition-colors flex items-center gap-1.5">
                        Visit Project <ArrowRight size={16} className="-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                      </span>
                    </div>
                  </HoverCard>
                </a>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
