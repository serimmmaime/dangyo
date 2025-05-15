import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import TitleTopBar from '@/shared/components/TitleTopBar';
import GoalCard from '@/features/home/components/GoalCard';
export default function HomePage() {
  return (
    <SafeAreaView style={{flex: 1}}>
      <TitleTopBar />
      <ScrollView
        contentContainerStyle={{alignItems: 'center', paddingBottom: 32}}>
        <GoalCard
          glucoseMin={70}
          glucoseMax={180}
          carbs={100}
          protein={0}
          fat={0}
          sugar={0}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
