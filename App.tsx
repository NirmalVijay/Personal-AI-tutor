
import React, { useState, Suspense, lazy } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { Student, View } from './types';
import { MOCK_STUDENT, MOCK_PERFORMANCE } from './constants';

const Dashboard = lazy(() => import('./components/Dashboard'));
const LearningPlan = lazy(() => import('./components/LearningPlan'));
const QuizView = lazy(() => import('./components/QuizView'));
const AskTutor = lazy(() => import('./components/AskTutor'));


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [student] = useState<Student>(MOCK_STUDENT);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard student={student} performance={MOCK_PERFORMANCE} />;
      case 'plan':
        return <LearningPlan performance={MOCK_PERFORMANCE} />;
      case 'quiz':
        return <QuizView studentId={student.id} />;
      case 'ask':
        return <AskTutor />;
      default:
        return <Dashboard student={student} performance={MOCK_PERFORMANCE} />;
    }
  };

  const Loader = () => (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header studentName={student.name} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 dark:bg-slate-900 p-6 md:p-8">
           <Suspense fallback={<Loader />}>
            {renderView()}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;
