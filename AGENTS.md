# Expo SDK 54

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any Expo-specific code.

Key differences vs. later SDKs:
- Audio library is `expo-av` — use `Audio.Sound.createAsync()` / `playAsync()` / `unloadAsync()`
- `expo-audio` does NOT exist in SDK 54 (ships in SDK 55+)
- React 18.3.1, React Native 0.76.9, TypeScript ~5.3.3
- New Architecture is available but opt-in (not default) in SDK 54
