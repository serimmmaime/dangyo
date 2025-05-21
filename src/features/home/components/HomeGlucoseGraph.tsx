import React, { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { LineChart } from 'react-native-gifted-charts';

const StyledView = styled(View);

export default function HomeGlucoseGraph({
  onStatsChange,
}: {
  onStatsChange?: (maxGlucose: number, abnormalCount: number) => void;
}) {
  const [glucoseData, setGlucoseData] = useState([
    { value: 100 }, { value: 95 }, { value: 90 }, { value: 92 },
    { value: 110 }, { value: 93 }, { value: 127 }, { value: 90 },
    { value: 119 }, { value: 110 }, { value: 120 }, { value: 90 }, { value: 100 }
  ]);
  const [abnormalCount, setAbnormalCount] = useState(0);
  const isFirst = useRef(true);
  const [everMaxGlucose, setEverMaxGlucose] = useState(
    Math.max(...glucoseData.map(d => d.value))
  );

  // glucoseData가 바뀔 때마다 everMaxGlucose 갱신
  useEffect(() => {
    const currentMax = Math.max(...glucoseData.map(d => d.value));
    setEverMaxGlucose(prev => (currentMax > prev ? currentMax : prev));
  }, [glucoseData]);

  // 이제 everMaxGlucose를 maxGlucose로 사용
  const maxGlucose = everMaxGlucose;

  // 최초 렌더링: 전체 데이터로 abnormalCount 계산
  useEffect(() => {
    if (isFirst.current) {
      let count = 0;
      for (let i = 1; i < glucoseData.length; i++) {
        if (Math.abs(glucoseData[i].value - glucoseData[i - 1].value) >= 30) {
          count++;
        }
      }
      setAbnormalCount(count);
      if (onStatsChange) onStatsChange(maxGlucose, count);
      isFirst.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // interval에서 새 값이 들어올 때만 everMaxGlucose 갱신
  useEffect(() => {
    const interval = setInterval(() => {
      setGlucoseData(prev => {
        const next = prev.slice(1);
        const newValue = 90 + Math.round(Math.random() * 60);

        // everMaxGlucose 갱신: 새 값이 더 크면 갱신
        setEverMaxGlucose(prevMax => (newValue > prevMax ? newValue : prevMax));

        // ...이하 기존 로직 동일
        const lastValue = prev[prev.length - 1].value;
        if (Math.abs(newValue - lastValue) >= 30) {
          setAbnormalCount(count => {
            const updated = count + 1;
            if (onStatsChange) onStatsChange(
              // everMaxGlucose는 state라 바로 반영 안될 수 있으니, newValue와 prevMax 중 더 큰 값 사용
              newValue > everMaxGlucose ? newValue : everMaxGlucose,
              updated
            );
            return updated;
          });
        } else {
          if (onStatsChange) onStatsChange(
            newValue > everMaxGlucose ? newValue : everMaxGlucose,
            abnormalCount
          );
        }
        next.push({ value: newValue });
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abnormalCount, onStatsChange, everMaxGlucose]);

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
        {glucoseData[glucoseData.length - 1].value}mg/dL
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