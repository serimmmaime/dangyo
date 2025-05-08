import React from 'react';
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

const TAB_ITEMS = [
    { name: 'Home', icon: Home, selected: HomeSelected },
    { name: 'Report', icon: Report, selected: ReportSelected },
    { name: 'Register', icon: Register, selected: RegisterSelected, rotate: true },
    { name: 'Challenge', icon: Challenge, selected: ChallengeSelected },
    { name: 'My', icon: My, selected: MySelected },
];

interface BottomBarProps {
    state: any;
    navigation: any;
}

export default function BottomBar({ state, navigation }: BottomBarProps) {
    return (
      <View className="flex-row bg-white border-t border-gray-200 h-[65px] px-[31px]">
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const { name } = route;
          const { icon: Icon, selected: SelectedIcon, rotate } = TAB_ITEMS[index];
  
          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(name);
            }
          };
  
          const IconComponent = isFocused ? SelectedIcon : Icon;
          const iconStyle = isFocused && rotate
            ? { transform: [{ rotate: "45deg" }] }
            : undefined;
  
          return (
            <TouchableOpacity
              key={name}
              onPress={onPress}
              className="flex-1 items-center justify-center"
            >
              <View style={iconStyle}>
                <IconComponent width={24} height={24} />
              </View>
              <Text
                className={`text-xs mt-1 font-paperlogy-semibold ${isFocused ? "text-[#9DB38E]" : "text-gray-500"}`}
              >
                {name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }