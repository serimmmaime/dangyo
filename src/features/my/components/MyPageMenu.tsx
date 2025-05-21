import {Text, Image, ImageSourcePropType, TouchableOpacity} from 'react-native';
import {styled} from 'nativewind';

const StyledTouchable = styled(TouchableOpacity);
const StyledText = styled(Text);
const StyledImage = styled(Image);

interface MyPageMenuProps {
  icon: ImageSourcePropType;
  label: string;
  onPress: () => void;
}

export default function MyPageMenu({icon, label, onPress}: MyPageMenuProps) {
  return (
    <StyledTouchable
      onPress={onPress}
      activeOpacity={0.8}
      className="flex-row items-center bg-white px-6 py-6 mx-4 my-2 rounded-[20px]">
      <StyledImage
        source={icon}
        className="w-[50px] h-[50px] mr-6"
        resizeMode="contain"
      />
      <StyledText className="text-[20px] text-gray-800 font-medium">
        {label}
      </StyledText>
    </StyledTouchable>
  );
}
