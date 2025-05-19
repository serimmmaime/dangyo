import {View, Text, TouchableOpacity} from 'react-native';
import CommonModal from '@/shared/components/common/modals/CommonModal';
import ModalButton from '@/shared/components/common/buttons/ModalButton';
import CameraIcon from '@/shared/assets/icons/camera.svg';
import AlbumIcon from '@/shared/assets/icons/album.svg';
import {launchCamera} from 'react-native-image-picker';
import {
  requestCameraPermission,
  requestGalleryPermission,
} from '@/shared/utils/permissions';
import {useNavigation} from '@react-navigation/native';
import type {CompositeNavigationProp} from '@react-navigation/native';
import type {StackNavigationProp} from '@react-navigation/stack';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import type {RegisterStackParamList} from '../pages/types';
import type {RootTabParamList} from '@/types/navigation';

interface FoodRegisterModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: 'camera' | 'album') => void;
  onImageSelected: (uri: string) => void;
}

type NavigationType = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList, '식단등록'>,
  StackNavigationProp<RegisterStackParamList>
>;

export default function FoodRegisterModal({
  visible,
  onClose,
  onSelect,
  onImageSelected,
}: FoodRegisterModalProps) {
  const navigation = useNavigation<NavigationType>();

  const handleCamera = async () => {
    console.log('[FoodRegisterModal] handleCamera 호출');
    try {
      const hasPermission = await requestCameraPermission();
      if (!hasPermission) {
        console.log('카메라 권한이 거부되었습니다.');
        return;
      }

      const result = await launchCamera({
        mediaType: 'photo',
        quality: 1,
      });

      if (result.assets && result.assets[0]?.uri) {
        onClose();
        navigation.navigate('식단등록', {
          screen: 'FoodAnalyzeLoadingPage',
          params: { imageUri: result.assets[0].uri }
        });
      }
    } catch (error) {
      console.error('Camera Error:', error);
    }
  };

  const handleGallery = async () => {
    console.log('[FoodRegisterModal] handleGallery 호출');
    try {
      const hasPermission = await requestGalleryPermission();
      if (!hasPermission) {
        console.log('갤러리 권한이 거부되었습니다.');
        return;
      }

      onClose();
      navigation.navigate('식단등록', {
        screen: 'GalleryPage'
      });
    } catch (error) {
      console.error('Gallery Error:', error);
    }
  };

  return (
    <CommonModal visible={visible} onClose={onClose}>
      <View className="w-full items-center">
        <Text className="text-lg font-pretendard font-bold text-center mb-4">
          식단 기록 방식 선택
        </Text>
        <ModalButton
          onPress={handleCamera}
          icon={<CameraIcon width={20} height={20} />}>
          사진 찍기
        </ModalButton>
        <ModalButton
          onPress={handleGallery}
          icon={<AlbumIcon width={20} height={20} />}>
          앨범에서 선택하기
        </ModalButton>
        <TouchableOpacity className="mt-4" onPress={onClose}>
          <Text className="text-gray-500 text-center">닫기</Text>
        </TouchableOpacity>
      </View>
    </CommonModal>
  );
}
