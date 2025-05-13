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
    <View className="w-[365px] h-[125px] bg-[#7BA888] rounded-[16px] mt-4 overflow-visible relative pb-2">
      <View className="absolute -top-[25px] -left-[25px] z-20">
        <SpaceCat width={99} height={99} />
      </View>
      {/* 카드 내부 컨텐츠 */}
      <View className="flex-1 pl-[65px] pr-2 justify-center">
        <Text className="text-white text-[24px] font-paperlogy-semibold mb-1">나의 목표</Text>
        <View className="flex-row items-center mb-1">
          <View className="bg-white/20 rounded-[20px] h-[25px] justify-center px-2 mr-1 flex-row items-center">
            <Text className="text-white text-[16px] font-pretendard">
              혈당 목표범위 : {glucoseMin} - {glucoseMax} mg/dL
            </Text>
            <View className="w-[25px] h-[25px] rounded-full items-center justify-center ml-1" style={{ backgroundColor: '#4B5320' }}>
              <Text className="text-white text-[12px] font-bold font-pretendard text-center leading-[25px]">
                당
              </Text>
            </View>
            <Text className="text-white text-[16px] font-pretendard ml-1">{sugar}%</Text>
          </View>
        </View>
        {/* 목표 식사량 pill */}
        <View className="flex-row">
          <View className="flex-row items-center bg-white/20 rounded-[20px] h-[25px] px-2">
            <Text className="text-white text-[16px] font-pretendard mr-0.5">
              목표 식사량 :
            </Text>
            <View className="w-[25px] h-[25px] rounded-full items-center justify-center mr-0.5" style={{ backgroundColor: '#C2D1A4' }}>
              <Text className="text-white text-[12px] font-bold font-pretendard text-center leading-[25px]">
                탄
              </Text>
            </View>
            <Text className="text-white text-[16px] font-pretendard mr-0.5">{carbs}%</Text>
            <View className="w-[25px] h-[25px] rounded-full items-center justify-center mr-0.5" style={{ backgroundColor: '#81A969' }}>
              <Text className="text-white text-[12px] font-bold font-pretendard text-center leading-[25px]">
                단
              </Text>
            </View>
            <Text className="text-white text-[16px] font-pretendard mr-0.5">{protein}%</Text>
            <View className="w-[25px] h-[25px] rounded-full items-center justify-center mr-0.5" style={{ backgroundColor: '#6D7D4F' }}>
              <Text className="text-white text-[12px] font-bold font-pretendard text-center leading-[25px]">
                지
              </Text>
            </View>
            <Text className="text-white text-[16px] font-pretendard">{fat}%</Text>
          </View>
        </View>
      </View>
    </View>
  );
}