import {View, Text} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface RangeItemProps {
  label: string;
  value: string;
  range: string;
  colorClass: string;
}

const RangeItem = ({label, value, range, colorClass}: RangeItemProps) => (
  <StyledView className="py-3 border-b border-dotted border-gray-4">
    <StyledView className="flex-row justify-between items-center">
      <StyledView>
        <StyledText className={`text-lg font-bold ${colorClass}`}>
          {label}
        </StyledText>
        <StyledText className="text-base font-semibold text-black">
          {range}
        </StyledText>
      </StyledView>
      <StyledText className="text-lg font-bold text-black">{value}</StyledText>
    </StyledView>
  </StyledView>
);

export default function TimeInRange() {
  return (
    <StyledView className="w-full px-4">
      <RangeItem
        label="매우 높음"
        range=">250 mg/dL"
        value="0%(목표: 5%미만)"
        colorClass="text-red"
      />
      <RangeItem
        label="높음"
        range=">181 - 250 mg/dL"
        value="0%(목표: 25%미만)"
        colorClass="text-orange"
      />
      <RangeItem
        label="목표 범위"
        range=">70 - 180 mg/dL"
        value="100%(목표: 70%이상)"
        colorClass="text-avocado"
      />
      <RangeItem
        label="낮음"
        range=">54 - 69 mg/dL"
        value="0%(목표: 4%미만)"
        colorClass="text-pink"
      />
      <RangeItem
        label="매우 낮음"
        range="<54 mg/dL"
        value="0%(목표: 1%미만)"
        colorClass="text-brown"
      />
    </StyledView>
  );
}
