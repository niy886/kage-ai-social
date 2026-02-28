import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface AvatarStyleOption {
  id: 'anime' | 'chibi' | 'realistic';
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const AVATAR_STYLES: AvatarStyleOption[] = [
  {
    id: 'anime',
    title: 'アニメ風',
    description: '日系アニメスタイルのキャラクター',
    icon: 'person',
  },
  {
    id: 'chibi',
    title: 'ちびキャラ',
    description: 'Q版キャラクターや萌えペット',
    icon: 'paw',
  },
  {
    id: 'realistic',
    title: 'リアル風',
    description: '写実的な3Dまたはイラストスタイル',
    icon: 'body',
  },
];

interface AvatarStyleSelectionProps {
  onSelectStyle: (style: 'anime' | 'chibi' | 'realistic') => void;
}

const AvatarStyleSelection: React.FC<AvatarStyleSelectionProps> = ({ onSelectStyle }) => {
  return (
    <View style={styles.container}>
      {/* 标题 */}
      <Text style={styles.title}>分身スタイルを選択</Text>
      <Text style={styles.subtitle}>選んだスタイルで、似た趣味の仲間と出会いやすくなるよ！</Text>
      
      {/* 风格选项 */}
      <View style={styles.optionsContainer}>
        {AVATAR_STYLES.map((style) => (
          <TouchableOpacity
            key={style.id}
            style={styles.optionCard}
            onPress={() => onSelectStyle(style.id)}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={style.icon} size={40} color="#6C5CE7" />
            </View>
            <Text style={styles.optionTitle}>{style.title}</Text>
            <Text style={styles.optionDescription}>{style.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 40,
    lineHeight: 20,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  optionCard: {
    width: (width - 80) / 2,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    marginBottom: 16,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default AvatarStyleSelection;