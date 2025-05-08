import {View, Text, Pressable} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface TopBarProps {
  title: string;
}

const TopBar = ({title}: TopBarProps) => {
  const navigation = useNavigation();

  return (
    <StyledView className="w-full h-[60px] flex-row items-center justify-between px-4 bg-white border-b border-neutral-light200">
      <StyledPressable onPress={() => navigation.goBack()} className="w-10">
        <MaterialIcons name="arrow-back-ios-new" size={26} color="black" />
      </StyledPressable>

      <StyledText className="text-xl font-bold text-black text-center flex-1 -ml-10">
        {title}
      </StyledText>

      <View className="w-10" />
    </StyledView>
  );
};

export default TopBar;
