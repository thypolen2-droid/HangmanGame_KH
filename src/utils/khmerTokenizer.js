/**
 * Khmer Tokenizer for Hangman Game
 * Splits Khmer strings into guessable units (tokens).
 * 
 * Tokens include:
 * - Consonants (e.g., ក, ខ)
 * - Vowels (e.g., ា, ិ)
 * - Subscripts (e.g., ្ក, ្ម)
 * - Diacritics/Marks (e.g., ់, ៌)
 */

export const tokenizeKhmer = (word) => {
  if (!word) return [];
  
  const tokens = [];
  const chars = Array.from(word); // Correctly handles surrogate pairs if any
  
  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    
    // Check for Coeng (Subscript sign)
    if (char === '្' && i + 1 < chars.length) {
      // Combine with next character to form a subscript token
      tokens.push(char + chars[i + 1]);
      i++; // Skip next char
    } else {
      // Normal character (consonant, vowel, or mark)
      tokens.push(char);
    }
  }
  
  return tokens;
};

/**
 * Returns a "display" version of the word based on guessed tokens.
 */
export const getDisplayWord = (tokens, guessedLetters) => {
  return tokens.map(token => (guessedLetters.includes(token) ? token : '_'));
};
