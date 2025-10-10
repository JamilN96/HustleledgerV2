// app/screens/Dashboard.js
import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Chip } from 'react-native-paper';

import GlassCard from '../components/GlassCard';
import HLButton from '../components/HLButton';
import ProgressRing from '../components/ProgressRing';
import Row from '../components/Row';
import AIChat from '../components/AIChat';
import AnimatedNumber from '../components/AnimatedNumber';
import BalanceWidget from '../components/BalanceWidget';

import { useColors, useIsDarkMode, spacing, radii } from '../lib/theme';

export default function Dashboard({ navigation }) {
  const colors = useColors();
  const isDark = useIsDarkMode();

  const bgGradient = isDark ? ['#0B0C10', '#0E1016', '#111421'] : ['#f6f7ff', '#eef1ff', '#e6ebff'];

  // example values
  const savingsGoal = 800;
  const saved = 520;
  const progress = saved / savingsGoal;
  const balance = 1650;
  const cryptoTotal = '$8,420';
  const cashTotal = '$24,315';

  return (
    <LinearGradient colors={bgGradient} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      {/* soft blobs */}
      <LinearGradient
        colors={['#A18CFF40', '#58D5F740']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={{
          position: 'absolute',
          top: -60,
          left: -40,
          width: 220,
          height: 220,
          borderRadius: 999,
          transform: [{ rotate: '12deg' }],
        }}
      />
      <LinearGradient
        colors={['#FFB86C40', '#FF6F9140']}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 1, y: 0.8 }}
        style={{
          position: 'absolute',
          bottom: -70,
          right: -40,
          width: 260,
          height: 260,
          borderRadius: 999,
          transform: [{ rotate: '-8deg' }],
        }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(6) }}
          showsVerticalScrollIndicator={false}
        >
          {/* Totals widget */}
          <BalanceWidget
            cryptoTotal={cryptoTotal}
            cashTotal={cashTotal}
            changePct={2.3}
            style={{ marginHorizontal: 0, marginTop: spacing(1), marginBottom: spacing(2) }}
          />

          {/* Header */}
          <View style={{ marginBottom: spacing(3) }}>
            <Chip
              mode="outlined"
              style={{
                alignSelf: 'flex-start',
                backgroundColor: 'rgba(82, 255, 197, 0.12)',
                borderColor: colors.accent3,
                borderRadius: radii.lg,
              }}
              textStyle={{ color: colors.accent3, fontWeight: '600' }}
            >
              Daily Pulse
            </Chip>
            <Text style={{ color: colors.text, fontSize: 30, fontWeight: '800', marginTop: spacing(1.5) }}>
              September mission control
            </Text>
            <Text style={{ color: colors.subtext, marginTop: spacing(1), lineHeight: 20 }}>
              Your cash runway, savings velocity, and AI nudges update live across every linked account.
            </Text>
          </View>

          {/* Summary card */}
          <GlassCard style={{ marginBottom: spacing(2) }} accessibilityLabel="Current balance summary">
            <LinearGradient
              colors={[colors.accent1 + '26', colors.accent2 + '26']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                borderRadius: radii.lg,
                padding: spacing(2),
                flexDirection: 'row',
                gap: spacing(2),
              }}
            >
              <View style={{ justifyContent: 'center' }}>
                <ProgressRing size={120} stroke={12} progress={progress} />
                <Text style={{ color: colors.subtext, textAlign: 'center', marginTop: spacing(1) }}>
                  65% toward goal
                </Text>
              </View>

              <View style={{ flex: 1, justifyContent: 'center' }}>
                <Text style={{ color: colors.subtext, marginBottom: 4 }}>Command balance</Text>
                <AnimatedNumber value={balance} style={{ color: colors.text, fontSize: 34, fontWeight: '800' }} />
                <Text style={{ color: colors.success, marginTop: spacing(1), fontWeight: '600' }}>
                  +${saved} toward savings
                </Text>
                <Text style={{ color: colors.subtext, marginTop: spacing(1), lineHeight: 18 }}>
                  Projected runway: 34 days · Next autopilot transfer hits tomorrow morning.
                </Text>
                <HLButton
                  title="Link another bank"
                  style={{ marginTop: spacing(2) }}
                  onPress={() => navigation.navigate('LinkBank')}
                  accessibilityLabel="Link a bank account"
                />
              </View>
            </LinearGradient>
          </GlassCard>

          {/* two cards */}
          <View style={{ flexDirection: 'row', gap: spacing(2), marginBottom: spacing(2) }}>
            <GlassCard style={{ flex: 1 }} accessibilityLabel="Savings automation status">
              <Text style={{ color: colors.subtext, fontWeight: '600' }}>Automation</Text>
              <Text style={{ color: colors.text, fontSize: 26, fontWeight: '800', marginTop: spacing(0.5) }}>
                4 active rituals
              </Text>
              <Text style={{ color: colors.subtext, marginTop: spacing(1), lineHeight: 18 }}>
                AI allocates $180/week across rainy day, tax vault, and gear upgrades.
              </Text>
            </GlassCard>

            <GlassCard style={{ flex: 1 }} accessibilityLabel="Credit health insights">
              <Text style={{ color: colors.subtext, fontWeight: '600' }}>Credit pulse</Text>
              <Text style={{ color: colors.text, fontSize: 26, fontWeight: '800', marginTop: spacing(0.5) }}>
                782 · Stable
              </Text>
              <Text style={{ color: colors.success, marginTop: spacing(1), fontWeight: '600' }}>+12 pts this month</Text>
              <Text style={{ color: colors.subtext, marginTop: spacing(1), lineHeight: 18 }}>
                Utilization trimmed to 18% after AI auto-pay.
              </Text>
            </GlassCard>
          </View>

          {/* recent activity */}
          <GlassCard style={{ marginBottom: spacing(2) }} accessibilityLabel="Recent activity">
            <Text style={{ color: colors.text, fontWeight: '700', marginBottom: spacing(1) }}>Recent activity</Text>
            <Row title="Uber Eats" subtitle="Dining" amount="24.90" negative />
            <Row title="Deposit: DoorDash" subtitle="Side Hustle" amount="118.00" />
            <Row title="Shell Gas" subtitle="Auto" amount="42.30" negative />
          </GlassCard>

          {/* AI chat — embedded = no FlatList = no nesting */}
          <AIChat embedded />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
