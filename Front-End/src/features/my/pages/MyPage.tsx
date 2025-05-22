import {ScrollView, View, Text, Pressable} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '@/shared/components/topBar';
import Profile from '../components/Profile';
import MyPageMenu from '../components/MyPageMenu';

import mypage_glucosemeter from '@/shared/assets/icons/mypage_glucosemeter.png';
import mypage_spike from '@/shared/assets/icons/mypage_spike.png';
import mypage_goal from '@/shared/assets/icons/mypage_goal.png';
import mypage_list from '@/shared/assets/icons/mypage_list.png';
import {useNavigation} from '@react-navigation/native';
import type {StackNavigationProp} from '@react-navigation/stack';
import type {MyPageStackParamList} from '@/shared/types/NavigatorParamList';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

export default function MyPage() {
  const navigation = useNavigation<StackNavigationProp<MyPageStackParamList>>();

  return (
    <StyledView className="flex-1 bg-backgroundGray">
      <TopBar title="마이페이지" />
      <ScrollView className="flex-1">
        <Profile />

        <MyPageMenu
          icon={mypage_glucosemeter}
          label="기기 연결"
          onPress={() => {}}
        />
        <MyPageMenu
          icon={mypage_spike}
          label="혈당 스파이크"
          onPress={() => {}}
        />

        <MyPageMenu
          icon={mypage_goal}
          label="목표 설정"
          onPress={() => navigation.navigate('GoalPage')}
        />

        <MyPageMenu icon={mypage_list} label="리포트 목록" onPress={() => {}} />

        <StyledView className="flex-row justify-center items-center pt-6 pb-10">
          <StyledPressable onPress={() => console.log('고객센터')}>
            <StyledText className="text-gray-500 text-[14px] font-medium">
              고객센터
            </StyledText>
          </StyledPressable>

          <StyledText className="mx-2 text-gray-400">|</StyledText>

          <StyledPressable onPress={() => console.log('로그아웃')}>
            <StyledText className="text-gray-500 text-[14px] font-medium">
              로그아웃
            </StyledText>
          </StyledPressable>
        </StyledView>
      </ScrollView>
    </StyledView>
  );
}
