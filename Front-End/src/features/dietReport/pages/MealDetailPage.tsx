import { View, Text, Image, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { styled } from 'nativewind';
import TopBar from '@/shared/components/topBar';
import { useRoute, useNavigation } from '@react-navigation/native';
import { MealTypeTabSection } from '../components/MealTypeTabSection';
import { DateTimeSection } from '../components/DateTimeSection';
import { LineChart } from 'react-native-gifted-charts';
import { ReportStackParamList } from '@/navigation/types';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import React, { useState } from 'react';
const hamburgerImage = require('@/shared/assets/images/hamburger.jpg');

const StyledView = styled(View);

type MealDetailParams = ReportStackParamList['MealDetailPage'] & { availableTypes?: string[] };

// 혈당 정보 섹션 (실제 그래프 포함)
function BloodGlucoseSection({ meal }: { meal: MealDetailParams }) {
  const graphData = [
    { value: meal.before, label: '식전' },
    { value: 120, label: '30분' },
    { value: meal.peak, label: '1시간' },
    { value: 140, label: '2시간' },
    { value: meal.after, label: '3시간' },
  ];
  return (
    <View className="bg-gray-50 rounded-2xl px-4 pt-5 pb-2 mb-6">
      <Text className="text-[20px] font-paperlogy-semibold mb-4">혈당 정보</Text>
      <View className="flex-row justify-between items-end mb-2">
        <View className="flex-1 items-center">
          <Text className="text-xs text-gray-500 font-bold mb-1">식전</Text>
          <Text className="text-[28px] font-paperlogy-semibold text-black leading-tight">{meal.before}</Text>
          <Text className="text-xs text-gray-500 mt-0.5">mg/dL</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-xs text-red font-bold mb-1">식후 최고 수치</Text>
          <Text className="text-[28px] font-paperlogy-semibold text-red leading-tight">{meal.peak}</Text>
          <Text className="text-xs text-red mt-0.5">mg/dL</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-xs text-gray-500 font-bold mb-1">2시간 후</Text>
          <Text className="text-[28px] font-paperlogy-semibold text-black leading-tight">{meal.after}</Text>
          <Text className="text-xs text-gray-500 mt-0.5">mg/dL</Text>
        </View>
      </View>
      <View className="bg-[#181C23] rounded-xl items-center justify-center py-4 mt-4 mb-2">
        <LineChart
          data={graphData}
          width={320}
          height={180}
          isAnimated
          curved
          thickness={4}
          color="#F9B233"
          areaChart={false}
          xAxisLabelTextStyle={{fontSize: 13, color: '#fff'}}
          yAxisTextStyle={{fontSize: 13, color: '#fff'}}
          yAxisLabelWidth={32}
          yAxisOffset={50}
          noOfSections={4}
          maxValue={200}
          hideDataPoints={true}
        />
      </View>
      <View className="items-center my-2">
        <View className="bg-lightGray rounded-full px-4 py-1">
          <Text className="text-center text-[16px] font-pretendard font-bold text-black">
            식사 {meal.peakDiff}분 후 혈당이 {meal.peak - meal.before}mg/dL 올랐어요.
          </Text>
        </View>
      </View>
      <View className="items-center justify-center mt-2 mb-2 relative">
        <View className="bg-lightGray rounded-2xl w-[180px] h-[120px] items-center justify-center">
          <Image
            source={meal.date === '2025.05.22' && meal.type === '점심' ? hamburgerImage : meal.mealImage ? { uri: meal.mealImage } : undefined}
            className="w-[160px] h-[100px] rounded-2xl"
            resizeMode="cover"
          />
        </View>
      </View>
    </View>
  );
}

// 영양 정보 섹션
function NutritionInfoSection({ meal }: { meal: MealDetailParams }) {
  // meal.nutrients에서 탄, 단, 지, 당 값을 추출
  const carbs = meal.nutrients.find(n => n.label === '탄수화물')?.value ?? 0;
  const protein = meal.nutrients.find(n => n.label === '단백질')?.value ?? 0;
  const fat = meal.nutrients.find(n => n.label === '지방')?.value ?? 0;
  const sugar = meal.nutrients.find(n => n.label === '당류')?.value ?? 0;
  const total = carbs + protein + fat;
  // 비율 계산 (합이 100이 되도록)
  let percentCarbs = total ? Math.floor((carbs / total) * 100) : 0;
  let percentProtein = total ? Math.floor((protein / total) * 100) : 0;
  let percentFat = 100 - percentCarbs - percentProtein;
  const percentPills = [
    { label: '탄', value: percentCarbs, color: 'bg-carbs' },
    { label: '단', value: percentProtein, color: 'bg-protein' },
    { label: '지', value: percentFat, color: 'bg-fat' },
  ];
  // 상세 영양 정보 표: meal.nutrients에서 탄단당지 가져오고, 나머지는 하드코딩
  const detailRows = [
    { label: '탄수화물', value: `${carbs}g` },
    { label: '당류', value: `${sugar}g`, indent: true },
    { label: '단백질', value: `${protein}g` },
    { label: '지방', value: `${fat}g` },
    { label: '트랜스지방', value: '1g', indent: true },
    { label: '포화지방', value: '14g', indent: true },
    { label: '콜레스테롤', value: '89mg' },
    { label: '나트륨', value: '824mg' },
  ];
  return (
    <View className="bg-white rounded-2xl p-5 mb-6">
      <Text className="text-[20px] font-paperlogy-semibold mb-4">영양 정보</Text>
      {/* 퍼센트 pill */}
      <View className="flex-row items-center justify-center mb-2 gap-x-4">
        {percentPills.map((pill, i) => (
          <View key={pill.label} className={`flex-row items-center gap-x-1`}>
            <View className={`w-8 h-8 rounded-full items-center justify-center ${pill.color}`}>
              <Text className="text-[16px] font-pretendard font-bold text-black leading-8">{pill.label}</Text>
            </View>
            <Text className="text-[16px] font-pretendard font-bold text-black">{pill.value}%</Text>
          </View>
        ))}
      </View>
      {/* 탄/단/지 3색 프로그레스바 */}
      <View className="h-4 bg-gray-200 rounded-full overflow-hidden mb-4 mt-2 flex-row">
        <View className="h-4 rounded-l-full bg-carbs" style={{ width: `${percentPills[0].value}%` }} />
        <View className="h-4 bg-protein" style={{ width: `${percentPills[1].value}%` }} />
        <View className="h-4 rounded-r-full bg-fat" style={{ width: `${percentPills[2].value}%` }} />
      </View>
      {/* 상세 영양 정보 표 */}
      <View>
        {detailRows.map((row, i) => (
          <View key={row.label + i} className={`flex-row items-center py-1 border-b border-[#C9D7B6] ${i === detailRows.length - 1 ? 'border-b-0' : ''}`}> 
            <Text className={`flex-1 text-[17px] font-pretendard ${row.indent ? 'ml-4' : ''}`}>{row.label}</Text>
            <Text className="text-[17px] font-pretendard font-bold w-20 text-right">{row.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function MealTypeInfoSection({ meal }: { meal: MealDetailParams }) {
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(meal.menu);
  const [deleted, setDeleted] = useState(false);

  const handleEditName = (editing: boolean) => setEditingName(editing);
  const handleChangeName = (text: string) => setName(text);
  const handleDelete = () => {
    Alert.alert('삭제', '정말 삭제하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => setDeleted(true) },
    ]);
  };

  if (deleted) return null;

  return (
    <View className="bg-lightGray rounded-2xl p-5 mb-6">
      <Text className="text-[15px] font-pretendard text-black mb-2">식사 종류</Text>
      <View className="flex-row items-center mb-2">
        {editingName ? (
          <TextInput
            value={name}
            onChangeText={handleChangeName}
            className="text-[20px] font-pretendard font-bold flex-1 text-black border-b border-gray-300 mr-2"
            autoFocus
          />
        ) : (
          <Text className="text-[20px] font-pretendard font-bold flex-1 text-black">{name}</Text>
        )}
        <View className="flex-row items-center space-x-2">
          {editingName ? (
            <TouchableOpacity onPress={() => handleEditName(false)} className="p-1">
              <MaterialIcons name="check" size={20} color="black" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => handleEditName(true)} className="p-1">
              <MaterialIcons name="edit" size={20} color="black" />
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleDelete} className="p-1">
            <MaterialIcons name="close" size={20} color="black" />
          </TouchableOpacity>
        </View>
      </View>
      <View className="flex-row items-center">
        <Text className="text-[18px] font-pretendard font-bold text-black">{meal.kcal}kcal</Text>
        <Text className="mx-2 text-[18px] text-black">|</Text>
        <Text className="text-[18px] font-pretendard text-black">단위: {meal.unit}</Text>
      </View>
    </View>
  );
}

export default function MealDetailPage() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const meal = (route.params ?? {}) as MealDetailParams;

  // 예시: 기록이 있는 식사 타입 배열 (실제 데이터에 맞게 수정 필요)
  const availableTypes = meal.availableTypes || [meal.type];

  const handleTabSelect = (type: string) => {
    if (type === meal.type) return;
    // 실제로는 type별 상세 데이터를 받아와야 함. 여기선 예시로 date, time, type만 넘김
    navigation.navigate('MealDetailPage', {
      ...meal,
      type,
      availableTypes,
    });
  };

  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="자세히 보기" />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <MealTypeTabSection
          selected={meal.type}
          onSelect={handleTabSelect}
          availableTypes={availableTypes}
        />
        <DateTimeSection date={meal.date} time={meal.time} />
        <BloodGlucoseSection meal={meal} />
        <NutritionInfoSection meal={meal} />
        <MealTypeInfoSection meal={meal} />
        {/* 다른 섹션은 추후 추가 */}
      </ScrollView>
    </StyledView>
  );
} 