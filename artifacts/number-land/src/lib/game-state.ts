import { useState, useEffect } from 'react';

export type QuizScore = {
  score: number;
  total: number;
  perfect: boolean;
};

export type GameState = {
  streak: number;
  lastPlayedDate: string;
  lastCorrectDate: string;
  lessonsVisited: string[];
  quizzesCompleted: Record<string, QuizScore>;
  achievements: string[];
};

const DEFAULT_STATE: GameState = {
  streak: 0,
  lastPlayedDate: '',
  lastCorrectDate: '',
  lessonsVisited: [],
  quizzesCompleted: {},
  achievements: [],
};

const STORAGE_KEY = 'number_land_state';

const ACHIEVEMENTS_DEF = [
  { id: 'first_steps', name: 'First Steps', description: 'Visited any lesson', icon: 'M' },
  { id: 'apprentice', name: 'Apprentice', description: 'Completed any quiz', icon: 'S' },
  { id: 'master', name: 'Master', description: 'Perfect score on any quiz', icon: 'C' },
  { id: 'grand_sage', name: 'Grand Sage', description: 'Perfect on all three quizzes', icon: 'G' },
  { id: 'daily_adventurer', name: 'Daily Adventurer', description: '3-day streak', icon: 'D' },
  { id: 'number_champion', name: 'Number Champion', description: '7-day streak', icon: 'N' },
  { id: 'cartographer', name: 'Cartographer', description: 'Visited all three lands', icon: 'M' },
  { id: 'quest_complete', name: 'Quest Complete', description: 'Completed all three quizzes', icon: 'Q' },
];

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...DEFAULT_STATE, ...JSON.parse(stored) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const checkAchievements = (state: GameState) => {
    const newAchievements = new Set(state.achievements);
    
    if (state.lessonsVisited.length > 0) newAchievements.add('first_steps');
    if (Object.keys(state.quizzesCompleted).length > 0) newAchievements.add('apprentice');
    if (Object.values(state.quizzesCompleted).some(q => q.perfect)) newAchievements.add('master');
    if (['integers', 'fractions', 'decimals'].every(q => state.quizzesCompleted[q]?.perfect)) newAchievements.add('grand_sage');
    if (state.streak >= 3) newAchievements.add('daily_adventurer');
    if (state.streak >= 7) newAchievements.add('number_champion');
    if (state.lessonsVisited.length >= 3) newAchievements.add('cartographer');
    if (Object.keys(state.quizzesCompleted).length >= 3) newAchievements.add('quest_complete');

    if (newAchievements.size !== state.achievements.length) {
      return Array.from(newAchievements);
    }
    return null;
  };

  const markLessonVisited = (lessonId: string) => {
    setGameState(prev => {
      if (prev.lessonsVisited.includes(lessonId)) return prev;
      const next = { ...prev, lessonsVisited: [...prev.lessonsVisited, lessonId] };
      const ach = checkAchievements(next);
      if (ach) next.achievements = ach;
      return next;
    });
  };

  const markQuizCompleted = (quizId: string, score: number, total: number) => {
    setGameState(prev => {
      const next = {
        ...prev,
        quizzesCompleted: {
          ...prev.quizzesCompleted,
          [quizId]: { score, total, perfect: score === total }
        }
      };
      const ach = checkAchievements(next);
      if (ach) next.achievements = ach;
      return next;
    });
  };

  const solveDailyQuest = (correct: boolean) => {
    const today = new Date().toISOString().split('T')[0];
    setGameState(prev => {
      if (prev.lastPlayedDate === today) return prev; // Already played today
      
      let newStreak = prev.streak;
      if (correct) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        if (prev.lastCorrectDate === yesterday) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }

      const next = {
        ...prev,
        lastPlayedDate: today,
        lastCorrectDate: correct ? today : prev.lastCorrectDate,
        streak: newStreak
      };
      
      const ach = checkAchievements(next);
      if (ach) next.achievements = ach;
      return next;
    });
  };

  return {
    gameState,
    markLessonVisited,
    markQuizCompleted,
    solveDailyQuest,
    achievementsDef: ACHIEVEMENTS_DEF
  };
}
