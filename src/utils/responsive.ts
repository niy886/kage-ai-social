import { Dimensions, Platform } from 'react-native';

const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window');

// 设备类型检测
export const isSmallDevice = viewportWidth <= 375;
export const isMediumDevice = viewportWidth > 375 && viewportWidth <= 414;
export const isLargeDevice = viewportWidth > 414;

// 平台特定的调整
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

// 响应式尺寸计算
export const responsiveWidth = (percentage: number): number => {
  return (viewportWidth * percentage) / 100;
};

export const responsiveHeight = (percentage: number): number => {
  return (viewportHeight * percentage) / 100;
};

// 缩放因子基于设备宽度
export const scale = (size: number): number => {
  const scaleSize = (size * viewportWidth) / 375; // 基准宽度为375 (iPhone X)
  return Math.round(scaleSize);
};

// 字体缩放（保持可读性）
export const scaleFont = (size: number): number => {
  if (isSmallDevice) {
    return size - 1;
  } else if (isLargeDevice) {
    return size + 1;
  }
  return size;
};

// 安全区域适配
export const getSafeAreaInsets = () => {
  // 这里可以返回不同设备的安全区域值
  // 实际项目中可能需要从 react-native-safe-area-context 获取
  return {
    top: isIOS ? 44 : 24,
    bottom: isIOS ? 34 : 24,
    left: 0,
    right: 0,
  };
};

// 动画持续时间响应式调整
export const getAnimationDuration = (baseDuration: number): number => {
  if (isSmallDevice) {
    return baseDuration * 0.9; // 小设备上动画稍快
  } else if (isLargeDevice) {
    return baseDuration * 1.1; // 大设备上动画稍慢
  }
  return baseDuration;
};

// 导出常用尺寸
export const SIZES = {
  // 基础间距
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(24),
  xxl: scale(32),
  
  // 边框半径
  radiusSm: scale(4),
  radiusMd: scale(8),
  radiusLg: scale(12),
  radiusFull: 9999,
  
  // 字体大小
  fontSizeXs: scaleFont(12),
  fontSizeSm: scaleFont(14),
  fontSizeMd: scaleFont(16),
  fontSizeLg: scaleFont(18),
  fontSizeXl: scaleFont(20),
  fontSizeXxl: scaleFont(24),
  
  // 组件高度
  buttonHeight: scale(48),
  inputHeight: scale(44),
  tabBarHeight: scale(56),
};