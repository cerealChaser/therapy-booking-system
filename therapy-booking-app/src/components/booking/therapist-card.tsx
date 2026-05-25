import { Pressable, Text, View } from 'react-native';

import { Therapist } from '@/features/booking/data';
import { bookingStyles, therapistAccent } from '@/features/booking/booking-theme';

type TherapistCardProps = {
  therapist: Therapist;
  onPress: () => void;
};

export function TherapistCard({ therapist, onPress }: TherapistCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [bookingStyles.therapistCard, pressed && bookingStyles.buttonPressed]}>
      <View style={[bookingStyles.therapistAccent, { backgroundColor: therapistAccent[therapist.accent] }]} />
      <View style={bookingStyles.therapistHeader}>
        <Text style={bookingStyles.therapistName}>{therapist.name}</Text>
        <Text style={bookingStyles.therapistRating}>{therapist.rating} / 5</Text>
      </View>
      <Text style={bookingStyles.therapistTitle}>{therapist.title}</Text>
      <Text style={bookingStyles.therapistBio}>{therapist.bio}</Text>
      <View style={bookingStyles.tagRow}>
        {therapist.focusAreas.map((focusArea) => (
          <View key={focusArea} style={bookingStyles.tag}>
            <Text style={bookingStyles.tagText}>{focusArea}</Text>
          </View>
        ))}
      </View>
      <Text style={bookingStyles.therapistLink}>View full profile</Text>
    </Pressable>
  );
}
