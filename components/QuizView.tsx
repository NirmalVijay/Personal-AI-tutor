
import React, { useState } from 'react';
import { Question } from '../types';
import { generateQuiz } from '../services/geminiService';
import { MOCK_TOPICS } from '../constants';

interface QuizViewProps {
  studentId: number;
}

const QuizView: React.FC<QuizViewProps> = ({ studentId }) => {
  const [topic, setTopic] = useState<string>(MOCK_TOPICS[0].topic_id);
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [difficulty, setDifficulty] = useState<number>(0.5);
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuiz = async () => {
    setLoading(true);
    setError(null);
    setQuiz(null);
    setSubmitted(false);
    setUserAnswers([]);
    try {
      const newQuiz = await generateQuiz(topic, difficulty, numQuestions);
      setQuiz(newQuiz);
      setUserAnswers(new Array(newQuiz.length).fill(-1));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex: number, choiceIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = choiceIndex;
    setUserAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };
  
  const getScore = () => {
      if(!quiz) return 0;
      const correctAnswers = quiz.reduce((count, q, i) => {
          return q.answer_index === userAnswers[i] ? count + 1 : count;
      }, 0);
      return (correctAnswers / quiz.length) * 100;
  }

  const getChoiceClasses = (qIndex: number, cIndex: number) => {
    if (!submitted) return 'hover:bg-indigo-100 dark:hover:bg-indigo-900/50';
    const isCorrect = quiz![qIndex].answer_index === cIndex;
    const isSelected = userAnswers[qIndex] === cIndex;
    if(isCorrect) return 'bg-teal-100 dark:bg-teal-900/50 border-teal-500 text-teal-800 dark:text-teal-200';
    if(isSelected && !isCorrect) return 'bg-red-100 dark:bg-red-900/50 border-red-500 text-red-800 dark:text-red-200';
    return 'bg-slate-50 dark:bg-slate-700/50';
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">Generate a Practice Quiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Topic</label>
            <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
              {MOCK_TOPICS.map(t => <option key={t.topic_id} value={t.topic_id}>{t.topic_name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="numQuestions" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Questions: {numQuestions}</label>
            <input type="range" id="numQuestions" min="1" max="10" value={numQuestions} onChange={(e) => setNumQuestions(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer"/>
          </div>
          <button onClick={handleGenerateQuiz} disabled={loading} className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors">
            {loading ? 'Generating...' : 'Start Quiz'}
          </button>
        </div>
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </div>

      {loading && (
          <div className="text-center p-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
            <p className="mt-4 text-slate-500">Your AI Tutor is preparing your quiz...</p>
          </div>
      )}
      
      {quiz && !submitted && (
        <div className="space-y-6">
          {quiz.map((q, qIndex) => (
            <div key={qIndex} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
              <p className="font-semibold text-lg mb-4">{qIndex + 1}. {q.question}</p>
              <div className="space-y-2">
                {q.choices.map((choice, cIndex) => (
                  <button key={cIndex} onClick={() => handleAnswerChange(qIndex, cIndex)} className={`w-full text-left p-3 rounded-lg border-2 ${userAnswers[qIndex] === cIndex ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/50' : 'border-transparent'} transition-colors`}>
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button onClick={handleSubmit} className="w-full bg-teal-600 text-white font-bold py-3 px-4 rounded-md hover:bg-teal-700 transition-colors">
            Submit Answers
          </button>
        </div>
      )}

      {quiz && submitted && (
          <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                  <p className="text-4xl font-bold my-2" style={{color: getScore() > 70 ? '#10b981' : '#f59e0b'}}>{getScore().toFixed(0)}%</p>
                  <p className="text-slate-500 dark:text-slate-400">You got {quiz.filter((q, i) => q.answer_index === userAnswers[i]).length} out of {quiz.length} questions correct.</p>
              </div>
              {quiz.map((q, qIndex) => (
                  <div key={qIndex} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                      <p className="font-semibold text-lg mb-4">{qIndex + 1}. {q.question}</p>
                      <div className="space-y-3">
                          {q.choices.map((choice, cIndex) => (
                              <div key={cIndex} className={`p-3 rounded-lg border-2 ${getChoiceClasses(qIndex, cIndex)}`}>
                                  {choice}
                              </div>
                          ))}
                      </div>
                      <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
                          <p className="font-bold text-slate-800 dark:text-slate-200">Explanation:</p>
                          <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>
                      </div>
                  </div>
              ))}
              <button onClick={handleGenerateQuiz} className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors">
                  Take Another Quiz
              </button>
          </div>
      )}

    </div>
  );
};

export default QuizView;
