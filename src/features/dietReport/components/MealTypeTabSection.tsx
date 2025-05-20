import { View, Text, TouchableOpacity } from 'react-native';
import BreakfastIcon from '@/shared/assets/icons/breakfast.svg';
import LunchIcon from '@/shared/assets/icons/lunch.svg';
import DinnerIcon from '@/shared/assets/icons/dinner.svg';
import SnackIcon from '@/shared/assets/icons/snack.svg';

const mealTypes = [
  { label: '아침', icon: <BreakfastIcon width={28} height={28} /> },
  { label: '점심', icon: <LunchIcon width={28} height={28} /> },
  { label: '저녁', icon: <DinnerIcon width={28} height={28} /> },
  { label: '간식', icon: <SnackIcon width={28} height={28} /> },
];

export function MealTypeTabSection({ selected, onSelect, availableTypes = ['아침', '점심', '저녁', '간식'] }: { selected: string; onSelect?: (type: string) => void; availableTypes?: string[] }) {
  return (
    <View className="flex-row justify-between mb-4">
      {mealTypes.map((type) => {
        const isActive = availableTypes.includes(type.label);
        return (
          <TouchableOpacity
            key={type.label}
            activeOpacity={isActive ? 0.7 : 1}
            disabled={!isActive}
            onPress={() => isActive && onSelect?.(type.label)}
            className={`flex-1 mx-1 py-2 rounded-2xl ${selected === type.label ? 'bg-[#E6F4EA] border-2 border-[#9DB38E]' : 'bg-[#FAFAFA] border border-[#E0E0E0]'} ${!isActive ? 'opacity-50' : ''}`}
          >
            <View className="flex-row items-center justify-center">
              {type.icon}
              <Text className={`ml-2 text-base font-bold ${selected === type.label ? 'text-[#9DB38E]' : 'text-black'}`}>{type.label}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
} 