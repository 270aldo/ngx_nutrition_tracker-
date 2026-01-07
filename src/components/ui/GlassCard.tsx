/**
 * GlassCard - Glassmorphism container component
 * LiquidGlass NGX Design System
 */

import { ReactNode } from 'react';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  Pressable,
  PressableProps,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, effects } from '@/lib/theme';

interface GlassCardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onPress?: PressableProps['onPress'];
  glow?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function GlassCard({
  children,
  style,
  variant = 'default',
  padding = 'md',
  onPress,
  glow = false,
}: GlassCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (variant === 'interactive' || onPress) {
      scale.value = withSpring(0.98, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    if (variant === 'interactive' || onPress) {
      scale.value = withSpring(1, { damping: 15 });
    }
  };

  const paddingStyle = {
    none: 0,
    sm: 12,
    md: 16,
    lg: 24,
  }[padding];

  const containerStyle = [
    styles.container,
    variant === 'elevated' && styles.elevated,
    glow && styles.glow,
    { padding: paddingStyle },
    style,
  ];

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[animatedStyle, containerStyle]}
      >
        <BlurView
          intensity={effects.glassPanelBlur}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.content}>{children}</View>
      </AnimatedPressable>
    );
  }

  return (
    <Animated.View style={[animatedStyle, containerStyle]}>
      <BlurView
        intensity={effects.glassPanelBlur}
        tint="dark"
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    backgroundColor: effects.glassPanelBg,
    overflow: 'hidden',
  },
  elevated: {
    backgroundColor: colors.background.elevated,
    borderColor: colors.border.hover,
  },
  glow: {
    shadowColor: '#6D00FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  content: {
    zIndex: 1,
  },
});

export default GlassCard;
