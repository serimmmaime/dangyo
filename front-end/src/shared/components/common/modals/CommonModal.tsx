import React from 'react';
import { Modal, View, TouchableOpacity } from 'react-native';

interface CommonModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function CommonModal({ visible, onClose, children }: CommonModalProps) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity
        className="flex-1 justify-end"
        activeOpacity={1}
        onPress={onClose}
      >
        <View className="w-full bg-white rounded-2xl p-6 items-center mb-12">
          {/* 상단 가운데 가로줄 */}
          <View className="w-20 h-1 bg-[#9DB38E] rounded-full mb-4 self-center" />
          {children}
        </View>
      </TouchableOpacity>
    </Modal>
  );
} 