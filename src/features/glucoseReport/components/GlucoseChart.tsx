import {useState, useRef} from 'react';
import {View} from 'react-native';
import {
  VictoryChart,
  VictoryLine,
  VictoryAxis,
  VictoryZoomContainer,
} from 'victory-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';

const StyledView = styled(View);

// 🩸 더미 혈당 데이터 생성 (5분 간격, 실시간처럼 보이게)
const generateDummyData = () => {
  const data: {x: Date; y: number}[] = [];
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    9,
    0,
  ); // 오전 9시 시작

  for (let i = 0; i < 72; i++) {
    const time = new Date(start.getTime() + i * 5 * 60 * 1000); // 5분 간격
    const value = 90 + 30 * Math.sin(i / 6) + Math.random() * 10; // 식사 후 반응 + 노이즈
    data.push({x: time, y: Math.round(value)});
  }

  return data;
};

export default function GlucoseChart() {
  const baseData = generateDummyData();

  // ✅ zoomDomain을 정확하게 튜플 타입으로 명시
  const [zoomDomain, setZoomDomain] = useState<{x: [Date, Date]}>({
    x: [baseData[0].x, baseData[baseData.length - 1].x],
  });

  const scaleRef = useRef(1);

  // ✅ 최신 방식: Gesture.Pinch()
  const pinchGesture = Gesture.Pinch()
    .onUpdate(event => {
      const baseStart = baseData[0].x.getTime();
      const baseEnd = baseData[baseData.length - 1].x.getTime();
      const middle = (baseStart + baseEnd) / 2;

      const newScale = Math.max(
        1,
        Math.min(scaleRef.current * event.scale, 10),
      );
      const zoomMs = (baseEnd - baseStart) / newScale;
      const newStart = new Date(middle - zoomMs / 2);
      const newEnd = new Date(middle + zoomMs / 2);

      // ✅ zoomDomain 업데이트 (타입 유지)
      setZoomDomain({x: [newStart, newEnd]});
    })
    .onEnd(event => {
      scaleRef.current *= event.scale;
    });

  return (
    <GestureDetector gesture={pinchGesture}>
      <StyledView className="bg-white p-4">
        <VictoryChart
          scale={{x: 'time', y: 'linear'}}
          domain={{y: [50, 200]}}
          domainPadding={20}
          padding={{top: 20, bottom: 50, left: 50, right: 20}}
          containerComponent={
            <VictoryZoomContainer zoomDimension="x" zoomDomain={zoomDomain} />
          }>
          <VictoryAxis
            tickFormat={t => `${t.getHours()}시`}
            style={{
              grid: {stroke: '#D3D3D3', strokeDasharray: '4'},
              tickLabels: {fontSize: 12},
            }}
          />
          <VictoryAxis
            dependentAxis
            tickFormat={y => `${y}`}
            style={{
              grid: {stroke: '#D3D3D3', strokeDasharray: '4'},
              tickLabels: {fontSize: 12},
            }}
          />
          <VictoryLine
            data={baseData}
            interpolation="monotoneX"
            style={{
              data: {
                stroke: '#000000',
                strokeWidth: 4,
              },
            }}
          />
        </VictoryChart>
      </StyledView>
    </GestureDetector>
  );
}
