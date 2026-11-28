
import { Student, StudentPerformance, Topic } from './types';

export const MOCK_STUDENT: Student = {
  id: 1,
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  grade: 10,
};

export const MOCK_TOPICS: Topic[] = [
  { topic_id: "algebra_01", topic_name: "Linear Equations", description: "Solving equations with one variable." },
  { topic_id: "algebra_02", topic_name: "Quadratic Equations", description: "Understanding parabolas and solving x^2 equations." },
  { topic_id: "geometry_01", topic_name: "Pythagorean Theorem", description: "The relationship between the sides of a right triangle." },
  { topic_id: "calculus_01", topic_name: "Limits and Continuity", description: "Introduction to the fundamental concepts of calculus." },
  { topic_id: "stats_01", topic_name: "Probability Basics", description: "Understanding the likelihood of events." },
];

export const MOCK_PERFORMANCE: StudentPerformance[] = [
  { id: 1, student_id: 1, topic_id: 'algebra_01', date: '2025-09-01', score: 78, attempts: 1, time_spent_minutes: 32 },
  { id: 2, student_id: 1, topic_id: 'algebra_01', date: '2025-09-08', score: 85, attempts: 1, time_spent_minutes: 25 },
  { id: 3, student_id: 1, topic_id: 'algebra_02', date: '2025-09-05', score: 62, attempts: 2, time_spent_minutes: 48 },
  { id: 4, student_id: 1, topic_id: 'geometry_01', date: '2025-09-03', score: 91, attempts: 1, time_spent_minutes: 20 },
  { id: 5, student_id: 1, topic_id: 'geometry_01', date: '2025-09-10', score: 95, attempts: 1, time_spent_minutes: 15 },
  { id: 6, student_id: 1, topic_id: 'algebra_02', date: '2025-09-12', score: 71, attempts: 1, time_spent_minutes: 35 },
  { id: 7, student_id: 1, topic_id: 'stats_01', date: '2025-09-15', score: 55, attempts: 3, time_spent_minutes: 60 },
];
