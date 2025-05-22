import { create } from 'zustand';

interface MealState {
  // 식사별 kcal
  breakfast: number;
  lunch: number;
  dinner: number;
  snack: number;
  setBreakfast: (kcal: number) => void;
  setLunch: (kcal: number) => void;
  setDinner: (kcal: number) => void;
  setSnack: (kcal: number) => void;

  // 탄단지당 목표 및 현재 섭취량
  goalCarbs: number;
  goalProtein: number;
  goalFat: number;
  goalSugar: number;
  currentCarbs: number;
  currentProtein: number;
  currentFat: number;
  currentSugar: number;
  setCurrentCarbs: (g: number) => void;
  setCurrentProtein: (g: number) => void;
  setCurrentFat: (g: number) => void;
  setCurrentSugar: (g: number) => void;
  setGoals: (goals: {carbs: number, protein: number, fat: number, sugar: number}) => void;

  hamburgerImageUri: string;
  setHamburgerImageUri: (uri: string) => void;
}

export const useMealStore = create<MealState>((set) => ({
  breakfast: 0,
  lunch: 0,
  dinner: 0,
  snack: 0,
  setBreakfast: (kcal: number) => set({ breakfast: kcal }),
  setLunch: (kcal: number) => set({ lunch: kcal }),
  setDinner: (kcal: number) => set({ dinner: kcal }),
  setSnack: (kcal: number) => set({ snack: kcal }),

  goalCarbs: 300,
  goalProtein: 100,
  goalFat: 60,
  goalSugar: 50,
  currentCarbs: 0,
  currentProtein: 0,
  currentFat: 0,
  currentSugar: 0,
  setCurrentCarbs: (g: number) => set({ currentCarbs: g }),
  setCurrentProtein: (g: number) => set({ currentProtein: g }),
  setCurrentFat: (g: number) => set({ currentFat: g }),
  setCurrentSugar: (g: number) => set({ currentSugar: g }),
  setGoals: (goals: {carbs: number, protein: number, fat: number, sugar: number}) => set({
    goalCarbs: goals.carbs,
    goalProtein: goals.protein,
    goalFat: goals.fat,
    goalSugar: goals.sugar,
  }),
  hamburgerImageUri: '',
  setHamburgerImageUri: (uri: string) => set({ hamburgerImageUri: uri }),
})); 