// app/components/AnimatedNumber.js
import { useEffect, useRef, useState } from 'react';
import { Animated, Text } from 'react-native';

// Helper to format as currency
const formatMoney = (n) =>
  (n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const AnimatedText = Animated.createAnimatedComponent(Text);

export default function AnimatedNumber({ value = 0, duration = 1200, style }) {
  const animatedValue = useRef(new Animated.Value(value)).current;
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const listenerId = animatedValue.addListener(({ value: current }) => {
      setDisplayValue(Math.round(current));
    });
    return () => {
      animatedValue.removeListener(listenerId);
    };
  }, [animatedValue]);

  useEffect(() => {
    const animation = Animated.timing(animatedValue, {
      toValue: value,
      duration,
      useNativeDriver: false,
    });

    animation.start();

    return () => {
      animation.stop();
    };
  }, [animatedValue, duration, value]);

  return <AnimatedText style={style}>{formatMoney(displayValue)}</AnimatedText>;
}
