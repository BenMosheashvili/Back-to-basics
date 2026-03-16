import React, { useState, useEffect } from 'react';
import { DollarSign, Euro, Coins, RefreshCw, ArrowLeftRight, Globe } from 'lucide-react';

const Currency = () => {
  const [rates, setRates] = useState(null);
  const [amount, setAmount] = useState('100');
  const [loading, setLoading] = useState(true);

  const fetchRates = async () => {
    setLoading(true);
    try {
      // Fetching with ILS as base
      const response = await fetch('https://open.er-api.com/v6/latest/ILS');
      const data = await response.json();
      setRates(data.rates);
    } catch (error) {
      console.error('Error fetching rates:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const convert = (to) => {
    if (!rates) return '0.00';
    return (parseFloat(amount) * rates[to]).toFixed(2);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <RefreshCw size={48} className="animate-spin text-accent-primary mb-4" />
        <p className="text-text-secondary">מעדכן שערי חליפין...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-10 space-y-8">
      <div className="glass-card p-10 space-y-8">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-accent-primary mb-6">
            <Globe size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gradient">ממיר מטבעות פרו</h2>
          <p className="text-text-secondary text-sm">המרה משקל (ILS) למטבעות מובילים</p>
        </div>

        <div className="space-y-6">
          <div className="relative w-full max-w-md mx-auto">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-bold">₪</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/5 border border-glass-border rounded-2xl px-16 py-5 text-2xl font-bold outline-none focus:border-accent-primary transition-all text-center text-white"
              placeholder="0.00"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-accent-primary font-bold">ILS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {[
              { code: 'USD', name: 'דולר אמריקאי', color: 'text-emerald-400', symbol: '$' },
              { code: 'EUR', name: 'אירו', color: 'text-blue-400', symbol: '€' },
              { code: 'GBP', name: 'לירה שטרלינג', color: 'text-purple-400', symbol: '£' },
              { code: 'JPY', name: 'ין יפני', color: 'text-red-400', symbol: '¥' }
            ].map((cur) => (
              <div key={cur.code} className="bg-white/5 p-6 rounded-2xl border border-glass-border hover:border-accent-primary/50 transition-all hover:scale-[1.02] group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-secondary text-sm font-medium">{cur.name}</span>
                  <span className={`${cur.color} font-bold uppercase text-xs`}>{cur.code}</span>
                </div>
                <div className="text-3xl font-black text-white">
                  <span className="text-lg opacity-50 ml-1">{cur.symbol}</span>
                  {convert(cur.code)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-glass-border flex items-center justify-between text-xs text-text-secondary">
          <p>עודכן לאחרונה: {new Date().toLocaleTimeString('he-IL')}</p>
          <button onClick={fetchRates} className="flex items-center gap-1 hover:text-white transition-colors">
            <RefreshCw size={12} /> רענן שערי חליפין
          </button>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">דיוק מקסימלי</h3>
        <p className="text-text-secondary max-w-md mx-auto">
          ממיר המטבעות משתמש ב-API הרשמי של Open ER לעדכונים בזמן אמת.
        </p>
      </div>
    </div>
  );
};

export default Currency;