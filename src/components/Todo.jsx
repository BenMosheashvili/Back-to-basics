import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, ListTodo } from 'lucide-react';

const Todo = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('portfolio_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('portfolio_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input, completed: false }, ...tasks]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <div className="glass-card p-10">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-accent-primary">
            <ListTodo size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gradient">ניהול משימות</h2>
            <p className="text-text-secondary text-sm">סדר וארגון בסטנדרט גבוה</p>
          </div>
        </div>

        <form onSubmit={addTask} className="relative mb-10">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="מה המשימה הבאה שלך?..."
            className="w-full bg-white/5 border border-glass-border rounded-2xl px-6 py-5 outline-none focus:border-accent-primary transition-all text-sm pr-14"
          />
          <button 
            type="submit"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-accent-primary text-white rounded-xl hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={24} />
          </button>
        </form>

        <div className="space-y-4">
          {tasks.length === 0 && (
            <div className="text-center py-10 opacity-30">
              <p>אין משימות כרגע. זמן לנוח?</p>
            </div>
          )}
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`flex items-center justify-between p-5 glass-card border-white/5 hover:border-white/10 ${task.completed ? 'opacity-60' : ''}`}
            >
              <div 
                className="flex items-center gap-4 cursor-pointer flex-1"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? 
                  <CheckCircle className="text-accent-primary" size={24} /> : 
                  <Circle className="text-text-secondary" size={24} />
                }
                <span className={`text-lg font-medium ${task.completed ? 'line-through text-text-secondary' : 'text-white'}`}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="p-2 text-text-secondary hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;