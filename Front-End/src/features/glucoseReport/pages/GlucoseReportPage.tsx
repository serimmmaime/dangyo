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

const glucoseData = [
  [
    {value: 101},
    {value: 96},
    {value: 99},
    {value: 114},
    {value: 105},
    {value: 100},
    {value: 94},
    {value: 113},
    {value: 123},
    {value: 126},
    {value: 113},
  ], 
  [
    {value: 109},
    {value: 110},
    {value: 120},
    {value: 107},
    {value: 99},
    {value: 109},
    {value: 108},
    {value: 116},
    {value: 121},
    {value: 118},
    {value: 118},
    {value: 114},
    {value: 110},
    {value: 153},
    {value: 112},
    {value: 102},
    {value: 114},
    {value: 112},
    {value: 116},
    {value: 115},
    {value: 112},
    {value: 109},
    {value: 104},
    {value: 106},
    {value: 175},
  ],
  [
    {value: 175},
    {value: 149},
    {value: 137},
    {value: 124},
    {value: 126},
    {value: 124},
    {value: 118},
    {value: 112},
    {value: 112},
    {value: 167},
    {value: 120},
    {value: 129},
    {value: 112},
    {value: 110},
    {value: 180},
    {value: 141},
    {value: 116},
    {value: 111},
    {value: 83},
    {value: 105},
    {value: 106},
    {value: 159},
    {value: 125},
    {value: 104},
    {value: 109},
  ],
  [
    {value: 109},
    {value: 116},
    {value: 106},
    {value: 119},
    {value: 149},
    {value: 114},
    {value: 118},
    {value: 123},
    {value: 117},
    {value: 113},
    {value: 86},
    {value: 114},
    {value: 117},
    {value: 147},
    {value: 133},
    {value: 144},
    {value: 104},
    {value: 114},
    {value: 153},
    {value: 131},
    {value: 124},
    {value: 125},
    {value: 80},
    {value: 125},
    {value: 116},
  ],
  [
    {value: 116},
    {value: 129},
    {value: 134},
    {value: 121},
    {value: 135},
    {value: 144},
    {value: 80},
    {value: 118},
    {value: 127},
    {value: 129},
    {value: 132},
    {value: 126},
    {value: 129},
    {value: 124},
    {value: 143},
    {value: 137},
    {value: 148},
    {value: 122},
    {value: 123},
    {value: 140},
    {value: 111},
    {value: 112},
    {value: 138},
    {value: 116},
    {value: 145},
  ],
  [
    {value: 145},
    {value: 136},
    {value: 128},
    {value: 130},
    {value: 129},
    {value: 121},
    {value: 116},
    {value: 134},
    {value: 137},
    {value: 131},
    {value: 138},
    {value: 116},
    {value: 153},
    {value: 128},
    {value: 113},
    {value: 120},
    {value: 131},
    {value: 144},
    {value: 126},
    {value: 117},
    {value: 169},
    {value: 161},
    {value: 129},
    {value: 126},
    {value: 133},
  ],
  [
    {value: 133},
    {value: 133},
    {value: 134},
    {value: 132},
    {value: 123},
    {value: 130},
    {value: 134},
    {value: 137},
    {value: 135},
    {value: 139},
    {value: 136},
    {value: 132},
    {value: 133},
    {value: 176},
    {value: 137},
    {value: 121},
    {value: 125},
    {value: 132},
    {value: 128},
    {value: 125},
    {value: 114},
    {value: 140},
    {value: 146},
    {value: 115},
    {value: 130},
  ],
];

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
          <GlucoseLevel value={120} trend="up" />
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
          {glucoseData.map((d, i) => (
            <DailyGlucoseProfileGraph key={i} dayNumber={i + 1} glucoseData={d} />
          ))}
        </StyledView>
      </ScrollView>
    </StyledView>
  );
}
