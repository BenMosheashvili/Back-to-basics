import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  Cloud, 
  ListTodo, 
  Newspaper, 
  DollarSign, 
  MessageSquareCode,
  ArrowLeft
} from 'lucide-react';

const APPS = [
  { 
    id: 'chat', 
    name: 'בינה מלאכותית', 
    icon: MessageSquareCode, 
    path: '/chat', 
    desc: 'שיחה אינטליגנטית עם Gemini 1.5 Flash.' 
  },
  { 
    id: 'calc', 
    name: 'מחשבון חכם', 
    icon: Calculator, 
    path: '/calculator', 
    desc: 'מחשבון בעיצוב iOS עם מפענח מתמטי מותאם.' 
  },
  { 
    id: 'weather', 
    name: 'תחזית מזג אוויר', 
    icon: Cloud, 
    path: '/weather', 
    desc: 'נתוני מזג אוויר בזמן אמת באשקלון.' 
  },
  { 
    id: 'todo', 
    name: 'ניהול משימות', 
    icon: ListTodo, 
    path: '/todo', 
    desc: 'ארגון משימות עם שמירה מקומית.' 
  },
  { 
    id: 'blog', 
    name: 'בלוג אישי', 
    icon: Newspaper, 
    path: '/blog', 
    desc: 'כתיבת פוסטים ושיתוף תובנות.' 
  },
  { 
    id: 'currency', 
    name: 'המרת מטבע', 
    icon: DollarSign, 
    path: '/currency', 
    desc: 'שערי חליפין חיים והמרות מהירות.' 
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gradient">
          ברוך הבא לפורטפוליו
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          בחר כלי מהרשימה למטה כדי להתחיל. כל האפליקציות נבנו בסטנדרט הגבוה ביותר.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {APPS.map((app) => (
          <Link 
            key={app.id} 
            to={app.path} 
            className="glass-card p-8 group flex flex-col items-start text-right"
          >
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-all duration-500 shadow-inner">
              <app.icon size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-primary transition-colors">
              {app.name}
            </h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              {app.desc}
            </p>
            <div className="mt-auto flex items-center gap-2 text-accent-primary font-semibold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
              <span>פתח אפליקציה</span>
              <ArrowLeft size={18} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;