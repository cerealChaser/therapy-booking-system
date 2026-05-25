import { Pressable, Text, View } from 'react-native';

import { IntakeQuestion } from '@/features/booking/data';
import { bookingStyles } from '@/features/booking/booking-theme';

type QuestionCardProps = {
  question: IntakeQuestion;
  selectedValue?: string;
  disabled?: boolean;
  onSelect: (value: string) => void;
};

export function QuestionCard({
  question,
  selectedValue,
  disabled = false,
  onSelect,
}: QuestionCardProps) {
  return (
    <View style={bookingStyles.questionCard}>
      <Text style={bookingStyles.questionPrompt}>{question.prompt}</Text>
      <View style={bookingStyles.optionList}>
        {question.options.map((option) => {
          const isSelected = selectedValue === option;

          return (
            <Pressable
              key={option}
              disabled={disabled}
              onPress={() => onSelect(option)}
              style={({ pressed }) => [
                bookingStyles.optionChip,
                isSelected ? bookingStyles.optionChipSelected : null,
                pressed && !disabled ? bookingStyles.buttonPressed : null,
                disabled ? bookingStyles.optionChipDisabled : null,
              ]}>
              <Text style={isSelected ? bookingStyles.optionChipTextSelected : bookingStyles.optionChipText}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
