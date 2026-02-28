import { Colors } from './colors';
import { Typography } from './typography';
import { Spacing } from './spacing';

export const theme = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  // 圆角配置
  radius: {
    small: 4,
    medium: 8,
    large: 16,
    circle: '50%',
  },
  // 动画配置 - 增强版
  animation: {
    duration: {
      ultraFast: 50,
      fast: 100,
      normal: 200,
      slow: 300,
      ultraSlow: 500,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      linear: 'linear',
      spring: {
        tension: 200,
        friction: 20,
        velocity: 0,
      },
    },
    // Lottie动画配置
    lottie: {
      defaultSpeed: 1,
      loopDelay: 2000,
      autoplay: true,
    },
    // Reanimated配置
    reanimated: {
      sharedTransitionDuration: 300,
      sharedTransitionEasing: 'easeInOut',
    },
  },
  // 响应式断点
  breakpoints: {
    xs: 0,
    sm: 375,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
  // 设备特定配置
  device: {
    ios: {
      safeAreaOffset: 44,
    },
    android: {
      statusBarHeight: 24,
    },
  },
};

export type Theme = typeof theme;