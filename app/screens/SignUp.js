// app/screens/SignUp.js
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text as RNText,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { TextInput, Text, Button, Chip } from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import GlassCard from '../components/GlassCard';
import HLButton from '../components/HLButton';
import { useColors, useIsDarkMode, spacing, radii } from '../lib/theme';

export default function SignUp({ navigation }) {
  const colors = useColors();
  const isDark = useIsDarkMode();

  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔒 crash-safe fallback colors
  const dangerColor = colors?.danger ?? '#FF6F91';

  // Grok/Apple-ish deep black gradient
  const bg = isDark
    ? ['#0A0B0F', '#0C0F17', '#0E1120']
    : ['#0F1222', '#12162A', '#141A32'];

  const onSignUp = async () => {
  setErr('');
  if (!email.trim()) return setErr('Please enter an email.');
  if (pw.length < 6) return setErr('Password must be at least 6 characters.');
  if (pw !== pw2) return setErr('Passwords do not match.');

  setLoading(true);
  try {
    const userCred = await createUserWithEmailAndPassword(auth, email.trim(), pw);
    console.log('✅ User created:', userCred.user.uid);

    // Wait for Firebase auth state to settle before navigating
    setTimeout(() => {
      navigation.replace('RootTabs');
    }, 500);
  } catch (error) {
    console.error('Sign-up error:', error);
    setErr(error?.message || 'Sign up failed');
  } finally {
    setLoading(false);
  }
};


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient colors={bg} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        {/* subtle neon blobs */}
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
          {/* Back to Welcome */}
          <Pressable
            onPress={() => navigation.replace('Welcome')}
            style={{ paddingHorizontal: spacing(2), paddingVertical: spacing(1) }}
            accessibilityRole="button"
            accessibilityLabel="Back to welcome"
          >
            <Text style={{ color: colors.subtext }}>Back</Text>
          </Pressable>

          <ScrollView
            contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(4), flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <View style={{ marginBottom: spacing(3) }}>
                <Chip
                  mode="outlined"
                  style={{
                    alignSelf: 'flex-start',
                    backgroundColor: 'rgba(122, 76, 255, 0.15)',
                    borderColor: colors.accent1,
                    borderRadius: radii.lg,
                  }}
                  textStyle={{ color: colors.accent1, fontWeight: '600' }}
                >
                  Set up in 60 seconds
                </Chip>

                <RNText
                  style={{
                    color: colors.text,
                    fontSize: 32,
                    fontWeight: '800',
                    marginTop: spacing(2),
                    lineHeight: 38,
                  }}
                >
                  Create your account
                </RNText>

                <Text style={{ color: colors.subtext, marginTop: spacing(1.25), lineHeight: 20 }}>
                  Link your banks & wallets. See everything in one place. Bank-level security, no
                  jargon—just money that’s easier to manage.
                </Text>
              </View>

              <GlassCard accessibilityLabel="Create your HustleLedger account">
                <LinearGradient
                  colors={['rgba(122, 76, 255, 0.25)', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    borderRadius: radii.lg,
                    padding: spacing(1.5),
                    marginBottom: spacing(2),
                    backgroundColor: 'rgba(255,255,255,0.04)',
                  }}
                >
                  <Text style={{ color: colors.subtext, fontSize: 13, lineHeight: 18 }}>
                    We use bank-level encryption and on-device biometrics. Your data stays locked
                    down—always.
                  </Text>
                </LinearGradient>

                <TextInput
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={{ marginBottom: spacing(1.5), backgroundColor: 'transparent' }}
                  mode="flat"
                  theme={{ colors: { onSurfaceVariant: colors.subtext, primary: colors.accent1 } }}
                  accessibilityLabel="Email address"
                />

                <TextInput
                  label="Password"
                  value={pw}
                  onChangeText={setPw}
                  secureTextEntry
                  textContentType="oneTimeCode"
                  style={{ marginBottom: spacing(1.5), backgroundColor: 'transparent' }}
                  mode="flat"
                  theme={{ colors: { onSurfaceVariant: colors.subtext, primary: colors.accent1 } }}
                  accessibilityLabel="Password"
                />

                <TextInput
                  label="Confirm password"
                  value={pw2}
                  onChangeText={setPw2}
                  secureTextEntry
                  textContentType="oneTimeCode"
                  style={{ marginBottom: spacing(2), backgroundColor: 'transparent' }}
                  mode="flat"
                  theme={{ colors: { onSurfaceVariant: colors.subtext, primary: colors.accent1 } }}
                  accessibilityLabel="Confirm password"
                />

                {!!err && (
                  <Text style={{ color: dangerColor, marginBottom: spacing(1) }}>{err}</Text>
                )}

                <HLButton
                  title={loading ? 'Creating…' : 'Create account'}
                  onPress={onSignUp}
                  accessibilityLabel="Create your HustleLedger account"
                />
              </GlassCard>

              <Button
                onPress={() => navigation.replace('SignIn')}
                textColor={colors.accent1}
                style={{ marginTop: spacing(2) }}
                accessibilityLabel="I already have an account"
              >
                I already have an account
              </Button>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </KeyboardAvoidingView>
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
});
