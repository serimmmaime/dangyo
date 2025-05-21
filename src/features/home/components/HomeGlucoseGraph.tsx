import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { LineChart } from 'react-native-gifted-charts';

const StyledView = styled(View);

export default function HomeGlucoseGraph() {
  const glucoseData = [
    { value: 100 }, { value: 95 }, { value: 90 }, { value: 92 },
    { value: 110 }, { value: 93 }, { value: 130 }, { value: 90 },
    { value: 160 }, { value: 110 }, { value: 150 }, { value: 90 }, { value: 100 }
  ];

  return (
    <StyledView
      className="bg-white rounded-lg items-center justify-center"
      style={{
        width: 320,
        paddingVertical: 12,
        marginVertical: 8,
        alignSelf: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: '#888',
          backgroundColor: '#fff7e6',
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 4,
          marginBottom: 8,
        }}
      >
        120mg/dL
      </Text>
      <LineChart
        data={glucoseData}
        thickness={4}
        color="#7BA888"
        hideDataPoints
        curved
        spacing={24}
        initialSpacing={12}
        endSpacing={0}
        yAxisOffset={50}
        noOfSections={3}
        yAxisTextStyle={{ color: '#bbb' }}
        yAxisLabelWidth={40}
        xAxisLabelTextStyle={{ color: '#bbb' }}
        xAxisColor="#eee"
        yAxisColor="#eee"
        rulesColor="#eee"
        rulesType="solid"
        showXAxisIndices={false}
        xAxisIndicesHeight={1}
        xAxisIndicesWidth={1}
        xAxisIndicesColor="#eee"
        height={100}
        width={280}
        areaChart={false}
      />
    </StyledView>
  );
} 