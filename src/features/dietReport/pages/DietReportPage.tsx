import {View, ScrollView, Text} from 'react-native';
import {styled} from 'nativewind';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ReportStackParamList } from '@/navigation/types';
import TopBar from '@/shared/components/topBar';
import ReportTab from '@/features/glucoseReport/components/ReportTab';
import MealSection from '../components/MealSection';
import IntakeRatio from '../components/IntakeRatio';
import GlucoseSpikeCard from '../components/GlucoseSpikeCard';
import MealSummaryCard from '../components/MealSummaryCard';
import GlucoseGraphSection from '../components/GlucoseGraphSection';

const StyledView = styled(View);

// 타입 확장: DietReportPage에서 사용할 상세 타입 정의
interface DangyoMealDetailPageParams {
  type: string;
  date: string;
  time: string;
  before: number;
  peak: number;
  after: number;
  peakDiff: number;
  mealImage: string;
  menu: string;
  kcal: number;
  unit: string;
  nutrients: { label: string; value: number; unit: string }[];
  availableTypes?: string[];
}

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
};

export default function DietReportPage() {
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [isLoading, setIsLoading] = useState(false);
  const [graphData, setGraphData] = useState([]);
  const navigation = useNavigation<NativeStackNavigationProp<ReportStackParamList>>();

  const getNextDate = (dateStr: string) => {
    const date = new Date(dateStr.replace(/\./g, '-'));
    date.setDate(date.getDate() + 1);
    return formatDate(date);
  };

  const getPrevDate = (dateStr: string) => {
    const date = new Date(dateStr.replace(/\./g, '-'));
    date.setDate(date.getDate() - 1);
    return formatDate(date);
  };

  const handlePrevDate = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedDate(getPrevDate(selectedDate));
      setIsLoading(false);
    }, 1000);
  };

  const handleNextDate = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedDate(getNextDate(selectedDate));
      setIsLoading(false);
    }, 1000);
  };

  const handleDateSelect = (newDate: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedDate(newDate);
      setIsLoading(false);
    }, 1000);
  };

  // 상세 페이지로 이동하는 함수
  const goToMealDetail = (type: string) => {
    navigation.navigate('MealDetailPage', {
      type,
      date: selectedDate,
      time: type === '점심' ? '오후 12:34' : '오후 6:45',
      before: type === '점심' ? 104 : 110,
      peak: type === '점심' ? 162 : 150,
      after: type === '점심' ? 120 : 115,
      peakDiff: type === '점심' ? 58 : 40,
      mealImage: type === '점심'
        ? 'https://assets.epicurious.com/photos/57c5c6d9cf9e9ad43de2d96e/16:9/w_1280,c_limit/the-ultimate-hamburger.jpg'
        : 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=facearea&w=256&h=256',
      menu: type === '점심' ? '햄버거' : '스테이크 외',
      kcal: type === '점심' ? 500 : 650,
      unit: '1개',
      nutrients: type === '점심'
        ? [
            { label: '탄수화물', value: 100, unit: 'g' },
            { label: '당류', value: 10, unit: 'g' },
            { label: '단백질', value: 50, unit: 'g' },
            { label: '지방', value: 10, unit: 'g' },
            { label: '트랜스지방', value: 7, unit: 'g' },
            { label: '포화지방', value: 1, unit: 'g' },
            { label: '콜레스테롤', value: 1, unit: 'mg' },
            { label: '나트륨', value: 200, unit: 'mg' },
          ]
        : [
            { label: '탄수화물', value: 20, unit: 'g' },
            { label: '당류', value: 10, unit: 'g' },
            { label: '단백질', value: 45, unit: 'g' },
            { label: '지방', value: 30, unit: 'g' },
          ],
      availableTypes: ['점심', '저녁'],
    } as DangyoMealDetailPageParams);
  };

  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="리포트" />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: 4,
          paddingHorizontal: 20,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}>
        <ReportTab />
        <View className="mt-8">
          <GlucoseGraphSection
            date={selectedDate}
            onPrevDate={handlePrevDate}
            onNextDate={handleNextDate}
            onDateSelect={handleDateSelect}
            isLoading={isLoading}
            graphData={graphData}
          />
        </View>
        <View className="mt-8">
          <Text className="text-[20px] font-paperlogy-semibold mb-4">혈당 스파이크</Text>
          {(() => {
            const spikes = [
              {
                mealType: '점심',
                time: '오후 12:34',
                menu: '햄버거 외',
                glucoseDiff: 62,
                sugar: 20,
                sugarPercent: 133,
              },
              {
                mealType: '저녁',
                time: '오후 6:45',
                menu: '스테이크, 샐러드',
                glucoseDiff: 45,
                sugar: 8,
                sugarPercent: 53,
              },
            ];
            const maxSpike = spikes.reduce((a, b) => (a.glucoseDiff > b.glucoseDiff ? a : b));
            return <GlucoseSpikeCard {...maxSpike} />;
          })()}
        </View>
        <View className="mt-8">
          <Text className="text-[20px] font-paperlogy-semibold mb-4">섭취 비율</Text>
          <IntakeRatio
            items={[
              { label: '탄수화물', value: 180, goal: 200, percent: 90, color: 'bg-carbs', unit: 'g' },
              { label: '단백질', value: 50, goal: 100, percent: 50, color: 'bg-protein', unit: 'g' },
              { label: '지방', value: 90, goal: 75, percent: 120, color: 'bg-fat', unit: 'g' },
              { label: '당류', value: 22, goal: 44, percent: 50, color: 'bg-sugar', unit: 'g' },
              { label: '칼로리', value: 1800, goal: 2000, percent: 90, color: 'bg-calorie', unit: 'kcal' },
            ]}
          />
        </View>
        <View className="mt-8">
          <MealSection mealType="아침" hasRecord={false} />
          <MealSection
            mealType="점심"
            hasRecord={true}
            recordData={{
              image: 'https://assets.epicurious.com/photos/57c5c6d9cf9e9ad43de2d96e/16:9/w_1280,c_limit/the-ultimate-hamburger.jpg',
              kcal: 500,
              name: '햄버거',
              time: '오후 12:34',
              nutrients: [
                { label: '탄', value: 40 },
                { label: '단', value: 20 },
                { label: '지', value: 40 },
                { label: '당', value: 30 },
              ],
              onDetail: () => goToMealDetail('점심'),
            }}
          />
          <MealSection
            mealType="저녁"
            hasRecord={true}
            recordData={{
              image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=facearea&w=256&h=256',
              kcal: 650,
              name: '스테이크 외',
              time: '오후 6:45',
              nutrients: [
                { label: '탄', value: 20 },
                { label: '단', value: 45 },
                { label: '지', value: 30 },
                { label: '당', value: 10 },
              ],
              onDetail: () => goToMealDetail('저녁'),
            }}
          />
          <MealSection mealType="간식" hasRecord={false} />
        </View>
        <View className="mt-8">
          <Text className="text-[20px] font-paperlogy-semibold mb-4">식사 한줄평</Text>
          <MealSummaryCard
            title="단백질 부족"
            description={"오늘은 탄수화물 섭취가 비교적 많은 날이네요.\n단백질 섭취를 조금 더 늘려보세요."}
          />
        </View>
      </ScrollView>
    </StyledView>
  );
}
