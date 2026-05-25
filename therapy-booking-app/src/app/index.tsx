import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { PrimaryButton } from '@/components/booking/primary-button';
import { QuestionCard } from '@/components/booking/question-card';
import { SectionCard } from '@/components/booking/section-card';
import { consentChecklist, intakeQuestions } from '@/features/booking/data';
import { bookingStyles } from '@/features/booking/booking-theme';

export default function WelcomeScreen() {
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [isConsentVisible, setIsConsentVisible] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questionnaireReady = useMemo(
    () => intakeQuestions.every((question) => Boolean(answers[question.id])),
    [answers]
  );

  return (
    <View style={bookingStyles.screen}>
      <View style={bookingStyles.backgroundOrbTop} />
      <View style={bookingStyles.backgroundOrbBottom} />

      <SafeAreaView style={bookingStyles.safeArea}>
        <ScrollView contentContainerStyle={bookingStyles.pageContent} showsVerticalScrollIndicator={false}>
          <View style={bookingStyles.heroBlock}>
            <Text style={bookingStyles.eyebrow}>Therapy booking, made gentler</Text>
            <Text style={bookingStyles.heroTitle}>A calm first step when life feels heavy.</Text>
            <Text style={bookingStyles.heroBody}>
              We designed this space to feel steady and human for people navigating anxiety,
              loneliness, relationship strain, overthinking, and emotional overwhelm.
            </Text>

            <View style={bookingStyles.pillRow}>
              <View style={bookingStyles.infoPill}>
                <Text style={bookingStyles.infoPillText}>Confidential support</Text>
              </View>
              <View style={bookingStyles.infoPill}>
                <Text style={bookingStyles.infoPillText}>Simple matching flow</Text>
              </View>
              <View style={bookingStyles.infoPill}>
                <Text style={bookingStyles.infoPillText}>No pressure to share everything</Text>
              </View>
            </View>
          </View>

          <SectionCard
            title="What to expect"
            subtitle="Before browsing therapists, we’ll ask for consent and a short check-in so the experience feels more supportive and less overwhelming.">
            <View style={bookingStyles.stepList}>
              <View style={bookingStyles.stepItem}>
                <Text style={bookingStyles.stepNumber}>1</Text>
                <View style={bookingStyles.stepCopy}>
                  <Text style={bookingStyles.stepTitle}>Read the consent form</Text>
                  <Text style={bookingStyles.stepDescription}>
                    A simple summary of privacy, boundaries, and emergency expectations.
                  </Text>
                </View>
              </View>
              <View style={bookingStyles.stepItem}>
                <Text style={bookingStyles.stepNumber}>2</Text>
                <View style={bookingStyles.stepCopy}>
                  <Text style={bookingStyles.stepTitle}>Complete a gentle questionnaire</Text>
                  <Text style={bookingStyles.stepDescription}>
                    A few prompts to help you choose a therapist that fits your needs.
                  </Text>
                </View>
              </View>
              <View style={bookingStyles.stepItem}>
                <Text style={bookingStyles.stepNumber}>3</Text>
                <View style={bookingStyles.stepCopy}>
                  <Text style={bookingStyles.stepTitle}>Browse therapist profiles</Text>
                  <Text style={bookingStyles.stepDescription}>
                    See qualifications, focus areas, client reviews, and therapist notes.
                  </Text>
                </View>
              </View>
            </View>
          </SectionCard>

          <SectionCard
            title="Quick check-in"
            subtitle={
              consentAccepted
                ? 'Answer as much as feels comfortable. There are no right answers here.'
                : 'The questionnaire unlocks after the consent form is acknowledged.'
            }>
            {!consentAccepted ? (
              <View style={bookingStyles.pendingConsentBanner}>
                <View style={bookingStyles.pendingConsentCopy}>
                  <Text style={bookingStyles.pendingConsentTitle}>Consent still needed</Text>
                  <Text style={bookingStyles.pendingConsentText}>
                    Reopen the form whenever you are ready. The questionnaire will stay locked
                    until it is acknowledged.
                  </Text>
                </View>
                <PrimaryButton label="Open consent form" onPress={() => setIsConsentVisible(true)} />
              </View>
            ) : null}

            <View style={!consentAccepted && bookingStyles.disabledBlock}>
              {intakeQuestions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  selectedValue={answers[question.id]}
                  disabled={!consentAccepted}
                  onSelect={(value) =>
                    setAnswers((currentAnswers) => ({
                      ...currentAnswers,
                      [question.id]: value,
                    }))
                  }
                />
              ))}
            </View>

            <PrimaryButton
              label="Continue to therapist directory"
              onPress={() => router.push('/therapists')}
              disabled={!consentAccepted || !questionnaireReady}
            />
          </SectionCard>
        </ScrollView>
      </SafeAreaView>

      {isConsentVisible ? (
        <View style={bookingStyles.overlay}>
          <View style={bookingStyles.overlayCard}>
            <Text style={bookingStyles.overlayEyebrow}>Consent form</Text>
            <Text style={bookingStyles.overlayTitle}>Please read this before continuing.</Text>
            <Text style={bookingStyles.overlayBody}>
              This booking experience is for arranging therapy support, not emergency care. By
              continuing, you confirm you understand the points below.
            </Text>

            <View style={bookingStyles.consentList}>
              {consentChecklist.map((item) => (
                <View key={item} style={bookingStyles.consentItem}>
                  <Text style={bookingStyles.consentBullet}>•</Text>
                  <Text style={bookingStyles.consentText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={bookingStyles.overlayActions}>
              <Pressable style={bookingStyles.secondaryButton} onPress={() => setIsConsentVisible(false)}>
                <Text style={bookingStyles.secondaryButtonText}>Review later</Text>
              </Pressable>
              <PrimaryButton
                label="I understand and agree"
                onPress={() => {
                  setConsentAccepted(true);
                  setIsConsentVisible(false);
                }}
              />
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}
