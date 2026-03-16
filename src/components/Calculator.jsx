import React, { useState } from 'react';
import { Divide, Minus, Plus, X, Equal, Delete } from 'lucide-react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const calculate = (expr) => {
    try {
      // Clean and split expression
      const cleanExpr = expr.replace(/[^-+*/0-9.]/g, '');
      if (!cleanExpr) return 0;
      
      const tokens = cleanExpr.split(/([+\-*/])/).filter(t => t);
      if (tokens.length === 0) return 0;
      
      let result = parseFloat(tokens[0]);
      for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i];
        const val = parseFloat(tokens[i+1]);
        if (isNaN(val)) continue;
        
        if (op === '+') result += val;
        if (op === '-') result -= val;
        if (op === '*') result *= val;
        if (op === '/') result /= val;
      }
      return result;
    } catch (e) {
      return 'Error';
    }
  };

  const handleInput = (val) => {
    if (display === 'Error' || (display === '0' && val !== '.') || shouldResetDisplay) {
      setDisplay(val);
      setShouldResetDisplay(false);
    } else {
      if (val === '.' && display.includes('.')) return;
      if (display.length >= 9) return; // Limit to 9 digits like iOS
      setDisplay(display + val);
    }
  };

  const handleOp = (op) => {
    if (equation && !shouldResetDisplay) {
      const res = calculate(equation + display);
      setEquation(res + ' ' + op + ' ');
      setDisplay(res.toString());
    } else {
      setEquation(display + ' ' + op + ' ');
    }
    setShouldResetDisplay(true);
  };

  const handleClear = () => {
    if (display !== '0') {
      setDisplay('0');
    } else {
      setEquation('');
    }
    setShouldResetDisplay(false);
  };

  const handleBackspace = () => {
    if (display === '0' || display === 'Error' || shouldResetDisplay) return;
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleToggleSign = () => {
    if (display === '0' || display === 'Error') return;
    if (display.startsWith('-')) {
      setDisplay(display.slice(1));
    } else {
      setDisplay('-' + display);
    }
  };

  const handlePercent = () => {
    if (display === 'Error') return;
    const val = parseFloat(display) / 100;
    setDisplay(val.toString());
  };

  const handleResult = () => {
    if (!equation) return;
    const fullEq = equation + display;
    const res = calculate(fullEq.replace(/\s/g, ''));
    setDisplay(res.toString());
    setEquation('');
    setShouldResetDisplay(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-4">
      {/* Mobile Frame Container */}
      <div className="bg-black w-full max-w-[300px] rounded-[48px] p-5 shadow-2xl border-[6px] border-slate-900 overflow-hidden">
        
        {/* Display Area */}
        <div className="text-right flex flex-col justify-end h-32 pb-4 px-2 select-none relative group">
          <div className="text-slate-400 text-xs h-5 overflow-hidden truncate mb-1">
            {equation}
          </div>
          <div className="flex items-center justify-end gap-2">
            <div className="text-white text-5xl font-light tracking-tight leading-none overflow-hidden truncate">
              {display}
            </div>
            {display !== '0' && !shouldResetDisplay && (
              <button 
                onClick={handleBackspace}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-white p-1"
                title="מחק ספרה אחרונה"
              >
                <Delete size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Keypad Grid using explicit CSS classes */}
        <div className="calc-container">
          {/* Row 1 */}
          <button onClick={handleClear} className="calc-btn calc-btn-func">
            {display !== '0' ? 'C' : 'AC'}
          </button>
          <button onClick={handleToggleSign} className="calc-btn calc-btn-func">+/-</button>
          <button onClick={handlePercent} className="calc-btn calc-btn-func">%</button>
          <button onClick={() => handleOp('/')} className="calc-btn calc-btn-op">
            <Divide size={24} strokeWidth={2.5} />
          </button>

          {/* Row 2 */}
          <button onClick={() => handleInput('7')} className="calc-btn calc-btn-num">7</button>
          <button onClick={() => handleInput('8')} className="calc-btn calc-btn-num">8</button>
          <button onClick={() => handleInput('9')} className="calc-btn calc-btn-num">9</button>
          <button onClick={() => handleOp('*')} className="calc-btn calc-btn-op">
            <X size={24} strokeWidth={2.5} />
          </button>

          {/* Row 3 */}
          <button onClick={() => handleInput('4')} className="calc-btn calc-btn-num">4</button>
          <button onClick={() => handleInput('5')} className="calc-btn calc-btn-num">5</button>
          <button onClick={() => handleInput('6')} className="calc-btn calc-btn-num">6</button>
          <button onClick={() => handleOp('-')} className="calc-btn calc-btn-op">
            <Minus size={24} strokeWidth={2.5} />
          </button>

          {/* Row 4 */}
          <button onClick={() => handleInput('1')} className="calc-btn calc-btn-num">1</button>
          <button onClick={() => handleInput('2')} className="calc-btn calc-btn-num">2</button>
          <button onClick={() => handleInput('3')} className="calc-btn calc-btn-num">3</button>
          <button onClick={() => handleOp('+')} className="calc-btn calc-btn-op">
            <Plus size={24} strokeWidth={2.5} />
          </button>

          {/* Row 5 */}
          <button 
            onClick={() => handleInput('0')} 
            className="calc-btn calc-btn-num calc-btn-zero"
          >
            0
          </button>
          <button onClick={() => handleInput('.')} className="calc-btn calc-btn-num">.</button>
          <button onClick={handleResult} className="calc-btn calc-btn-op">
            <Equal size={24} strokeWidth={2.5} />
          </button>
        </div>

        {/* iOS Home Indicator Bar */}
        <div className="mt-6 flex justify-center">
          <div className="w-24 h-1 bg-white/20 rounded-full"></div>
        </div>
      </div>

      <div className="mt-6 text-center space-y-1 select-none">
        <h3 className="text-lg font-bold text-gradient">מחשבון Pro</h3>
        <p className="text-slate-500 text-xs">חוויית שימוש מושלמת בסגנון Mobile</p>
      </div>
    </div>
  );
};

export default Calculator;