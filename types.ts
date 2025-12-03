export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  image: string;
  rating: number;
  lessonsCount: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
}

export interface UserStats {
  points: number;
  streak: number;
  completedQuizzes: number;
  coursesOwned: string[];
  level: number;
}

export enum AppRoute {
  WELCOME = 'welcome',
  HOME = 'home',
  COURSES = 'courses',
  QUIZ = 'quiz',
  PROFILE = 'profile'
}

export interface WeeklyData {
  day: string;
  xp: number;
}