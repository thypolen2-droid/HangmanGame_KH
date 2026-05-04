import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChalkboardBackground from '../components/ChalkboardBackground';
import HangmanDrawing from '../components/HangmanDrawing';
import KhmerKeyboard from '../components/KhmerKeyboard';
import { COLORS, SPACING } from '../constants/theme';
import { getRandomWord, isGameWon, isGameLost, getEasyModeTiles } from '../utils/gameLogic';

const MAX_GUESSES = 6;
const { width } = Dimensions.get('window');

const GameScreen = ({ navigation }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'kh'
  const [mode, setMode] = useState('advanced'); // 'easy' or 'advanced'
  const [easyTiles, setEasyTiles] = useState([]);
  const [gameState, setGameState] = useState({
    word: '',
    tokens: [],
    category: '',
    guessedLetters: [],
    wrongGuesses: 0,
    status: 'playing', // playing, won, lost
  });

  useEffect(() => {
    startNewGame(language, mode);
  }, [language, mode]);

  const startNewGame = (lang = language, gameMode = mode) => {
    const { word, tokens, category } = getRandomWord(lang, gameMode);
    
    if (lang === 'kh' && gameMode === 'easy') {
      const tiles = getEasyModeTiles(lang, category, tokens);
      setEasyTiles(tiles);
    }

    setGameState({
      word,
      tokens,
      category,
      guessedLetters: [],
      wrongGuesses: 0,
      status: 'playing',
    });
  };

  const handleGuess = (letter) => {
    if (gameState.status !== 'playing' || gameState.guessedLetters.includes(letter)) return;

    const isCorrect = gameState.tokens.includes(letter);
    const newGuessedLetters = [...gameState.guessedLetters, letter];
    const newWrongGuesses = isCorrect ? gameState.wrongGuesses : gameState.wrongGuesses + 1;

    let newStatus = 'playing';
    if (isGameWon(gameState.tokens, newGuessedLetters)) {
      newStatus = 'won';
    } else if (newWrongGuesses >= MAX_GUESSES) {
      newStatus = 'lost';
    }

    setGameState({
      ...gameState,
      guessedLetters: newGuessedLetters,
      wrongGuesses: newWrongGuesses,
      status: newStatus,
    });
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'kh' : 'en';
    setLanguage(newLang);
  };

  const toggleMode = () => {
    setMode(prev => prev === 'easy' ? 'advanced' : 'easy');
  };

  const renderWord = () => {
    return (
      <View style={styles.wordContainer}>
        {gameState.tokens.map((token, index) => (
          <View key={index} style={styles.letterContainer}>
            <Text style={styles.letterText}>
              {gameState.guessedLetters.includes(token) || gameState.status === 'lost' ? token : ''}
            </Text>
            <View style={styles.underline} />
          </View>
        ))}
      </View>
    );
  };

  const renderEnglishKeyboard = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return (
      <View style={styles.keyboard}>
        {alphabet.map(letter => {
          const isGuessed = gameState.guessedLetters.includes(letter);
          return (
            <TouchableOpacity
              key={letter}
              onPress={() => handleGuess(letter)}
              disabled={isGuessed || gameState.status !== 'playing'}
              style={[
                styles.key,
                isGuessed && styles.keyDisabled
              ]}
            >
              <Text style={styles.keyText}>{letter}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  const renderEasyModeKeyboard = () => {
    return (
      <ScrollView contentContainerStyle={styles.easyKeyboard}>
        {easyTiles.map((tile, index) => {
          const isGuessed = gameState.guessedLetters.includes(tile);
          return (
            <TouchableOpacity
              key={`${tile}-${index}`}
              onPress={() => handleGuess(tile)}
              disabled={isGuessed || gameState.status !== 'playing'}
              style={[
                styles.easyKey,
                isGuessed && styles.keyDisabled
              ]}
            >
              <Text style={styles.easyKeyText}>{tile}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <ChalkboardBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={toggleLanguage} style={styles.langToggle}>
              <Text style={styles.langToggleText}>{language === 'en' ? 'EN' : 'KH'}</Text>
            </TouchableOpacity>
            {language === 'kh' && (
              <TouchableOpacity onPress={toggleMode} style={styles.modeToggle}>
                <Text style={styles.modeToggleText}>
                  {mode === 'easy' ? 'EASY' : 'ADV'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.categoryText}>{gameState.category}</Text>
            <Text style={styles.guessesText}>Mistakes: {gameState.wrongGuesses}/{MAX_GUESSES}</Text>
          </View>
        </View>

        <View style={styles.hangmanContainer}>
           <HangmanDrawing wrongGuesses={gameState.wrongGuesses} />
        </View>

        {renderWord()}

        <View style={styles.inputArea}>
          {gameState.status === 'playing' ? (
            language === 'en' ? renderEnglishKeyboard() : (
              mode === 'easy' ? renderEasyModeKeyboard() : (
                <KhmerKeyboard 
                  onGuess={handleGuess} 
                  guessedLetters={gameState.guessedLetters}
                  status={gameState.status}
                />
              )
            )
          ) : (
            <View style={styles.resultContainer}>
              <Text style={[styles.resultText, gameState.status === 'won' ? styles.wonText : styles.lostText]}>
                {gameState.status === 'won' ? 'YOU WON!' : 'GAME OVER'}
              </Text>
              <Text style={styles.correctWordText}>
                Correct word: {gameState.word}
              </Text>
              <TouchableOpacity onPress={() => startNewGame()} style={styles.playAgainButton}>
                <Text style={styles.playAgainText}>PLAY AGAIN</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    </ChalkboardBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  langToggle: {
    backgroundColor: COLORS.gold,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  langToggleText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  modeToggle: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  modeToggleText: {
    color: COLORS.gold,
    fontWeight: 'bold',
    fontSize: 10,
  },
  headerInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputArea: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  categoryText: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  guessesText: {
    color: '#FFF',
    fontSize: 16,
  },
  hangmanContainer: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.md,
  },
  wordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: SPACING.xl,
    paddingHorizontal: 10,
  },
  letterContainer: {
    alignItems: 'center',
    marginHorizontal: 4,
    marginBottom: 10,
  },
  letterText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    minWidth: 20,
    textAlign: 'center',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  underline: {
    height: 2,
    width: 24,
    backgroundColor: COLORS.gold,
    marginTop: 2,
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  key: {
    width: 40,
    height: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  keyText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  easyKeyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  easyKey: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    minWidth: 60,
    alignItems: 'center',
  },
  easyKeyText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKhmer-Bold',
  },
  keyDisabled: {
    opacity: 0.2,
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  resultText: {
    fontSize: 40,
    fontWeight: '900',
    marginBottom: 5,
  },
  correctWordText: {
    color: '#AAA',
    fontSize: 16,
    marginBottom: 20,
    fontFamily: 'NotoSansKhmer-Regular',
  },
  wonText: {
    color: COLORS.green,
  },
  lostText: {
    color: COLORS.red,
  },
  playAgainButton: {
    backgroundColor: COLORS.gold,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  playAgainText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GameScreen;
