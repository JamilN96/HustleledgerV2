import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors, useIsDarkMode, radii, spacing } from '../lib/theme';

export default function GlassCard({
  children,
  style,
  accessibilityLabel = 'Information card',
  accessibilityRole = 'summary',
}) {
  const colors = useColors();
  const isDark = useIsDarkMode();
  const borderGradient = [colors.accent1, colors.accent2, colors.accent1];
  const glassBackground = isDark ? 'rgba(16, 20, 35, 0.55)' : 'rgba(255, 255, 255, 0.55)';
  const shadowColor = isDark ? 'rgba(6, 11, 25, 0.7)' : 'rgba(15, 23, 42, 0.16)';

  return (
    <View style={[styles.wrapper, { shadowColor }, style]}>
      <LinearGradient
        colors={borderGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <BlurView
          intensity={isDark ? 70 : 40}
          tint={isDark ? 'dark' : 'light'}
          style={[styles.blur, { backgroundColor: glassBackground }]}
        >
          <View
            style={styles.content}
            accessible
            accessibilityRole={accessibilityRole}
            accessibilityLabel={accessibilityLabel}
          >
            {children}
          </View>
        </BlurView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.32,
    shadowRadius: 24,
    elevation: 16,
  },
  gradient: {
    borderRadius: radii.lg,
    padding: 1.5,
  },
  blur: {
    borderRadius: radii.lg,
  },
  content: {
    padding: spacing(2.5),
  },
});
