import {View, Text, Image, ImageSourcePropType} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);

interface MyPageMenuProps {
  icon: ImageSourcePropType;
  label: string;
}

export default function MyPageMenu({icon, label}: MyPageMenuProps) {
  return (
    <StyledView className="flex-row items-center justify-center bg-white px-4 py-5 rounded-[20px]">
      <StyledImage
        source={icon}
        className="w-[60px] h-[60px] mr-4"
        resizeMode="contain"
      />
      <StyledText className="text-[24px] text-gray-800 font-medium">
        {label}
      </StyledText>
    </StyledView>
  );
}
