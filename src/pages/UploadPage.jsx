import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteService } from '../services/siteService';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, HoverCard } from '../utils/animations';
import { UploadCloud, X, Loader2, Link2, CheckCircle2, ChevronRight, Archive } from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function UploadPage() {
  const [projectName, setProjectName] = useState('');
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [successUrl, setSuccessUrl] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (selectedFile) => {
    setError('');
    if (!selectedFile) return;
    if (!selectedFile.name.toLowerCase().endsWith('.zip')) {
      setError('Only .zip archives are allowed.');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be under 10MB.');
      return;
    }
    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFileChange(e.dataTransfer.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { setError('Select a ZIP file to deploy.'); return; }
    if (!projectName.trim()) { setError('Enter a unique project name.'); return; }
    
    setUploading(true);
    setProgress(0);
    setError('');
    
// ... Inside component ...
    try {
      const res = await siteService.uploadSite({ projectName: projectName.trim(), file }, setProgress);
      setSuccessUrl(`${API_BASE_URL}${res.data.siteUrl}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Deployment failed. Please try again later.');
      setUploading(false);
    }
  };

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-4 sm:p-8 lg:p-10 w-full max-w-3xl mx-auto flex-1 flex flex-col justify-center"
    >
      <HoverCard className="p-8 sm:p-12 border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {successUrl ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}
                className="w-20 h-20 bg-teal-50 text-teal-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-sm"
              >
                <CheckCircle2 size={40} strokeWidth={2.5} />
              </motion.div>
              
              <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight mb-3">Deployment Live!</h2>
              <p className="text-stone-500 font-medium mb-10">Your project has been successfully extracted and served.</p>
              
              <div className="bg-[#FFF9F2] border border-stone-100 rounded-2xl p-6 text-left mb-10 relative group">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5"><Link2 size={14}/> Live URL</span>
                <a href={successUrl} target="_blank" rel="noopener noreferrer" className="text-rose-600 font-bold hover:underline truncate block text-lg pr-4">
                  {successUrl}
                </a>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button onClick={() => navigate('/dashboard')} className="px-6 py-3.5 rounded-xl bg-[#FFFCF9] border border-stone-200 text-stone-700 font-bold hover:bg-[#FFF9F2] hover:shadow-sm transition-all focus:outline-rose-500">
                  Dashboard
                </button>
                <button onClick={() => { setSuccessUrl(''); setFile(null); setProjectName(''); setProgress(0); setUploading(false); }} className="px-6 py-3.5 rounded-xl bg-stone-900 text-white font-bold hover:bg-stone-800 hover:shadow-md hover:-translate-y-0.5 transition-all focus:outline-rose-500">
                  Deploy Another
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }} transition={{ duration: 0.2 }}>
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-rose-50/60 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <UploadCloud size={32} strokeWidth={2} />
                </div>
                <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Deploy Project</h1>
                <p className="text-stone-500 font-medium mt-2">Upload your static HTML/CSS/JS files.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold border border-red-100 flex justify-center"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Project Identifier</label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => { setProjectName(e.target.value.replace(/[^a-zA-Z0-9-]/g, '')); setError(''); }}
                    placeholder="e.g. hackathon-demo"
                    required
                    className="w-full px-4 py-3.5 bg-[#FFF9F2] border border-stone-200 rounded-xl text-stone-900 font-medium focus:bg-[#FFFCF9] focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all font-mono text-sm"
                  />
                  <p className="mt-2 text-xs font-semibold text-stone-400">
                    URL structure: <span className="text-stone-500">/sites/user/<span className="text-rose-600">{projectName || 'your-project'}</span></span>
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 flex items-center justify-between">
                    Build Archive
                    <span className="bg-stone-100 text-stone-500 px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider">.ZIP only</span>
                  </label>
                  
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
                      dragOver ? 'border-rose-500 bg-rose-50/60 scale-[1.02]' : 'border-stone-200 hover:border-stone-300 hover:bg-[#FFF9F2]'
                    }`}
                  >
                    {file ? (
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#FFFCF9] border border-stone-100 rounded-xl flex items-center justify-center text-rose-600 shadow-sm mb-4">
                          <Archive size={24} />
                        </div>
                        <p className="font-bold text-stone-900 truncate max-w-[250px]">{file.name}</p>
                        <p className="text-xs font-semibold text-stone-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#FFFCF9] border border-stone-100 rounded-xl flex items-center justify-center text-stone-400 shadow-sm mb-4">
                          <UploadCloud size={24} />
                        </div>
                        <p className="font-bold text-stone-700">Click or drag bundle here</p>
                        <p className="text-xs font-medium text-stone-400 mt-1">Must contain an index.html file</p>
                      </div>
                    )}
                    <input ref={fileInputRef} type="file" accept=".zip" className="hidden" onChange={(e) => handleFileChange(e.target.files[0])} />
                  </div>
                  
                  {file && (
                    <div className="mt-3 flex justify-end">
                      <button type="button" onClick={() => setFile(null)} className="text-xs font-bold text-red-500 flex items-center gap-1 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded-md transition-colors">
                        <X size={14}/> Remove archive
                      </button>
                    </div>
                  )}
                </div>

                {uploading && (
                  <div className="bg-[#FFF9F2] p-4 rounded-xl border border-stone-100">
                    <div className="flex justify-between text-xs font-bold text-stone-500 mb-2 uppercase tracking-wide">
                      <span>Extracting</span>
                      <span className="text-rose-600">{progress}%</span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
                      <motion.div 
                        className="bg-rose-600 h-full rounded-full" 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear" }}
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={uploading || !file}
                  className="group w-full py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-600 hover:to-orange-500 text-white shadow-lg shadow-rose-500/20 border-0 hover:shadow-lg hover:shadow-rose-600/20 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <><Loader2 size={18} className="animate-spin" /> Deploying...</>
                  ) : (
                    <>Launch Project <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </HoverCard>
    </motion.div>
  );
}
