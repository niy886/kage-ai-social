import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// 兴趣圈子数据
const interestCircles = [
  { id: '1', name: 'アニメ', icon: 'film' },
  { id: '2', name: 'ゲーム', icon: 'game-controller' },
  { id: '3', name: '音楽', icon: 'musical-notes' },
  { id: '4', name: 'マンガ', icon: 'book' },
  { id: '5', name: '映画', icon: 'videocam' },
  { id: '6', name: '料理', icon: 'restaurant' },
  { id: '7', name: '旅行', icon: 'airplane' },
  { id: '8', name: 'スポーツ', icon: 'football' },
  { id: '9', name: '読書', icon: 'book' },
  { id: '10', name: 'テクノロジー', icon: 'desktop' },
  { id: '11', name: 'ファッション', icon: 'shirt' },
  { id: '12', name: '写真', icon: 'camera' },
  { id: '13', name: 'ペット', icon: 'paw' },
  { id: '14', name: 'カフェ巡り', icon: 'cafe' },
  { id: '15', name: 'ボードゲーム', icon: 'dice' },
];

interface CircleItemProps {
  circle: typeof interestCircles[0];
  onPress: (circleId: string) => void;
}

const CircleItem: React.FC<CircleItemProps> = ({ circle, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.circleItem} 
      onPress={() => onPress(circle.id)}
    >
      <View style={styles.circleIcon}>
        <Ionicons name={circle.icon as any} size={24} color="#6C5CE7" />
      </View>
      <Text style={styles.circleName}>{circle.name}</Text>
    </TouchableOpacity>
  );
};

const DiscoverScreen: React.FC = () => {
  const handleCirclePress = (circleId: string) => {
    // 导航到圈子详情页
    console.log('Navigate to circle:', circleId);
  };

  const renderCircleItem = ({ item }: { item: typeof interestCircles[0] }) => (
    <CircleItem circle={item} onPress={handleCirclePress} />
  );

  return (
    <View style={styles.container}>
      {/* 搜索栏 */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>サークルを検索...</Text>
        </View>
      </View>
      
      {/* 兴趣圈子网格 */}
      <FlatList
        data={interestCircles}
        renderItem={renderCircleItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  gridContainer: {
    padding: 16,
  },
  circleItem: {
    flex: 1,
    aspectRatio: 1,
    margin: 8,
    backgroundColor: 'white',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  circleIcon: {
    marginBottom: 8,
  },
  circleName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default DiscoverScreen;