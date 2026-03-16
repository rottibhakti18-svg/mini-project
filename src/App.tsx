/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Mail, 
  Lock, 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  ChevronRight, 
  BarChart3,
  RefreshCw,
  Info,
  Trophy,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PHISHING_EMAILS, QUIZ_QUESTIONS } from './data';
import { UserProgress } from './types';

// --- Components ---

const Card = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void, key?: React.Key }) => (
  <div 
    onClick={onClick}
    className={`bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden ${className}`}
  >
    {children}
  </div>
);

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = "",
  disabled = false
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  variant?: 'primary' | 'secondary' | 'outline' | 'danger',
  className?: string,
  disabled?: boolean
}) => {
  const variants = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-800',
    secondary: 'bg-emerald-500 text-white hover:bg-emerald-600',
    outline: 'border border-zinc-200 text-zinc-600 hover:bg-zinc-50',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// --- Modules ---

const PhishingModule = ({ onComplete }: { onComplete: () => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean, message: string } | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentEmail = PHISHING_EMAILS[currentIndex];

  const handleIdentify = (isPhishing: boolean) => {
    const isCorrect = isPhishing === currentEmail.isPhishing;
    setFeedback({
      correct: isCorrect,
      message: isCorrect ? "Correct! You spotted it." : "Incorrect. This one was tricky!"
    });
    setShowExplanation(true);
  };

  const nextEmail = () => {
    if (currentIndex < PHISHING_EMAILS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFeedback(null);
      setShowExplanation(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-zinc-900">Phishing Simulation</h2>
        <span className="text-sm font-medium text-zinc-500">Email {currentIndex + 1} of {PHISHING_EMAILS.length}</span>
      </div>

      <Card className="p-0">
        <div className="bg-zinc-50 p-4 border-bottom border-zinc-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-600">
              {currentEmail.sender[0].toUpperCase()}
            </div>
            <div>
              <div className="font-bold text-zinc-900">{currentEmail.sender}</div>
              <div className="text-xs text-zinc-500">To: you@company.com</div>
            </div>
          </div>
          <div className="text-lg font-semibold text-zinc-900">{currentEmail.subject}</div>
        </div>
        <div className="p-6 min-h-[200px] text-zinc-700 whitespace-pre-wrap">
          {currentEmail.content}
        </div>
      </Card>

      {!showExplanation ? (
        <div className="flex gap-4">
          <Button variant="danger" className="flex-1 py-4" onClick={() => handleIdentify(true)}>
            Mark as Phishing
          </Button>
          <Button variant="secondary" className="flex-1 py-4" onClick={() => handleIdentify(false)}>
            Looks Safe
          </Button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className={`p-4 rounded-xl flex items-start gap-3 ${feedback?.correct ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
            {feedback?.correct ? <CheckCircle className="w-5 h-5 mt-0.5" /> : <AlertTriangle className="w-5 h-5 mt-0.5" />}
            <div>
              <div className="font-bold">{feedback?.message}</div>
              <div className="text-sm mt-1">{currentEmail.explanation}</div>
            </div>
          </div>
          
          {currentEmail.isPhishing && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
              <div className="text-sm font-bold text-amber-800 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" /> Red Flags to Watch For:
              </div>
              <ul className="list-disc list-inside text-sm text-amber-700 space-y-1">
                {currentEmail.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
              </ul>
            </div>
          )}

          <Button className="w-full py-4" onClick={nextEmail}>
            {currentIndex < PHISHING_EMAILS.length - 1 ? 'Next Email' : 'Complete Module'}
          </Button>
        </motion.div>
      )}
    </div>
  );
};

const PasswordModule = ({ onComplete }: { onComplete: () => void }) => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);

  const checkStrength = (p: string) => {
    let s = 0;
    if (p.length > 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    setStrength(s);
  };

  const getStrengthLabel = () => {
    if (strength === 0) return { label: 'Very Weak', color: 'bg-red-500' };
    if (strength === 1) return { label: 'Weak', color: 'bg-orange-500' };
    if (strength === 2) return { label: 'Fair', color: 'bg-yellow-500' };
    if (strength === 3) return { label: 'Good', color: 'bg-blue-500' };
    return { label: 'Strong', color: 'bg-emerald-500' };
  };

  const { label, color } = getStrengthLabel();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-zinc-900">Password Strength Trainer</h2>
      <p className="text-zinc-600">Practice creating strong, memorable passwords. A strong password should be at least 12 characters and include a mix of types.</p>
      
      <Card className="p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1">Test a Password</label>
          <input 
            type="text" 
            className="w-full p-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900 outline-none transition-all"
            placeholder="Type a password..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              checkStrength(e.target.value);
            }}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-zinc-600">Strength: {label}</span>
            <span className="text-zinc-400">{strength * 25}%</span>
          </div>
          <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full ${color}`}
              initial={{ width: 0 }}
              animate={{ width: `${strength * 25}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className={`p-2 rounded-lg border flex items-center gap-2 ${password.length >= 12 ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-zinc-50 border-zinc-100 text-zinc-400'}`}>
            <CheckCircle className="w-3 h-3" /> 12+ Characters
          </div>
          <div className={`p-2 rounded-lg border flex items-center gap-2 ${/[A-Z]/.test(password) ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-zinc-50 border-zinc-100 text-zinc-400'}`}>
            <CheckCircle className="w-3 h-3" /> Uppercase
          </div>
          <div className={`p-2 rounded-lg border flex items-center gap-2 ${/[0-9]/.test(password) ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-zinc-50 border-zinc-100 text-zinc-400'}`}>
            <CheckCircle className="w-3 h-3" /> Numbers
          </div>
          <div className={`p-2 rounded-lg border flex items-center gap-2 ${/[^A-Za-z0-9]/.test(password) ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-zinc-50 border-zinc-100 text-zinc-400'}`}>
            <CheckCircle className="w-3 h-3" /> Symbols
          </div>
        </div>
      </Card>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-700">
        <div className="font-bold flex items-center gap-2 mb-1"><Info className="w-4 h-4" /> Pro Tip: Passphrases</div>
        Instead of complex strings like "P@ssw0rd!", use a long passphrase like "PurpleMonkeyEatingBlueGrapes!". It's easier to remember and harder to crack.
      </div>

      <Button 
        className="w-full py-4" 
        variant={strength >= 3 ? 'primary' : 'outline'}
        disabled={strength < 3}
        onClick={onComplete}
      >
        Complete Module
      </Button>
    </div>
  );
};

const QuizModule = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
    if (index === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      onComplete(score);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-zinc-900">Security Assessment</h2>
        <span className="text-sm font-medium text-zinc-500">Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}</span>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-zinc-800 mb-6">{currentQuestion.question}</h3>
        <div className="space-y-3">
          {currentQuestion.options.map((option, i) => {
            let style = "border-zinc-200 hover:border-zinc-900";
            if (showResult) {
              if (i === currentQuestion.correctAnswer) style = "bg-emerald-50 border-emerald-500 text-emerald-700";
              else if (i === selectedOption) style = "bg-red-50 border-red-500 text-red-700";
              else style = "opacity-50 border-zinc-200";
            } else if (selectedOption === i) {
              style = "border-zinc-900 bg-zinc-50";
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={showResult}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all font-medium flex items-center justify-between ${style}`}
              >
                {option}
                {showResult && i === currentQuestion.correctAnswer && <CheckCircle className="w-5 h-5" />}
                {showResult && i === selectedOption && i !== currentQuestion.correctAnswer && <AlertTriangle className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </Card>

      {showResult && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200 text-sm text-zinc-600">
            <div className="font-bold text-zinc-900 mb-1">Explanation:</div>
            {currentQuestion.explanation}
          </div>
          <Button className="w-full py-4" onClick={nextQuestion}>
            {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        </motion.div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'phishing' | 'password' | 'quiz'>('dashboard');
  const [progress, setProgress] = useState<UserProgress>({
    completedModules: [],
    quizScores: {},
    lastActive: new Date().toISOString()
  });

  useEffect(() => {
    const saved = localStorage.getItem('cyberguard_progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem('cyberguard_progress', JSON.stringify(newProgress));
  };

  const completeModule = (id: string) => {
    if (!progress.completedModules.includes(id)) {
      const newProgress = {
        ...progress,
        completedModules: [...progress.completedModules, id],
        lastActive: new Date().toISOString()
      };
      saveProgress(newProgress);
    }
    setActiveTab('dashboard');
  };

  const completeQuiz = (score: number) => {
    const newProgress = {
      ...progress,
      quizScores: { ...progress.quizScores, assessment: score },
      completedModules: [...progress.completedModules, 'quiz'],
      lastActive: new Date().toISOString()
    };
    saveProgress(newProgress);
    setActiveTab('dashboard');
  };

  const resetProgress = () => {
    const fresh = { completedModules: [], quizScores: {}, lastActive: new Date().toISOString() };
    saveProgress(fresh);
  };

  const modules = [
    { id: 'phishing', title: 'Phishing Defense', icon: <Mail />, desc: 'Learn to spot malicious emails.' },
    { id: 'password', title: 'Password Security', icon: <Lock />, desc: 'Build uncrackable credentials.' },
    { id: 'quiz', title: 'Final Assessment', icon: <Trophy />, desc: 'Test your security knowledge.' },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Sidebar / Nav */}
      <nav className="fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-zinc-200 p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">CyberGuard</h1>
        </div>

        <div className="space-y-1 flex-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-50'}`}
          >
            <BarChart3 className="w-5 h-5" /> Dashboard
          </button>
          <div className="pt-4 pb-2 px-4 text-xs font-bold text-zinc-400 uppercase tracking-wider">Training</div>
          {modules.map(m => (
            <button 
              key={m.id}
              onClick={() => setActiveTab(m.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === m.id ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-50'}`}
            >
              {React.cloneElement(m.icon as React.ReactElement, { className: 'w-5 h-5' })} {m.title}
            </button>
          ))}
        </div>

        <div className="pt-6 border-t border-zinc-100">
          <button 
            onClick={resetProgress}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-red-500 transition-all text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Reset Progress
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="lg:ml-64 p-6 lg:p-10 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <header>
                <h2 className="text-3xl font-bold tracking-tight">Bhakti</h2>
                <p className="text-zinc-500 mt-1">Track your progress and complete your security training.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-zinc-900 text-white border-none">
                  <div className="text-zinc-400 text-sm font-medium mb-1">Modules Completed</div>
                  <div className="text-4xl font-bold">{progress.completedModules.length} / {modules.length}</div>
                </Card>
                <Card className="p-6">
                  <div className="text-zinc-500 text-sm font-medium mb-1">Last Assessment Score</div>
                  <div className="text-4xl font-bold text-zinc-900">{progress.quizScores.assessment !== undefined ? `${(progress.quizScores.assessment / QUIZ_QUESTIONS.length) * 100}%` : 'N/A'}</div>
                </Card>
                <Card className="p-6">
                  <div className="text-zinc-500 text-sm font-medium mb-1">Security Rank</div>
                  <div className="text-4xl font-bold text-emerald-600">
                    {progress.completedModules.length === modules.length ? 'Elite' : progress.completedModules.length > 0 ? 'Protector' : 'Novice'}
                  </div>
                </Card>
              </div>

              <section className="space-y-4">
                <h3 className="text-xl font-bold">Available Modules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {modules.map(m => (
                    <Card 
                      key={m.id} 
                      className={`p-6 cursor-pointer transition-all hover:border-zinc-900 ${progress.completedModules.includes(m.id) ? 'bg-emerald-50/50 border-emerald-100' : ''}`}
                      onClick={() => setActiveTab(m.id as any)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${progress.completedModules.includes(m.id) ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-600'}`}>
                            {m.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-lg">{m.title}</h4>
                            <p className="text-zinc-500 text-sm">{m.desc}</p>
                          </div>
                        </div>
                        {progress.completedModules.includes(m.id) ? (
                          <CheckCircle className="text-emerald-500 w-6 h-6" />
                        ) : (
                          <ChevronRight className="text-zinc-300 w-6 h-6" />
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <Card className="p-8 bg-blue-600 text-white border-none relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">Security Internship Project</h3>
                  <p className="text-blue-100 max-w-md">This platform demonstrates core security awareness concepts including phishing detection, password complexity, and knowledge assessment.</p>
                  <div className="mt-6 flex gap-3">
                    <div className="px-3 py-1 bg-blue-500 rounded-full text-xs font-bold uppercase tracking-wider">Portfolio Ready</div>
                    <div className="px-3 py-1 bg-blue-500 rounded-full text-xs font-bold uppercase tracking-wider">No APIs Required</div>
                  </div>
                </div>
                <Shield className="absolute -right-10 -bottom-10 w-64 h-64 text-blue-500 opacity-20 rotate-12" />
              </Card>
            </motion.div>
          )}

          {activeTab === 'phishing' && (
            <motion.div 
              key="phishing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <PhishingModule onComplete={() => completeModule('phishing')} />
            </motion.div>
          )}

          {activeTab === 'password' && (
            <motion.div 
              key="password"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <PasswordModule onComplete={() => completeModule('password')} />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <QuizModule onComplete={completeQuiz} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
