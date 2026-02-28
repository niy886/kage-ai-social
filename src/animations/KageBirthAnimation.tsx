import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
} from 'react-native-reanimated';

// Kage诞生动画组件
const KageBirthAnimation: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  // 动画启动
  React.useEffect(() => {
    scale.value = withSequence(
      withTiming(1.2, { duration: 300 }),
      withTiming(1, { duration: 200 })
    );
    
    opacity.value = withDelay(100, withTiming(1, { duration: 400 }));
    
    // 动画完成后回调
    const timer = setTimeout(() => {
      onComplete();
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.kageAvatar, animatedStyle]}>
        {/* 这里可以替换为实际的Kage头像 */}
        <View style={styles.avatarPlaceholder} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kageAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'white',
  },
});

export default KageBirthAnimation;