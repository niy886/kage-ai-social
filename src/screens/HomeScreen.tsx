import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import KageStatusBar from '../components/KageStatusBar';
import HomeFeedCard from '../components/HomeFeedCard';

interface FeedItem {
  id: string;
  type: 'matching' | 'conversation' | 'like' | 'circle_activity';
  data: any;
  timestamp: string;
}

const HomeScreen: React.FC = () => {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // 模拟初始数据
  useEffect(() => {
    const mockData: FeedItem[] = [
      {
        id: '1',
        type: 'matching',
        data: {
          targetUserName: '田中さん',
          score: 92,
          timestamp: '今日 14:30'
        },
        timestamp: '2026-02-26T14:30:00'
      },
      {
        id: '2',
        type: 'conversation',
        data: {
          targetUserName: '佐藤さん',
          topic: '進撃の巨人',
          duration: 30,
          timestamp: '今日 13:15'
        },
        timestamp: '2026-02-26T13:15:00'
      },
      {
        id: '3',
        type: 'like',
        data: {
          targetUserName: '鈴木さん',
          timestamp: '今日 12:45'
        },
        timestamp: '2026-02-26T12:45:00'
      },
      {
        id: '4',
        type: 'circle_activity',
        data: {
          circleName: 'アニメ好き',
          interactions: 3,
          timestamp: '今日 11:20'
        },
        timestamp: '2026-02-26T11:20:00'
      }
    ];
    setFeedItems(mockData);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    // 这里可以调用API获取最新活动
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleCardAction = (itemId: string, action: string) => {
    console.log(`Action ${action} triggered for item ${itemId}`);
    // 这里处理具体的动作逻辑
  };

  const renderFeedItem = ({ item }: { item: FeedItem }) => (
    <HomeFeedCard
      type={item.type}
      data={item.data}
      onActionPress={(action) => handleCardAction(item.id, action)}
    />
  );

  return (
    <View style={styles.container}>
      {/* Kage状态栏 */}
      <KageStatusBar 
        kageName="あなたのKage" 
        status="exploring" 
        syncRate={75} 
      />
      
      {/* 顶部推荐入口 */}
      <View style={styles.recommendationHeader}>
        <Text style={styles.recommendationTitle}>おすすめ</Text>
        <Text style={styles.recommendationSubtitle}>
          Kageがあなたにぴったりの仲間を見つけました！
        </Text>
      </View>
      
      {/* 信息流 */}
      <FlatList
        data={feedItems}
        renderItem={renderFeedItem}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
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
  recommendationHeader: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  recommendationSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default HomeScreen;