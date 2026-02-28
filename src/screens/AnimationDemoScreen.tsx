import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { LottieAnimation } from '../components/LottieAnimation';
import { useTheme } from '../theme';
import { responsive } from '../utils/responsive';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const AnimationDemoScreen = () => {
  const theme = useTheme();
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);
  const position = useSharedValue(0);

  const handleScalePress = () => {
    scale.value = withSpring(scale.value === 1 ? 1.2 : 1);
  };

  const handleRotatePress = () => {
    rotate.value = withTiming(rotate.value + 360, { duration: 1000 });
  };

  const handleFadePress = () => {
    opacity.value = withTiming(opacity.value === 1 ? 0 : 1, { duration: 500 });
  };

  const handleSlidePress = () => {
    position.value = withSpring(position.value === 0 ? 100 : 0);
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotate.value}deg` },
        { translateX: position.value },
      ],
      opacity: opacity.value,
    };
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
        动效演示
      </Text>
      
      {/* Lottie Animation */}
      <View style={styles.lottieContainer}>
        <LottieAnimation 
          source={require('../assets/animations/loading.json')} 
          autoPlay={true}
          loop={true}
          style={styles.lottie}
        />
      </View>

      {/* Reanimated Box */}
      <Animated.View 
        style={[
          styles.animatedBox, 
          animatedStyle,
          { backgroundColor: theme.colors.primary }
        ]}
      />

      {/* Control Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
          onPress={handleScalePress}
        >
          <Text style={styles.buttonText}>缩放</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.colors.accent }]}
          onPress={handleRotatePress}
        >
          <Text style={styles.buttonText}>旋转</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.colors.warningDark }]}
          onPress={handleFadePress}
        >
          <Text style={styles.buttonText}>淡入淡出</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.colors.success }]}
          onPress={handleSlidePress}
        >
          <Text style={styles.buttonText}>滑动</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: responsive(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: responsive(24),
    fontWeight: 'bold',
    marginBottom: responsive(30),
  },
  lottieContainer: {
    width: responsive(200),
    height: responsive(200),
    marginBottom: responsive(30),
  },
  lottie: {
    width: '100%',
    height: '100%',
  },
  animatedBox: {
    width: responsive(100),
    height: responsive(100),
    borderRadius: responsive(16),
    marginBottom: responsive(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: responsive(10),
  },
  button: {
    paddingHorizontal: responsive(20),
    paddingVertical: responsive(10),
    borderRadius: responsive(8),
    minWidth: responsive(80),
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});