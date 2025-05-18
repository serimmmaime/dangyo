import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function FoodAnalyzeResultPage() {
  const route = useRoute<any>();
  const { imageUri, result } = route.params || {};

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5', alignItems: 'center', paddingTop: 40 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>기록하기</Text>
      <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, alignItems: 'center', width: '90%' }}>
        {imageUri && (
          <Image source={{ uri: imageUri }} style={{ width: 180, height: 180, borderRadius: 12, marginBottom: 16 }} />
        )}
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>{result?.name || '음식'}</Text>
        <Text style={{ fontSize: 16, color: '#888', marginBottom: 16 }}>{result?.kcal || 0}kcal</Text>
        <TouchableOpacity style={{ backgroundColor: '#9DB38E', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32, marginTop: 12 }}>
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>기록하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 