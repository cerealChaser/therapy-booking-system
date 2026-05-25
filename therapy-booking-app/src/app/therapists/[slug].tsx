import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';

import { PrimaryButton } from '@/components/booking/primary-button';
import { ReviewCard } from '@/components/booking/review-card';
import { SectionCard } from '@/components/booking/section-card';
import { findTherapistBySlug } from '@/features/booking/data';
import { bookingStyles, therapistAccent } from '@/features/booking/booking-theme';

export default function TherapistDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const therapist = findTherapistBySlug(slug);

  if (!therapist) {
    return (
      <SafeAreaView style={bookingStyles.safeArea}>
        <View style={bookingStyles.notFoundState}>
          <Text style={bookingStyles.sectionTitle}>Therapist not found</Text>
          <Text style={bookingStyles.sectionSubtitle}>
            This profile may have been moved in the prototype.
          </Text>
          <PrimaryButton label="Back to directory" onPress={() => router.replace('/therapists')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={bookingStyles.screen}>
      <View style={bookingStyles.backgroundOrbTop} />
      <View style={bookingStyles.backgroundOrbBottom} />

      <SafeAreaView style={bookingStyles.safeArea}>
        <ScrollView contentContainerStyle={bookingStyles.pageContent} showsVerticalScrollIndicator={false}>
          <View style={bookingStyles.heroProfileCard}>
            <View
              style={[
                bookingStyles.profileAccent,
                { backgroundColor: therapistAccent[therapist.accent] },
              ]}
            />
            <Text style={bookingStyles.eyebrow}>Therapist profile</Text>
            <Text style={bookingStyles.heroTitle}>{therapist.name}</Text>
            <Text style={bookingStyles.profileRole}>{therapist.title}</Text>
            <Text style={bookingStyles.heroBody}>{therapist.bio}</Text>

            <View style={bookingStyles.metaGrid}>
              <View style={bookingStyles.metaPill}>
                <Text style={bookingStyles.metaLabel}>Experience</Text>
                <Text style={bookingStyles.metaValue}>{therapist.experience}</Text>
              </View>
              <View style={bookingStyles.metaPill}>
                <Text style={bookingStyles.metaLabel}>Session style</Text>
                <Text style={bookingStyles.metaValue}>{therapist.sessionStyle}</Text>
              </View>
              <View style={bookingStyles.metaPill}>
                <Text style={bookingStyles.metaLabel}>Languages</Text>
                <Text style={bookingStyles.metaValue}>{therapist.languages.join(', ')}</Text>
              </View>
            </View>
          </View>

          <SectionCard title="About this therapist" subtitle={therapist.longBio}>
            <View style={bookingStyles.tagRow}>
              {therapist.focusAreas.map((focusArea) => (
                <View key={focusArea} style={bookingStyles.tag}>
                  <Text style={bookingStyles.tagText}>{focusArea}</Text>
                </View>
              ))}
            </View>
          </SectionCard>

          <SectionCard title="Qualifications" subtitle="Professional training and background.">
            <View style={bookingStyles.bulletList}>
              {therapist.qualifications.map((qualification) => (
                <View key={qualification} style={bookingStyles.bulletItem}>
                  <Text style={bookingStyles.consentBullet}>•</Text>
                  <Text style={bookingStyles.bulletText}>{qualification}</Text>
                </View>
              ))}
            </View>
          </SectionCard>

          <SectionCard title="A note from the therapist" subtitle={therapist.therapistComment}>
            <View style={bookingStyles.availabilityCard}>
              <Text style={bookingStyles.availabilityLabel}>Typical availability</Text>
              <Text style={bookingStyles.availabilityValue}>{therapist.availability}</Text>
            </View>
          </SectionCard>

          <SectionCard title="Client reflections" subtitle={`Average rating: ${therapist.rating} / 5`}>
            <View style={bookingStyles.cardStack}>
              {therapist.reviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </View>
          </SectionCard>

          <View style={bookingStyles.inlineButtonGroup}>
            <PrimaryButton label="Back to directory" onPress={() => router.push('/therapists')} />
            <PrimaryButton label="Start again" variant="secondary" onPress={() => router.push('/')} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
