import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React, { FC } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  title: string;
  onPress?(): void;
  styles: StyleProp<ViewStyle>;
}

const CalcButton: FC<Props> = props => {
  return (
    <Pressable
      style={[styles.buttonWrapper, props.styles]}
      onPress={props.onPress}
    >
      <Text style={[styles.buttonText]}>{props.title}</Text>
    </Pressable>
  );
};

export default CalcButton;

const styles = StyleSheet.create({
  buttonWrapper: {
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Orbitron',
    fontSize: 20,
  },
});
