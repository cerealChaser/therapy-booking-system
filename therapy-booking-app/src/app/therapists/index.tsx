import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { PrimaryButton } from '@/components/booking/primary-button';
import { SectionCard } from '@/components/booking/section-card';
import { TherapistCard } from '@/components/booking/therapist-card';
import { therapists } from '@/features/booking/data';
import { bookingStyles } from '@/features/booking/booking-theme';

export default function TherapistDirectoryScreen() {
  return (
    <View style={bookingStyles.screen}>
      <View style={bookingStyles.backgroundOrbTop} />
      <View style={bookingStyles.backgroundOrbBottom} />

      <SafeAreaView style={bookingStyles.safeArea}>
        <ScrollView contentContainerStyle={bookingStyles.pageContent} showsVerticalScrollIndicator={false}>
          <View style={bookingStyles.heroBlockCompact}>
            <Text style={bookingStyles.eyebrow}>Therapist directory</Text>
            <Text style={bookingStyles.sectionTitle}>Find someone whose presence feels right.</Text>
            <Text style={bookingStyles.sectionSubtitle}>
              Each profile includes qualifications, areas of support, client reflections, and a
              short note from the therapist.
            </Text>
          </View>

          <SectionCard title="Available therapists" subtitle="Hardcoded sample data for the current prototype.">
            <View style={bookingStyles.cardStack}>
              {therapists.map((therapist) => (
                <TherapistCard
                  key={therapist.slug}
                  therapist={therapist}
                  onPress={() => router.push(`/therapists/${therapist.slug}`)}
                />
              ))}
            </View>
          </SectionCard>

          <PrimaryButton label="Return to welcome page" onPress={() => router.push('/')} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
