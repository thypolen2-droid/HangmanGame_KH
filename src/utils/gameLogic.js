import { WORDS } from '../constants/words';
import { tokenizeKhmer } from './khmerTokenizer';

export const getRandomWord = (language, mode = 'advanced', category) => {
  const categories = WORDS[language];
  const selectedCategory = category || Object.keys(categories)[0];
  const wordList = categories[selectedCategory];
  const randomIndex = Math.floor(Math.random() * wordList.length);
  const wordData = wordList[randomIndex];
  
  let word, tokens;
  
  if (language === 'kh') {
    word = wordData.word;
    if (mode === 'easy') {
      tokens = wordData.syllables;
    } else {
      tokens = tokenizeKhmer(word);
    }
  } else {
    word = wordData.toUpperCase();
    tokens = word.split('');
  }
  
  return {
    word,
    tokens,
    category: selectedCategory
  };
};

export const getEasyModeTiles = (language, category, correctTokens) => {
  if (language !== 'kh') return [];
  
  const categories = WORDS[language];
  const wordList = categories[category];
  
  // Collect all syllables from the current category as potential distractors
  let allSyllables = [];
  wordList.forEach(item => {
    allSyllables = [...allSyllables, ...item.syllables];
  });
  
  // Unique syllables excluding the correct ones
  const distractors = Array.from(new Set(allSyllables))
    .filter(s => !correctTokens.includes(s));
  
  // Shuffle distractors and pick some
  const randomDistractors = shuffle(distractors).slice(0, 10);
  
  // Combine correct tokens and distractors, then shuffle
  return shuffle([...correctTokens, ...randomDistractors]);
};

const shuffle = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const checkLetter = (wordTokens, letter) => {
  return wordTokens.includes(letter);
};

export const isGameWon = (wordTokens, guessedLetters) => {
  return wordTokens.every(token => guessedLetters.includes(token) || token === ' ');
};

export const isGameLost = (wrongGuesses, maxGuesses) => {
  return wrongGuesses >= maxGuesses;
};
