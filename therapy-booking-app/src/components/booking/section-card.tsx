import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { bookingStyles } from '@/features/booking/booking-theme';

type SectionCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function SectionCard({ title, subtitle, children }: SectionCardProps) {
  return (
    <View style={bookingStyles.sectionCard}>
      <View style={bookingStyles.sectionHeader}>
        <Text style={bookingStyles.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={bookingStyles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </View>
  );
}
