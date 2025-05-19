import React from 'react';
import {View, Text, Pressable} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styled} from 'nativewind';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface TopBarProps {
  title: string;
}

const TopBar = ({title}: TopBarProps) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} className="bg-white">
      <StyledView className="w-full h-[54px] flex-row items-center justify-between px-4 bg-white border-b border-gray-4">
        <StyledPressable onPress={() => navigation.goBack()} className="w-10">
          <MaterialIcons name="arrow-back-ios-new" size={24} color="black" />
        </StyledPressable>

        <StyledText className="text-xl font-bold text-black text-center flex-1">
          {title}
        </StyledText>

        <View className="w-10" />
      </StyledView>
    </SafeAreaView>
  );
};

export default TopBar;
