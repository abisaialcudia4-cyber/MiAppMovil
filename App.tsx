import React, { useState } from 'react';
import { Welcome } from './pages/Welcome';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { Quiz } from './pages/Quiz';
import { Profile } from './pages/Profile';
import { BottomNav } from './components/BottomNav';
import { AppRoute, UserStats } from './types';

// Mock initial user data
const INITIAL_STATS: UserStats = {
  points: 1250,
  streak: 5,
  completedQuizzes: 12,
  coursesOwned: ['c1'],
  level: 8
};

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.WELCOME);
  const [userStats] = useState<UserStats>(INITIAL_STATS);

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.WELCOME:
        return <Welcome onStart={() => setCurrentRoute(AppRoute.HOME)} />;
      case AppRoute.HOME:
        return (
          <Home 
            stats={userStats} 
            onNavigateToCourse={() => setCurrentRoute(AppRoute.COURSES)}
            onNavigateToQuiz={() => setCurrentRoute(AppRoute.QUIZ)}
          />
        );
      case AppRoute.COURSES:
        return <Courses />;
      case AppRoute.QUIZ:
        return <Quiz />;
      case AppRoute.PROFILE:
        return <Profile stats={userStats} />;
      default:
        return <Home 
            stats={userStats} 
            onNavigateToCourse={() => setCurrentRoute(AppRoute.COURSES)}
            onNavigateToQuiz={() => setCurrentRoute(AppRoute.QUIZ)}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-violet-500/30">
      <div className="mx-auto max-w-md bg-slate-900 min-h-screen relative shadow-2xl overflow-hidden">
        {/* Decorative background blobs */}
        {currentRoute !== AppRoute.WELCOME && (
            <>
                <div className="fixed top-0 left-0 w-full h-64 bg-violet-600/10 blur-[100px] pointer-events-none" />
                <div className="fixed bottom-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none" />
            </>
        )}
        
        {renderContent()}

        {currentRoute !== AppRoute.WELCOME && (
          <BottomNav currentRoute={currentRoute} onNavigate={setCurrentRoute} />
        )}
      </div>
    </div>
  );
};

export default App;