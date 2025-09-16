import React, { useState } from 'react';
import type { Solution } from './types';
import { IntroPage } from './components/IntroPage';
import { SolutionDisplay } from './components/SolutionDisplay';
import { sampleSolution } from './data/sampleSolution';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);

  const handleStartExperience = () => {
    setShowIntro(false);
  };

  const handleReset = () => {
    setShowIntro(true);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center p-4`}>
      {showIntro ? (
        <IntroPage onSample={handleStartExperience} />
      ) : (
        <main className="w-full max-w-4xl mx-auto my-8 animate-fade-in">
          <header className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00CFFF] to-[#8DFF57] pb-2">
                AI기반 과제개선 서비스(예시)
              </h1>
              <p className="mt-3 text-lg text-slate-300">
                아래는 AI가 생성한 과제개선 보고서의 예시입니다.
              </p>
          </header>

          <SolutionDisplay solution={sampleSolution} onReset={handleReset} />

        </main>
      )}
      <footer className="text-center py-6 mt-auto">
        <p className="text-slate-400 text-sm">Powered by AI Transformation Academy</p>
      </footer>
    </div>
  );
};

export default App;