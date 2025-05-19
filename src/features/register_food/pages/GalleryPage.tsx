import { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import { CameraRoll, PhotoIdentifier } from '@react-native-camera-roll/camera-roll';
import { StackScreenProps } from '@react-navigation/stack';
import { RegisterStackParamList } from './types';
import type { RootTabParamList } from '@/types/navigation';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import TopBar from '@/shared/components/topBar';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const MAX_SELECTION = 5;

console.log('CameraRoll 모듈:', CameraRoll);
console.log('CameraRoll.getPhotos:', CameraRoll?.getPhotos);

type GalleryPageProps = CompositeNavigationProp<
  StackScreenProps<RegisterStackParamList, 'GalleryPage'>['navigation'],
  BottomTabNavigationProp<RootTabParamList, '식단등록'>
>;

export default function GalleryPage({ navigation }: { navigation: GalleryPageProps }) {
  const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    CameraRoll.getPhotos({ first: 50, assetType: 'Photos' })
      .then(r => {
        setPhotos(r.edges);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleSelect = (uri: string) => {
    setSelected(prev => {
      if (prev.includes(uri)) {
        return prev.filter(u => u !== uri);
      } else if (prev.length < MAX_SELECTION) {
        return [...prev, uri];
      } else {
        return prev;
      }
    });
  };

  const handleRegister = () => {
    // 등록하러 가기 버튼 클릭 시 동작 (예: 선택된 사진들 전달)
    if (selected.length > 0) {
      navigation.replace('RegisterMain', { selectedImage: selected });
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (photos.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>사진이 없습니다.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <TopBar title="앨범에서 선택하기" />
      <View className="flex-1 items-center bg-[#F5F5F5] pt-2">
        <Text className="text-xl font-bold text-center mt-2 mb-2">({selected.length}/{MAX_SELECTION})</Text>
        <FlatList
          data={photos}
          numColumns={3}
          keyExtractor={item => item.node.image.uri}
          renderItem={({ item }) => {
            const uri = item.node.image.uri;
            const isSelected = selected.includes(uri);
            return (
              <TouchableOpacity
                onPress={() => toggleSelect(uri)}
                className={`m-1 rounded-lg overflow-hidden border-2 ${isSelected ? 'border-[#9DB38E]' : 'border-transparent'}`}
                activeOpacity={0.8}
              >
                <Image
                  source={{ uri }}
                  style={{ width: 100, height: 100, borderRadius: 8 }}
                />
                {isSelected && (
                  <View className="absolute top-2 right-2 w-6 h-6 bg-[#9DB38E] rounded-full items-center justify-center">
                    <MaterialIcons name="check-circle" size={22} color="white" />
                  </View>
                )}
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      </View>
      <View className="absolute bottom-0 left-0 w-full bg-white pb-6 pt-4 px-4 border-t border-[#E5E5E5] items-center">
        <TouchableOpacity
          className={`w-full rounded-xl py-4 ${selected.length === 0 ? 'bg-gray-300' : 'bg-[#9DB38E]'}`}
          disabled={selected.length === 0}
          onPress={handleRegister}
        >
          <Text className="text-white text-lg font-bold text-center">등록하러 가기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 