import React from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View>
      <Text className='font-paperlogy-semibold text-xl mt-2'>홈</Text>
      <Text className='font-pretendard text-lg'>텍스트 적용 테스트</Text>
      <Text className='font-paperlogy text-lg'>텍스트 적용 테스트</Text>
    </View>
  );
}