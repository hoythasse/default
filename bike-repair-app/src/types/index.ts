export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Category = 'wheels' | 'drivetrain' | 'brakes' | 'cleaning' | 'cables';

export interface Tool {
  id: string;
  name: string;
  required: boolean;
  image: string;
  description?: string;
  substitution?: string;
  affiliateLink?: string;
}

export interface Part {
  name: string;
  specifications?: string;
  optional: boolean;
}

export interface Step {
  stepNumber: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  videoUrl?: string;
  warnings?: string[];
  proTips?: string[];
}

export interface Troubleshooting {
  problem: string;
  solution: string;
}

export interface Repair {
  id: string;
  title: string;
  slug: string;
  category: Category;
  difficulty: Difficulty;
  estimatedTime: {
    beginner: number;
    experienced: number;
  };
  shortDescription: string;
  tools: Tool[];
  parts: Part[];
  prerequisites: string[];
  steps: Step[];
  commonMistakes: string[];
  troubleshooting: Troubleshooting[];
  relatedRepairs: string[];
  tags: string[];
  lastUpdated: string;
}

export interface ToolGlossaryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  uses: string[];
  priceRange: string;
  affiliateLink?: string;
}

export interface Symptom {
  id: string;
  description: string;
  suggestedRepairs: string[];
}

export interface FilterState {
  difficulty: Difficulty | null;
  category: Category | null;
  maxTime: number | null;
  searchQuery: string;
}

export interface UserProgress {
  completedRepairs: string[];
  completedSteps: Record<string, number[]>;
  recentlyViewed: string[];
}
