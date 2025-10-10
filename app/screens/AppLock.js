import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native-paper';
import GlassCard from '../components/GlassCard';
import HLButton from '../components/HLButton';
import { useColors, spacing, radii, useIsDarkMode } from '../lib/theme';
import {
  deviceSupportsBiometrics,
  getBiometricsEnabled,
  promptBiometricUnlock,
} from '../lib/biometrics';

export default function AppLock({ navigation }) {
  const colors = useColors();
  const isDark = useIsDarkMode();
  const [checking, setChecking] = useState(true);
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    (async () => {
      const ok = await deviceSupportsBiometrics();
      const en = await getBiometricsEnabled();

      if (!isMounted) return;

      setSupported(ok);
      setEnabled(en);
      setChecking(false);

      if (ok && en) {
        const res = await promptBiometricUnlock();
        if (!isMounted) return;

        if (res.success) {
          navigation.replace('RootTabs');
        } else {
          setError(res.warning || res.error || 'Authentication canceled');
        }
      } else {
        navigation.replace('RootTabs');
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [navigation]);

  if (checking) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg }}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <ActivityIndicator color={colors.accent1} accessibilityLabel="Loading biometric unlock" />
        <Text style={{ color: colors.subtext, marginTop: spacing(1) }}>Preparing unlock…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing(2) }}>
        <GlassCard
          style={{ padding: spacing(3), borderRadius: radii.lg }}
          accessibilityRole="summary"
          accessibilityLabel="Biometric unlock prompt"
        >
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: spacing(1) }}>
            Unlock with Face ID
          </Text>
          <Text style={{ color: colors.subtext, marginBottom: spacing(2), lineHeight: 20 }}>
            Fast, secure access to your dashboard. You can disable this anytime in Settings.
          </Text>

          {!!error && (
            <Text style={{ color: colors.danger ?? '#FF6F91', marginBottom: spacing(1) }}>{error}</Text>
          )}

          {supported && enabled ? (
            <HLButton
              title="Use Face ID"
              onPress={async () => {
                const res = await promptBiometricUnlock();
                if (res.success) {
                  navigation.replace('RootTabs');
                } else {
                  setError(res.warning || res.error || 'Try again');
                }
              }}
              accessibilityLabel="Authenticate with device biometrics"
            />
          ) : (
            <Text style={{ color: colors.subtext }}>Biometric unlock not enabled.</Text>
          )}

          <Pressable
            onPress={() => navigation.replace('SignIn')}
            style={{ marginTop: spacing(2) }}
            accessibilityRole="button"
            accessibilityLabel="Use password instead of biometrics"
          >
            <Text style={{ color: colors.accent2, fontWeight: '600' }}>Use password instead</Text>
          </Pressable>
        </GlassCard>
      </View>
    </SafeAreaView>
  );
}
