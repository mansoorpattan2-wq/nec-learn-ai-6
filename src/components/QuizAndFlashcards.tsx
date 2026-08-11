import React, { useState } from 'react';
import {
  HelpCircle,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  RefreshCw,
  RotateCw,
  Zap,
  Clock,
  Layers,
  Code2,
  Brain,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Quiz, Flashcard, QuizQuestion } from '../types';
import { mockSampleQuizzes, mockSampleFlashcards } from '../data/mockData';

interface QuizAndFlashcardsProps {
  onEarnXp: (amount: number, coins: number) => void;
}

export const QuizAndFlashcards: React.FC<QuizAndFlashcardsProps> = ({ onEarnXp }) => {
  const [activeSubTab, setActiveSubTab] = useState<'quiz' | 'flashcards'>('quiz');
  
  // Quiz State
  const [quizzes, setQuizzes] = useState<Quiz[]>(mockSampleQuizzes);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState<boolean>(false);
  const [quizTopicInput, setQuizTopicInput] = useState<string>('DBMS SQL & Normalization');

  // Flashcards State
  const [flashcards, setFlashcards] = useState<Flashcard[]>(mockSampleFlashcards);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isGeneratingCards, setIsGeneratingCards] = useState<boolean>(false);
  const [flashcardTopicInput, setFlashcardTopicInput] = useState<string>('Operating Systems Deadlocks');

  // 1. Generate Quiz API
  const handleGenerateQuiz = async () => {
    if (!quizTopicInput.trim() || isGeneratingQuiz) return;
    setIsGeneratingQuiz(true);

    try {
      const response = await fetch('/api/ai/quiz-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: quizTopicInput,
          questionCount: 4,
          difficulty: 'Medium',
        }),
      });

      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        const newQuiz: Quiz = {
          id: `qz_${Date.now()}`,
          title: data.title || `AI Quiz: ${quizTopicInput}`,
          topic: quizTopicInput,
          questions: data.questions,
          timeLimitMinutes: 10,
          totalPoints: data.questions.reduce((acc: number, q: QuizQuestion) => acc + (q.points || 10), 0),
          difficulty: 'Medium',
        };

        setQuizzes((prev) => [newQuiz, ...prev]);
        setActiveQuiz(newQuiz);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setIsSubmitted(false);
      }
    } catch (err) {
      alert('Failed to generate quiz automatically.');
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // 2. Submit Quiz
  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    setIsSubmitted(true);

    let earnedPoints = 0;
    activeQuiz.questions.forEach((q) => {
      const ans = userAnswers[q.id];
      if (ans && ans.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        earnedPoints += q.points || 10;
      }
    });

    onEarnXp(earnedPoints, Math.floor(earnedPoints / 2));
  };

  // 3. Generate Flashcards API
  const handleGenerateFlashcards = async () => {
    if (!flashcardTopicInput.trim() || isGeneratingCards) return;
    setIsGeneratingCards(true);

    try {
      const response = await fetch('/api/ai/flashcards-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: flashcardTopicInput,
          cardCount: 5,
        }),
      });

      const data = await response.json();
      if (data.flashcards && data.flashcards.length > 0) {
        setFlashcards(data.flashcards);
        setActiveCardIndex(0);
        setIsFlipped(false);
      }
    } catch (err) {
      alert('Failed to generate flashcards.');
    } finally {
      setIsGeneratingCards(false);
    }
  };

  const currentQuestion = activeQuiz?.questions[currentQuestionIndex];

  return (
    <div className="space-y-6">
      
      {/* Top Toggle Switch */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeSubTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> AI Quiz Generator
          </button>
          <button
            onClick={() => setActiveSubTab('flashcards')}
            className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeSubTab === 'flashcards'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Layers className="w-4 h-4" /> Spaced Repetition Flashcards
          </button>
        </div>

        <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
          <Zap className="w-4 h-4 fill-amber-400" /> Earn XP & Level Up
        </span>
      </div>

      {/* SUB-TAB 1: AI QUIZ GENERATOR & PLAYER */}
      {activeSubTab === 'quiz' && (
        <div className="space-y-6">
          
          {/* Quiz Generator Input Bar */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 w-full sm:w-auto">
              <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Generate New AI Subject Quiz
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enter any engineering topic to create MCQs, Fill-in-blanks & Coding Questions
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                value={quizTopicInput}
                onChange={(e) => setQuizTopicInput(e.target.value)}
                placeholder="Topic e.g. Operating Systems Deadlocks"
                className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 w-full sm:w-64"
              />
              <button
                onClick={handleGenerateQuiz}
                disabled={isGeneratingQuiz}
                className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 shrink-0"
              >
                {isGeneratingQuiz ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {isGeneratingQuiz ? 'Building...' : 'Generate Quiz'}
              </button>
            </div>
          </div>

          {/* Active Quiz Player */}
          {activeQuiz ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              
              {/* Quiz Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                    {activeQuiz.topic}
                  </span>
                  <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-2">
                    {activeQuiz.title}
                  </h1>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-indigo-500" /> Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-xs">
                    {activeQuiz.totalPoints} XP
                  </span>
                </div>
              </div>

              {/* Question Component */}
              {currentQuestion && (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block mb-1">
                      Type: {currentQuestion.type.toUpperCase()} • {currentQuestion.points} Points
                    </span>
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-100">
                      {currentQuestion.question}
                    </p>
                  </div>

                  {/* Options List */}
                  {currentQuestion.type === 'mcq' || currentQuestion.type === 'boolean' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentQuestion.options?.map((opt, idx) => {
                        const isSelected = userAnswers[currentQuestion.id] === opt;
                        const isCorrect = currentQuestion.correctAnswer === opt;
                        return (
                          <button
                            key={idx}
                            disabled={isSubmitted}
                            onClick={() => setUserAnswers({ ...userAnswers, [currentQuestion.id]: opt })}
                            className={`p-4 rounded-2xl text-left border font-semibold text-xs transition-all ${
                              isSubmitted
                                ? isCorrect
                                  ? 'bg-emerald-100 dark:bg-emerald-950/80 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                                  : isSelected
                                  ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-500 text-rose-800 dark:text-rose-200'
                                  : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700 text-slate-400'
                                : isSelected
                                ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/30'
                                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : currentQuestion.type === 'coding' ? (
                    <div className="space-y-2">
                      <textarea
                        rows={4}
                        disabled={isSubmitted}
                        value={userAnswers[currentQuestion.id] || currentQuestion.starterCode || ''}
                        onChange={(e) => setUserAnswers({ ...userAnswers, [currentQuestion.id]: e.target.value })}
                        placeholder="Write code or solution SQL query here..."
                        className="w-full font-mono p-4 rounded-2xl bg-slate-900 text-emerald-400 text-xs outline-none border border-slate-700"
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      disabled={isSubmitted}
                      value={userAnswers[currentQuestion.id] || ''}
                      onChange={(e) => setUserAnswers({ ...userAnswers, [currentQuestion.id]: e.target.value })}
                      placeholder="Type your answer here..."
                      className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700"
                    />
                  )}

                  {/* Explanation after submission */}
                  {isSubmitted && (
                    <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs space-y-1">
                      <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> Explanation & Correct Answer:
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  )}

                  {/* Question Controls Bar */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      disabled={currentQuestionIndex === 0}
                      onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-300 font-bold text-xs"
                    >
                      ← Previous
                    </button>

                    {!isSubmitted ? (
                      <button
                        onClick={handleSubmitQuiz}
                        className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-500/20"
                      >
                        Submit Quiz & Earn XP
                      </button>
                    ) : (
                      <div className="font-bold text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Award className="w-4 h-4" /> Quiz Completed!
                      </div>
                    )}

                    <button
                      disabled={currentQuestionIndex === activeQuiz.questions.length - 1}
                      onClick={() => setCurrentQuestionIndex((prev) => Math.min(activeQuiz.questions.length - 1, prev + 1))}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-300 font-bold text-xs"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="font-bold text-xs text-slate-700 dark:text-slate-300">
                Click "Generate Quiz" above to create an instant test deck.
              </p>
            </div>
          )}

        </div>
      )}

      {/* SUB-TAB 2: SPACED REPETITION FLASHCARDS */}
      {activeSubTab === 'flashcards' && (
        <div className="space-y-6">
          
          {/* Flashcard Generator Input */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 w-full sm:w-auto">
              <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Generate Spaced Repetition Flashcards
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Automatically generate memory flashcards for exam definitions & formulas
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                value={flashcardTopicInput}
                onChange={(e) => setFlashcardTopicInput(e.target.value)}
                placeholder="Topic e.g. Operating Systems Deadlocks"
                className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 w-full sm:w-64"
              />
              <button
                onClick={handleGenerateFlashcards}
                disabled={isGeneratingCards}
                className="px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-purple-500/20 shrink-0"
              >
                {isGeneratingCards ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {isGeneratingCards ? 'Generating...' : 'New Deck'}
              </button>
            </div>
          </div>

          {/* Flashcard Flip Display */}
          {flashcards.length > 0 && (
            <div className="space-y-6">
              
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative cursor-pointer min-h-[260px] bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900 rounded-3xl p-8 text-white shadow-xl border border-indigo-700/50 flex flex-col items-center justify-center text-center transition-all hover:scale-[1.01]"
              >
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold text-indigo-300">
                  Card {activeCardIndex + 1} of {flashcards.length} • {flashcards[activeCardIndex]?.tag}
                </span>

                <span className="absolute top-4 right-4 text-xs font-bold text-cyan-300 flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" /> Click to Flip Card
                </span>

                <div className="max-w-xl space-y-4 my-auto">
                  {!isFlipped ? (
                    <div className="space-y-2 animate-in fade-in">
                      <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block">
                        Question / Concept
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold leading-relaxed">
                        {flashcards[activeCardIndex]?.front}
                      </h2>
                    </div>
                  ) : (
                    <div className="space-y-2 animate-in fade-in">
                      <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block">
                        Answer & Key Points
                      </span>
                      <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-mono">
                        {flashcards[activeCardIndex]?.back}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Spaced Repetition Rating Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-200"
                >
                  Again (1d)
                </button>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-xs hover:bg-amber-200"
                >
                  Hard (3d)
                </button>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-xs hover:bg-blue-200"
                >
                  Good (5d)
                </button>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-200"
                >
                  Easy (7d)
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
