import { View, Text } from 'react-native';
import CatBread from '@/shared/assets/images/cat_bread.svg';

export default function EmptyMealCard() {
  return (
    <View className="w-[365px] h-[140px] bg-lightGray rounded-[20px] items-center justify-center self-center">
      <View className="items-center justify-center">
        <CatBread width={100} height={56} />
        <Text className="font-paperlogy-semibold text-[20px] text-[#222] text-center">
          아직 기록하지 않았어요
        </Text>
      </View>
    </View>
  );
} 