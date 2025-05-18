import {View, Text} from 'react-native';
import {styled} from 'nativewind';

import ArrowUp from '@/shared/assets/images/arrow_drop_up.svg';
import ArrowDown from '@/shared/assets/images/arrow_drop_down.svg';
import Hyphen from '@/shared/assets/images/hyphen.svg';
import CatSitting from '@/shared/assets/images/cat_cgm_sitting.svg';

const StyledView = styled(View);
const StyledText = styled(Text);

interface GlucoseLevelProps {
  value: number;
  trend: 'up' | 'down' | 'flat';
}

export default function GlucoseLevel({value, trend}: GlucoseLevelProps) {
  const TrendIcon = {
    up: ArrowUp,
    down: ArrowDown,
    flat: Hyphen,
  }[trend];

  const iconColor = {
    up: '#FF6E6E',
    down: '#7BA888',
    flat: '#606060',
  }[trend];

  return (
    <StyledView className="w-[200px] h-[200px] rounded-full bg-avocado-2 items-center justify-center relative">
      <StyledText className="text-[60px] font-semibold text-black">
        {value}
      </StyledText>
      <StyledText className="text-[20px] font-semibold text-grayHyphen">
        mg/dL
      </StyledText>

      {/* SVG 아이콘 렌더링 */}
      <TrendIcon
        width={16}
        height={16}
        fill={iconColor}
        style={{
          position: 'absolute',
          right: 20,
          top: 80,
        }}
      />
      <CatSitting
        width={100}
        height={100}
        style={{
          position: 'absolute',
          bottom: -10,
          right: -38,
        }}
      />
    </StyledView>
  );
}
