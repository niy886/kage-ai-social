import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

interface HomeCardAnimationProps {
  children: React.ReactNode;
  index: number; // 卡片索引，用于延迟动画
}

const HomeCardAnimation: React.FC<HomeCardAnimationProps> = ({ children, index }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);

  // 动画启动
  React.useEffect(() => {
    opacity.value = withDelay(
      index * 100, // 每个卡片延迟100ms
      withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      })
    );
    
    translateY.value = withDelay(
      index * 100,
      withTiming(0, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
});

export default HomeCardAnimation;