import {View, Text} from 'react-native';
import {styled} from 'nativewind';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const StyledView = styled(View);
const StyledText = styled(Text);

interface StatItemProps {
  label: string;
  value: string;
  hasHelp?: boolean;
}

const StatItem = ({label, value, hasHelp}: StatItemProps) => (
  <StyledView className="flex-row justify-between items-center mb-2">
    <StyledView className="flex-row items-center">
      <StyledText className="text-base text-black font-medium">
        {label}
      </StyledText>
      {hasHelp && (
        <MaterialIcons
          name="help"
          size={18}
          color="#8E8E93"
          style={{marginLeft: 4}}
        />
      )}
    </StyledView>
    <StyledText className="text-lg font-semibold text-black">
      {value}
    </StyledText>
  </StyledView>
);

export default function GlucoseStatistics() {
  return (
    <StyledView className="w-full px-4 mt-6 space-y-1">
      <StatItem label="CGM 착용 시간" value="25.04.01 ~ 25.04.10(10일)" />
      <StatItem label="CGM 활성 시간" value="100%" />
      <StatItem label="예상당화혈색소" value="5.7%" />
      <StatItem label="평균 혈당" value="100 mg/dL" />
      <StatItem label="CV" value="16.6%<36%" />
      <StatItem label="SD" value="17 mg/dL" />
    </StyledView>
  );
}
