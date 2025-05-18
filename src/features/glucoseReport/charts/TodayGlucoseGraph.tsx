import {Dimensions, View} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {styled} from 'nativewind';

const StyledView = styled(View);

const TodayGlucoseGraph = () => {
  const glucoseData = [
    {value: 100, label: '9시'},
    {value: 95},
    {value: 90, label: '10시'},
    {value: 92},
    {value: 110, label: '11시'},
    {value: 93},
    {value: 130, label: '12시'},
    {value: 90},
    {value: 160, label: '13시'},
    {value: 110},
    {value: 150, label: '14시'},
    {value: 90},
    {value: 100, label: '15시'},
  ];

  return (
    <StyledView className="bg-white p-4 rounded-lg">
      <View style={{paddingLeft: 140}}>
        <LineChart
          data={glucoseData}
          thickness={4}
          color="#000000"
          hideDataPoints
          curved
          spacing={40}
          initialSpacing={20}
          endSpacing={0}
          yAxisOffset={50}
          noOfSections={3}
          yAxisTextStyle={{color: '#000'}}
          yAxisLabelWidth={80}
          xAxisLabelTextStyle={{color: '#000'}}
          xAxisColor="#ccc"
          yAxisColor="#ccc"
          rulesColor="#eee"
          rulesType="solid"
          showXAxisIndices
          xAxisIndicesHeight={1}
          xAxisIndicesWidth={1}
          xAxisIndicesColor="#ccc"
        />
      </View>
    </StyledView>
  );
};

export default TodayGlucoseGraph;
