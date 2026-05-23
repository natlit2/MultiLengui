@AGENTS.md

# MultiLengui

Android game app for pre-literate multilingual children (age ~5).
Teaches **spoken** English, German, Russian, Hebrew through play.

## Stack
- Expo SDK 56 (React Native 0.85, React 19, TypeScript)
- Navigation: React Navigation v7 native-stack
- Audio: expo-av
- Animations: react-native-reanimated + lottie-react-native
- 2D Graphics: @shopify/react-native-skia
- Gestures: react-native-gesture-handler
- Storage: @react-native-async-storage/async-storage

## Key principles
- **Audio-first**: all core gameplay is driven by sound. Text is for parents only.
- **No reading required**: zero text in game flow.
- **Large touch targets**: minimum 80px — small fingers need big buttons.
- **RTL support**: Hebrew (`he`) requires `writingDirection: 'rtl'` and layout mirroring.
- **Offline-first**: all assets bundled; no network required during gameplay.

## Project structure
```
src/
  screens/          Home | LanguageSelect | Game
  components/
    characters/     Mascot (Lottie animated owl)
    ui/             SoundButton | StarRating | ...
  models/           Language | Word | GameSession
  services/         AudioService | ProgressService
  hooks/            useAudio | useProgress
  localization/     Parent-facing UI strings only
  constants/        theme | gameConfig | languages
  utils/            shuffle | ...
  navigation/       Stack navigator + route types

assets/
  audio/
    en/ de/ ru/ he/   .mp3 pronunciation clips
  images/
    characters/        mascot frames
    backgrounds/       scene backgrounds
    objects/           word illustration PNGs
    ui/                icons, splash, logo
  animations/          Lottie JSON files
  fonts/               custom rounded typeface
```

## Asset conventions
- Word audio files: `assets/audio/<lang>/<wordId>.mp3`
- Word images: `assets/images/objects/<wordId>.png` (512x512 min, no text)
- Lottie files: `assets/animations/<name>.json`

## Game modes (to be implemented)
1. **Listen & Tap** — hear a word, tap the matching picture from 4 options
2. **Find the Object** — hear a word, find it in a busy illustrated scene

## Docs reference
Read https://docs.expo.dev/versions/v56.0.0/ before writing Expo-specific code.
