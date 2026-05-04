import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChalkboardBackground from '../components/ChalkboardBackground';
import WoodenButton from '../components/WoodenButton';
import { COLORS, SPACING } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  return (
    <ChalkboardBackground>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>HANGMAN</Text>
            <Text style={styles.subtitle}>CHALKBOARD EDITION</Text>
          </View>

          <View style={styles.menu}>
            <WoodenButton 
              title="PLAY NOW" 
              onPress={() => navigation.navigate('Game')} 
            />
            <WoodenButton 
              title="HOW TO PLAY" 
              onPress={() => {}} 
            />
          </View>
        </View>
      </SafeAreaView>
    </ChalkboardBackground>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 64,
    color: '#FFF',
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 20,
    color: COLORS.gold,
    fontWeight: 'bold',
    marginTop: -10,
  },
  menu: {
    width: '100%',
    gap: SPACING.lg,
  },
});

export default HomeScreen;
