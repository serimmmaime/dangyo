import { View, Text } from 'react-native';

interface IntakeItem {
  label: string;
  value: number;
  goal: number;
  percent: number;
  color: string; // tailwind bg-... 클래스
  unit: string;
}

interface IntakeRatioProps {
  items: IntakeItem[];
}

export default function IntakeRatio({ items }: IntakeRatioProps) {
  return (
    <View className="bg-white rounded-2xl p-6">
      {items.map((item, idx) => (
        <View key={item.label} className="mb-6">
          <Text className="text-[17px] font-pretendard font-bold mb-2">{item.label}</Text>
          <View className="flex-row items-center">
            <View className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden mr-2">
              <View
                className={`h-4 rounded-full ${item.color}`}
                style={{ width: `${Math.min(item.percent, 100)}%` }}
              />
            </View>
            <Text className="text-[17px] font-pretendard font-bold w-14 text-right">{item.percent}%</Text>
          </View>
          <View className="flex-row justify-between mt-1">
            <Text className="text-[15px] font-pretendard">{item.value}{item.unit} / {item.goal}{item.unit}</Text>
          </View>
        </View>
      ))}
    </View>
  );
} 