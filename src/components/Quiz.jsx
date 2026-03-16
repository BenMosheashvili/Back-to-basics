import React, { useState } from 'react';

const QUESTIONS = [
  { q: "Which hook is used for side effects?", a: ["useState", "useEffect", "useContext", "useReducer"], correct: 1 },
  { q: "What is the fastest way to style React?", a: ["CSS Modules", "Tailwind", "Sass", "Inline"], correct: 1 }
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (index) => {
    if (index === QUESTIONS[current].correct) setScore(score + 1);
    const next = current + 1;
    if (next < QUESTIONS.length) setCurrent(next);
    else setShowScore(true);
  };

  if (showScore) return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold text-white mb-4">Quiz Finished! 🏆</h2>
      <p className="text-2xl text-cyan-400">Score: {score} / {QUESTIONS.length}</p>
      <button onClick={() => window.location.reload()} className="mt-8 bg-slate-800 px-6 py-2 rounded-xl text-white">Retry</button>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto mt-10 bg-slate-900 border border-slate-800 p-8 rounded-3xl">
      <p className="text-cyan-500 font-mono mb-2">Question {current + 1}/{QUESTIONS.length}</p>
      <h2 className="text-2xl font-bold text-white mb-8">{QUESTIONS[current].q}</h2>
      <div className="space-y-4">
        {QUESTIONS[current].a.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(i)}
            className="w-full text-left p-4 rounded-2xl bg-slate-800 border border-slate-700 text-slate-200 hover:border-cyan-500 hover:bg-slate-700 transition-all">
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}