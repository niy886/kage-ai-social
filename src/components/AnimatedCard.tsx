import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { theme } from '../theme';

interface AnimatedCardProps {
  title: string;
  description: string;
  onPress?: () => void;
  disabled?: boolean;
}

/**
 * Enhanced animated card component using Reanimated v3
 * Features:
 * - Smooth spring animations on press
 * - Scale and opacity effects
 * - Configurable timing and easing
 * - Theme-aware styling
 */
export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  title,
  description,
  onPress,
  disabled = false,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handlePressIn = () => {
    if (disabled) return;
    
    // Compress the card with spring animation
    scale.value = withSpring(0.95, {
      damping: 10,
      stiffness: 100,
      mass: 0.5,
    });
    
    // Slightly reduce opacity
    opacity.value = withTiming(0.8, {
      duration: 150,
      easing: Easing.ease,
    });
  };

  const handlePressOut = () => {
    if (disabled) return;
    
    // Return to original state with spring
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 120,
      mass: 0.5,
    });
    
    // Restore opacity
    opacity.value = withTiming(1, {
      duration: 150,
      easing: Easing.ease,
    });
  };

  const handlePress = () => {
    if (onPress && !disabled) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled}
    >
      <Animated.View style={[styles.container, animatedStyle]}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.medium,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  description: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
});