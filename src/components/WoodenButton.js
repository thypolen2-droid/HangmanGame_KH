import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ImageBackground, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { useAudioPlayer } from 'expo-audio';

const WoodenButton = ({ title, onPress, style, textStyle, disabled }) => {
  // const player = useAudioPlayer(require('../assets/sounds/click.mp3'));

  const handlePress = () => {
    /*
    if (player) {
      player.play();
    }
    */
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.buttonContainer, style]}
    >
      <ImageBackground
        source={require('../../assets/textures/wood.png')}
        style={styles.woodBackground}
        imageStyle={styles.imageStyle}
      >
        <View style={[styles.innerShadow, disabled && styles.disabledOverlay]}>
          <Text style={[styles.text, textStyle]}>{title}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  woodBackground: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    borderRadius: 12,
  },
  innerShadow: {
    width: '100%',
    alignItems: 'center',
  },
  text: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  disabledOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
});

export default WoodenButton;
