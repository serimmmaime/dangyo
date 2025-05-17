import {Text, Pressable} from 'react-native';
import {styled} from 'nativewind';

const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

interface ConfirmationProps {
  onPress: () => void;
}

export default function Confirmation({onPress}: ConfirmationProps) {
  return (
    <StyledPressable
      className="w-[300px] h-[60px] bg-[#7AA78C] rounded-full items-center justify-center"
      onPress={onPress}>
      <StyledText className="text-white text-xl font-semibold">
        등록하기
      </StyledText>
    </StyledPressable>
  );
}
