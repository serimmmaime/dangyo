import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import TitleTopBar from '@/shared/components/TitleTopBar';
import GoalCard from '@/features/home/components/GoalCard';
import MealStatusCard from '@/features/home/components/MealStatusCard';
import RealtimeGlucoseStatus from '../components/RealtimeGlucoseStatus';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { requestDexcomAuth } from '@/shared/apis/glucose';
import HomeGlucoseGraph from '@/features/home/components/HomeGlucoseGraph';
import { Switch as CustomSwitch } from 'react-native-switch';

export default function HomeScreen() {
  const queryClient = useQueryClient();
  const { data: isRealtimeOn = true } = useQuery({
    queryKey: ['realtimeGlucoseSwitch'],
    queryFn: () => true, // 최초 진입시 true
  });
  const handleSwitchChange = (value: boolean) => {
    queryClient.setQueryData(['realtimeGlucoseSwitch'], value);
  };
  // 임시 하드코딩 데이터 (나중에 백엔드 연동)
  const glucoseValue = 120;
  const maxGlucose = 180;
  const abnormalCount = 6;

  // Dexcom 인증 요청 관련 상태
  const [authResult, setAuthResult] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const handleDexcomAuth = async () => {
    setAuthLoading(true);
    setAuthResult('');
    try {
      const res = await requestDexcomAuth();
      setAuthResult(JSON.stringify(res.data, null, 2));
    } catch (err: any) {
      setAuthResult('에러: ' + (err?.message || 'API 호출 실패'));
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TitleTopBar />
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
        <GoalCard glucoseMin={70} glucoseMax={180} carbs={100} protein={0} fat={0} sugar={0} />

        {/* 실시간 혈당 현황 타이틀+토글 */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: 365, alignSelf: 'center', marginTop: 16, marginBottom: 0 }}>
          <Text style={{ color: '#444', fontSize: 22, fontWeight: 'bold' }}>실시간 혈당 현황</Text>
          <CustomSwitch
            value={isRealtimeOn}
            onValueChange={handleSwitchChange}
            disabled={false}
            activeText={''}
            inActiveText={''}
            backgroundActive={'#A6C29F'}
            backgroundInactive={'#ccc'}
            circleActiveColor={'#fff'}
            circleInActiveColor={'#fff'}
            circleSize={32}
            barHeight={32}
            switchWidthMultiplier={52/32}
            innerCircleStyle={{ elevation: 0, borderWidth: 0 }}
            renderInsideCircle={() => null}
            containerStyle={{ borderWidth: 0, margin: 0, padding: 0, backgroundColor: 'transparent' }}
          />
        </View>

        {/* 실시간 혈당 현황 토글이 켜져 있을 때만 그래프 표시 */}
        {isRealtimeOn && <HomeGlucoseGraph />}

        {/* Dexcom 인증 요청 버튼 */}
        <TouchableOpacity
          onPress={handleDexcomAuth}
          style={{
            backgroundColor: '#e0f7fa',
            borderRadius: 8,
            paddingVertical: 8,
            paddingHorizontal: 16,
            marginBottom: 8,
            borderWidth: 1,
            borderColor: '#0097a7',
          }}
        >
          <Text style={{ color: '#00796b', fontWeight: 'bold' }}>
            Dexcom 인증 요청
          </Text>
        </TouchableOpacity>
        {authLoading && <Text style={{ color: '#00796b' }}>로딩 중...</Text>}
        {authResult ? (
          <Text
            style={{
              color: '#00796b',
              marginBottom: 8,
              fontSize: 12,
              maxWidth: 320,
            }}
            selectable
          >
            {authResult}
          </Text>
        ) : null}

        {/* MealStatusCard만 남김 */}
        <MealStatusCard
          totalKcal={250}
          goalKcal={1000}
          breakfast={0}
          lunch={200}
          dinner={300}
          snack={0}
          carbs={0}
          protein={10}
          fat={20}
          sugar={30}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
