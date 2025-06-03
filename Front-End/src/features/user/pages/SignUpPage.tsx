import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styled} from 'nativewind';
import {useCallback, useEffect} from 'react';
import {KakaoOAuthToken, login} from '@react-native-seoul/kakao-login';
import {useNavigation} from '@react-navigation/native';
import type {StackNavigationProp} from '@react-navigation/stack';

type RootStackParamList = {
  SignUp: undefined;
  MainApp: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchable = styled(TouchableOpacity);

export default function SignUpPage() {
  const navigation = useNavigation<NavigationProp>();
  const signInWithKakao = useCallback(async (): Promise<void> => {
    try {
      const token: KakaoOAuthToken = await login();
      console.log('✅ Kakao AccessToken:', token.accessToken);

      // TODO: 서버에 token.accessToken 전달하여 회원가입 처리
      const response = await fetch(
        'http://<서버주소>:<포트>/api/v1/authuser/login/kakao',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({kakaoAccessToken: token.accessToken}),
        },
      );

      if (!response.ok) {
        throw new Error('서버 로그인 실패');
      }

      const {token: jwt, user} = await response.json();
      console.log('✅ JWT:', jwt);

      // ✅ 메인 앱(MainApp, Router)으로 이동
      navigation.reset({
        index: 0,
        routes: [{name: 'MainApp'}],
      });
    } catch (error) {
      console.error('❌ Kakao Login Error:', error);
      Alert.alert('로그인 실패', '카카오 로그인 중 오류가 발생했습니다.');
    }
  }, [navigation]);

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
          onPress={signInWithKakao}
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
