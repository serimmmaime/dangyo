import React from 'react';
import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styled} from 'nativewind';
// import {useNavigation} from '@react-navigation/native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchable = styled(TouchableOpacity);

export default function SignUpPage() {
  //   const navigation = useNavigation();

  const handleKakaoLogin = () => {
    Alert.alert('카카오 로그인 버튼 클릭됨', 'OAuth 연동 예정');
    // 추후 Kakao OAuth API 연동
  };

  return (
    <SafeAreaView className="flex-1 items-center justify-between bg-yogurt-2">
      <StyledText className="text-3xl font-semibold text-black mt-24">
        당요 회원가입
      </StyledText>

      <StyledImage
        source={require('@/shared/assets/images/cat_ufo.png')}
        className="w-64 h-64"
        resizeMode="contain"
      />

      <StyledView className="w-full items-center mb-16">
        <StyledText className="text-base text-black mb-4">
          카카오톡으로 간단하게 시작하기
        </StyledText>
        <StyledTouchable
          onPress={handleKakaoLogin}
          className="w-[90%] h-14 rounded-xl overflow-hidden">
          <StyledImage
            source={require('@/shared/assets/images/kakao_login.png')}
            className="w-full h-full"
            resizeMode="contain"
          />
        </StyledTouchable>
      </StyledView>
    </SafeAreaView>
  );
}
