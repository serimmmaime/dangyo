import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RegisterStackParamList } from './types';

export default function FoodAnalyzeResultPage() {
  const route = useRoute<any>();
  const navigation = useNavigation<StackNavigationProp<RegisterStackParamList>>();
  const { imageUri, result } = route.params || {};

  const handleComplete = async () => {
    try {
      if (imageUri && imageUri.startsWith('file://')) {
        await CameraRoll.save(imageUri, { type: 'photo' });
      }
      navigation.navigate('RecordCompletePage');
    } catch (e) {
      Alert.alert('저장 실패', '사진을 갤러리에 저장하지 못했습니다.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5', alignItems: 'center', paddingTop: 40 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>기록하기</Text>
      <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, alignItems: 'center', width: '90%' }}>
        {imageUri && (
          <Image source={{ uri: imageUri }} style={{ width: 180, height: 180, borderRadius: 12, marginBottom: 16 }} />
        )}
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>{result?.name || '음식'}</Text>
        <Text style={{ fontSize: 16, color: '#888', marginBottom: 16 }}>{result?.kcal || 0}kcal</Text>
        <TouchableOpacity
          style={{ backgroundColor: '#9DB38E', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32, marginTop: 12 }}
          onPress={handleComplete}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>기록하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 