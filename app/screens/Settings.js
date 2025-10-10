// app/screens/Settings.js
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Chip, Switch } from 'react-native-paper';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import GlassCard from '../components/GlassCard';
import HLButton from '../components/HLButton';
import { useColors, spacing, radii } from '../lib/theme';
import {
  deviceSupportsBiometrics,
  getBiometricsEnabled,
  setBiometricsEnabled,
} from '../lib/biometrics';

function BiometricsRow() {
  const colors = useColors();
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      const support = await deviceSupportsBiometrics();
      const pref = await getBiometricsEnabled();

      if (!isMounted) return;

      setSupported(support);
      setEnabled(pref);
      setLoading(false);
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <GlassCard
      style={{ marginTop: spacing(2), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      accessibilityRole="summary"
      accessibilityLabel="Face ID or biometrics preference"
    >
      <View style={{ flexShrink: 1, paddingRight: spacing(2) }}>
        <Text style={{ color: colors.text, fontWeight: '700' }}>Face ID / Biometrics</Text>
        <Text style={{ color: colors.subtext, marginTop: 4, lineHeight: 18 }}>
          {supported
            ? 'Unlock with Face ID or device biometrics'
            : 'Not available on this device'}
        </Text>
      </View>
      <Switch
        value={supported && enabled}
        disabled={!supported || loading}
        onValueChange={async (value) => {
          const next = Boolean(value);
          const success = await setBiometricsEnabled(next);
          if (success) {
            setEnabled(next);
          }
        }}
        accessibilityLabel={
          supported ? 'Toggle Face ID or biometrics for unlocking HustleLedger' : 'Biometrics unavailable'
        }
      />
    </GlassCard>
  );
}

export default function Settings({ navigation }) {
  const colors = useColors();
  const onSignOut = useCallback(async () => {
    try {
      await signOut(auth);
      navigation.replace('SignIn');
    } catch (error) {
      if (__DEV__) {
        console.warn('Sign out error', error);
      }
    }
  }, [navigation]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: spacing(2) }}>
        <Chip
          mode="outlined"
          style={{
            alignSelf: 'flex-start',
            backgroundColor: 'rgba(255,255,255,0.08)',
            borderColor: colors.accent1,
            borderRadius: radii.lg,
            marginBottom: spacing(2),
          }}
          textStyle={{ color: colors.accent1, fontWeight: '600' }}
        >
          Profile & security
        </Chip>
        <Text style={{ color: colors.text, fontSize: 28, fontWeight: '800' }}>Settings</Text>
        <Text style={{ color: colors.subtext, marginTop: spacing(1), lineHeight: 18 }}>
          Manage your credentials, security, and personalized AI briefings.
        </Text>

        <BiometricsRow />

        <GlassCard style={{ marginTop: spacing(2) }} accessibilityLabel="Account security">
          <Text style={{ color: colors.text, fontWeight: '700', marginBottom: spacing(1) }}>Security</Text>
          <Text style={{ color: colors.subtext, marginBottom: spacing(2), lineHeight: 18 }}>
            Sign out to remove local session data. You can re-enable biometrics on next login.
          </Text>
          <HLButton title="Sign out" onPress={onSignOut} accessibilityLabel="Sign out of HustleLedger" />
        </GlassCard>
      </View>
    </SafeAreaView>
  );
}
