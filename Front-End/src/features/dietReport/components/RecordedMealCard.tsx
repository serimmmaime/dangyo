import { View, Text, Image, TouchableOpacity } from 'react-native';

interface Nutrient {
  label: string;
  value: number;
}

interface RecordedMealCardProps {
  image: string;
  kcal: number;
  name: string;
  time: string;
  nutrients: Nutrient[];
  onDetail?: () => void;
}

// tailwind 색상 매핑
const nutrientColorMap: Record<string, string> = {
  '탄': 'bg-carbs',    // 탄수화물
  '단': 'bg-protein',  // 단백질
  '지': 'bg-fat',      // 지방
  '당': 'bg-sugar',    // 당류
};

export default function RecordedMealCard({ image, kcal, name, time, nutrients, onDetail }: RecordedMealCardProps) {
  return (
    <View className="w-[365px] h-[140px] bg-lightGray rounded-[20px] items-center justify-center self-center">
      <View className="flex-row items-center w-full px-6">
        <Image source={typeof image === 'number' ? image : { uri: image }} className="w-[58px] h-[58px] rounded-xl mr-4" />
        <View className="flex-1">
          <View className="flex-row items-center flex-nowrap w-full">
            <Text className="text-[20px] font-pretendard text-black">{kcal}kcal</Text>
            <Text className="mx-2 text-[20px] text-black">|</Text>
            <Text className="text-[20px] font-pretendard text-black flex-shrink max-w-[70px]" numberOfLines={1} ellipsizeMode="tail">{name}</Text>
            <TouchableOpacity onPress={onDetail} activeOpacity={0.7} className="ml-auto">
              <Text className="text-[16px] font-pretendard text-black">자세히 &gt;</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-[15px] font-pretendard text-black mt-1">{time}</Text>
        </View>
      </View>
      <View className="flex-row items-center justify-center mt-5 gap-x-6">
        {nutrients.map((n, i) => (
          <View key={i} className="flex-row items-center">
            <View className={`w-8 h-8 rounded-full items-center justify-center ${nutrientColorMap[n.label] || 'bg-gray-200'}`}>
              <Text className="text-[16px] font-pretendard font-bold text-black leading-8">{n.label}</Text>
            </View>
            <Text className="text-[16px] font-pretendard font-bold text-black ml-2">{n.value}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
} 