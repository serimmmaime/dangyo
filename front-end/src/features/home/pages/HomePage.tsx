import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import TitleTopBar from '@/shared/components/TitleTopBar';
import GoalCard from '@/features/home/components/GoalCard';
import MealStatusCard from '@/features/home/components/MealStatusCard';
import RealtimeGlucoseStatus from '../components/RealtimeGlucoseStatus';
import { useQuery, useQueryClient } from '@tanstack/react-query';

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
  // const graphData = ...;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TitleTopBar />
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
        <GoalCard glucoseMin={70} glucoseMax={180} carbs={100} protein={0} fat={0} sugar={0} />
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
