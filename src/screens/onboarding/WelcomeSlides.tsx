import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface WelcomeSlideProps {
  title: string;
  description: string;
  onContinue: () => void;
  showSkip?: boolean;
  onSkip?: () => void;
}

const WelcomeSlide: React.FC<WelcomeSlideProps> = ({
  title,
  description,
  onContinue,
  showSkip = false,
  onSkip,
}) => {
  return (
    <View style={styles.container}>
      {/* 装饰性图标 */}
      <View style={styles.iconContainer}>
        <Ionicons name="person-circle" size={120} color="#6C5CE7" />
      </View>
      
      {/* 标题 */}
      <Text style={styles.title}>{title}</Text>
      
      {/* 描述 */}
      <Text style={styles.description}>{description}</Text>
      
      {/* 继续按钮 */}
      <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
        <Text style={styles.continueButtonText}>次へ</Text>
        <Ionicons name="arrow-forward" size={20} color="white" style={styles.arrowIcon} />
      </TouchableOpacity>
      
      {/* 跳过按钮 */}
      {showSkip && onSkip && (
        <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
          <Text style={styles.skipButtonText}>スキップ</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 30,
  },
  iconContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
    lineHeight: 36,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    lineHeight: 24,
    marginBottom: 60,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  arrowIcon: {
    marginTop: 2,
  },
  skipButton: {
    marginTop: 30,
  },
  skipButtonText: {
    color: '#6C5CE7',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default WelcomeSlide;