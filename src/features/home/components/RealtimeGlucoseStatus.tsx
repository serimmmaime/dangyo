import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Switch as CustomSwitch } from 'react-native-switch';

interface RealtimeGlucoseStatusProps {
  isRealtimeOn?: boolean;
  isDeviceConnected?: boolean;
  onSwitchChange?: (value: boolean) => void;
  glucoseValue?: number;
  maxGlucose?: number;
  abnormalCount?: number;
}

export default function RealtimeGlucoseStatus({
  isRealtimeOn = true,
  isDeviceConnected = true,
  onSwitchChange,
  glucoseValue = 120,
  maxGlucose = 180,
  abnormalCount = 6,
}: RealtimeGlucoseStatusProps) {
  // 내부 상태로 애니메이션 담당
  const [localSwitch, setLocalSwitch] = useState(isRealtimeOn);

  // 상위 상태가 바뀌면 내부 상태도 동기화
  useEffect(() => {
    setLocalSwitch(isRealtimeOn);
  }, [isRealtimeOn]);

  // 스위치 토글 시: 1. 내부 상태로 애니메이션 → 2. 애니메이션 후 상위 상태 변경
  const handleSwitch = (value: boolean) => {
    setLocalSwitch(value);
    setTimeout(() => {
      onSwitchChange?.(value);
    }, 200); // 애니메이션 지속 시간에 맞게 조정
  };

  if (!isRealtimeOn) {
    // 옵션 꺼짐: 전체 흐림 + 토글만 활성
    return (
      <View className="opacity-50 pointer-events-none w-[365px] rounded-[10px] mt-4 pb-2 mx-auto">
        <View className="flex-row justify-between items-center mb-2 px-4 pt-4 pointer-events-auto">
          <Text className="text-[#444] text-[22px] font-bold">실시간 혈당 현황</Text>
          <View className="items-center">
            <CustomSwitch
              value={localSwitch}
              onValueChange={handleSwitch}
              disabled={false}
              activeText={''}
              inActiveText={''}
              backgroundActive={'#A6C29F'}
              backgroundInactive={'#ccc'}
              circleActiveColor={'#fff'}
              circleInActiveColor={'#fff'}
              circleSize={32}
              barHeight={32}
              switchWidthMultiplier={52/32}
              innerCircleStyle={{ elevation: 0, borderWidth: 0 }}
              renderInsideCircle={() => null}
              containerStyle={{ borderWidth: 0, margin: 0, padding: 0, backgroundColor: 'transparent' }}
            />
          </View>
        </View>
      </View>
    );
  }

  if (!isDeviceConnected) {
    // 옵션 켜고, 기기 미연결
    return (
      <View className="w-[365px] rounded-[10px] mt-4 pb-2 mx-auto relative min-h-[260px]">
        <View className="flex-row justify-between items-center mb-2 px-4 pt-4">
          <Text className="text-[#444] text-[22px] font-bold">실시간 혈당 현황</Text>
          <View className="items-center">
            <CustomSwitch
              value={localSwitch}
              onValueChange={handleSwitch}
              disabled={false}
              activeText={''}
              inActiveText={''}
              backgroundActive={'#A6C29F'}
              backgroundInactive={'#ccc'}
              circleActiveColor={'#fff'}
              circleInActiveColor={'#fff'}
              circleSize={32}
              barHeight={32}
              switchWidthMultiplier={52/32}
              innerCircleStyle={{ elevation: 0, borderWidth: 0 }}
              renderInsideCircle={() => null}
              containerStyle={{ borderWidth: 0, margin: 0, padding: 0, backgroundColor: 'transparent' }}
            />
          </View>
        </View>
        {/* 흐린 그래프 배경 */}
        <View className="opacity-30 rounded-[20px] h-[160px] mb-2" />
        {/* 안내문구 + 버튼 */}
        <View className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center">
          <Text className="text-[#444] text-[20px] font-bold mb-3">CGM을 연결해주세요.</Text>
          <TouchableOpacity className="bg-[#C2D1A4] rounded-[10px] px-6 py-2">
            <Text className="text-[#444] text-[18px] font-bold">CGM 연결하기</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // 옵션 켜고, 기기 연결됨
  return (
    <View className="w-[365px] rounded-[10px] mt-4 pb-2 mx-auto">
      <View className="flex-row justify-between items-center mb-2 px-4 pt-4">
        <Text className="text-[#444] text-[22px] font-bold">실시간 혈당 현황</Text>
        <CustomSwitch
          value={localSwitch}
          onValueChange={handleSwitch}
          disabled={false}
          activeText={''}
          inActiveText={''}
          backgroundActive={'#A6C29F'}
          backgroundInactive={'#ccc'}
          circleActiveColor={'#fff'}
          circleInActiveColor={'#fff'}
          circleSize={32}
          barHeight={32}
          switchWidthMultiplier={52/32}
          innerCircleStyle={{ elevation: 0, borderWidth: 0 }}
          renderInsideCircle={() => null}
          containerStyle={{ borderWidth: 0, margin: 0, padding: 0, backgroundColor: 'transparent' }}
        />
      </View>
      {/* 혈당 수치 */}
      <View className="items-center mb-2">
        <View className="bg-[#F8F6E9] rounded-full px-6 py-1 mb-2">
          <Text className="text-[#888] text-[22px] font-bold">{glucoseValue}mg/dL</Text>
        </View>
      </View>
      {/* 그래프 placeholder */}
      <View className="rounded-[20px] h-[160px] mb-2" />
      {/* 하단 통계 */}
      <View className="flex-row justify-between mt-2">
        <View className="flex-1 items-center bg-white/80 rounded-[16px] py-2 mx-1">
          <Text className="text-[#888] text-[15px] mb-1">금일 최고혈당</Text>
          <Text className="text-[#FF6B6B] text-[20px] font-bold">{maxGlucose}mg/dL</Text>
        </View>
        <View className="flex-1 items-center bg-white/80 rounded-[16px] py-2 mx-1">
          <Text className="text-[#888] text-[15px] mb-1">이상 혈당 감지</Text>
          <Text className="text-[#FF6B6B] text-[20px] font-bold">{abnormalCount}회</Text>
        </View>
      </View>
    </View>
  );
} 