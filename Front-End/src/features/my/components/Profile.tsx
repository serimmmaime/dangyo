import {View, Text, Image} from 'react-native';
import {styled} from 'nativewind';
import GreenButton from './GreenButton';

const StyledView = styled(View);
const StyledText = styled(Text);

export default function Profile() {
  return (
    <StyledView className="flex-row justify-between items-center px-4 py-6 bg-white">
      <StyledView className="flex-row items-center">
        <StyledView className="w-28 h-28 rounded-full border-4 border-gray-6 items-center justify-center mr-4 overflow-hidden">
          <Image
            source={require('@/shared/assets/images/cat_fairy.png')}
            className="w-32 h-32"
            resizeMode="cover"
          />
        </StyledView>

        <StyledView className="h-28 justify-center">
          <StyledText className="text-2xl font-bold text-neutral-black">
            픽스
          </StyledText>
          <StyledText className="text-xl text-neutral-dark100">
            여 / 만 25세
          </StyledText>
        </StyledView>
      </StyledView>

      <GreenButton label="내 정보 수정" onPress={() => {}} />
    </StyledView>
  );
}
