/**
 * genesis_Macro - TypeScript Interfaces
 * Adapted from Design OS export
 */

// ============================================
// DAILY TRACKING
// ============================================

export interface Habit {
  id: string;
  name: string;
  description?: string;
  icon: string;
  frequency: 'daily' | 'weekly' | 'custom';
  targetDays?: number[];
  order: number;
  isActive: boolean;
  createdAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  status: 'pending' | 'partial' | 'complete' | 'skipped';
  completedAt?: string;
  notes?: string;
}

export interface HabitWithLog extends Habit {
  todayLog?: HabitLog;
}

export interface MacroBreakdown {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

export type MealType =
  | 'breakfast'
  | 'morning_snack'
  | 'lunch'
  | 'afternoon_snack'
  | 'dinner'
  | 'evening_snack';

export interface MealLog {
  id: string;
  date: string;
  mealType: MealType;
  description?: string;
  photoUrl?: string;
  macros?: MacroBreakdown;
  aiAnalysis?: string;
  createdAt: string;
}

export interface DaySummary {
  date: string;
  habits: {
    total: number;
    completed: number;
    partial: number;
  };
  meals: MealLog[];
  totalMacros?: MacroBreakdown;
}

// ============================================
// COACH AI
// ============================================

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isVoice?: boolean;
  audioUrl?: string;
  metadata?: {
    tokens?: number;
    latency?: number;
    model?: string;
  };
}

export interface QuickPrompt {
  id: string;
  text: string;
  icon: string;
  category: 'analysis' | 'suggestion' | 'education' | 'progress';
}

export interface VoiceSessionState {
  status: 'idle' | 'listening' | 'processing' | 'speaking';
  transcript?: string;
  audioLevel: number;
  latency?: number;
}

export interface ConversationContext {
  userId: string;
  userLevel: 'beginner' | 'intermediate' | 'advanced';
  recentHabits: string[];
  recentMeals: string[];
  topicsDiscussed: string[];
  currentGoals: string[];
}

// ============================================
// PROGRESS DASHBOARD
// ============================================

export interface StreakData {
  current: number;
  best: number;
  lastCompletedDate: string;
}

export interface WeeklyAdherence {
  habitId: string;
  habitName: string;
  daysCompleted: number;
  totalDays: number;
  percentage: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'consistency' | 'education' | 'milestone';
  unlockedAt?: string;
  progress?: number;
  requirement: number;
}

export interface BodyMetricEntry {
  id: string;
  date: string;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
    thighs?: number;
  };
  photoUrls?: string[];
  notes?: string;
}

export interface DashboardSummary {
  streak: StreakData;
  weeklyAdherence: WeeklyAdherence[];
  recentAchievements: Achievement[];
  totalHabitsToday: number;
  completedHabitsToday: number;
  caloriesThisWeek: number;
  caloriesTarget: number;
}

// ============================================
// KNOWLEDGE LIBRARY
// ============================================

export type ModuleCategory =
  | 'fundamentals'
  | 'timing'
  | 'supplements'
  | 'recovery'
  | 'recipes'
  | 'performance';

export interface ModuleSection {
  id: string;
  heading: string;
  content: string;
  imageUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KnowledgeModule {
  id: string;
  title: string;
  description: string;
  category: ModuleCategory;
  level: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  thumbnailUrl?: string;
  prerequisiteIds?: string[];
  sections: ModuleSection[];
  quiz?: QuizQuestion[];
}

export interface ModuleProgress {
  moduleId: string;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  completedAt?: string;
  quizScore?: number;
  sectionsRead: string[];
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  optional?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'shake';
  ingredients: Ingredient[];
  instructions: string[];
  macrosPerServing: MacroBreakdown;
  tips?: string[];
  tags: string[];
}

export interface CategoryInfo {
  id: ModuleCategory;
  name: string;
  icon: string;
  color: string;
  moduleCount: number;
  completedCount: number;
}

// ============================================
// USER / AUTH
// ============================================

export interface AthleteProfile {
  id: string;
  displayName?: string;
  sport?: string;
  trainingFrequency?: number;
  goals: string[];
  dietaryRestrictions: string[];
  knowledgeLevel: 'beginner' | 'intermediate' | 'advanced';
  createdAt: string;
  updatedAt: string;
}

// ============================================
// NAVIGATION
// ============================================

export interface NavigationItem {
  label: string;
  href: string;
  icon: string;
  isActive?: boolean;
}
