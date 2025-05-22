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
import { useMealStore } from '@/shared/stores/mealStore';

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
  const originalMaxGlucose = 0;
  const [graphMaxGlucose, setGraphMaxGlucose] = useState(0);
  const [abnormalCount, setAbnormalCount] = useState(0);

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

  // 카드에 표시할 maxGlucose: 기존 값과 그래프 내 값 중 더 큰 값
  const displayMaxGlucose = Math.max(originalMaxGlucose, graphMaxGlucose);

  const {
    breakfast, lunch, dinner, snack,
    currentCarbs, currentProtein, currentFat, currentSugar,
    goalCarbs, goalProtein, goalFat, goalSugar,
  } = useMealStore();
  const totalKcal = breakfast + lunch + dinner + snack;
  const totalMacro = currentCarbs + currentProtein + currentFat;
  const carbsPercent = totalMacro > 0 ? Math.round((currentCarbs / totalMacro) * 100) : 0;
  const proteinPercent = totalMacro > 0 ? Math.round((currentProtein / totalMacro) * 100) : 0;
  const fatPercent = totalMacro > 0 ? 100 - carbsPercent - proteinPercent : 0;
  const sugarPercent = goalSugar > 0 ? Math.floor((currentSugar / goalSugar) * 100) : 0;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TitleTopBar />
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
        <GoalCard glucoseMin={70} glucoseMax={180} carbs={0} protein={0} fat={0} sugar={0} />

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

        {/* 그래프 (가운데 정렬) */}
        {isRealtimeOn && (
          <HomeGlucoseGraph
            onStatsChange={(max, abn) => {
              setGraphMaxGlucose(max);
              setAbnormalCount(abn);
            }}
          />
        )}

        {/* 금일 최고혈당/이상 혈당 감지 카드 */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 16 }}>
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            paddingVertical: 16,
            paddingHorizontal: 28,
            marginHorizontal: 8,
            alignItems: 'center',
            minWidth: 140,
            elevation: 1,
          }}>
            <Text style={{ color: '#888', fontWeight: 'bold', fontSize: 18, marginBottom: 2 }}>금일 최고혈당</Text>
            <Text style={{ color: '#FF6B6B', fontWeight: 'bold', fontSize: 22 }}>{displayMaxGlucose}mg/dL</Text>
          </View>
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            paddingVertical: 16,
            paddingHorizontal: 28,
            marginHorizontal: 8,
            alignItems: 'center',
            minWidth: 140,
            elevation: 1,
          }}>
            <Text style={{ color: '#888', fontWeight: 'bold', fontSize: 18, marginBottom: 2 }}>이상 혈당 감지</Text>
            <Text style={{ color: '#FF6B6B', fontWeight: 'bold', fontSize: 22 }}>{abnormalCount}회</Text>
          </View>
        </View>

        {/* Dexcom 인증 요청 버튼 */}
        {/* <TouchableOpacity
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
        ) : null} */}
        <MealStatusCard
          totalKcal={totalKcal}
          goalKcal={2400}
          breakfast={breakfast}
          lunch={lunch}
          dinner={dinner}
          snack={snack}
          carbs={carbsPercent}
          protein={proteinPercent}
          fat={fatPercent}
          sugar={sugarPercent}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
