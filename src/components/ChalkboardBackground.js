import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/theme';

const ChalkboardBackground = ({ children }) => {
  return (
    <ImageBackground
      source={require('../../assets/textures/chalkboard.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {children}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.chalkboard,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // Subtle darken
  },
});

export default ChalkboardBackground;
