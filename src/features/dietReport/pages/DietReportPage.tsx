import {View, ScrollView} from 'react-native';
import {styled} from 'nativewind';
import TopBar from '@/shared/components/topBar';
import ReportTab from '@/features/glucoseReport/components/ReportTab';
const StyledView = styled(View);

export default function DietReportPage() {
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
        {/* 여기에 식단리포트용 컴포넌트 추가 예정 */}
      </ScrollView>
    </StyledView>
  );
}
