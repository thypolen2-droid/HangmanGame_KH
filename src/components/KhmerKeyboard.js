import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';

const { width } = Dimensions.get('window');

const KHMER_CONSONANTS = [
  'ក', 'ខ', 'គ', 'ឃ', 'ង',
  'ច', 'ឆ', 'ជ', 'ឈ', 'ញ',
  'ដ', 'ឋ', 'ឌ', 'ឍ', 'ណ',
  'ត', 'ថ', 'ទ', 'ធ', 'ន',
  'ប', 'ផ', 'ព', 'ភ', 'ម',
  'យ', 'រ', 'ល', 'វ', 'ស',
  'ហ', 'ឡ', 'អ'
];

const KHMER_VOWELS = [
  'ា', 'ិ', 'ី', 'ឹ', 'ឺ', 'ុ', 'ូ', 'ួ',
  'ើ', 'ឿ', 'ៀ', 'េ', 'ែ', 'ៃ', 'ោ', 'ៅ',
  'ុំ', 'ំ', 'ាំ', 'ះ', 'ុះ', 'េះ', 'ោះ'
];

const KHMER_SUBSCRIPTS = KHMER_CONSONANTS.map(c => '្' + c);

const KHMER_DIACRITICS = [
  '់', '៌', '៍', '៎', '៏', '័', '៑', 'ៈ'
];

const TABS = [
  { id: 'consonants', label: 'ព្យញ្ជនៈ', data: KHMER_CONSONANTS },
  { id: 'vowels', label: 'ស្រៈ', data: KHMER_VOWELS },
  { id: 'subscripts', label: 'ជើង', data: KHMER_SUBSCRIPTS },
  { id: 'marks', label: 'សញ្ញា', data: KHMER_DIACRITICS },
];

const KhmerKeyboard = ({ onGuess, guessedLetters, status }) => {
  const [activeTab, setActiveTab] = useState('consonants');

  const currentData = TABS.find(t => t.id === activeTab).data;

  return (
    <View style={styles.container}>
      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={[
              styles.tabItem,
              activeTab === tab.id && styles.activeTabItem
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.id && styles.activeTabLabel
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Keyboard Grid */}
      <ScrollView
        contentContainerStyle={styles.keyboardContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.keyboard}>
          {activeTab === 'consonants' && (
            <TouchableOpacity
              onPress={() => setActiveTab('subscripts')}
              style={[styles.key, styles.helperKey]}
            >
              <Text style={styles.helperKeyText}>{'\u25CC'}្ (ជើង)</Text>
            </TouchableOpacity>
          )}
          {currentData.map(char => {
            const isGuessed = guessedLetters.includes(char);
            const isSubscript = char.startsWith('្');

            return (
              <TouchableOpacity
                key={char}
                onPress={() => onGuess(char)}
                disabled={isGuessed || status !== 'playing'}
                style={[
                  styles.key,
                  isGuessed && styles.keyDisabled,
                  activeTab === 'subscripts' && styles.subscriptKey
                ]}
              >
                <Text style={[
                  styles.keyText,
                  isSubscript && styles.subscriptText
                ]}>
                  {isSubscript ? `\u25CC${char}` : char}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 350, // Increased height for better visibility
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeTabItem: {
    backgroundColor: COLORS.gold,
  },
  tabLabel: {
    color: '#DDD',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  activeTabLabel: {
    color: '#000',
  },
  keyboardContainer: {
    paddingBottom: 40,
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  key: {
    width: (width - 100) / 6, // Responsive key width
    height: 45, // Slightly taller
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  helperKey: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderColor: COLORS.gold,
    width: (width - 60) / 2.4, // Wider helper key
  },
  helperKeyText: {
    color: COLORS.gold,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  subscriptKey: {
    height: 70, // Taller for subscripts
  },
  keyText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  subscriptText: {
    fontSize: 28,
    marginTop: -5,
  },
  keyDisabled: {
    opacity: 0.1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
});

export default KhmerKeyboard;
