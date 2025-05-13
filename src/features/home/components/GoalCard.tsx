import React from 'react';
import { View, Text } from 'react-native';
import SpaceCat from '@/shared/assets/images/cat_main.svg';

interface GoalCardProps {
  glucoseMin: number;
  glucoseMax: number;
  carbs: number;
  protein: number;
  fat: number;
  sugar: number;
}

export default function GoalCard({
  glucoseMin,
  glucoseMax,
  carbs,
  protein,
  fat,
  sugar,
}: GoalCardProps) {
  return (
    <View className="w-[365px] h-[220px] bg-[#7BA888] rounded-[10px] mt-4 overflow-visible relative pb-2">
      {/* 고양이 일러스트 */}
      <View className="absolute -top-[25px] -left-[25px] z-20">
        <SpaceCat width={99} height={99} />
      </View>

      {/* 카드 내부 컨텐츠 */}
      <View className="flex-1 pl-[65px] pr-2 justify-center">
        <Text className="text-black text-[24px] font-paperlogy-semibold mb-2 pl-4">
          나의 목표
        </Text>

        {/* 혈당 목표범위 : 박스형 라벨 */}
        <View className="flex-row items-baseline bg-white/20 rounded-[20px] px-4 py-[8px] mb-2">
          <Text className="text-black text-[16px] font-pretendard mr-2 leading-[22px]">
            혈당 목표범위 :
          </Text>
          <Text className="text-black text-[16px] font-pretendard leading-[22px]">
            {glucoseMin} - {glucoseMax} mg/dL
          </Text>
        </View>

        {/* 목표 식사량 라벨 + pill */}
        <View className="flex-row items-baseline bg-white/20 rounded-[20px] px-4 py-[8px]">
          <Text className="text-black text-[16px] font-pretendard mr-4 leading-[22px]">
            목표 식사량 :
          </Text>

          <View className="flex-row flex-wrap justify-between flex-1">
            {[
              { label: '탄', color: '#C2D1A4', value: carbs },
              { label: '당', color: '#4B5320', value: sugar },
              { label: '단', color: '#81A969', value: protein },
              { label: '지', color: '#6D7D4F', value: fat },
            ].map(({ label, color, value }, index) => (
              <View key={index} className="flex-row items-center mb-2 w-[48%]">
                <View
                  className="w-[25px] h-[25px] rounded-full items-center justify-center mr-2"
                  style={{ backgroundColor: color }}
                >
                  <Text className="text-black text-[12px] font-bold font-pretendard text-center leading-[25px]">
                    {label}
                  </Text>
                </View>
                <Text className="text-black text-[16px] font-pretendard min-w-[45px]">
                  {value}%
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
