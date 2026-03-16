import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Calculator from './components/Calculator';
import Todo from './components/Todo';
import Weather from './components/Weather';
import Blog from './components/Blog';
import Quiz from './components/Quiz';
import Currency from './components/Currency';
import ChatAI from './components/ChatAI';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, LayoutDashboard } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen">
      <header className="glass-card sticky top-0 z-50 rounded-none border-t-0 border-x-0 bg-opacity-70">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-accent-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <LayoutDashboard size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gradient">Portfolio Hub</span>
          </Link>
          
          {!isHome && (
            <Link 
              to="/" 
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-medium text-sm"
            >
              <span>חזרה ללוח הבקרה</span>
              <ArrowRight size={18} />
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-10">
        {children}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/chat" element={<ChatAI />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/currency" element={<Currency />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}