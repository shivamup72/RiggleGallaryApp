# 📱 Awesome Gallery App

A professional React Native image gallery application with advanced features including image selection, full-screen viewing with zoom/pan, and persistent storage.

## ✨ Features

- **Image Selection**: Pick single or multiple images from device gallery
- **Grid Display**: Beautiful 3-column grid layout with equal spacing
- **Full-Screen Viewer**: View images in full-screen with pinch-to-zoom and pan
- **Edit Mode**: Select and delete multiple images
- **Persistent Storage**: Images remain after app restart using AsyncStorage
- **Interactive UI**:
  - Smooth animations and transitions
  - Tap to hide/show controls in full-screen view
  - Visual selection indicators
  - Pagination dots for multiple images
- **Professional Design**: Modern, clean UI with attention to detail

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ImageCard.tsx   # Grid image card with selection
│   └── ScreenView.tsx  # Base screen wrapper
├── screens/            # Main app screens
│   ├── GalleryScreen.tsx        # Main gallery view
│   └── FullScreenImage.tsx      # Full-screen image viewer
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── utils/             # Utilities and helpers
│   ├── storage.ts     # AsyncStorage persistence
│   ├── helper.ts      # Responsive scaling functions
│   └── types.ts       # TypeScript type definitions
└── constants/         # App constants
    └── Colors.ts      # Color palette
```

## 🚀 Getting Started

> **Note**: Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

## 📦 Dependencies

### Core Dependencies

- **React Native 0.79**: Latest stable version
- **React Navigation**: Native stack navigation
- **react-native-image-picker**: Image selection from gallery
- **react-native-image-viewing**: Full-screen image viewer with zoom
- **AsyncStorage**: Local data persistence
- **react-native-vector-icons**: Icon library

### Dev Dependencies

- **TypeScript**: Type safety
- **ESLint**: Code linting
- **Jest**: Unit testing

## 🎨 Key Features Implementation

### 1. Image Selection

Uses `react-native-image-picker` to access device gallery with proper permissions handling.

### 2. Grid Layout

3-column responsive grid using FlatList with:

- Equal spacing between items
- Aspect ratio maintained
- Optimized rendering with `memo` and `useCallback`

### 3. Full-Screen Viewer

- Pinch-to-zoom and pan gestures
- Swipe between images
- Tap to hide/show controls
- Smooth fade animations
- Pagination indicators

### 4. Edit Mode

- Long-press or tap Edit button to enter selection mode
- Visual selection indicators with animations
- Bulk delete with confirmation dialog

### 5. Data Persistence

AsyncStorage implementation for:

- Saving selected images
- Loading on app restart
- Error handling

## 🔧 Technical Highlights

- **Performance Optimizations**:

  - React.memo for component memoization
  - useCallback for function memoization
  - useMemo for expensive computations
  - Proper cleanup in useEffect hooks

- **Type Safety**:

  - Full TypeScript implementation
  - Proper interface definitions
  - Type-safe navigation

- **Code Quality**:

  - Clean code principles
  - Separation of concerns
  - Reusable components
  - Proper error handling

- **UX Enhancements**:
  - Smooth animations using Animated API
  - InteractionManager for smooth transitions
  - Responsive design
  - Accessibility labels

## 📱 Permissions

### Android

Already configured in `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

### iOS

Add to `Info.plist`:

```xml
<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs access to your photo library to display images.</string>
```

## 🧪 Testing

```sh
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created as an interview assignment demonstrating:

- React Native proficiency
- Clean code practices
- UI/UX design skills
- Performance optimization
- TypeScript expertise

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
