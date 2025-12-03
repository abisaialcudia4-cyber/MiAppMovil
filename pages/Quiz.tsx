import React, { useState } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Loader2, CheckCircle2, XCircle, RefreshCw, Zap } from 'lucide-react';

const TOPICS = [
  "Historia Mundial",
  "Ciencia y Espacio",
  "Programación Web",
  "Cultura Pop",
  "Inteligencia Artificial"
];

export const Quiz: React.FC = () => {
  const [topic, setTopic] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  const startQuiz = async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setLoading(true);
    setQuestions([]);
    setScore(0);
    setCurrentQuestionIndex(0);
    setShowResult(false);

    const generatedQuestions = await generateQuizQuestions(selectedTopic, 'medium');
    setQuestions(generatedQuestions);
    setLoading(false);
  };

  const handleAnswer = (index: number) => {
    if (isAnswerChecked) return;
    setSelectedAnswer(index);
    setIsAnswerChecked(true);

    if (index === questions[currentQuestionIndex].correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setTopic(null);
    setQuestions([]);
  };

  // 1. Topic Selection State
  if (!topic) {
    return (
      <div className="p-6 pb-24 min-h-screen flex flex-col">
        <h1 className="text-3xl font-bold text-white mb-2">Zona de Desafío</h1>
        <p className="text-slate-400 mb-8">Elige un tema y la IA generará un test único para ti.</p>
        
        <div className="grid grid-cols-1 gap-4">
          {TOPICS.map((t) => (
            <GlassCard 
              key={t} 
              onClick={() => startQuiz(t)} 
              hoverEffect 
              className="p-6 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-violet-500/20 group-hover:bg-violet-500 transition-colors">
                  <Zap className="w-6 h-6 text-violet-400 group-hover:text-white" />
                </div>
                <span className="text-lg font-semibold text-white">{t}</span>
              </div>
            </GlassCard>
          ))}
          
          <GlassCard 
             onClick={() => startQuiz("Curiosidades Aleatorias")}
             hoverEffect
             className="p-6 bg-gradient-to-r from-pink-500/20 to-rose-500/20 border-pink-500/30 mt-4"
          >
             <div className="text-center">
                <span className="text-lg font-bold text-white">🎲 Sorpréndeme</span>
             </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  // 2. Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="relative">
          <div className="absolute inset-0 bg-violet-500 blur-xl opacity-20 animate-pulse"></div>
          <Loader2 className="w-16 h-16 text-violet-400 animate-spin relative z-10" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Generando Preguntas...</h2>
          <p className="text-slate-400 mt-2">La IA está creando tu desafío sobre "{topic}"</p>
        </div>
      </div>
    );
  }

  // 3. Results State
  if (showResult) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-24 text-center">
        <GlassCard className="p-8 w-full max-w-md space-y-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_30px_rgba(167,139,250,0.5)]">
            <span className="text-4xl font-bold text-white">{(score / questions.length) * 100}%</span>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-white">¡Quiz Completado!</h2>
            <p className="text-slate-400 mt-2">Acertaste {score} de {questions.length} preguntas</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <span className="block text-slate-400 text-xs uppercase">Puntos Ganados</span>
              <span className="text-2xl font-bold text-emerald-400">+{score * 20} XP</span>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
               <span className="block text-slate-400 text-xs uppercase">Racha</span>
               <span className="text-2xl font-bold text-orange-400">🔥 +1</span>
            </div>
          </div>

          <button 
            onClick={resetQuiz}
            className="w-full py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Jugar Otro
          </button>
        </GlassCard>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  // 4. Question State
  return (
    <div className="p-6 pb-24 min-h-screen max-w-2xl mx-auto flex flex-col justify-center">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>Pregunta {currentQuestionIndex + 1}/{questions.length}</span>
          <span>{topic}</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white leading-relaxed">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let itemClass = "w-full p-4 rounded-xl border-2 text-left transition-all duration-200 relative ";
            
            if (isAnswerChecked) {
              if (idx === currentQuestion.correctAnswerIndex) {
                 itemClass += "bg-emerald-500/20 border-emerald-500 text-white";
              } else if (idx === selectedAnswer) {
                 itemClass += "bg-rose-500/20 border-rose-500 text-white";
              } else {
                 itemClass += "bg-slate-800/50 border-transparent text-slate-400 opacity-50";
              }
            } else {
              itemClass += "bg-slate-800/50 border-transparent text-slate-200 hover:bg-slate-700 hover:border-violet-500/50";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswerChecked}
                className={itemClass}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswerChecked && idx === currentQuestion.correctAnswerIndex && (
                    <CheckCircle2 className="text-emerald-500 w-5 h-5" />
                  )}
                  {isAnswerChecked && idx === selectedAnswer && idx !== currentQuestion.correctAnswerIndex && (
                    <XCircle className="text-rose-500 w-5 h-5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswerChecked && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="bg-indigo-900/30 border border-indigo-500/30 p-4 rounded-xl mb-4">
                <p className="text-sm text-indigo-200">
                   <span className="font-bold">Explicación:</span> {currentQuestion.explanation}
                </p>
             </div>
             <button
              onClick={nextQuestion}
              className="w-full py-4 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-500 shadow-lg shadow-violet-600/20"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};