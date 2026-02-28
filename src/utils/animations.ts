import { LayoutAnimation, Platform, UIManager } from 'react-native';

// 启用Android的LayoutAnimation
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// 预定义的动画配置
export const AnimationPresets = {
  // 快速淡入
  fadeIn: {
    duration: 200,
    create: {
      type: LayoutAnimation.Types.easeInEaseOut,
      property: LayoutAnimation.Properties.opacity,
    },
    update: {
      type: LayoutAnimation.Types.easeInEaseOut,
    },
    delete: {
      type: LayoutAnimation.Types.easeInEaseOut,
      property: LayoutAnimation.Properties.opacity,
    },
  },
  
  // 弹性动画
  spring: {
    duration: 300,
    create: {
      type: LayoutAnimation.Types.spring,
      property: LayoutAnimation.Properties.scaleXY,
      springDamping: 0.7,
    },
    update: {
      type: LayoutAnimation.Types.spring,
      springDamping: 0.7,
    },
  },
  
  // 线性动画
  linear: {
    duration: 250,
    create: {
      type: LayoutAnimation.Types.linear,
      property: LayoutAnimation.Properties.opacity,
    },
    update: {
      type: LayoutAnimation.Types.linear,
    },
  },
};

// 动画工具函数
export const animateLayout = (preset: keyof typeof AnimationPresets) => {
  LayoutAnimation.configureNext(AnimationPresets[preset]);
};

// 延迟执行函数
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));