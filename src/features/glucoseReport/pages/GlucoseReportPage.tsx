import {View, ScrollView} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '@/shared/components/topBar';
import ReportTab from '../components/ReportTab';
import ConnectedDeviceInfo from '../components/ConnectedDeviceInfo';
import GlucoseLevel from '../components/GlucoseLevel';
import ComponentTitle from '../components/ComponentTitle';
import TodayGlucoseGraph from '../charts/TodayGlucoseGraph';
import Subheading from '../components/Subheading';
import GlucoseStatistics from '../components/GlucoseStatistics';
import TimeInRange from '../components/TimeInRange';
import DailyGlucoseProfileGraph from '../charts/DailyGlucoseProfileGraph';
const StyledView = styled(View);

export default function GlucoseReportPage() {
  return (
    <StyledView className="flex-1 bg-white">
      <TopBar title="리포트" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: 4,
          paddingHorizontal: 20,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}>
        <ReportTab />
        <ConnectedDeviceInfo />
        <StyledView className="items-center mt-6">
          <GlucoseLevel value={110} trend="up" />
        </StyledView>
        <StyledView className="items-center mt-8">
          <ComponentTitle title="실시간 혈당 그래프" />
        </StyledView>
        <StyledView className="mt-4">
          <TodayGlucoseGraph />
        </StyledView>
        <StyledView className="items-center mt-8">
          <ComponentTitle title="AGP 보고서" />
        </StyledView>
        <StyledView className="mt-2">
          <Subheading title="혈당통계" />
        </StyledView>
        <GlucoseStatistics />
        <StyledView className="mt-4">
          <Subheading title="범위 내 시간" />
        </StyledView>
        <TimeInRange />
        <StyledView className="mt-6">
          <Subheading title="AGP(외래 혈당 프로필)" />
        </StyledView>
        <StyledView className="mt-4">
          <TodayGlucoseGraph />
        </StyledView>
        <StyledView className="mt-6 mb-10">
          <Subheading title="일일 혈당 프로필" />
        </StyledView>
        <StyledView
          className="flex-row flex-wrap justify-between mt-0"
          style={{
            rowGap: 24,
            columnGap: 1,
          }}>
          {[...Array(10)].map((_, i) => (
            <DailyGlucoseProfileGraph key={i} dayNumber={i + 1} />
          ))}
        </StyledView>
      </ScrollView>
    </StyledView>
  );
}
