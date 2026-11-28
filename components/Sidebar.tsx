import React from 'react';
import { View } from '../types';
import { DashboardIcon, PlanIcon, QuizIcon, AskIcon, LogoIcon } from './icons';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  const navItems: { view: View; label: string; icon: React.ReactElement }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { view: 'plan', label: 'Learning Plan', icon: <PlanIcon /> },
    { view: 'quiz', label: 'Practice Quiz', icon: <QuizIcon /> },
    { view: 'ask', label: 'Ask Tutor', icon: <AskIcon /> },
  ];

  const baseClasses = 'flex items-center w-full p-3 rounded-lg transition-colors duration-200';
  const activeClasses = 'bg-indigo-500 text-white shadow-lg';
  const inactiveClasses = 'text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700';

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 p-4 flex flex-col shadow-lg">
        <div className="flex items-center space-x-2 p-3 mb-6">
            <LogoIcon />
            <span className="text-2xl font-bold text-slate-800 dark:text-white">TutorAI</span>
        </div>
      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item.view} className="mb-2">
              <button
                onClick={() => setCurrentView(item.view)}
                className={`${baseClasses} ${currentView === item.view ? activeClasses : inactiveClasses}`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto p-4 text-center text-xs text-slate-400 dark:text-slate-500">
        &copy; 2025 AI Personal Tutor
      </div>
    </aside>
  );
};

export default Sidebar;
