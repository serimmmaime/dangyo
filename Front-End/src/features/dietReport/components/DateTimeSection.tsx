import { View, Text } from 'react-native';

export function DateTimeSection({ date, time, selectedTab = 'date' }: { date: string; time: string; selectedTab?: 'date' | 'time' }) {
  return (
    <View className="flex-row justify-between mb-6">
      <View className={`flex-1 mx-1 bg-lightGray rounded-2xl items-center py-3 shadow ${selectedTab !== 'date' ? 'opacity-50' : ''}`}>
        <Text className="text-xs text-gray-500 mb-1 font-bold">날짜</Text>
        <Text className="text-lg font-bold">{date}</Text>
      </View>
      <View className={`flex-1 mx-1 bg-lightGray rounded-2xl items-center py-3 shadow ${selectedTab !== 'time' ? 'opacity-50' : ''}`}>
        <Text className="text-xs text-gray-500 mb-1 font-bold">시간</Text>
        <Text className="text-lg font-bold">{time}</Text>
      </View>
    </View>
  );
} 