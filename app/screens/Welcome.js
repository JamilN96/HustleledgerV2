// app/screens/Welcome.js
import React, { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Button, Chip, Portal, Modal } from 'react-native-paper';
import { useColors, useIsDarkMode, spacing, radii } from '../lib/theme';
import BalanceWidget from '../components/BalanceWidget';

export default function Welcome({ navigation }) {
  const colors = useColors();
  const isDark = useIsDarkMode();
  const [showCard, setShowCard] = useState(false);

  // Grok/Apple-ish deep black with subtle hue
  const bg = isDark
    ? ['#0A0B0F', '#0C0F17', '#0E1120']
    : ['#0F1222', '#12162A', '#141A32'];

  return (
    <LinearGradient colors={bg} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      {/* soft neon blobs */}
      <LinearGradient
        colors={['#8B78FF33', '#59D6F733']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.blobTop}
      />
      <LinearGradient
        colors={['#FF9D6A33', '#FF6D9133']}
        start={{ x: 0, y: 0.3 }}
        end={{ x: 1, y: 1 }}
        style={styles.blobBottom}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(6) }}
          showsVerticalScrollIndicator={false}
        >
          {/* Brand */}
          <Text style={[styles.kicker, { color: colors.subtext }]}>HustleLedger</Text>

          {/* New headline + subcopy (short, clear, fun) */}
          <Text style={[styles.headline, { color: colors.text }]}>
            Money, on autopilot. 🚀
          </Text>
          <Text style={[styles.sub, { color: colors.subtext }]}>
            Link your banks & wallets. See everything in one place. Get smart nudges that help you
            save more without thinking.
          </Text>

          {/* Bank + Crypto combined widget */}
          <BalanceWidget
            cryptoTotal="$8,420"
            cashTotal="$24,315"
            changePct={2.3}
            style={{ marginTop: spacing(2), marginBottom: spacing(2) }}
          />

          {/* Fun, plain-English chips */}
          <View style={styles.pills}>
            <Chip mode="flat" style={styles.pill} textStyle={styles.pillText}>
              AI that spots chances ✨
            </Chip>
            <Chip mode="flat" style={styles.pill} textStyle={styles.pillText}>
              Bank-level lock 🔒
            </Chip>
            <Chip mode="flat" style={styles.pillWide} textStyle={styles.pillText}>
              All accounts, one view 👀
            </Chip>
          </View>

          {/* CTA */}
          <Button
            mode="contained"
            onPress={() => navigation.replace('SignUp')}
            style={[styles.cta, { backgroundColor: colors.accent1 }]}
            contentStyle={{ paddingVertical: 14 }}
            labelStyle={{ fontWeight: '800', fontSize: 18 }}
          >
            Get started
          </Button>

          <Pressable onPress={() => navigation.replace('SignIn')} style={{ alignSelf: 'center' }}>
            <Text style={{ color: colors.subtext, marginTop: spacing(2) }}>I already have an account</Text>
          </Pressable>

          {/* Footer line */}
          <Text style={[styles.footer, { color: colors.subtext }]}>
            Bank-level security. AI that helps you build wealth.
          </Text>

          {/* Info toast / helper */}
          <Pressable onPress={() => setShowCard(true)} style={{ alignSelf: 'center', marginTop: spacing(2) }}>
            <Text style={{ color: colors.accent2, fontWeight: '600' }}>What HustleLedger does</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>

      {/* Onboarding info card (plain language) */}
      <Portal>
        <Modal
          visible={showCard}
          onDismiss={() => setShowCard(false)}
          contentContainerStyle={[
            styles.infoCard,
            { backgroundColor: isDark ? '#10131E' : '#161A28', borderColor: '#ffffff14' },
          ]}
        >
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800' }}>What HustleLedger does</Text>
          <Text style={{ color: colors.subtext, marginTop: spacing(1.25), lineHeight: 20 }}>
            • Connect your bank accounts & crypto wallets{'\n'}
            • Show your money in one clean dashboard{'\n'}
            • Send smart, friendly nudges so you stack more cash over time
          </Text>

          <Button
            mode="contained"
            onPress={() => setShowCard(false)}
            style={{ marginTop: spacing(2), backgroundColor: colors.accent2 }}
            labelStyle={{ fontWeight: '700' }}
          >
            Got it
          </Button>
        </Modal>
      </Portal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  blobTop: {
    position: 'absolute',
    top: -70,
    left: -50,
    width: 260,
    height: 260,
    borderRadius: 999,
    transform: [{ rotate: '10deg' }],
  },
  blobBottom: {
    position: 'absolute',
    bottom: -90,
    right: -60,
    width: 300,
    height: 300,
    borderRadius: 999,
    transform: [{ rotate: '-8deg' }],
  },
  kicker: { marginTop: spacing(1), marginBottom: spacing(0.5), fontWeight: '600', letterSpacing: 0.5 },
  headline: { fontSize: 34, fontWeight: '900', letterSpacing: 0.2 },
  sub: { marginTop: spacing(1), lineHeight: 20, fontSize: 15 },
  pills: { marginTop: spacing(1.5), gap: spacing(1), alignItems: 'flex-start' },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 999,
  },
  pillWide: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  pillText: { fontWeight: '600' },
  cta: {
    borderRadius: radii.xl,
    marginTop: spacing(2.5),
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  footer: { textAlign: 'center', marginTop: spacing(3), fontSize: 12, letterSpacing: 0.4 },
  infoCard: {
    marginHorizontal: spacing(2),
    borderRadius: radii.lg,
    padding: spacing(2),
    borderWidth: 1,
  },
});
