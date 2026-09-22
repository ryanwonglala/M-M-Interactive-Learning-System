import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { modules } from '../data/modules';

const STORAGE_KEY = 'mm-progress-v1';

interface ProgressState {
  visited: string[];
  quizPassed: string[];
}

interface ProgressContextValue {
  visited: Set<string>;
  completed: Set<string>;
  markVisited: (moduleId: string) => void;
  markQuizPassed: (moduleId: string) => void;
  isVisited: (moduleId: string) => boolean;
  isCompleted: (moduleId: string) => boolean;
  /** modules visited but not yet quiz-passed, in path order */
  inProgress: string[];
  /** 0-100 */
  percentComplete: number;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const load = (): ProgressState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visited: [], quizPassed: [] };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
      quizPassed: Array.isArray(parsed.quizPassed) ? parsed.quizPassed : [],
    };
  } catch {
    return { visited: [], quizPassed: [] };
  }
};

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const markVisited = useCallback((moduleId: string) => {
    setState((prev) =>
      prev.visited.includes(moduleId) ? prev : { ...prev, visited: [...prev.visited, moduleId] },
    );
  }, []);

  const markQuizPassed = useCallback((moduleId: string) => {
    setState((prev) =>
      prev.quizPassed.includes(moduleId)
        ? prev
        : { ...prev, quizPassed: [...prev.quizPassed, moduleId] },
    );
  }, []);

  const visited = new Set(state.visited);
  const completed = new Set(state.quizPassed);

  const value: ProgressContextValue = {
    visited,
    completed,
    markVisited,
    markQuizPassed,
    isVisited: (id) => visited.has(id),
    isCompleted: (id) => completed.has(id),
    inProgress: modules
      .filter((m) => visited.has(m.id) && !completed.has(m.id))
      .map((m) => m.id),
    percentComplete:
      modules.length === 0 ? 0 : Math.round((completed.size / modules.length) * 100),
    resetProgress: () => setState({ visited: [], quizPassed: [] }),
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = (): ProgressContextValue => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
};
