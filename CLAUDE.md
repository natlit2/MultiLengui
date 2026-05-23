@AGENTS.md

# MultiLengui

Android game app for pre-literate multilingual children (age ~5).
Teaches **spoken** English, German, Russian, Hebrew through play.

## Stack
- Expo SDK 54 (React Native 0.76, React 18, TypeScript 5.3)
- Navigation: React Navigation v7 native-stack
- Audio: expo-av (still present in SDK 54; removed in SDK 55+)
- Animations: react-native-reanimated ~3.16 + lottie-react-native 7.1
- 2D Graphics: @shopify/react-native-skia ~1.5
- Gestures: react-native-gesture-handler ~2.21
- Storage: @react-native-async-storage/async-storage 2.1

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

## Audio asset format
Use AAC (.m4a), 64 kbps, mono for all word clips. Better Android hardware decode than MP3.
Audio files: `assets/audio/<lang>/<wordId>.m4a`

## Audio API (expo-av SDK 54)
```ts
import { Audio } from 'expo-av';
await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, shouldDuckAndroid: true });
const { sound } = await Audio.Sound.createAsync(require('../assets/audio/en/cat.m4a'));
await sound.playAsync();
await sound.unloadAsync(); // always unload when done
```

## Lottie notes
Use `.json` format only — `.lottie` binary does not work in Expo managed workflow.

## RTL (Hebrew)
Use `I18nManager.forceRTL(true)` + `Updates.reloadAsync()` on language switch.
Use `marginStart`/`marginEnd` instead of `marginLeft`/`marginRight` everywhere.
Manually apply `transform: [{ scaleX: -1 }]` to directional icons when in RTL mode.

## Docs reference
Read https://docs.expo.dev/versions/v54.0.0/ before writing Expo-specific code.
