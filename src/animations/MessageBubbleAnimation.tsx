import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

interface MessageBubbleAnimationProps {
  children: React.ReactNode;
  isKageMessage: boolean;
  delay?: number;
}

const MessageBubbleAnimation: React.FC<MessageBubbleAnimationProps> = ({
  children,
  isKageMessage,
  delay = 0,
}) => {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  // 动画启动
  React.useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      });
      
      scale.value = withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      });
    }, delay);
    
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
});

export default MessageBubbleAnimation;