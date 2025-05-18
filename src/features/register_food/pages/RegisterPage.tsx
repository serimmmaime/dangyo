import { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text } from 'react-native';
import GalleryPage from './GalleryPage';
import { RegisterStackParamList } from './types';
import { useRoute, useNavigation } from '@react-navigation/native';
import FoodAnalyzeLoadingPage from './FoodAnalyzeLoadingPage';
import FoodAnalyzeResultPage from './FoodAnalyzeResultPage';
import FoodRegisterModal from '../components/FoodRegisterModal';
import type { StackNavigationProp } from '@react-navigation/stack';
import RecordCompletePage from './RecordCompletePage';

function RegisterMain() {
  const [modalVisible, setModalVisible] = useState(true);
  const route = useRoute<any>();
  const navigation = useNavigation<StackNavigationProp<RegisterStackParamList>>();

  useEffect(() => {
    console.log('[RegisterMain/useEffect] route.params:', route.params);
    if (route.params?.selectedImage) {
      setModalVisible(false);
      console.log('[RegisterMain/useEffect] 이동: FoodAnalyzeLoadingPage', route.params.selectedImage);
      navigation.navigate('FoodAnalyzeLoadingPage', { imageUri: route.params.selectedImage });
      navigation.setParams({ selectedImage: undefined });
    }
  }, [route.params, navigation]);

  const handleImageSelected = (uri: string) => {
    setModalVisible(false);
    navigation.navigate('FoodAnalyzeLoadingPage', { imageUri: uri });
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 20 }}>RegisterMain 렌더링됨</Text>
      <Text>route.params: {JSON.stringify(route.params)}</Text>
      <FoodRegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={() => {}}
        onImageSelected={handleImageSelected}
      />
    </View>
  );
}

const Stack = createStackNavigator<RegisterStackParamList>();

export default function RegisterPage() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="RegisterMain">
      <Stack.Screen name="RegisterMain" component={RegisterMain} />
      <Stack.Screen name="GalleryPage" component={GalleryPage} />
      <Stack.Screen name="FoodAnalyzeLoadingPage" component={FoodAnalyzeLoadingPage} />
      <Stack.Screen name="FoodAnalyzeResultPage" component={FoodAnalyzeResultPage} />
      <Stack.Screen name="RecordCompletePage" component={RecordCompletePage} />
    </Stack.Navigator>
  );
}
