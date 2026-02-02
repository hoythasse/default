import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { UserProgress } from '../types';

interface AppContextType {
  progress: UserProgress;
  markRepairComplete: (repairId: string) => void;
  markStepComplete: (repairId: string, stepNumber: number) => void;
  isStepComplete: (repairId: string, stepNumber: number) => boolean;
  isRepairComplete: (repairId: string) => boolean;
  addRecentlyViewed: (repairId: string) => void;
  getCompletedStepsCount: (repairId: string, totalSteps: number) => number;
}

const defaultProgress: UserProgress = {
  completedRepairs: [],
  completedSteps: {},
  recentlyViewed: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useLocalStorage<UserProgress>('bikerepair-progress', defaultProgress);

  const markRepairComplete = (repairId: string) => {
    setProgress(prev => ({
      ...prev,
      completedRepairs: prev.completedRepairs.includes(repairId)
        ? prev.completedRepairs
        : [...prev.completedRepairs, repairId],
    }));
  };

  const markStepComplete = (repairId: string, stepNumber: number) => {
    setProgress(prev => {
      const currentSteps = prev.completedSteps[repairId] || [];
      if (currentSteps.includes(stepNumber)) {
        // Toggle off
        return {
          ...prev,
          completedSteps: {
            ...prev.completedSteps,
            [repairId]: currentSteps.filter(s => s !== stepNumber),
          },
        };
      }
      return {
        ...prev,
        completedSteps: {
          ...prev.completedSteps,
          [repairId]: [...currentSteps, stepNumber],
        },
      };
    });
  };

  const isStepComplete = (repairId: string, stepNumber: number): boolean => {
    return progress.completedSteps[repairId]?.includes(stepNumber) || false;
  };

  const isRepairComplete = (repairId: string): boolean => {
    return progress.completedRepairs.includes(repairId);
  };

  const addRecentlyViewed = (repairId: string) => {
    setProgress(prev => {
      const filtered = prev.recentlyViewed.filter(id => id !== repairId);
      return {
        ...prev,
        recentlyViewed: [repairId, ...filtered].slice(0, 10),
      };
    });
  };

  const getCompletedStepsCount = (repairId: string, totalSteps: number): number => {
    const completed = progress.completedSteps[repairId]?.length || 0;
    return Math.min(completed, totalSteps);
  };

  return (
    <AppContext.Provider
      value={{
        progress,
        markRepairComplete,
        markStepComplete,
        isStepComplete,
        isRepairComplete,
        addRecentlyViewed,
        getCompletedStepsCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
