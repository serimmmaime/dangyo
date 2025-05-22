import {SafeAreaView} from 'react-native-safe-area-context';
import {View, Text, Image} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);

export default function LogoutCompletedPage() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-yogurt-2">
      <StyledView className="items-center">
        <StyledText className="text-2xl font-semibold text-black mb-8">
          로그아웃이 완료되었어요!
        </StyledText>

        <StyledImage
          source={require('@/shared/assets/images/cat_ufo.png')}
          className="w-64 h-64"
          resizeMode="contain"
        />
      </StyledView>
    </SafeAreaView>
  );
}
