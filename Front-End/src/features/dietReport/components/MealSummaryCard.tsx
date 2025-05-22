import { View, Text } from 'react-native';

interface MealSummaryCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export default function MealSummaryCard({ title, description }: MealSummaryCardProps) {
  return (
    <View className="bg-lightGray rounded-2xl p-6">
      <View className="flex-row items-center mb-2">
        <Text className="text-[20px] font-pretendard font-bold ml-2">{title}</Text>
      </View>
      <Text className="text-[16px] font-pretendard leading-relaxed ml-2">
        {description}
      </Text>
    </View>
  );
} 