import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import TitleTopBar from '@/shared/components/TitleTopBar';
import GoalCard from '@/features/home/components/GoalCard';
import MealStatusCard from '@/features/home/components/MealStatusCard';
import RealtimeGlucoseStatus from '../components/RealtimeGlucoseStatus';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { requestDexcomAuth, getAllGlucose } from '@/shared/apis/glucose';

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

  // 혈당 전체 조회 관련 상태
  const [allResult, setAllResult] = useState('');
  const [allLoading, setAllLoading] = useState(false);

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

  const handleGetAllGlucose = async () => {
    setAllLoading(true);
    setAllResult('');
    try {
      const userId = 1; // 임시 userId
      const res = await getAllGlucose(userId);
      setAllResult(JSON.stringify(res.data, null, 2));
    } catch (err: any) {
      setAllResult('에러: ' + (err?.message || 'API 호출 실패'));
    } finally {
      setAllLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TitleTopBar />
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
        <GoalCard glucoseMin={70} glucoseMax={180} carbs={100} protein={0} fat={0} sugar={0} />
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

        {/* 혈당 전체 조회 버튼 */}
        <TouchableOpacity
          onPress={handleGetAllGlucose}
          style={{
            backgroundColor: '#fff0f0',
            borderRadius: 8,
            paddingVertical: 8,
            paddingHorizontal: 16,
            marginBottom: 8,
            borderWidth: 1,
            borderColor: '#ff6666',
          }}
        >
          <Text style={{ color: '#ff2222', fontWeight: 'bold' }}>
            혈당 전체 조회
          </Text>
        </TouchableOpacity>
        {allLoading && <Text style={{ color: '#ff2222' }}>로딩 중...</Text>}
        {allResult ? (
          <Text
            style={{
              color: '#ff2222',
              marginBottom: 8,
              fontSize: 12,
              maxWidth: 320,
            }}
            selectable
          >
            {allResult}
          </Text>
        ) : null}

        <RealtimeGlucoseStatus
          isRealtimeOn={isRealtimeOn}
          isDeviceConnected={true}
          onSwitchChange={handleSwitchChange}
          glucoseValue={glucoseValue}
          maxGlucose={maxGlucose}
          abnormalCount={abnormalCount}
        />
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
