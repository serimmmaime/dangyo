import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Alert, FlatList, Dimensions, TextInput, ActivityIndicator, Platform, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RegisterStackParamList } from './types';
import TopBar from '@/shared/components/topBar';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Picker } from '@react-native-picker/picker';
import { useMealStore } from '@/shared/stores/mealStore';

const { width } = Dimensions.get('window');
const MEAL_TYPES = ['아침', '점심', '저녁', '간식'];

function getMealTypeByHour(hour: number) {
  if (hour >= 6 && hour < 11) return '아침';
  if (hour >= 11 && hour < 15) return '점심';
  if (hour >= 17 && hour < 21) return '저녁';
  return '간식';
}

export default function FoodAnalyzeResultPage() {
  const route = useRoute<any>();
  const navigation = useNavigation<StackNavigationProp<RegisterStackParamList>>();
  const imageUris: string[] = Array.isArray(route.params?.imageUri)
    ? route.params.imageUri
    : [route.params?.imageUri];
  const { result } = route.params || {};
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<FlatList>(null);
  const fromTab = route.params?.fromTab;

  const defaultMealType = '점심';
  const [mealType, setMealType] = useState(defaultMealType);

  const [foods, setFoods] = useState<{
    id: number;
    uri: string;
    name: string;
    kcal: number;
    unit: string;
    amountIndex: number;
    baseKcal: number;
    baseAmount: number;
    editingName: boolean;
    loading: boolean;
    kcalResult: number | null;
    showResult: boolean;
    appliedAmountIndex: number;
    appliedUnit: string;
  }[]>([
    {
      id: 1,
      uri: imageUris[0],
      name: result?.name || '음식',
      kcal: result?.kcal || 0,
      unit: '개',
      amountIndex: 9,
      baseKcal: result?.kcal || 0,
      baseAmount: 1,
      editingName: false,
      loading: false,
      kcalResult: null,
      showResult: false,
      appliedAmountIndex: 9,
      appliedUnit: '개',
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [kcal, setKcal] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    setFoods(
      imageUris.map((uri, idx) => ({
        id: idx + 1,
        uri,
        name: result?.name || '음식',
        kcal: result?.kcal || 0,
        unit: '개',
        amountIndex: 9,
        baseKcal: result?.kcal || 0,
        baseAmount: 1,
        editingName: false,
        loading: false,
        kcalResult: null,
        showResult: false,
        appliedAmountIndex: 9,
        appliedUnit: '개',
      }))
    );
  }, [imageUris]);

  useEffect(() => {
    // 햄버거 하드코딩 값 (점심)
    useMealStore.getState().setLunch(550);
    useMealStore.getState().setCurrentCarbs(27);
    useMealStore.getState().setCurrentProtein(28);
    useMealStore.getState().setCurrentFat(37);
    useMealStore.getState().setCurrentSugar(5);
  }, []);

  const handleDelete = (id: number) => {
    if (foods.length === 1) {
      Alert.alert('안내', '음식을 최소 한 개는 기록해주세요.');
      return;
    }
    Alert.alert('삭제', '정말 삭제하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => {
        setFoods(prev => prev.filter(food => food.id !== id));
      }},
    ]);
  };

  const handleEditName = (id: number, editing: boolean) => {
    setFoods(prev => prev.map(food => food.id === id ? { ...food, editingName: editing } : food));
  };

  const handleChangeName = (id: number, name: string) => {
    setFoods(prev => prev.map(food => food.id === id ? { ...food, name } : food));
  };

  const calcKcal = (food: typeof foods[0], amountOptions: string[]) => {
    const amount = parseFloat(amountOptions[food.amountIndex]);
    if (food.unit === 'g') {
      return ((food.baseKcal * (amount / 100))).toFixed(1);
    } else {
      return (food.baseKcal * amount / food.baseAmount).toFixed(1);
    }
  };

  const handleComplete = async () => {
    // 햄버거 하드코딩 값 (점심)
    useMealStore.getState().setLunch(550);
    useMealStore.getState().setCurrentCarbs(27);
    useMealStore.getState().setCurrentProtein(28);
    useMealStore.getState().setCurrentFat(37);
    useMealStore.getState().setCurrentSugar(5);
    try {
      const currentUri = imageUris[currentIndex];
      if (currentUri && currentUri.startsWith('file://')) {
        await CameraRoll.save(currentUri, { type: 'photo' });
      }
      navigation.navigate('RecordCompletePage');
    } catch (e) {
      Alert.alert('저장 실패', '사진을 갤러리에 저장하지 못했습니다.');
    }
  };

  const unitOptions = ['개', 'g'];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleFetchKcal = (foodId: number) => {
    setFoods(prev => prev.map(f =>
      f.id === foodId
        ? { ...f, loading: true }
        : f
    ));
    setTimeout(() => {
      setFoods(prev => prev.map(f =>
        f.id === foodId
          ? {
              ...f,
              kcalResult: 500,
              loading: false,
              showResult: true,
              appliedAmountIndex: f.amountIndex,
              appliedUnit: f.unit,
            }
          : f
      ));
    }, 2000);
  };

  // 모든 카드가 적용 완료(showResult) 상태인지 확인
  const allApplied = foods.every(food => food.showResult);

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <TopBar title="기록하기" />
      <View className="flex-row items-center justify-between px-6 py-3 bg-white">
        <Text className="text-lg font-paperlogy-semibold">{mealType}</Text>
        <View className="flex-row space-x-2">
          {MEAL_TYPES.map(type => (
            <TouchableOpacity
              key={type}
              className={`px-3 py-1 rounded-full border ${mealType === type ? 'bg-[#9DB38E] border-[#9DB38E]' : 'border-gray-300'}`}
              onPress={() => setMealType(type)}
            >
              <Text className={`text-sm ${mealType === type ? 'text-white' : 'text-black'}`}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={{ maxHeight: 260, backgroundColor: 'white' }}
        >
          {foods.map(food => (
            <Image
              key={food.id}
              source={{ uri: food.uri }}
              style={{ width, height: 240, borderRadius: 12, marginBottom: 8 }}
              className="bg-gray-200"
            />
          ))}
        </ScrollView>
        {foods.map(food => {
          const amountOptions =
            food.unit === 'g'
              ? Array.from({ length: 100 }, (_, i) => ((i + 1) * 10).toFixed(1))
              : Array.from({ length: 100 }, (_, i) => ((i + 1) * 0.1).toFixed(1));
          const handleUnitChange = (val: string) => {
            const currentAmount = parseFloat(amountOptions[food.amountIndex]);
            let newAmount = currentAmount;
            let newOptions: string[] = [];
            if (val === 'g') {
              newAmount = currentAmount * 100;
              newOptions = Array.from({ length: 100 }, (_, i) => ((i + 1) * 10).toFixed(1));
            } else {
              newAmount = currentAmount / 100;
              newOptions = Array.from({ length: 100 }, (_, i) => ((i + 1) * 0.1).toFixed(1));
            }
            const newIndex = newOptions.findIndex(v => parseFloat(v) === newAmount);
            setFoods(prev => prev.map(f => f.id === food.id ? { ...f, unit: val, amountIndex: newIndex !== -1 ? newIndex : 0 } : f));
          };
          const amount = parseFloat(amountOptions[food.amountIndex]);
          return (
            <View key={food.id} style={{ minWidth: 320, padding: 20 }} className="w-full bg-white rounded-2xl mt-2 border border-[#E5E5E5]">
              <View className="items-center mb-2">
                <Image source={{ uri: food.uri }} style={{ width: 80, height: 80, borderRadius: 8 }} className="bg-gray-200" />
              </View>
              <View className="flex-row items-center justify-between mb-2">
                {food.editingName ? (
                  <TextInput
                    value={food.name}
                    onChangeText={name => handleChangeName(food.id, name)}
                    className="flex-1 border-b border-gray-300 text-lg font-bold mr-2 font-pretendard"
                    autoFocus
                  />
                ) : (
                  <Text className="text-lg font-bold flex-1 font-pretendard">{food.name}</Text>
                )}
                <View className="flex-row space-x-2">
                  {food.editingName ? (
                    <TouchableOpacity onPress={() => handleEditName(food.id, false)} className="p-1">
                      <MaterialIcons name="check" size={22} color="black" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => handleEditName(food.id, true)} className="p-1">
                      <MaterialIcons name="edit" size={20} color="black" />
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity onPress={() => handleDelete(food.id)} className="p-1">
                    <MaterialIcons name="close" size={20} color="black" />
                  </TouchableOpacity>
                </View>
              </View>
              <Text className="text-base text-[#888] mb-2 font-pretendard">
                {food.showResult && (
                  <>
                    {amountOptions[food.appliedAmountIndex]}{food.appliedUnit}
                    {' | 550kcal'}
                  </>
                )}
              </Text>
              {food.loading && (
                <Text className="text-center text-[#9DB38E] font-bold">정보를 받아오는 중입니다</Text>
              )}
              <View className="flex-row items-center mb-2 justify-center gap-4">
                <View style={{ width: 140, minWidth: 140, flexShrink: 0, alignItems: 'center' }}>
                  <Picker
                    selectedValue={food.amountIndex.toString()}
                    onValueChange={idxStr => setFoods(prev => prev.map(f => f.id === food.id ? { ...f, amountIndex: parseInt(idxStr) } : f))}
                    style={{ width: 140, color: '#222', fontSize: 18 }}
                    itemStyle={{ fontSize: 18, textAlign: 'center', minWidth: 140 }}
                    mode="dropdown"
                  >
                    {amountOptions.map((val, idx) => (
                      <Picker.Item key={val} label={val} value={idx.toString()} />
                    ))}
                  </Picker>
                </View>
                <View style={{ width: 140, minWidth: 140, flexShrink: 0, alignItems: 'center', flexDirection: 'row' }}>
                  <Picker
                    selectedValue={food.unit}
                    onValueChange={handleUnitChange}
                    style={{ width: 100, color: '#222', fontSize: 18 }}
                    itemStyle={{ fontSize: 18, textAlign: 'center', minWidth: 100 }}
                    mode="dropdown"
                  >
                    {unitOptions.map(val => (
                      <Picker.Item key={val} label={val} value={val} />
                    ))}
                  </Picker>
                  <TouchableOpacity
                    className="ml-2 bg-[#9DB38E] rounded-xl py-2 px-4"
                    onPress={() => handleFetchKcal(food.id)}
                    disabled={food.loading}
                  >
                    <Text className="text-white font-bold">적용</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View className="absolute bottom-0 left-0 w-full bg-white pb-6 pt-4 px-4 border-t border-[#E5E5E5] items-center">
        <TouchableOpacity
          className="bg-[#9DB38E] rounded-xl py-3 px-8 w-full"
          onPress={handleComplete}
          disabled={!allApplied}
          style={{ opacity: allApplied ? 1 : 0.5 }}
        >
          <Text className="text-white font-bold text-lg text-center">기록하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
