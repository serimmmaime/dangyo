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
import { useMealStore } from '@/shared/stores/mealStore';
const hamburgerImage = require('@/shared/assets/images/hamburger.jpg');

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
  const [selectedDate, setSelectedDate] = useState('2025.05.22');
  const [isLoading, setIsLoading] = useState(false);
  const [graphData, setGraphData] = useState([]);
  const navigation = useNavigation<NativeStackNavigationProp<ReportStackParamList>>();

  const {
    lunch,
    currentCarbs, currentProtein, currentFat, currentSugar,
    goalCarbs, goalProtein, goalFat, goalSugar,
    hamburgerImageUri,
  } = useMealStore();

  const isHamburgerDay = selectedDate === '2025.05.22';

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
    if (type === '점심' && isHamburgerDay) {
      navigation.navigate('MealDetailPage', {
        type,
        date: selectedDate,
        time: '오후 1:14',
        before: 104,
        peak: 162,
        after: 120,
        peakDiff: 62,
        mealImage: hamburgerImage,
        menu: '햄버거',
        kcal: lunch,
        unit: '1개',
        nutrients: [
          { label: '탄수화물', value: currentCarbs, unit: 'g' },
          { label: '당류', value: currentSugar, unit: 'g' },
          { label: '단백질', value: currentProtein, unit: 'g' },
          { label: '지방', value: currentFat, unit: 'g' },
          { label: '트랜스지방', value: 1, unit: 'g' },
          { label: '포화지방', value: 14, unit: 'g' },
          { label: '콜레스테롤', value: 89, unit: 'mg' },
          { label: '나트륨', value: 824, unit: 'mg' },

        ],
      });
    } else {
      navigation.navigate('MealDetailPage', {
        type,
        date: selectedDate,
        time: type === '저녁' ? '오후 6:45' : '',
        before: 0,
        peak: 0,
        after: 0,
        peakDiff: 0,
        mealImage: '',
        menu: '',
        kcal: 0,
        unit: '',
        nutrients: [],
      });
    }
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
                time: '오후 1:14',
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
              { label: '탄수화물', value: currentCarbs, goal: goalCarbs, percent: Math.floor((currentCarbs / goalCarbs) * 100), color: 'bg-carbs', unit: 'g' },
              { label: '단백질', value: currentProtein, goal: goalProtein, percent: Math.floor((currentProtein / goalProtein) * 100), color: 'bg-protein', unit: 'g' },
              { label: '지방', value: currentFat, goal: goalFat, percent: Math.floor((currentFat / goalFat) * 100), color: 'bg-fat', unit: 'g' },
              { label: '당류', value: currentSugar, goal: goalSugar, percent: Math.floor((currentSugar / goalSugar) * 100), color: 'bg-sugar', unit: 'g' },
              { label: '칼로리', value: lunch, goal: 2400, percent: Math.floor((lunch / 2400) * 100), color: 'bg-calorie', unit: 'kcal' },
            ]}
          />
        </View>
        <View className="mt-8">
          <MealSection mealType="아침" hasRecord={false} />
          <MealSection
            mealType="점심"
            hasRecord={isHamburgerDay}
            recordData={isHamburgerDay ? {
              image: hamburgerImage,
              kcal: lunch,
              name: '햄버거',
              time: '오후 1:34',
              nutrients: [
                { label: '탄', value: Math.round((currentCarbs / (currentCarbs + currentProtein + currentFat)) * 100) },
                { label: '단', value: Math.round((currentProtein / (currentCarbs + currentProtein + currentFat)) * 100) },
                { label: '지', value: 100 - Math.round((currentCarbs / (currentCarbs + currentProtein + currentFat)) * 100) - Math.round((currentProtein / (currentCarbs + currentProtein + currentFat)) * 100) },
                { label: '당', value: Math.floor((currentSugar / goalSugar) * 100) },
              ],
              onDetail: () => goToMealDetail('점심'),
            } : undefined}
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
