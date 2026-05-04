import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import { COLORS } from '../constants/theme';

const HangmanDrawing = ({ wrongGuesses }) => {
  const chalkColor = '#FFFFFF';
  const strokeWidth = 4;

  return (
    <View style={styles.container}>
      <Svg height="200" width="150" viewBox="0 0 150 200">
        {/* Gallows */}
        <Line x1="20" y1="180" x2="130" y2="180" stroke={chalkColor} strokeWidth={strokeWidth} />
        <Line x1="40" y1="180" x2="40" y2="20" stroke={chalkColor} strokeWidth={strokeWidth} />
        <Line x1="40" y1="20" x2="100" y2="20" stroke={chalkColor} strokeWidth={strokeWidth} />
        <Line x1="100" y1="20" x2="100" y2="40" stroke={chalkColor} strokeWidth={strokeWidth} />

        {/* Head */}
        {wrongGuesses > 0 && (
          <Circle cx="100" cy="55" r="15" stroke={chalkColor} strokeWidth={strokeWidth} fill="transparent" />
        )}

        {/* Body */}
        {wrongGuesses > 1 && (
          <Line x1="100" y1="70" x2="100" y2="120" stroke={chalkColor} strokeWidth={strokeWidth} />
        )}

        {/* Left Arm */}
        {wrongGuesses > 2 && (
          <Line x1="100" y1="85" x2="70" y2="105" stroke={chalkColor} strokeWidth={strokeWidth} />
        )}

        {/* Right Arm */}
        {wrongGuesses > 3 && (
          <Line x1="100" y1="85" x2="130" y2="105" stroke={chalkColor} strokeWidth={strokeWidth} />
        )}

        {/* Left Leg */}
        {wrongGuesses > 4 && (
          <Line x1="100" y1="120" x2="80" y2="160" stroke={chalkColor} strokeWidth={strokeWidth} />
        )}

        {/* Right Leg */}
        {wrongGuesses > 5 && (
          <Line x1="100" y1="120" x2="120" y2="160" stroke={chalkColor} strokeWidth={strokeWidth} />
        )}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default HangmanDrawing;
