import {View, Text} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '../../../shared/components/topBar';
import ReportTap from '../components/ReportTap';
import ConnectedDeviceInfo from '../components/ConnectedDeviceInfo';
import GlucoseLevel from '../components/GlucoseLevel';

const StyledView = styled(View);
const StyledText = styled(Text);

const TestPage = () => {
  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="리포트" />
      <ReportTap />
      <ConnectedDeviceInfo />
      <GlucoseLevel value={110} trend="up" />
      <GlucoseLevel value={100} trend="flat" />
      <GlucoseLevel value={90} trend="down" />
      <StyledView className="flex-1 items-center justify-center">
        <StyledText className="text-lg text-neutral-dark200">
          여기는 테스트 페이지입니다.
        </StyledText>
      </StyledView>
    </StyledView>
  );
};

export default TestPage;
