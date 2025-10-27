import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import CalcButton from './app/components/buttons/CalcButton';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CalculatorScreen from './app/screens/CalculatorScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
        <CalculatorScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
