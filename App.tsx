import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { COLORS } from './src/constants/Colors';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <AppNavigator />
    </SafeAreaView>
  );
};

export default App;
