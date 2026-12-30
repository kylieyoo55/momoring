# Momoring (sample mobile app)

An Expo (React Native + TypeScript) sample of the Momoring PRD for iOS and Android.
The UI follows the locked showcase mockups: cream/peach/coral palette, clay mascots, rounded cards, the 6-node path and the fixed 4-tab bar.

## Run it

```bash
npm install
npx expo start          # scan the QR code with Expo Go (iOS / Android)
```

## What's inside

- **Onboarding:** I speak (English / 한국어) + name → Choose Your Language (5 mascots; English speakers don't see the English card) → Choose Your Goal (Speak with Locals / Exam Prep with that language's exam chips) → How much do you know? (level + Quick Level Test or Start from Basics).
- **Learn:** home dashboard (greeting, streak, weekly XP, daily goal, Today's Lesson) → Chapter 1 learning path → 6-step lesson loop:
  1. New Words (flashcards + Translate the Word)
  2. Review & Practice (Listening Quiz + word quiz)
  3. Situation Dialogue (café scene, tap-to-play lines, comprehension, fill the blanks)
  4. Sentence Builder (word blocks)
  5. Listen & Speak (TTS model + pronunciation card)
  6. Final Test (mixed; pass at ≥ 85%) → Lesson complete
- **Review:** missed words are saved in an SRS queue you can drill.
- **Tryout:** a mock test for the selected exam track.
- **Profile:** stats, switch speaking/learning language, goal, reset.
- Hearts (5 lives), XP, streak and progress are saved on the device (AsyncStorage).

## Native language

`src/i18n.ts` holds the helper lines (English / Korean). `src/content.ts` holds Chapter 1 for zh / ja / tr / id / en, with every meaning in both English and Korean.
Headings stay in English, as in the mockups. The helper line under each heading, the hints and the translations change to the learner's language.

## Notes / next steps

- **Mascot art** in `assets/img` is cut from the mockup sheets. Replace it with the 1024px transparent PNG / Lottie exports from the PRD; `src/images.ts` lists every file.
- **Audio** uses Google Cloud TTS (Chirp3-HD) with Firebase Storage & browser caching, plus on-device TTS fallback (`expo-speech`).
- **Pronunciation scoring is a demo** (it shows a random 86–98% score). Real scoring needs a speech-recognition module (for example `expo-speech-recognition`) in a development build, because Expo Go can't load it.
- Only Chapter 1 is included, with smaller exercise counts than the PRD (for example 12 items in step 1 instead of 30).
- Auth, learning progress, and subscriptions run on Firebase (Auth, Cloud Firestore, Cloud Functions).
