import React from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import TitleTopBar from '@/shared/components/TitleTopBar';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TitleTopBar />
      
      <View style={{ flex: 1, padding: 16 }}>
        <Text className="font-pretendard text-lg">텍스트 적용 테스트</Text>
        <Text className="font-paperlogy text-lg">텍스트 적용 테스트</Text>
      </View>
    </SafeAreaView>
  );
}