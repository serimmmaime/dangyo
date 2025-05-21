import { View, Text } from 'react-native';
import CatFood from '@/shared/assets/images/cat_food.svg';
import BreakfastIcon from '@/shared/assets/icons/breakfast.svg';
import LunchIcon from '@/shared/assets/icons/lunch.svg';
import DinnerIcon from '@/shared/assets/icons/dinner.svg';
import SnackIcon from '@/shared/assets/icons/snack.svg';
import { Svg, Circle } from 'react-native-svg';

interface MealStatusCardProps {
  totalKcal: number;
  goalKcal: number;
  breakfast: number;
  lunch: number;
  dinner: number;
  snack: number;
  carbs: number;
  protein: number;
  fat: number;
  sugar: number;
}

export default function MealStatusCard({
  totalKcal = 0,
  goalKcal = 2400,
  breakfast = 0,
  lunch = 0,
  dinner = 0,
  snack = 0,
  carbs = 0,
  protein = 0,
  fat = 0,
  sugar = 0,
}: Partial<MealStatusCardProps>) {
  const percent = goalKcal > 0 && totalKcal > 0 ? Math.min(100, Math.round((totalKcal / goalKcal) * 100)) : 0;
  const radius = 90;
  const stroke = 12;
  const circumference = 2 * Math.PI * radius;
  // 9시(180도)에서 시작, 시계방향
  const startAngle = 180;
  const offset = circumference * (startAngle / 360);
  const progress = (percent / 100) * circumference;
  const dashoffset = offset + progress; // 9시에서 시작, 시계방향

  // 식사별 정보 (저녁 배경 통일)
  const meals = [
    { label: '아침', icon: <BreakfastIcon width={28} height={28} />, kcal: breakfast, bg: 'bg-[#FFF3D9]', color: 'text-avocado' },
    { label: '점심', icon: <LunchIcon width={28} height={28} />, kcal: lunch, bg: 'bg-[#FFF3D9]', color: 'text-orange' },
    { label: '저녁', icon: <DinnerIcon width={28} height={28} />, kcal: dinner, bg: 'bg-[#FFF3D9]', color: 'text-mint' },
    { label: '간식', icon: <SnackIcon width={28} height={28} />, kcal: snack, bg: 'bg-[#FFF3D9]', color: 'text-brown' },
  ];
  // 탄단지당 정보 (GoalCard와 동일한 색상)
  const nutrients = [
    { label: '탄', color: '#C2D1A4', value: carbs },
    { label: '단', color: '#81A969', value: protein },
    { label: '지', color: '#6D7D4F', value: fat },
    { label: '당', color: '#D4DD46', value: sugar },
  ];

  return (
    <View className="bg-yogurt-2 rounded-3xl px-6 pt-6 pb-2 w-[365px] mx-auto mt-4">
      {/* 상단 타이틀 */}
      <Text className="text-[22px] font-pretendard font-bold text-avocado mb-2">식단현황</Text>
      {/* 원형 progress + 고양이 */}
      <View
        className="mb-2 relative"
        style={{
          height: 200,
          width: 200,
          alignSelf: 'center', // 가로 중앙 정렬
        }}
      >
        <Svg width={200} height={200}>
          <Circle
            cx={100}
            cy={100}
            r={radius}
            stroke="#F2F2F7"
            strokeWidth={stroke}
            fill="none"
          />
          <Circle
            cx={100}
            cy={100}
            r={radius}
            stroke="#7BA888"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${circumference},${circumference}`}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            rotation={startAngle}
            origin="100,100"
          />
        </Svg>
        <View
          style={{
            position: 'absolute',
            left: 100,
            top: 100,
            zIndex: 2,
          }}
        >
          <CatFood
            width={177}
            height={177}
            style={{
              transform: [
                { translateX: -177 / 2 },
                { translateY: -177 / 2 },
              ],
            }}
          />
        </View>
      </View>
      {/* 칼로리 */}
      <View className="items-center my-2">
        <Text className="text-[32px] font-pretendard font-bold text-avocado">
          {totalKcal} <Text className="text-[24px] text-gray-500 font-pretendard font-normal">/ {goalKcal}kcal</Text>
        </Text>
      </View>
      {/* 식사별 kcal: 2x2 그리드, 전체 가운데 정렬 */}
      <View className="items-center w-full my-2">
        <View className="flex-row justify-center mb-1">
          {[0, 1].map((i) => (
            <View key={meals[i].label} className="w-[130px] flex-row items-center mx-2">
              <View className={`w-10 h-10 rounded-full items-center justify-center mr-2 ${meals[i].bg}`}>
                {meals[i].icon}
              </View>
              <View className="flex-col justify-center">
                <Text className={`text-[16px] font-pretendard font-bold ${meals[i].color}`}>{meals[i].label}</Text>
                <Text className="text-[15px] font-pretendard text-gray-500 mt-0.5">{meals[i].kcal}kcal</Text>
              </View>
            </View>
          ))}
        </View>
        <View className="flex-row justify-center">
          {[2, 3].map((i) => (
            <View key={meals[i].label} className="w-[130px] flex-row items-center mx-2">
              <View className={`w-10 h-10 rounded-full items-center justify-center mr-2 ${meals[i].bg}`}>
                {meals[i].icon}
              </View>
              <View className="flex-col justify-center">
                <Text className={`text-[16px] font-pretendard font-bold ${meals[i].color}`}>{meals[i].label}</Text>
                <Text className="text-[15px] font-pretendard text-gray-500 mt-0.5">{meals[i].kcal}kcal</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
      {/* 탄단지당 pill: GoalCard와 동일한 pill 스타일 적용 */}
      <View className="flex-row justify-between items-center mt-6 mb-2 px-2">
        {nutrients.map(({ label, color, value }) => (
          <View key={label} className="flex-row items-center mx-2">
            <View
              className="w-[25px] h-[25px] rounded-full items-center justify-center mr-2"
              style={{ backgroundColor: color }}
            >
              <Text className="text-black text-[12px] font-bold font-pretendard text-center leading-[25px]">
                {label}
              </Text>
            </View>
            <Text className="text-black text-[16px] font-pretendard min-w-[32px]">
              {value}g
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
} 