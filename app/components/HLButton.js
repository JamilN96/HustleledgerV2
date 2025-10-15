import { Pressable, Text, View, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors, radii, spacing } from '../lib/theme';

export default function HLButton({
  title,
  onPress,
  style,
  disabled,
  accessibilityLabel,
}) {
  const colors = useColors();

  const handlePress = async () => {
    if (disabled) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      if (__DEV__) {
        console.warn('Haptics unavailable', error);
      }
    }
    onPress?.();
  };

  return (
    <View style={[styles.shadow, { shadowColor: colors.accent2 }, style]}>
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || title}
        accessibilityState={{ disabled: !!disabled }}
        style={({ pressed }) => [styles.pressable, { opacity: pressed || disabled ? 0.85 : 1 }]}
      >
        <LinearGradient
          colors={[colors.accent1, colors.accent2]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.gradient, { opacity: disabled ? 0.7 : 1 }]}
        >
          <Text style={styles.label} accessibilityRole="text" allowFontScaling>
            {title}
          </Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.7,
    elevation: 10,
  },
  pressable: {
    borderRadius: radii.xl,
  },
  gradient: {
    borderRadius: radii.xl,
    paddingVertical: spacing(1.75),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  label: {
    color: '#050510',
    fontWeight: '700',
    fontSize: 16,
  },
});
