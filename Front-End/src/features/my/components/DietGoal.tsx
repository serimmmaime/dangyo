import {View, Text, TextInput, Pressable, Modal} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledInput = styled(TextInput);
const StyledPressable = styled(Pressable);

interface DietGoalProps {
  visible: boolean;
  onClose: () => void;
}

const nutrients = [
  {label: '탄수화물', color: 'bg-[#B8CBA3]'},
  {label: '당류', color: 'bg-[#D3D94C]'},
  {label: '단백질', color: 'bg-[#5B9449]'},
  {label: '지방', color: 'bg-[#4E5D30]'},
];

const DietGoal = ({visible, onClose}: DietGoalProps) => {
  return (
    <Modal visible={visible} animationType="fade" transparent>
      <StyledView className="flex-1">
        <View className="flex-1 justify-end pb-16">
          <StyledView className="mx-4 bg-white rounded-3xl px-6 pt-6 pb-10">
            <StyledView className="items-center mb-6">
              <StyledView className="w-16 h-1 bg-avocado-2 rounded-full mb-4" />
              <StyledText className="text-lg font-semibold text-center">
                식단 목표를 설정해주세요
              </StyledText>
            </StyledView>

            {nutrients.map((item, idx) => (
              <StyledView
                key={idx}
                className="flex-row justify-center items-center mb-4 gap-4">
                <StyledText
                  className={`w-[90px] text-center text-base font-semibold text-black px-2 py-2 rounded-full ${item.color}`}>
                  {item.label}
                </StyledText>

                <StyledView className="flex-row ml-6 gap-2">
                  <StyledInput
                    placeholder="0"
                    keyboardType="numeric"
                    className="w-[70px] h-[40px] bg-white border border-gray rounded-full text-center text-base"
                  />
                  <StyledView className="w-[40px] h-[40px] bg-white border border-gray rounded-full justify-center items-center">
                    <StyledText className="text-base font-semibold">
                      g
                    </StyledText>
                  </StyledView>
                </StyledView>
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

export default DietGoal;
