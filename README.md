# Darts Practice App 🎯

A React Native darts practice application built with Expo for tracking your darts games.

## Features

- **Count Up**: 8-round game mode to maximize your score
- **01 Game**: Classic 301, 501, and 701 games with bust detection
- **Cricket**: Standard cricket game with hit tracking
- Multi-language support (English, Japanese, Spanish)

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npm start
   ```

   Or use Expo CLI directly:

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go)

## Project Structure

- `app/` - Main application screens and navigation
  - `(tabs)/` - Tab-based navigation screens
  - `count-up.tsx` - Count Up game mode
  - `zero-one.tsx` - 01 game modes (301/501/701)
  - `cricket.tsx` - Cricket game mode
- `components/` - Reusable UI components
- `i18n/` - Internationalization files
- `types/` - TypeScript type definitions

## Learn more

To learn more about developing with Expo, check out:

- [Expo documentation](https://docs.expo.dev/)
- [React Native documentation](https://reactnative.dev/)
