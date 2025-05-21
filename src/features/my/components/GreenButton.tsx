import {Pressable, Text} from 'react-native';
import {styled} from 'nativewind';

const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

interface GreenButtonProps {
  label: string;
  onPress: () => void;
}

export default function GreenButton({label, onPress}: GreenButtonProps) {
  return (
    <StyledPressable
      onPress={onPress}
      className="bg-avocadoLight px-4 py-1 rounded-[10px]">
      <StyledText className="text-lg font-semibold text-neutral-dark200">
        {label}
      </StyledText>
    </StyledPressable>
  );
}
