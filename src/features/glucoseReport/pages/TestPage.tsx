import {View, Text} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '../../../shared/components/topBar';
import {SafeAreaView} from 'react-native-safe-area-context';
import TodayGlucoseGraph from '../charts/TodayGlucoseGraph';
import DailyGlucoseProfileGraph from '../charts/DailyGlucoseProfileGraph';
const StyledView = styled(View);
const StyledText = styled(Text);

const TestPage = () => {
  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="리포트" />
      <SafeAreaView className="flex-1 bg-white justify-center items-center">
        <DailyGlucoseProfileGraph dayNumber={1} />
      </SafeAreaView>
    </StyledView>
  );
};

export default TestPage;
