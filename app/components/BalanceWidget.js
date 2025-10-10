// app/components/BalanceWidget.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Chip, Text } from 'react-native-paper';
import { useColors, useIsDarkMode, spacing, radii } from '../lib/theme';

export default function BalanceWidget({
  cryptoTotal = '$8,420',
  cashTotal = '$24,315',
  changePct = 0,              // 👈 new: daily % change across totals (e.g., 2.3 or -1.1)
  style,
}) {
  const colors = useColors();
  const isDark = useIsDarkMode();

  const neon = [colors.accent1 || '#7B61FF', colors.accent2 || '#58D5F7'];

  const isUp = Number(changePct) >= 0;
  const changeColor = isUp ? (colors.success || '#22C55E') : (colors.danger || '#EF4444');
  const changeIcon = isUp ? 'trending-up' : 'trending-down';
  const changeLabel = `${isUp ? '+' : ''}${Number(changePct).toFixed(1)}% today`;

  return (
    <LinearGradient colors={neon} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.border, style]}>
      <View
        style={[
          styles.inner,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
            borderColor: 'rgba(255,255,255,0.08)',
          },
        ]}
      >
        {/* Top row: title + daily change chip */}
        <View style={styles.topRow}>
          <Text style={[styles.title, { color: colors.subtext }]}>Totals</Text>
          <Chip
            icon={changeIcon}
            compact
            mode="flat"
            style={[
              styles.changeChip,
              { backgroundColor: (isDark ? changeColor + '22' : changeColor + '1A') },
            ]}
            textStyle={{ color: changeColor, fontWeight: '700' }}
          >
            {changeLabel}
          </Chip>
        </View>

        {/* Crypto row */}
        <View style={styles.row}>
          <Chip icon="bitcoin" mode="flat" compact style={styles.chip} textStyle={{ fontWeight: '700' }}>
            Crypto
          </Chip>
          <Text style={[styles.amount, { color: colors.text }]}>{cryptoTotal}</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: `${colors.cardOutline || '#ffffff22'}` }]} />

        {/* USD row */}
        <View style={styles.row}>
          <Chip icon="currency-usd" mode="flat" compact style={styles.chip} textStyle={{ fontWeight: '700' }}>
            Cash (USD)
          </Chip>
          <Text style={[styles.amount, { color: colors.text }]}>{cashTotal}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  border: { padding: 2, borderRadius: 20 },
  inner: {
    borderRadius: 18,
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.25),
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing(1),
    paddingBottom: spacing(0.5),
  },
  title: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  changeChip: { borderRadius: 999 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing(1),
  },
  chip: { borderRadius: 999, backgroundColor: 'transparent' },
  amount: { fontSize: 22, fontWeight: '800', letterSpacing: 0.2 },
  divider: { height: 1, opacity: 0.4, marginHorizontal: spacing(1) },
});
