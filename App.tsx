/**
 * App.js
 * Main entry point for ResponsiveDashboardApp
 */

import React, {useEffect} from 'react';
import {StatusBar, SafeAreaView, StyleSheet, Platform} from 'react-native';
import DashboardScreen from './src/screens/DashboardScreen';
import Orientation from 'react-native-orientation-locker';
import {theme} from './src/styles/theme';

const App = () => {
  useEffect(() => {
    // Lock orientation to portrait for mobile, allow all for tablets
    Orientation.lockToPortrait();

    // Optionally, you can unlock for tablets
    // if (Platform.OS === 'ios' || Platform.OS === 'android') {
    //   Orientation.unlockAllOrientations();
    // }

    return () => {
      Orientation.unlockAllOrientations();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary.main}
      />
      <DashboardScreen />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
});

export default App;
