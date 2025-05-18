import {View, Text} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '../../../shared/components/topBar';
import Subheading from '../components/Subheading';
import TimeInRange from '../components/TimeInRange';
import ButtonBasic from '@/shared/components/common/buttons/ButtonBasic';

const StyledView = styled(View);
const StyledText = styled(Text);

const TestPage = () => {
  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="리포트" />
      <View>
        <Subheading title="범위 내 시간" />
        <TimeInRange />
      </View>
      <ButtonBasic label="다운로드" onPress={() => console.log('clicked')} />
    </StyledView>
  );
};

export default TestPage;
