import { View, Text, Image } from 'react-native';

interface GlucoseSpikeCardProps {
  mealType: string;
  time: string;
  menu: string;
  glucoseDiff: number;
  sugar: number;
  sugarPercent: number;
}

export default function GlucoseSpikeCard({
  mealType,
  time,
  menu,
  glucoseDiff,
  sugar,
  sugarPercent,
}: GlucoseSpikeCardProps) {
  return (
    <View className="bg-white rounded-2xl p-5 relative">
      <Text className="text-[17px] font-pretendard font-bold mb-1">
        {mealType} <Text className="font-normal">{time}</Text>
      </Text>
      <Text className="text-[15px] font-pretendard mb-2">{menu}</Text>
      <Text className="text-[15px] font-pretendard">
        혈당{' '}
        <Text style={{ color: '#FF3B30', fontWeight: 'bold' }}>
          +{glucoseDiff}mg/dL
        </Text>
        {' '} / 당류{' '}
        <Text style={{ color: '#FF3B30', fontWeight: 'bold' }}>
          {sugar}g ({sugarPercent}%)
        </Text>
      </Text>
    </View>
  );
} 