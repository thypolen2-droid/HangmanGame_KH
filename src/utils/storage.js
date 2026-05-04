import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_STATS: 'hangman_user_stats',
  SETTINGS: 'hangman_settings',
};

export const saveUserStats = async (stats) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save user stats', e);
  }
};

export const getUserStats = async () => {
  try {
    const stats = await AsyncStorage.getItem(STORAGE_KEYS.USER_STATS);
    return stats ? JSON.parse(stats) : {
      xp: 0,
      coins: 100,
      level: 1,
      rank: 'Novice',
      unlockedThemes: ['default'],
    };
  } catch (e) {
    console.error('Failed to get user stats', e);
    return null;
  }
};
