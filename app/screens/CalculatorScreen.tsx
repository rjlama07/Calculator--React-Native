import { StyleSheet, Text, View, Dimensions } from 'react-native';
import React, { FC, useState } from 'react';
import CalcButton from '../components/buttons/CalcButton';

const screenHeight = Dimensions.get('window').height;
const btnGap = 5;
const screenWidth = Dimensions.get('window').width;
const btnHorizontalPadding = 5;
const buttonWidth = (screenWidth - btnGap * 4 - btnHorizontalPadding * 2) / 4;

const CalculatorScreen = () => {
  const buttons = ['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '.'];
  const [currentNums, setCurretNums] = useState<string[]>([]);
  const [result, setResult] = useState<number>(0);
  function handleButPress(item: string) {
    setCurretNums(pre => [...pre, item]);
  }

  function handleLastRemove() {
    const oldNumber: string[] = [...currentNums];
    oldNumber.pop();
    setCurretNums(oldNumber);
  }
  function handleClear() {
    setCurretNums([]);
    setResult(0);
  }
  function handleCalculate() {
    if (currentNums.length === 0) return;

    try {
      // Join the array into a single string like "23+4*5"
      const expression = currentNums.join('');

      // ⚠️ Use Function constructor instead of eval for safety
      // eslint-disable-next-line no-new-func
      const calculated = Function(`"use strict"; return (${expression})`)();

      // Optional: handle invalid results
      if (isNaN(calculated) || !isFinite(calculated)) {
        setResult(0);
      } else {
        setResult(calculated);
      }
    } catch (error) {
      setResult(0);
    }
  }
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      {/* Result area */}
      <View style={styles.result}>
        {/* Calculated Result */}
        <Text style={styles.resultText}>{result}</Text>
        {/* Calculation */}
        {currentNums.length > 0 && (
          <Text style={styles.calculation}>{currentNums.join('')}</Text>
        )}
      </View>
      {/* Buttons Area */}
      <View style={styles.buttonArea}>
        <CalcButton
          title="AC"
          onPress={handleClear}
          styles={styles.buttonStyle}
        />
        <CalcButton
          title="*"
          onPress={() => handleButPress('*')}
          styles={styles.buttonStyle}
        />
        <CalcButton
          title="/"
          onPress={() => handleButPress('/')}
          styles={styles.buttonStyle}
        />
        <CalcButton
          title="Del"
          onPress={handleLastRemove}
          styles={styles.buttonStyle}
        />
        {buttons.map(e => {
          return (
            <CalcButton
              onPress={() => {
                handleButPress(e);
              }}
              title={e}
              key={e}
              styles={styles.buttonStyle}
            />
          );
        })}
        <CalcButton
          title="0"
          onPress={() => handleButPress('0')}
          styles={[
            styles.buttonStyle,
            { width: buttonWidth * 3 + btnGap + btnHorizontalPadding },
          ]}
        />
        <CalcButton
          title="="
          onPress={handleCalculate}
          styles={styles.buttonStyle}
        />
      </View>
    </View>
  );
};

export default CalculatorScreen;

const styles = StyleSheet.create({
  result: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 16,
  },
  resultText: {
    fontFamily: 'Orbitron',
    fontWeight: 'bold',
    fontSize: 30,
    color: 'black',
  },
  calculation: {
    fontFamily: 'Orbitron',
    fontWeight: 700,
    fontSize: 25,
    color: 'black',
    opacity: 0.5,
  },
  buttonArea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: btnGap,
    paddingHorizontal: btnHorizontalPadding,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  buttonStyle: {
    width: buttonWidth,
    height: 80,
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 7,
  },
});
