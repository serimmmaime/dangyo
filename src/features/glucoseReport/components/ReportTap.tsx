import {View, Text, Pressable} from 'react-native';
import {styled} from 'nativewind';
// import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const StyledView = styled(View);
const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

export default function ReportTab() {
  //   const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('glucose'); // 'glucose' or 'diet'

  const handleGlucoseReport = () => {
    setActiveTab('glucose');
    // navigation.navigate('GlucoseReport');
  };

  const handleDietReport = () => {
    setActiveTab('diet');
  };

  return (
    <StyledView className="flex-1 items-center justify-center bg-white">
      <StyledView className="flex-row space-x-6">
        {/* 혈당리포트 버튼 */}
        <StyledPressable
          onPress={handleGlucoseReport}
          className={`bg-mint px-8 py-4 rounded-2xl ${
            activeTab === 'diet' ? 'opacity-30' : ''
          }`}>
          <StyledText className="text-lg font-semibold text-black">
            혈당리포트
          </StyledText>
        </StyledPressable>

        {/* 식단리포트 버튼 */}
        <StyledPressable
          onPress={handleDietReport}
          className={`bg-secondary-200 px-8 py-4 rounded-2xl ${
            activeTab === 'glucose' ? 'opacity-30' : ''
          }`}>
          <StyledText className="text-lg font-semibold text-black">
            식단리포트
          </StyledText>
        </StyledPressable>
      </StyledView>
    </StyledView>
  );
}
