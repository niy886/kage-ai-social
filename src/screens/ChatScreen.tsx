import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import ChatMessageBubble from '../components/ChatMessageBubble';

// 聊天消息类型
interface ChatMessage {
  id: string;
  sender: 'user' | 'kage' | 'other_kage' | 'other_user';
  content: string;
  timestamp: string;
  isKageAuto: boolean; // 是否是Kage自动发送的消息
}

// 聊天会话类型
interface ChatSession {
  id: string;
  otherUserName: string;
  otherKageStyle: 'anime' | 'chibi' | 'realistic';
  messages: ChatMessage[];
  status: 'kage_handling' | 'user_handling'; // Kage处理中 / 用户处理中
}

const ChatScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kage_handling' | 'user_handling'>('kage_handling');
  const [messageInput, setMessageInput] = useState('');

  // 模拟聊天会话数据
  const mockChatSessions: ChatSession[] = [
    {
      id: '1',
      otherUserName: '田中さん',
      otherKageStyle: 'anime',
      status: 'kage_handling',
      messages: [
        {
          id: '1-1',
          sender: 'other_kage',
          content: 'こんにちは！進撃の巨人について話したいのですが...',
          timestamp: '14:30',
          isKageAuto: true
        },
        {
          id: '1-2',
          sender: 'kage',
          content: 'もちろんです！進撃の巨人、私も大好きです！どのシーズンが一番好きですか？',
          timestamp: '14:31',
          isKageAuto: true
        }
      ]
    },
    {
      id: '2',
      otherUserName: '佐藤さん',
      otherKageStyle: 'chibi',
      status: 'user_handling',
      messages: [
        {
          id: '2-1',
          sender: 'other_user',
          content: 'こんにちは！直接お話したいと思って連絡しました。',
          timestamp: '15:20',
          isKageAuto: false
        },
        {
          id: '2-2',
          sender: 'user',
          content: 'こんにちは！お話できて嬉しいです。',
          timestamp: '15:22',
          isKageAuto: false
        }
      ]
    }
  ];

  // 过滤当前tab的会话
  const filteredSessions = mockChatSessions.filter(session => 
    activeTab === 'kage_handling' 
      ? session.status === 'kage_handling'
      : session.status === 'user_handling'
  );

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // 这里处理发送消息的逻辑
      console.log('Sending message:', messageInput);
      setMessageInput('');
    }
  };

  const handleTakeOver = (sessionId: string) => {
    // 这里处理接管聊天的逻辑
    console.log('Taking over chat session:', sessionId);
  };

  const renderChatSession = ({ item }: { item: ChatSession }) => (
    <View style={styles.chatSessionContainer}>
      <View style={styles.chatHeader}>
        <Text style={styles.otherUserName}>{item.otherUserName}さん</Text>
        <Text style={styles.chatStatus}>
          {item.status === 'kage_handling' ? 'Kage対応中' : 'あなた対応中'}
        </Text>
      </View>
      
      {/* 聊天消息列表 */}
      <FlatList
        data={item.messages}
        renderItem={({ item: message }) => (
          <ChatMessageBubble
            message={message.content}
            sender={message.sender}
            isKageAuto={message.isKageAuto}
            timestamp={message.timestamp}
          />
        )}
        keyExtractor={(message) => message.id}
        style={styles.messageList}
        contentContainerStyle={{ padding: 8 }}
      />
      
      {/* 输入区域 */}
      {item.status === 'kage_handling' ? (
        <View style={styles.kageHandlingInput}>
          <Text style={styles.kageHandlingText}>Kageが会話中です…</Text>
          <TouchableOpacity 
            style={styles.takeOverButton}
            onPress={() => handleTakeOver(item.id)}
          >
            <Text style={styles.takeOverButtonText}>引き継ぐ</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.userInputContainer}>
          <TextInput
            style={styles.textInput}
            value={messageInput}
            onChangeText={setMessageInput}
            placeholder="メッセージを入力..."
            multiline
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={handleSendMessage}
            disabled={!messageInput.trim()}
          >
            <Text style={styles.sendButtonText}>送信</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Tab切换 */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'kage_handling' && styles.activeTab]}
          onPress={() => setActiveTab('kage_handling')}
        >
          <Text style={[styles.tabText, activeTab === 'kage_handling' && styles.activeTabText]}>
            Kage対応中
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'user_handling' && styles.activeTab]}
          onPress={() => setActiveTab('user_handling')}
        >
          <Text style={[styles.tabText, activeTab === 'user_handling' && styles.activeTabText]}>
            あなた対応中
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* 聊天会话列表 */}
      <FlatList
        data={filteredSessions}
        renderItem={renderChatSession}
        keyExtractor={(item) => item.id}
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#6C5CE7',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#6C5CE7',
  },
  chatSessionContainer: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  otherUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  chatStatus: {
    fontSize: 12,
    color: '#6C5CE7',
    fontWeight: '600',
  },
  messageList: {
    maxHeight: 300,
  },
  kageHandlingInput: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  kageHandlingText: {
    fontSize: 14,
    color: '#999',
    flex: 1,
  },
  takeOverButton: {
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  takeOverButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  userInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 14,
    minHeight: 40,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginLeft: 8,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ChatScreen;