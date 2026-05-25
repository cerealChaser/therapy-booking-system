import { Pressable, Text } from 'react-native';

import { bookingStyles } from '@/features/booking/booking-theme';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
}: PrimaryButtonProps) {
  const buttonStyle = variant === 'secondary' ? bookingStyles.secondaryActionButton : bookingStyles.primaryButton;
  const textStyle =
    variant === 'secondary' ? bookingStyles.secondaryActionButtonText : bookingStyles.primaryButtonText;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        buttonStyle,
        pressed && !disabled ? bookingStyles.buttonPressed : null,
        disabled ? bookingStyles.buttonDisabled : null,
      ]}>
      <Text style={[textStyle, disabled ? bookingStyles.buttonTextDisabled : null]}>{label}</Text>
    </Pressable>
  );
}
