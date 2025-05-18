import { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import { CameraRoll, PhotoIdentifier } from '@react-native-camera-roll/camera-roll';
import { StackScreenProps } from '@react-navigation/stack';
import { RegisterStackParamList } from './types';
import type { RootTabParamList } from '@/types/navigation';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

console.log('CameraRoll 모듈:', CameraRoll);
console.log('CameraRoll.getPhotos:', CameraRoll?.getPhotos);

type GalleryPageProps = CompositeNavigationProp<
  StackScreenProps<RegisterStackParamList, 'GalleryPage'>['navigation'],
  BottomTabNavigationProp<RootTabParamList, '식단등록'>
>;

export default function GalleryPage({ navigation }: { navigation: GalleryPageProps }) {
  const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CameraRoll.getPhotos({ first: 50, assetType: 'Photos' })
      .then(r => {
        setPhotos(r.edges);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSelect = (uri: string) => {
    navigation.replace('RegisterMain', { selectedImage: uri });
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (photos.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>사진이 없습니다.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 4 }}>
      <FlatList
        data={photos}
        numColumns={3}
        keyExtractor={item => item.node.image.uri}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleSelect(item.node.image.uri)}>
            <Image
              source={{ uri: item.node.image.uri }}
              style={{ width: 120, height: 120, margin: 2, borderRadius: 8 }}
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
} 