import React, { useState, useEffect, useRef } from 'react';
import { Send, Settings, User, Bot, Loader2, X } from 'lucide-react';

const ChatAI = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveApiKey = () => {
    localStorage.setItem('gemini_api_key', tempKey);
    setApiKey(tempKey);
    setShowSettings(false);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: input }] }]
          })
        }
      );

      const data = await response.json();
      const botContent = data.candidates?.[0]?.content?.parts?.[0]?.text || 'מצטער, חלה שגיאה בעיבוד הבקשה.';
      
      setMessages(prev => [...prev, { role: 'bot', content: botContent }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'שגיאת תקשורת. אנא בדוק את המפתח ואת החיבור לאינטרנט.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] space-y-4">
      <div className="flex items-center justify-between pb-4 border-b border-glass-border">
        <div>
          <h2 className="text-2xl font-bold text-gradient">צ'אט AI</h2>
          <p className="text-text-secondary text-sm">מופעל על ידי Gemini 1.5 Flash</p>
        </div>
        <button 
          onClick={() => setShowSettings(true)}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-text-secondary hover:text-white"
        >
          <Settings size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 px-2 scrollbar-hide">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-accent-primary">
              <Bot size={32} />
            </div>
            <p className="text-lg">איך אוכל לעזור לך היום?</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-accent-primary text-white' : 'bg-white/10 text-accent-primary'
              }`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`glass-card p-4 rounded-2xl text-right ${
                msg.role === 'user' ? 'bg-accent-primary/10 border-accent-primary/20' : ''
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="glass-card p-4 rounded-2xl flex items-center gap-2 text-text-secondary">
              <Loader2 size={18} className="animate-spin" />
              <span className="text-sm">Gemini חושב...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="relative mt-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="כתוב הודעה..."
          className="w-full bg-white/5 border border-glass-border rounded-2xl px-6 py-4 outline-none focus:border-accent-primary transition-colors text-sm pr-14"
        />
        <button 
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-accent-primary text-white rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          <Send size={20} />
        </button>
      </form>

      {showSettings && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="glass-card w-full max-w-md p-8 relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setShowSettings(false)}
              className="absolute top-4 left-4 p-1 rounded-lg hover:bg-white/5 text-text-secondary"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold mb-2">הגדרות API</h3>
            <p className="text-text-secondary text-sm mb-6">הזן את מפתח ה-API של Google Gemini כדי להשתמש בצ'אט.</p>
            
            <input
              type="password"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="המפתח שלך כאן..."
              className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 outline-none focus:border-accent-primary mb-6 text-sm"
            />

            <button 
              onClick={saveApiKey}
              className="w-full btn-primary py-3 rounded-xl"
            >
              שמור מפתח
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAI;
