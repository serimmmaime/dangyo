import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';

import Home from '@/shared/assets/icons/home.svg';
import HomeSelected from '@/shared/assets/icons/home_selected.svg';
import Report from "@/shared/assets/icons/report.svg";
import ReportSelected from "@/shared/assets/icons/report_selected.svg";
import Register from "@/shared/assets/icons/register.svg";
import RegisterSelected from "@/shared/assets/icons/register_selected.svg";
import Challenge from "@/shared/assets/icons/challenge.svg";
import ChallengeSelected from "@/shared/assets/icons/challenge_selected.svg";
import My from "@/shared/assets/icons/my.svg";
import MySelected from "@/shared/assets/icons/my_selected.svg";
import FoodRegisterModal from '@/features/register_food/components/FoodRegisterModal';

export const TAB_NAMES = {
  HOME: '홈',
  REPORT: '리포트',
  REGISTER: '식단등록',
  CHALLENGE: '챌린지',
  MY: '마이',
} as const;

const TAB_ITEMS = [
    { name: TAB_NAMES.HOME, icon: Home, selected: HomeSelected },
    { name: TAB_NAMES.REPORT, icon: Report, selected: ReportSelected },
    { name: TAB_NAMES.REGISTER, icon: Register, selected: RegisterSelected, rotate: true },
    { name: TAB_NAMES.CHALLENGE, icon: Challenge, selected: ChallengeSelected },
    { name: TAB_NAMES.MY, icon: My, selected: MySelected },
];

interface BottomBarProps {
    state: any;
    navigation: any;
}

export default function BottomBar({ state, navigation }: BottomBarProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const onTabPress = (name: string, route: any, isFocused: boolean) => {
    if (name === TAB_NAMES.REGISTER) {
      setModalVisible(true);
      return;
    }

    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(name);
    }
  };

  return (
    <>
      <View className="flex-row bg-white border-t border-gray-200 h-[65px] px-[31px]">
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const { name } = route;
          const { icon: Icon, selected: SelectedIcon, rotate } = TAB_ITEMS[index];

          const isRegisterTab = name === TAB_NAMES.REGISTER;
          const showSelected = isRegisterTab ? modalVisible : isFocused;
          const IconComponent = showSelected ? SelectedIcon : Icon;
          const iconStyle = rotate && showSelected ? { transform: [{ rotate: '45deg' }] } : undefined;

          return (
            <TouchableOpacity
              key={name}
              onPress={() => onTabPress(name, route, isFocused)}
              className="flex-1 items-center justify-center"
              activeOpacity={0.7}
            >
              <View style={iconStyle}>
                <IconComponent width={24} height={24} />
              </View>
              <Text className={`text-xs mt-1 font-paperlogy-semibold ${showSelected ? 'text-[#9DB38E]' : 'text-gray-500'}`}>
                {name === TAB_NAMES.REGISTER ? '식단등록' : name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FoodRegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={(type: string) => {
          setModalVisible(false);
          navigation.navigate('식단등록', { screen: 'RegisterMain', params: { type } });
        }}
        onImageSelected={(uri: string) => {
          setSelectedImage(uri);
          setModalVisible(false);
          // 필요하다면 navigation.navigate('식단등록', { selectedImage: uri }) 등 추가 동작
        }}
      />
    </>
  );
}