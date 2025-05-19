import {TouchableOpacity, Text} from 'react-native';
import {styled} from 'nativewind';

interface ButtonBasicProps {
  label: string;
  onPress: () => void;
}

const StyledButton = styled(TouchableOpacity);
const StyledText = styled(Text);

export default function ButtonBasic({label, onPress}: ButtonBasicProps) {
  return (
    <StyledButton
      className="bg-avocado w-[380px] h-[60px] rounded-[20px] items-center justify-center"
      onPress={onPress}
      activeOpacity={0.8}>
      <StyledText className="text-white text-2xl font-bold tracking-tight">
        {label}
      </StyledText>
    </StyledButton>
  );
}
