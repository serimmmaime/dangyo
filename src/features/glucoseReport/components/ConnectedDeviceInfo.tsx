import {View, Text} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface ConnectedDeviceInfoProps {
  label?: string;
  deviceName?: string;
}

export default function ConnectedDeviceInfo({
  label = '연결된 기기',
  deviceName = 'Dexcom G7',
}: ConnectedDeviceInfoProps) {
  return (
    <StyledView className="items-center justify-center mt-6">
      <StyledView
        className="flex-row items-center justify-between bg-gray-6 rounded-full px-4 py-2"
        style={{width: 277, height: 43}}>
        <StyledText className="text-base font-semibold text-black">
          {label}
        </StyledText>
        <StyledText className="text-base font-semibold text-black">
          {deviceName}
        </StyledText>
      </StyledView>
    </StyledView>
  );
}
