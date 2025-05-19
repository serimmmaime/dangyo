import {View, ScrollView, Text} from 'react-native';
import {styled} from 'nativewind';
import { useState } from 'react';
import TopBar from '@/shared/components/topBar';
import ReportTab from '@/features/glucoseReport/components/ReportTab';
import MealSection from '../components/MealSection';
import IntakeRatio from '../components/IntakeRatio';
import GlucoseSpikeCard from '../components/GlucoseSpikeCard';
import MealSummaryCard from '../components/MealSummaryCard';
import GlucoseGraphSection from '../components/GlucoseGraphSection';
const StyledView = styled(View);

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
          <GlucoseSpikeCard
            mealType="점심"
            time="오후 12:34"
            menu="햄버거 외"
            glucoseDiff={62}
            sugar={20}
            sugarPercent={133}
          />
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
              onDetail: () => { /* 상세 페이지 이동 등 */ }
            }}
          />
          <MealSection mealType="저녁" hasRecord={false} />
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
