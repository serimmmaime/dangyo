import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Path } from 'react-native-svg';

export default function RecordCompletePage() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 40, marginTop: 20 }}>기록 완료</Text>
        <Svg width={80} height={80} viewBox="0 0 80 80" style={{ marginBottom: 24 }}>
          <Path
            d="M20 42l14 14 26-26"
            fill="none"
            stroke="#9DB38E"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#9DB38E', marginBottom: 12 }}>기록 완료</Text>
        <Text style={{ fontSize: 16, color: '#222', textAlign: 'center' }}>식단 기록이{"\n"}완료되었습니다</Text>
      </View>
    </SafeAreaView>
  );
} 