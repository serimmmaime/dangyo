import {View, ScrollView} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '@/shared/components/topBar';
import Profile from '../components/Profile';
import MyPageMenu from '../components/MyPageMenu';
import mypage_glucosemeter from '@/shared/assets/icons/mypage_glucosemeter.png';

const StyledView = styled(View);

export default function MyPage() {
  return (
    <StyledView className="flex-1 bg-backgroundGray">
      <TopBar title="마이페이지" />
      <Profile />
      <MyPageMenu icon={mypage_glucosemeter} label="기기 연결" />
    </StyledView>
  );
}
