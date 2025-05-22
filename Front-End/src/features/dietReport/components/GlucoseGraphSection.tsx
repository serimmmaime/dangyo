import { View, Text, TouchableOpacity, ActivityIndicator, Modal, Image, ScrollView } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { useState } from 'react';
import { LineChart } from 'react-native-gifted-charts';
import React from 'react';
const hamburgerImage = require('@/shared/assets/images/hamburger.jpg');

// 한글 달력 locale 설정
LocaleConfig.locales['ko'] = {
  monthNames: [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ],
  monthNamesShort: [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ],
  dayNames: [
    '일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'
  ],
  dayNamesShort: [
    '일', '월', '화', '수', '목', '금', '토'
  ],
  today: '오늘'
};
LocaleConfig.defaultLocale = 'ko';

interface GlucoseGraphSectionProps {
  date: string; // YYYY.MM.DD
  onPrevDate: () => void;
  onNextDate: () => void;
  onDateSelect: (date: string) => void;
  isLoading: boolean;
  graphData: any[];
}

const sampleGraphData = [
  { value: 110, label: '9시', mealImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=facearea&w=256&h=256' },
  { value: 115, label: '10시' },
  { value: 120, label: '11시' },
  { value: 160, label: '12시', mealImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=facearea&w=256&h=256' },
  { value: 180, label: '13시', mealImage: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=facearea&w=256&h=256' },
  { value: 140, label: '14시', mealImage: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=facearea&w=256&h=256' },
];

export default function GlucoseGraphSection({
  date,
  onPrevDate,
  onNextDate,
  onDateSelect,
  isLoading,
  graphData,
}: GlucoseGraphSectionProps) {
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  const formatDateForCalendar = (dateStr: string) => {
    // YYYY.MM.DD -> YYYY-MM-DD
    return dateStr.replace(/\./g, '-');
  };

  const handleDateSelect = (selectedDate: any) => {
    const formattedDate = selectedDate.dateString.replace(/-/g, '.');
    onDateSelect(formattedDate);
    setIsCalendarVisible(false);
  };

  return (
    <View className="mt-8">
      <Text className="text-[20px] font-paperlogy-semibold mb-4">혈당 그래프</Text>
      <View className="bg-white rounded-2xl p-4">
        {/* 날짜 이동 */}
        <View className="flex-row items-center justify-center mb-2">
          <TouchableOpacity onPress={onPrevDate}>
            <Text className="text-[22px] font-bold mr-2">{'<'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsCalendarVisible(true)}>
            <Text className="text-[18px] font-pretendard font-bold">{date}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onNextDate}>
            <Text className="text-[22px] font-bold ml-2">{'>'}</Text>
          </TouchableOpacity>
        </View>
        {/* 로딩/그래프 */}
        {isLoading ? (
          <View className="items-center justify-center py-8">
            <ActivityIndicator size="large" color="#9DB38E" />
            <Text className="mt-2 text-[16px] font-pretendard text-gray-500">대기 중입니다...</Text>
          </View>
        ) : (
          <View className="h-48 items-center justify-center">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <LineChart
              data={sampleGraphData}
                width={500}
              height={180}
              isAnimated
              curved
              thickness={4}
              color="#111"
              areaChart={false}
              xAxisLabelTextStyle={{fontSize: 13, color: '#222'}} 
              yAxisTextStyle={{fontSize: 13, color: '#222'}}
              yAxisLabelWidth={32}
              yAxisOffset={50}
              noOfSections={4}
              maxValue={200}
                showVerticalLines={false}
                adjustToWidth={false}
                initialSpacing={30}
                spacing={60}
                scrollToEnd={false}
                customDataPoint={undefined}
            />
            {date === '2025.05.22' && (
              <View style={{ position: 'absolute', left: '50%', top: '50%', transform: [{ translateX: -40 }, { translateY: -40 }] }}>
                <Image source={hamburgerImage} style={{ width: 80, height: 80, borderRadius: 40 }} />
              </View>
            )}
            </ScrollView>
          </View>
        )}
      </View>

      {/* 달력 모달 */}
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsCalendarVisible(false)}>
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-4 w-[90%]">
            <Calendar
              current={formatDateForCalendar(date)}
              onDayPress={handleDateSelect}
              markedDates={{
                [formatDateForCalendar(date)]: { selected: true, selectedColor: '#9DB38E' }
              }}
              theme={{
                todayTextColor: '#9DB38E',
                arrowColor: '#9DB38E',
                dotColor: '#9DB38E',
                selectedDayBackgroundColor: '#9DB38E',
              }}
            />
            <TouchableOpacity
              onPress={() => setIsCalendarVisible(false)}
              className="mt-4 bg-gray-200 py-2 rounded-lg">
              <Text className="text-center font-pretendard">닫기</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
} 