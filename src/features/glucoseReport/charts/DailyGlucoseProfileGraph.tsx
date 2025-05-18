import {View, Text, Dimensions} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface DailyGlucoseProfileGraphProps {
  dayNumber: number;
}

const DailyGlucoseProfileGraph = ({
  dayNumber,
}: DailyGlucoseProfileGraphProps) => {
  const screenWidth = Dimensions.get('window').width;
  const boxWidth = screenWidth * 0.45;
  const boxHeight = 100;

  const glucoseData = [
    {value: 100},
    {value: 95},
    {value: 90},
    {value: 92},
    {value: 110},
    {value: 93},
    {value: 130},
    {value: 90},
    {value: 160},
    {value: 110},
    {value: 150},
    {value: 90},
    {value: 100},
  ];

  return (
    <View className="items-center justify-center">
      <View
        style={{
          width: boxWidth,
          height: boxHeight,
          borderRadius: 10,
          borderColor: '#D1D1D6',
          borderWidth: 2,
          backgroundColor: 'white',
          paddingHorizontal: 10,
          position: 'relative',
          overflow: 'hidden',
        }}>
        <StyledText className="absolute top-1 left-2 text-black text-base font-semibold z-10">
          {dayNumber}
        </StyledText>

        <LineChart
          data={glucoseData}
          thickness={2}
          color="#000"
          curved
          hideDataPoints
          spacing={8}
          initialSpacing={10}
          endSpacing={10}
          maxValue={200}
          yAxisOffset={-32}
          yAxisColor="transparent"
          xAxisColor="transparent"
          yAxisTextStyle={{color: 'transparent'}}
          xAxisLabelTextStyle={{color: 'transparent'}}
          rulesColor="transparent"
          noOfSections={4}
          yAxisLabelWidth={0}
          adjustToWidth
        />
      </View>
    </View>
  );
};

export default DailyGlucoseProfileGraph;
