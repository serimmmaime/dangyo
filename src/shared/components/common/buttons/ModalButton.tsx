import React from 'react';
import { TouchableOpacity, Text, View, ViewStyle, TouchableOpacityProps, StyleProp } from 'react-native';

interface ModalButtonProps extends TouchableOpacityProps {
  onPress: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function ModalButton({ onPress, children, icon, style, ...rest }: ModalButtonProps) {
  return (
    <TouchableOpacity
      className="w-[320px] self-center bg-[#9DB38E] rounded-xl py-3 mb-2 flex-row items-center justify-center"
      onPress={onPress}
      activeOpacity={0.8}
      style={style}
    >
      {icon && <View className="mr-2">{icon}</View>}
      <Text className="text-black font-paperlogy-semibold">{children}</Text>
    </TouchableOpacity>
  );
} 