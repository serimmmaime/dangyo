import {Dimensions, View} from 'react-native';
import {styled} from 'nativewind';
import {LineChart} from 'react-native-gifted-charts';

const StyledView = styled(View);

const TodayGlucoseGraph = () => {
  const glucoseData = [
    {value: 118, label: '9시'},
    {value: 120},
    {value: 126},
    {value: 121},
    {value: 122},
    {value: 123},
    {value: 118, label: '10시'},
    {value: 129},
    {value: 125},
    {value: 113},
    {value: 113},
    {value: 116},
    {value: 118, label: '11시'},
    {value: 109},
    {value: 117},
    {value: 116},
    {value: 118},
    {value: 107},
    {value: 110, label: '12시'},
    {value: 113},
    {value: 124},
    {value: 115},
    {value: 136},
    {value: 132},
    {value: 153, label: '13시'},
    {value: 160},
    {value: 147},
    {value: 137},
    {value: 130},
    {value: 128},
    {value: 112, label: '14시'},
    {value: 118},
    {value: 126},
    {value: 120},
    // {value: 122},
    // {value: 123},
    // {value: 100, label: '15시'},
  ];

  return (
    <StyledView className="bg-white p-4 rounded-lg">
      <LineChart
        data={glucoseData}
        thickness={4}
        color="#000000"
        hideDataPoints
        curved
        spacing={30}
        initialSpacing={20}
        endSpacing={0}
        yAxisOffset={50}
        noOfSections={3}
        yAxisTextStyle={{color: '#000'}}
        yAxisLabelWidth={50}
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
    </StyledView>
  );
};

export default TodayGlucoseGraph;
