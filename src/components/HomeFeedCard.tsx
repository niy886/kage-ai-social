import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

interface HomeFeedCardProps {
  type: 'matching' | 'conversation' | 'like' | 'circle_activity';
  data: any;
  onActionPress: (action: string) => void;
}

const HomeFeedCard: React.FC<HomeFeedCardProps> = ({ type, data, onActionPress }) => {
  const renderCardContent = () => {
    switch (type) {
      case 'matching':
        return (
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>✨ マッチング通知</Text>
            <Text style={styles.cardMessage}>
              {data.targetUserName}さんのKageと相性が良さそう！スコア: {data.score}%
            </Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.primaryButton]}
                onPress={() => onActionPress('view_profile')}
              >
                <Text style={styles.actionButtonText}>プロフィールを見る</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.secondaryButton]}
                onPress={() => onActionPress('start_chat')}
              >
                <Text style={[styles.actionButtonText, styles.secondaryText]}>チャットを始める</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      
      case 'conversation':
        return (
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>💬 会話レポート</Text>
            <Text style={styles.cardMessage}>
              {data.targetUserName}さんのKageと「{data.topic}」について{data.duration}分話したよ！
            </Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.primaryButton]}
                onPress={() => onActionPress('view_conversation')}
              >
                <Text style={styles.actionButtonText}>会話を見る</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.secondaryButton]}
                onPress={() => onActionPress('take_over')}
              >
                <Text style={[styles.actionButtonText, styles.secondaryText]}>引き継ぐ</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      
      case 'like':
        return (
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>👍 いいね通知</Text>
            <Text style={styles.cardMessage}>
              {data.targetUserName}さんのKageがあなたの投稿に「いいね」したよ！
            </Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.primaryButton]}
              onPress={() => onActionPress('view_profile')}
            >
              <Text style={styles.actionButtonText}>相手のプロフィールへ</Text>
            </TouchableOpacity>
          </View>
        );
      
      case 'circle_activity':
        return (
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>👥 サークル活動</Text>
            <Text style={styles.cardMessage}>
              「{data.circleName}」サークルで{data.interactions}人と交流したよ！
            </Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.primaryButton]}
              onPress={() => onActionPress('view_circle')}
            >
              <Text style={styles.actionButtonText}>サークルを見る</Text>
            </TouchableOpacity>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <View style={styles.kageAvatar}>
          <Text style={styles.kageInitial}>K</Text>
        </View>
        <Text style={styles.kageName}>あなたのKage</Text>
        <Text style={styles.timestamp}>{data.timestamp}</Text>
      </View>
      {renderCardContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  kageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  kageInitial: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  kageName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#6C5CE7',
  },
  secondaryButton: {
    backgroundColor: '#f0f0f0',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#333',
  },
});

export default HomeFeedCard;