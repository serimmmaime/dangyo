import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ArrowUp from '@/shared/assets/icons/arrow_up.svg';
import ArrowDown from '@/shared/assets/icons/arrow_down.svg';
import EmptyMealCard from './EmptyMealCard';
import RecordedMealCard from './RecordedMealCard';

interface MealSectionProps {
  mealType: string;
  hasRecord: boolean;
  recordData?: any;
}

export default function MealSection({ mealType, hasRecord, recordData }: MealSectionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <View className="mb-6">
      <TouchableOpacity
        className="flex-row items-center"
        onPress={() => setIsOpen(v => !v)}
        activeOpacity={0.7}
      >
        <Text className="font-paperlogy-semibold text-[20px] text-black">{mealType}</Text>
        {isOpen
          ? <ArrowUp width={24} height={24} className="ml-1" />
          : <ArrowDown width={24} height={24} className="ml-1" />}
      </TouchableOpacity>
      {isOpen && (
        <View className="mt-2">
          {hasRecord
            ? <RecordedMealCard {...recordData} />
            : <EmptyMealCard />}
        </View>
      )}
    </View>
  );
} 