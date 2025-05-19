import {View, Text, Pressable} from 'react-native';
import {styled} from 'nativewind';
import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ReportStackParamList} from '@/navigation/types';

const StyledView = styled(View);
const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

export default function ReportTab() {
  const navigation =
    useNavigation<NativeStackNavigationProp<ReportStackParamList>>();
  const [activeTab, setActiveTab] = useState<'glucose' | 'diet'>('glucose');

  const handleGlucoseReport = () => {
    setActiveTab('glucose');
    navigation.navigate('GlucoseReportPage');
  };

  const handleDietReport = () => {
    setActiveTab('diet');
    navigation.navigate('DietReportPage');
  };

  return (
    <StyledView className="items-center bg-white mt-0">
      <StyledView className="flex-row space-x-6">
        <StyledPressable
          onPress={handleGlucoseReport}
          className={`bg-mint px-6 py-4 rounded-2xl ${
            activeTab === 'diet' ? 'opacity-30' : ''
          }`}>
          <StyledText className="text-xl font-semibold text-black">
            혈당리포트
          </StyledText>
        </StyledPressable>

        <StyledPressable
          onPress={handleDietReport}
          className={`bg-secondary-200 px-6 py-4 rounded-2xl ${
            activeTab === 'glucose' ? 'opacity-30' : ''
          }`}>
          <StyledText className="text-xl font-semibold text-black">
            식단리포트
          </StyledText>
        </StyledPressable>
      </StyledView>
    </StyledView>
  );
}
