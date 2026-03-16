import React, { useState, useEffect } from 'react';
import { Newspaper, Plus, Trash2, Calendar, Tag, X } from 'lucide-react';

const Blog = () => {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('portfolio_posts');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "העתיד של React 19", excerpt: "סקירה של הפיצ'רים החדשים.", date: "16 במרץ 2026", tag: "טכנולוגיה" },
      { id: 2, title: "עיצוב Glassmorphism", excerpt: "איך ליצור ממשקים מרהיבים.", date: "15 במרץ 2026", tag: "עיצוב" }
    ];
  });

  const [showAdd, setShowAdd] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', excerpt: '', tag: 'טכנולוגיה' });

  useEffect(() => {
    localStorage.setItem('portfolio_posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.excerpt) return;
    const post = {
      ...newPost,
      id: Date.now(),
      date: new Date().toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    setPosts([post, ...posts]);
    setNewPost({ title: '', excerpt: '', tag: 'טכנולוגיה' });
    setShowAdd(false);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-accent-primary">
            <Newspaper size={24} />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gradient">בלוג אישי</h1>
            <p className="text-text-secondary text-sm">מחשבות, תובנות ועדכונים</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          <span>פוסט חדש</span>
        </button>
      </div>

      <div className="grid gap-6">
        {posts.map(post => (
          <article key={post.id} className="glass-card p-8 group relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary rounded-full text-xs font-bold flex items-center gap-1">
                  <Tag size={12} />
                  {post.tag}
                </span>
                <span className="text-text-secondary text-xs flex items-center gap-1">
                  <Calendar size={12} />
                  {post.date}
                </span>
              </div>
              <button 
                onClick={() => deletePost(post.id)}
                className="md:opacity-0 group-hover:opacity-100 p-2 text-text-secondary hover:text-red-500 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <h2 className="text-2xl font-bold mb-4 group-hover:text-accent-primary transition-colors">
              {post.title}
            </h2>
            <p className="text-text-secondary leading-relaxed max-w-2xl">
              {post.excerpt}
            </p>
          </article>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="glass-card w-full max-w-lg p-8 relative">
            <button onClick={() => setShowAdd(false)} className="absolute top-4 left-4 text-text-secondary"><X /></button>
            <h3 className="text-2xl font-bold mb-6">צור פוסט חדש</h3>
            <form onSubmit={addPost} className="space-y-4">
              <input
                placeholder="כותרת הפוסט"
                value={newPost.title}
                onChange={e => setNewPost({...newPost, title: e.target.value})}
                className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-accent-primary"
              />
              <textarea
                placeholder="תוכן הפוסט"
                rows="4"
                value={newPost.excerpt}
                onChange={e => setNewPost({...newPost, excerpt: e.target.value})}
                className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-accent-primary"
              />
              <select 
                value={newPost.tag}
                onChange={e => setNewPost({...newPost, tag: e.target.value})}
                className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-accent-primary text-text-secondary"
              >
                <option value="טכנולוגיה">טכנולוגיה</option>
                <option value="עיצוב">עיצוב</option>
                <option value="פיתוח">פיתוח</option>
              </select>
              <button type="submit" className="w-full btn-primary py-3">פרסם פוסט</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;