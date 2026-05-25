import { Text, View } from 'react-native';

import { TherapistReview } from '@/features/booking/data';
import { bookingStyles } from '@/features/booking/booking-theme';

type ReviewCardProps = {
  review: TherapistReview;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <View style={bookingStyles.reviewCard}>
      <View style={bookingStyles.reviewHeader}>
        <Text style={bookingStyles.reviewName}>{review.name}</Text>
        <Text style={bookingStyles.reviewMeta}>{review.context}</Text>
      </View>
      <Text style={bookingStyles.reviewBody}>{review.comment}</Text>
    </View>
  );
}
