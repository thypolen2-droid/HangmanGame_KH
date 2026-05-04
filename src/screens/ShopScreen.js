import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShoppingBag, Coins, ArrowLeft, Check, Lock } from 'lucide-react-native';
import ChalkboardBackground from '../components/ChalkboardBackground';
import { COLORS, SPACING } from '../constants/theme';
import { getUserStats, saveUserStats } from '../utils/storage';

const SHOP_ITEMS = [
  {
    id: 'hint_pack',
    title: 'HINT PACK',
    description: 'Get 5 hints for your games',
    price: 50,
    icon: 'lightbulb',
  },
  {
    id: 'skip_pack',
    title: 'SKIP PACK',
    description: 'Get 3 level skips',
    price: 100,
    icon: 'fast-forward',
  },
  {
    id: 'double_xp',
    title: 'DOUBLE XP',
    description: 'Double XP for next 3 games',
    price: 150,
    icon: 'zap',
  },
  {
    id: 'wood_theme',
    title: 'PREMIUM WOOD',
    description: 'Unlock a new wooden theme',
    price: 500,
    icon: 'palette',
    isTheme: true,
  },
];

const ShopScreen = ({ navigation }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const s = await getUserStats();
    setStats(s);
  };

  const handlePurchase = async (item) => {
    if (!stats || stats.coins < item.price) return;

    const newStats = {
      ...stats,
      coins: stats.coins - item.price,
    };

    // Add item specific logic here if needed
    if (item.isTheme) {
      newStats.unlockedThemes = [...(stats.unlockedThemes || []), item.id];
    }

    setStats(newStats);
    await saveUserStats(newStats);
  };

  const renderItem = ({ item }) => {
    const canAfford = stats && stats.coins >= item.price;
    const isOwned = item.isTheme && stats?.unlockedThemes?.includes(item.id);

    return (
      <View style={styles.itemCard}>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
        <TouchableOpacity 
          style={[
            styles.purchaseButton,
            (!canAfford || isOwned) && styles.purchaseButtonDisabled
          ]}
          onPress={() => handlePurchase(item)}
          disabled={!canAfford || isOwned}
        >
          {isOwned ? (
            <Check size={20} color="#FFF" />
          ) : (
            <>
              <Coins size={16} color="#000" style={{ marginRight: 4 }} />
              <Text style={styles.purchaseText}>{item.price}</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ChalkboardBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <ArrowLeft size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>SHOP</Text>
          <View style={styles.coinBadge}>
            <Coins size={18} color={COLORS.gold} />
            <Text style={styles.coinCount}>{stats?.coins || 0}</Text>
          </View>
        </View>

        <FlatList
          data={SHOP_ITEMS}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.promoBanner}>
              <ShoppingBag size={40} color={COLORS.gold} />
              <Text style={styles.promoText}>Get boosters to help you win!</Text>
            </View>
          }
        />
      </SafeAreaView>
    </ChalkboardBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  coinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  coinCount: {
    color: COLORS.gold,
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 16,
  },
  listContent: {
    padding: SPACING.lg,
  },
  promoBanner: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  promoText: {
    color: '#FFF',
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'NotoSansKhmer-Regular',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  itemDescription: {
    color: '#DDD',
    fontSize: 14,
  },
  purchaseButton: {
    backgroundColor: COLORS.gold,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    justifyContent: 'center',
  },
  purchaseButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  purchaseText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ShopScreen;
