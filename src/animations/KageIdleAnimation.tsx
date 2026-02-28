import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

// Kage待机动画（眨眼、轻微摇摆）
const KageIdleAnimation: React.FC<{ size?: number }> = ({ size = 80 }) => {
  // 眨眼动画
  const blinkOpacity = useSharedValue(1);
  
  // 轻微摇摆动画
  const rotate = useSharedValue(0);

  // 启动动画
  React.useEffect(() => {
    // 眨眼：每3-5秒随机眨眼一次
    const blinkInterval = setInterval(() => {
      blinkOpacity.value = withTiming(0, { duration: 100 }, () => {
        blinkOpacity.value = withTiming(1, { duration: 100 });
      });
    }, Math.random() * 2000 + 3000);

    // 摇摆：持续轻微摇摆
    rotate.value = withRepeat(
      withTiming(2, { 
        duration: 2000, 
        easing: Easing.inOut(Easing.ease) 
      }),
      -1,
      true
    );

    return () => {
      clearInterval(blinkInterval);
    };
  }, []);

  const blinkStyle = useAnimatedStyle(() => ({
    opacity: blinkOpacity.value,
  }));

  const rotateStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View style={[styles.kageAvatar, rotateStyle]}>
        {/* Kage头像 */}
        <View style={styles.avatarBase} />
        {/* 眨眼覆盖层 */}
        <Animated.View style={[styles.blinkOverlay, blinkStyle]} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  kageAvatar: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarBase: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    backgroundColor: '#6C5CE7',
  },
  blinkOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#6C5CE7',
    borderRadius: 40,
  },
});

export default KageIdleAnimation;