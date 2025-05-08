import React from 'react';
import { View, StyleSheet } from 'react-native';
import CommonModal from '@/shared/components/common/modals/CommonModal';
import ModalButton from '@/shared/components/common/buttons/ModalButton';

interface FoodRegisterModalProps {
  visible: boolean;
  onClose: () => void;
  onTakePhoto: () => void;
  onSelectFromAlbum: () => void;
}

export default function FoodRegisterModal({
  visible,
  onClose,
  onTakePhoto,
  onSelectFromAlbum,
}: FoodRegisterModalProps) {
  return (
    <CommonModal visible={visible} onClose={onClose}>
      <View style={styles.buttonContainer}>
        <ModalButton onPress={onTakePhoto} style={styles.button}>
          사진 촬영하기
        </ModalButton>
        <ModalButton onPress={onSelectFromAlbum} style={styles.button}>
          앨범에서 선택하기
        </ModalButton>
      </View>
    </CommonModal>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    gap: 12,
  },
  button: {
    width: '100%',
  },
});