
import React from 'react';
import { Student, StudentPerformance } from '../types';
import PerformanceChart from './PerformanceChart';
import { MOCK_TOPICS } from '../constants';

interface DashboardProps {
  student: Student;
  performance: StudentPerformance[];
}

const Dashboard: React.FC<DashboardProps> = ({ student, performance }) => {
  const totalTime = performance.reduce((sum, p) => sum + p.time_spent_minutes, 0);
  const avgScore = performance.reduce((sum, p) => sum + p.score, 0) / performance.length;
  const quizzesTaken = performance.length;
  
  const performanceByTopic = MOCK_TOPICS.map(topic => {
      const topicPerformances = performance.filter(p => p.topic_id === topic.topic_id);
      if (topicPerformances.length === 0) return null;
      const avgTopicScore = topicPerformances.reduce((sum, p) => sum + p.score, 0) / topicPerformances.length;
      return {
          name: topic.topic_name,
          score: Math.round(avgTopicScore),
      };
  }).filter(Boolean);

  return (
    <div className="space-y-8">
      <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">My Dashboard</h2>
          <p className="text-slate-500 dark:text-slate-400">Here's a summary of your learning journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md transition-transform hover:scale-105">
          <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400">Average Score</h3>
          <p className="text-4xl font-bold text-indigo-500">{avgScore.toFixed(1)}%</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md transition-transform hover:scale-105">
          <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400">Quizzes Taken</h3>
          <p className="text-4xl font-bold text-teal-500">{quizzesTaken}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md transition-transform hover:scale-105">
          <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400">Total Study Time</h3>
          <p className="text-4xl font-bold text-amber-500">{(totalTime / 60).toFixed(1)} <span className="text-2xl">hrs</span></p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">Performance by Topic</h3>
         <div className="h-80">
            <PerformanceChart data={performanceByTopic as {name: string, score: number}[]} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
