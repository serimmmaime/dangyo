import { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, Alert } from 'react-native';
import GalleryPage from './GalleryPage';
import { RegisterStackParamList } from './types';
import { useRoute } from '@react-navigation/native';

function RegisterMain() {
  const route = useRoute<any>();
  useEffect(() => {
    if (route.params?.selectedImage) {
      // 실제로는 setState 등으로 이미지 처리
      Alert.alert('이미지 선택됨', route.params.selectedImage);
      // 필요하다면 params 초기화
    }
  }, [route.params?.selectedImage]);

  return (
    <View>
      <Text>식단 등록</Text>
    </View>
  );
}

const Stack = createStackNavigator<RegisterStackParamList>();

export default function RegisterPage() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RegisterMain" component={RegisterMain} />
      <Stack.Screen name="GalleryPage" component={GalleryPage} />
    </Stack.Navigator>
  );
}
