import type { RegisterStackParamList } from '@/features/register_food/pages/types';

export type RootTabParamList = {
  홈: undefined;
  리포트: undefined;
  식단등록: { screen?: keyof RegisterStackParamList; params?: any; selectedImage?: string };
  챌린지: undefined;
  마이: undefined;
}; 