import React from 'react';
import {View, Text, Pressable} from 'react-native';
import NotificationIcon from '@/shared/assets/icons/notification.svg';

export default function TitleTopBar() {
  return (
    <View className="w-full h-[54px] flex-row items-center justify-between bg-white border-b border-[#E5E5E5] pl-[14px] pr-[12px]">
      <Text className="text-[20px] font-paperlogy-semibold text-[#111]">
        DANGYO
      </Text>
      <Pressable
        onPress={() => {
          /* 알림 이동 등 */
        }}>
        <NotificationIcon width={24} height={24} />
      </Pressable>
    </View>
  );
}
