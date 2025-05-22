import {View, Text, Dimensions} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

interface DailyGlucoseProfileGraphProps {
  dayNumber: number;
  glucoseData: { value: number }[];
}

const DailyGlucoseProfileGraph = ({
  dayNumber, glucoseData
}: DailyGlucoseProfileGraphProps) => {
  const screenWidth = Dimensions.get('window').width;
  const boxWidth = screenWidth * 0.45;
  const boxHeight = 100;
  const dataCnt = glucoseData.length;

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
          spacing={5.5}
          initialSpacing={10 + 5.5 * (25 - dataCnt)}
          endSpacing={10}
          maxValue={220}
          yAxisOffset={-42}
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
