import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Svg, Path } from 'react-native-svg';
import TopBar from '@/shared/components/topBar';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '@/types/navigation';

export default function RecordCompletePage() {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabParamList>>();

  const handleGoHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: '홈' }],
    });
  };

  return (
    <View className="flex-1 bg-white">
      <TopBar title="기록 완료" />
      <View className="flex-1 items-center justify-center">
        <Svg width={80} height={80} viewBox="0 0 80 80" className="mb-6">
          <Path
            d="M20 42l14 14 26-26"
            fill="none"
            stroke="#9DB38E"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Text className="text-2xl font-bold text-[#9DB38E] mb-3">기록 완료</Text>
        <Text className="text-base text-[#222] text-center mb-8">식단 기록이{"\n"}완료되었습니다</Text>
        <TouchableOpacity
          className="bg-[#9DB38E] rounded-xl py-3 px-8 mt-3"
          onPress={handleGoHome}
        >
          <Text className="text-white font-bold text-lg">홈으로 이동</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 