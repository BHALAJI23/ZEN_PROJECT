import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { pageVariants, staggerContainer, staggerItem, HoverCard } from '../utils/animations';
import { Zap, Archive, Globe2, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center justify-center flex-1 px-4 py-20"
    >
      <motion.section variants={staggerContainer} initial="hidden" animate="show" className="w-full max-w-4xl text-center">
        
        <motion.div variants={staggerItem} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50/60 text-rose-700 text-xs font-semibold tracking-wide border border-rose-100 mb-8 mx-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-50/600"></span>
          </span>
          Project Zeno is Live
        </motion.div>
        
        <motion.h1 variants={staggerItem} className="text-5xl md:text-7xl font-extrabold tracking-tight text-stone-900 mb-6 drop-shadow-sm">
          Frictionless static <br className="hidden md:block"/> site hosting.
        </motion.h1>
        
        <motion.p variants={staggerItem} className="text-xl text-stone-500 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Upload your zip file and get a production-ready URL instantly. No CI/CD pipelines, no complex configurations. Just drag, drop, and deploy.
        </motion.p>
        
        <motion.div variants={staggerItem} className="flex flex-col sm:flex-row justify-center gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/upload" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-700 hover:shadow-lg hover:-translate-y-1 transition-all">
                Deploy Project <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="px-8 py-3.5 rounded-xl bg-[#FFFCF9] border-2 border-stone-100 text-stone-700 font-semibold hover:border-stone-200 hover:bg-[#FFF9F2] transition-all">
                Go to Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-700 hover:shadow-lg hover:-translate-y-1 transition-all">
                Start Deploying <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="px-8 py-3.5 rounded-xl bg-[#FFFCF9] border-2 border-stone-100 text-stone-700 font-semibold hover:border-stone-200 hover:bg-[#FFF9F2] transition-all">
                Explore Community
              </Link>
            </>
          )}
        </motion.div>
      </motion.section>

      <motion.section 
        variants={staggerContainer} 
        initial="hidden" 
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-32"
      >
        {[
          { icon: Archive, title: "1. Bundle", desc: "Package your HTML, CSS, and JS into a single standard .zip folder.", color: "text-purple-600", bg: "bg-purple-100" },
          { icon: Zap, title: "2. Upload", desc: "Drag it into the Zeno dashboard and we'll instantly extract and route it.", color: "text-rose-600", bg: "bg-rose-100" },
          { icon: Globe2, title: "3. Share", desc: "Get a blazing-fast, permanent URL to share your work with the internet.", color: "text-teal-600", bg: "bg-teal-100" }
        ].map((feat, i) => (
          <HoverCard key={i} className="p-8 border-stone-100">
            <motion.div variants={staggerItem}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feat.bg} ${feat.color}`}>
                <feat.icon size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-900">{feat.title}</h3>
              <p className="text-stone-500 leading-relaxed text-sm font-medium">{feat.desc}</p>
            </motion.div>
          </HoverCard>
        ))}
      </motion.section>
    </motion.div>
  );
}
