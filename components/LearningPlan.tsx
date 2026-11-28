
import React, { useMemo } from 'react';
import { StudentPerformance } from '../types';
import { MOCK_TOPICS } from '../constants';
import { PlanIcon } from './icons';

interface LearningPlanProps {
  performance: StudentPerformance[];
}

const WEAK_TOPIC_THRESHOLD = 70;

const LearningPlan: React.FC<LearningPlanProps> = ({ performance }) => {
  const learningPlan = useMemo(() => {
    const topicScores: { [key: string]: { totalScore: number; count: number } } = {};

    performance.forEach(p => {
      if (!topicScores[p.topic_id]) {
        topicScores[p.topic_id] = { totalScore: 0, count: 0 };
      }
      topicScores[p.topic_id].totalScore += p.score;
      topicScores[p.topic_id].count += 1;
    });
    
    const weakTopics = MOCK_TOPICS.filter(topic => {
      const stats = topicScores[topic.topic_id];
      if (!stats) return true; // Include topics not yet attempted
      const avgScore = stats.totalScore / stats.count;
      return avgScore < WEAK_TOPIC_THRESHOLD;
    });

    const strongTopics = MOCK_TOPICS.filter(topic => {
       const stats = topicScores[topic.topic_id];
       if (!stats) return false;
       const avgScore = stats.totalScore / stats.count;
       return avgScore >= WEAK_TOPIC_THRESHOLD;
    });

    return { weakTopics, strongTopics };
  }, [performance]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Your Personalized Learning Plan</h2>
        <p className="text-slate-500 dark:text-slate-400">Based on your recent performance, here's what we recommend focusing on.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-4 text-amber-500 flex items-center">
            <PlanIcon className="w-6 h-6 mr-2" />
            Focus Areas
        </h3>
        <p className="mb-6 text-slate-600 dark:text-slate-300">These are topics where your average score is below {WEAK_TOPIC_THRESHOLD}%. Let's work on these!</p>
        <div className="space-y-4">
          {learningPlan.weakTopics.length > 0 ? learningPlan.weakTopics.map(topic => (
            <div key={topic.topic_id} className="p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded-r-lg">
              <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{topic.topic_name}</h4>
              <p className="text-slate-600 dark:text-slate-300">{topic.description}</p>
            </div>
          )) : <p className="text-slate-500 dark:text-slate-400">No specific weak areas found. Great job! Try a new topic.</p>}
        </div>
      </div>

       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-4 text-teal-500">Strengths</h3>
        <p className="mb-6 text-slate-600 dark:text-slate-300">You're doing great in these areas. Keep it up with occasional practice.</p>
        <div className="space-y-4">
            {learningPlan.strongTopics.length > 0 ? learningPlan.strongTopics.map(topic => (
                <div key={topic.topic_id} className="p-4 bg-teal-50 dark:bg-teal-900/20 border-l-4 border-teal-500 rounded-r-lg">
                <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{topic.topic_name}</h4>
                <p className="text-slate-600 dark:text-slate-300">{topic.description}</p>
                </div>
            )) : <p className="text-slate-500 dark:text-slate-400">Practice some quizzes to build up your strengths!</p>}
        </div>
      </div>
    </div>
  );
};

export default LearningPlan;
