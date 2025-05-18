import {View, Text} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface SubheadingProps {
  title: string;
}

export default function Subheading({title}: SubheadingProps) {
  return (
    <StyledView className="w-full px-4 mt-4">
      <StyledText className="text-xl font-bold text-black">{title}</StyledText>
      <StyledView className="mt-2 h-px bg-neutral-300" />
    </StyledView>
  );
}
