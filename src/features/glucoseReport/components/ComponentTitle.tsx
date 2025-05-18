import {Text, View} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface ComponentTitleProps {
  title: string;
}

export default function ComponentTitle({title}: ComponentTitleProps) {
  return (
    <StyledView className="bg-avocado-2 rounded-full px-6 py-2">
      <StyledText className="text-black text-xl font-bold tracking-tight">
        {title}
      </StyledText>
    </StyledView>
  );
}
