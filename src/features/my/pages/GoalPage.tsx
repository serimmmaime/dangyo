import {View, Text, Pressable, ScrollView} from 'react-native';
import {styled} from 'nativewind';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useState} from 'react';
import TopBar from '@/shared/components/topBar';
import GlucoseGoal from '../components/GlucoseGoal';
import DietGoal from '../components/DietGoal'; // ✅ 추가

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

export default function GoalPage() {
  const [isGlucoseGoalVisible, setGlucoseGoalVisible] = useState(false);
  const [isDietGoalVisible, setDietGoalVisible] = useState(false); // ✅ 추가

  return (
    <SafeAreaView
      className="flex-1 bg-neutral-light300"
      edges={['left', 'right', 'bottom']}>
      <TopBar title="목표 설정" />

      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <StyledView className="px-4 pt-6">
          <StyledView className="gap-4">
            <StyledPressable
              className="bg-white rounded-[20px] py-8 items-center"
              onPress={() => setGlucoseGoalVisible(true)}>
              <StyledText className="text-lg font-medium text-neutral-dark200">
                혈당 목표
              </StyledText>
            </StyledPressable>

            <StyledPressable
              className="bg-white rounded-[20px] py-8 items-center"
              onPress={() => setDietGoalVisible(true)} // ✅ 식단 목표 클릭 시
            >
              <StyledText className="text-lg font-medium text-neutral-dark200">
                식단 목표
              </StyledText>
            </StyledPressable>
          </StyledView>
        </StyledView>
      </ScrollView>

      {/* 혈당 목표 모달 */}
      <GlucoseGoal
        visible={isGlucoseGoalVisible}
        onClose={() => setGlucoseGoalVisible(false)}
      />

      {/* ✅ 식단 목표 모달 추가 */}
      <DietGoal
        visible={isDietGoalVisible}
        onClose={() => setDietGoalVisible(false)}
      />
    </SafeAreaView>
  );
}
