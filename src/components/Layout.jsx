import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ChevronLeft } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-cyan-500/30">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight hover:text-cyan-400 transition-colors">
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-white">PH</div>
            Portfolio Hub
          </Link>
          
          {!isHome && (
            <Link to="/" className="flex items-center gap-1 text-sm font-medium hover:text-cyan-400 transition-colors">
              <ChevronLeft size={18} /> Back to Dashboard
            </Link>
          )}
        </div>
      </nav>

      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto p-6"
      >
        {children}
      </motion.main>
    </div>
  );
};

export default Layout;