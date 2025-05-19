import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RegisterStackParamList } from './types';

export default function FoodAnalyzeLoadingPage() {
  const navigation = useNavigation<StackNavigationProp<RegisterStackParamList>>();
  const route = useRoute<any>();
  const imageUri: string[] = Array.isArray(route.params?.imageUri)
    ? route.params.imageUri
    : [route.params?.imageUri];

  useEffect(() => {
    // 실제로는 API 요청 후 결과를 받아야 함
    const timer = setTimeout(() => {
      navigation.replace('FoodAnalyzeResultPage', { imageUri, result: { name: '햄버거', kcal: 500 } });
    }, 2000);
    return () => clearTimeout(timer);
  }, [imageUri, navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      <ActivityIndicator size="large" color="#9DB38E" />
      <Text style={{ marginTop: 24, fontSize: 18, fontWeight: 'bold', color: '#9DB38E' }}>음식 분석 중...</Text>
    </View>
  );
} 