import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

interface PersonalityTuningProps {
  onComplete: (personality: {
    speakingStyle: string;
    energyLevel: string;
    socialStyle: string;
  }) => void;
}

const PersonalityTuning: React.FC<PersonalityTuningProps> = ({ onComplete }) => {
  const [personality, setPersonality] = useState({
    speakingStyle: '',
    energyLevel: '',
    socialStyle: '',
  });

  const handleSelect = (category: keyof typeof personality, value: string) => {
    setPersonality(prev => ({ ...prev, [category]: value }));
  };

  const isComplete = 
    personality.speakingStyle && 
    personality.energyLevel && 
    personality.socialStyle;

  const handleSubmit = () => {
    if (isComplete) {
      onComplete(personality);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Kageの性格を設定</Text>
      
      {/* 质问1: 说话方式 */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>Q1：Kageの話し方は？</Text>
        <View style={styles.optionsContainer}>
          {['丁寧', 'フレンドリー', 'クール'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                personality.speakingStyle === option && styles.selectedOption,
              ]}
              onPress={() => handleSelect('speakingStyle', option)}
            >
              <Text style={[
                styles.optionText,
                personality.speakingStyle === option && styles.selectedOptionText,
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 质问2: 情绪基调 */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>Q2：Kageのテンションは？</Text>
        <View style={styles.optionsContainer}>
          {['落ち着き', 'ふつう', 'ハイテンション'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                personality.energyLevel === option && styles.selectedOption,
              ]}
              onPress={() => handleSelect('energyLevel', option)}
            >
              <Text style={[
                styles.optionText,
                personality.energyLevel === option && styles.selectedOptionText,
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 质问3: 社交风格 */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>Q3：Kageの社交スタイルは？</Text>
        <View style={styles.optionsContainer}>
          {['聞き上手', 'おしゃべり', 'バランス型'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                personality.socialStyle === option && styles.selectedOption,
              ]}
              onPress={() => handleSelect('socialStyle', option)}
            >
              <Text style={[
                styles.optionText,
                personality.socialStyle === option && styles.selectedOptionText,
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 完成按钮 */}
      <TouchableOpacity
        style={[styles.completeButton, !isComplete && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={!isComplete}
      >
        <Text style={styles.completeButtonText}>完了</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333',
  },
  questionContainer: {
    marginBottom: 30,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: 'white',
  },
  selectedOption: {
    borderColor: '#6C5CE7',
    backgroundColor: '#6C5CE7',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
  },
  selectedOptionText: {
    color: 'white',
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#B0A9D0',
  },
  completeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PersonalityTuning;