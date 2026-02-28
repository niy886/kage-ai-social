import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BasicCustomizationProps {
  onContinue: () => void;
  onBack: () => void;
}

const BasicCustomization: React.FC<BasicCustomizationProps> = ({ onContinue, onBack }) => {
  // 示例数据 - 实际项目中这些会从配置或API获取
  const hairStyles = ['ショート', 'ロング', 'ツインテール', 'ポニーテール', 'ボブ', 'パーマ'];
  const eyeShapes = ['丸目', 'つり目', 'たれ目', '細目'];
  const skinTones = ['白肌', '普通', '小麦色', '濃い'];
  const clothingColors = ['赤', '青', '緑', '黄', '紫', 'ピンク', '黒', '白'];

  return (
    <View style={styles.container}>
      {/* 标题 */}
      <Text style={styles.title}>基本的な外見をカスタマイズ</Text>
      
      {/* 返回按钮 */}
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#6C5CE7" />
      </TouchableOpacity>
      
      <ScrollView style={styles.scrollView}>
        {/* 发型选择 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>髪型</Text>
          <View style={styles.optionsContainer}>
            {hairStyles.map((style, index) => (
              <TouchableOpacity key={index} style={styles.optionButton}>
                <Text style={styles.optionText}>{style}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 眼睛形状 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>目の形</Text>
          <View style={styles.optionsContainer}>
            {eyeShapes.map((shape, index) => (
              <TouchableOpacity key={index} style={styles.optionButton}>
                <Text style={styles.optionText}>{shape}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 肤色 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>肌色</Text>
          <View style={styles.optionsContainer}>
            {skinTones.map((tone, index) => (
              <TouchableOpacity key={index} style={styles.optionButton}>
                <Text style={styles.optionText}>{tone}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 服装颜色 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>服装カラー</Text>
          <View style={styles.optionsContainer}>
            {clothingColors.map((color, index) => (
              <TouchableOpacity key={index} style={styles.optionButton}>
                <Text style={styles.optionText}>{color}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 继续按钮 */}
      <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
        <Text style={styles.continueButtonText}>次へ</Text>
        <Ionicons name="arrow-forward" size={20} color="white" style={styles.arrowIcon} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionButton: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  optionText: {
    color: '#666',
    fontSize: 14,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 20,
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
});

export default BasicCustomization;