export type IntakeQuestion = {
  id: string;
  prompt: string;
  options: string[];
};

export type TherapistReview = {
  name: string;
  context: string;
  comment: string;
};

export type Therapist = {
  slug: string;
  name: string;
  title: string;
  bio: string;
  longBio: string;
  focusAreas: string[];
  qualifications: string[];
  languages: string[];
  experience: string;
  sessionStyle: string;
  availability: string;
  therapistComment: string;
  rating: string;
  accent: 'sage' | 'peach' | 'mist';
  reviews: TherapistReview[];
};

export const consentChecklist = [
  'Therapy can support emotional wellbeing, but it is not a substitute for emergency mental health or medical care.',
  'What you share during the booking process should be truthful, but you only need to disclose what feels necessary for matching.',
  'If you are in immediate danger or concerned about harming yourself or someone else, please contact local emergency services or a crisis line now.',
  'Your preferred therapist may not always be immediately available, so this directory should be treated as a starting point rather than a guarantee.',
];

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: 'support',
    prompt: 'What kind of support feels most important right now?',
    options: ['Anxiety and overthinking', 'Relationship support', 'Life direction and identity', 'Emotional burnout'],
  },
  {
    id: 'pace',
    prompt: 'What kind of session pace feels most comfortable to you?',
    options: ['Gentle and reflective', 'Practical and structured', 'Warm and conversational', 'A balance of both'],
  },
  {
    id: 'focus',
    prompt: 'What would help you feel safer in your first session?',
    options: ['Clear grounding tools', 'Space to talk freely', 'Help organizing thoughts', 'Someone who understands family dynamics'],
  },
];

export const therapists: Therapist[] = [
  {
    slug: 'maya-rahman',
    name: 'Dr. Maya Rahman',
    title: 'Counselling Psychologist',
    bio: 'Works gently with anxiety, relationship strain, and emotional overwhelm for adults who need both warmth and clarity.',
    longBio:
      'Maya blends trauma-informed care with practical coping tools. Her sessions are especially helpful for clients who feel stuck in cycles of overthinking, conflict avoidance, or self-doubt.',
    focusAreas: ['Anxiety', 'Relationships', 'Emotional regulation'],
    qualifications: [
      'PhD in Counselling Psychology',
      'Registered Psychologist with 11 years of clinical practice',
      'Certified in Emotionally Focused Therapy and CBT-informed interventions',
    ],
    languages: ['English', 'Bahasa Melayu'],
    experience: '11 years',
    sessionStyle: 'Gentle structure with practical tools',
    availability: 'Weekdays, 10:00 AM to 6:00 PM',
    therapistComment:
      'You do not need to arrive with perfect words. We can start with the part of your story that feels easiest to hold together today.',
    rating: '4.9',
    accent: 'sage',
    reviews: [
      {
        name: 'Aina',
        context: 'Client focused on anxiety',
        comment: 'I felt calmer after the first session because she helped me slow down without making me feel rushed or judged.',
      },
      {
        name: 'Marcus',
        context: 'Client navigating relationship conflict',
        comment: 'She asked thoughtful questions that helped me understand my reactions instead of just feeling ashamed of them.',
      },
    ],
  },
  {
    slug: 'jonathan-lee',
    name: 'Jonathan Lee',
    title: 'Licensed Marriage and Family Therapist',
    bio: 'Supports clients through loneliness, communication struggles, and family patterns that keep repeating.',
    longBio:
      'Jonathan creates a steady and approachable environment for clients who feel isolated or disconnected. He often works with adults who want healthier boundaries, clearer communication, and more self-trust.',
    focusAreas: ['Loneliness', 'Family dynamics', 'Communication'],
    qualifications: [
      'Master of Science in Marriage and Family Therapy',
      'Licensed therapist with 8 years of practice',
      'Advanced training in attachment-informed therapy and narrative therapy',
    ],
    languages: ['English', 'Mandarin'],
    experience: '8 years',
    sessionStyle: 'Warm, conversational, insight-driven',
    availability: 'Evenings and Saturdays',
    therapistComment:
      'If relationships have felt confusing or draining, we can make room for both your pain and your hope while building new patterns.',
    rating: '4.8',
    accent: 'peach',
    reviews: [
      {
        name: 'Farah',
        context: 'Client recovering from burnout',
        comment: 'He made it easier to talk about feeling alone in a room full of people, which I had never said out loud before.',
      },
      {
        name: 'Daniel',
        context: 'Client working on family boundaries',
        comment: 'I appreciated how grounded and patient he was when conversations felt emotionally messy.',
      },
    ],
  },
  {
    slug: 'sophie-tan',
    name: 'Sophie Tan',
    title: 'Clinical Therapist',
    bio: 'Helps clients who feel lost, emotionally exhausted, or unsure how to reconnect with themselves after hard seasons.',
    longBio:
      'Sophie brings a reflective, compassionate style that suits people navigating identity questions, transitions, and chronic self-criticism. She focuses on helping clients feel less alone inside their own mind.',
    focusAreas: ['Life transitions', 'Self-worth', 'Stress recovery'],
    qualifications: [
      'Master of Clinical Mental Health Counseling',
      'Registered clinical therapist with 6 years of experience',
      'Trained in mindfulness-based therapy and acceptance-based approaches',
    ],
    languages: ['English'],
    experience: '6 years',
    sessionStyle: 'Reflective, spacious, grounding',
    availability: 'Weekdays, 12:00 PM to 8:00 PM',
    therapistComment:
      'Feeling lost does not mean you have failed. Sometimes it is simply the sign that your old way of coping no longer fits who you are becoming.',
    rating: '4.9',
    accent: 'mist',
    reviews: [
      {
        name: 'Priya',
        context: 'Client exploring identity and purpose',
        comment: 'I left our sessions feeling more connected to myself instead of feeling like I had to perform progress.',
      },
      {
        name: 'Wei Jun',
        context: 'Client dealing with emotional fatigue',
        comment: 'Her approach felt soft but not vague. I got both compassion and tools I could actually use between sessions.',
      },
    ],
  },
];

export function findTherapistBySlug(slug?: string) {
  return therapists.find((therapist) => therapist.slug === slug);
}
