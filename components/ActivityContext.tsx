import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from 'react';

const DAILY_GOAL = 10000;

const MILESTONES = [
  { steps: 2500, xp: 25 },
  { steps: 5000, xp: 50 },
  { steps: 7500, xp: 75 },
  { steps: 10000, xp: 150 },
];

type ActivityContextType = {
  steps: number;
  goal: number;
  progress: number;
  earnedXP: number;
  setSteps: (steps: number) => void;
};

const ActivityContext = createContext<ActivityContextType | undefined>(
  undefined
);

export function ActivityProvider({ children }: { children: ReactNode }) {
  // Temporary sample data until Apple HealthKit integration.
  const [steps, setSteps] = useState(3500);

  const progress = Math.min(steps / DAILY_GOAL, 1);

  const earnedXP = MILESTONES
    .filter(milestone => steps >= milestone.steps)
    .reduce((total, milestone) => total + milestone.xp, 0);

  return (
    <ActivityContext.Provider
      value={{
        steps,
        goal: DAILY_GOAL,
        progress,
        earnedXP,
        setSteps,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const context = useContext(ActivityContext);

  if (!context) {
    throw new Error(
      'useActivity must be used inside ActivityProvider'
    );
  }

  return context;
}