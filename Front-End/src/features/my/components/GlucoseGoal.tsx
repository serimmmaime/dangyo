import {View, Text, Pressable, Modal} from 'react-native';
import {styled} from 'nativewind';
import {SafeAreaView} from 'react-native-safe-area-context';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledPressable = styled(Pressable);

interface GlucoseGoalProps {
  visible: boolean;
  onClose: () => void;
}

const GlucoseGoal = ({visible, onClose}: GlucoseGoalProps) => {
  const ranges = [
    {label: '매우 높음', range: '250  초과', ratio: '5  미만'},
    {label: '높음', range: '181 ~ 250', ratio: '25  미만'},
    {label: '목표 범위', range: '70 ~ 180', ratio: '70  이상'},
    {label: '낮음', range: '54 ~ 69', ratio: '4  미만'},
    {label: '매우 낮음', range: '54  미만', ratio: '1  미만'},
  ];

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <StyledView className="flex-1">
        <View className="flex-1 justify-end pb-16">
          <StyledView className="mx-4 bg-white rounded-3xl px-6 pt-6 pb-10">
            <StyledView className="items-center mb-6">
              <StyledView className="w-16 h-1 bg-avocado-2 rounded-full mb-4" />
              <StyledText className="text-center text-lg font-semibold mb-1">
                혈당 목표를 설정해주세요
              </StyledText>
            </StyledView>
            <StyledText className="text-center text-sm text-neutral-dark100 mb-6">
              혈당 목표는 혈당 리포트 분석에 필요해요
            </StyledText>

            <StyledView className="flex-row justify-between mb-2 px-2">
              <StyledText className="w-1/4" />
              <StyledText className="w-1/4 text-center text-sm font-medium bg-avocado-2 rounded-[24px] py-1">
                혈당 범위{'\n'}(mg/dL)
              </StyledText>
              <StyledText className="w-1/4 text-center text-sm font-medium bg-avocado-2 rounded-[24px] py-1">
                비율{'\n'}(%)
              </StyledText>
            </StyledView>

            {ranges.map((item, index) => (
              <StyledView
                key={index}
                className="flex-row justify-between items-center mb-2 px-2">
                <StyledText className="w-1/4 text-base font-semibold">
                  {item.label}
                </StyledText>
                <StyledText className="w-1/4 text-center text-base font-bold bg-yogurt-2 rounded-[24px] py-2">
                  {item.range}
                </StyledText>
                <StyledText className="w-1/4 text-center text-base font-bold bg-yogurt-2 rounded-[24px] py-2">
                  {item.ratio}
                </StyledText>
              </StyledView>
            ))}

            <StyledPressable
              onPress={onClose}
              className="bg-gray-6 mt-6 py-3 rounded-xl">
              <StyledText className="text-center text-lg font-semibold text-neutral-dark200">
                등록하기
              </StyledText>
            </StyledPressable>
          </StyledView>
        </View>
      </StyledView>
    </Modal>
  );
};

export default GlucoseGoal;
