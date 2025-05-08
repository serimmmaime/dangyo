import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import CommonModal from '@/shared/components/common/modals/CommonModal';
import ModalButton from '@/shared/components/common/buttons/ModalButton';
import CameraIcon from '@/shared/assets/icons/camera.svg';
import AlbumIcon from '@/shared/assets/icons/album.svg';

interface FoodRegisterModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: 'camera' | 'album') => void;
}

export default function FoodRegisterModal({ visible, onClose, onSelect }: FoodRegisterModalProps) {
  return (
    <CommonModal visible={visible} onClose={onClose}>
      <View className="w-full items-center">
        <Text className="text-lg font-paperlogy-semibold text-center mb-4">식단 기록 방식 선택</Text>
        <ModalButton onPress={() => onSelect('camera')} icon={<CameraIcon width={20} height={20} />}>
          사진 찍기
        </ModalButton>
        <ModalButton onPress={() => onSelect('album')} icon={<AlbumIcon width={20} height={20} />}>
          앨범에서 선택하기
        </ModalButton>
        <TouchableOpacity className="mt-4" onPress={onClose}>
          <Text className="text-gray-500 text-center">닫기</Text>
        </TouchableOpacity>
      </View>
    </CommonModal>
  );
} 