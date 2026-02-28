import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface InterestTagProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

const InterestTag: React.FC<InterestTagProps> = ({ label, selected, onPress }) => {
  return (
    <TouchableOpacity 
      style={[styles.tag, selected && styles.tagSelected]}
      onPress={onPress}
    >
      <Text style={[styles.tagText, selected && styles.tagTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

interface InterestTagSelectionProps {
  onTagsSelected: (tags: string[]) => void;
  onNext: () => void;
}

const InterestTagSelection: React.FC<InterestTagSelectionProps> = ({ 
  onTagsSelected, 
  onNext 
}) => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  const interestTags = [
    'アニメ', 'ゲーム', '音楽', 'マンガ', '映画', '料理', '旅行', 
    'スポーツ', '読書', 'テクノロジー', 'ファッション', '写真', 
    'ペット', 'カフェ巡り', 'ボードゲーム'
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      if (selectedTags.length < 10) { // 最多选择10个标签
        setSelectedTags([...selectedTags, tag]);
      }
    }
  };

  const handleNext = () => {
    onTagsSelected(selectedTags);
    onNext();
  };

  const renderItem = ({ item }: { item: string }) => (
    <InterestTag 
      label={item} 
      selected={selectedTags.includes(item)} 
      onPress={() => toggleTag(item)} 
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>興味のあることを選んでね！</Text>
      <Text style={styles.subtitle}>最低3つ、最大10つ選べます</Text>
      
      <FlatList
        data={interestTags}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        numColumns={3}
        contentContainerStyle={styles.tagsContainer}
        columnWrapperStyle={styles.columnWrapper}
      />
      
      <TouchableOpacity 
        style={[styles.nextButton, selectedTags.length < 3 && styles.nextButtonDisabled]}
        onPress={handleNext}
        disabled={selectedTags.length < 3}
      >
        <Text style={styles.nextButtonText}>次へ</Text>
      </TouchableOpacity>
      
      <View style={styles.selectedTagsContainer}>
        <Text style={styles.selectedTagsTitle}>選択済み: {selectedTags.length}/10</Text>
      </View>
    </View>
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
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  tagsContainer: {
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  tag: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    backgroundColor: 'white',
  },
  tagSelected: {
    backgroundColor: '#6C5CE7',
    borderColor: '#6C5CE7',
  },
  tagText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  tagTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 40,
  },
  nextButtonDisabled: {
    backgroundColor: '#B0A9D1',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  selectedTagsContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  selectedTagsTitle: {
    fontSize: 14,
    color: '#666',
  },
});

export default InterestTagSelection;