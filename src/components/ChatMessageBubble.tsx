import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ChatMessageBubbleProps {
  message: string;
  sender: 'user' | 'kage' | 'other_kage' | 'other_user';
  isKageAuto: boolean;
  timestamp: string;
}

const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({ 
  message, 
  sender, 
  isKageAuto,
  timestamp 
}) => {
  const isUserMessage = sender === 'user';
  const isOtherMessage = sender === 'other_kage' || sender === 'other_user';
  
  // Kage自动发送的消息使用浅紫色气泡
  const isKageAutoMessage = sender === 'kage' && isKageAuto;
  
  return (
    <View style={[
      styles.messageContainer,
      isUserMessage ? styles.userMessageContainer : styles.otherMessageContainer
    ]}>
      {isOtherMessage && (
        <View style={styles.senderIndicator}>
          <Text style={styles.senderText}>
            {sender === 'other_kage' ? '相手のKage' : '相手'}
          </Text>
        </View>
      )}
      
      <View style={[
        styles.bubble,
        isUserMessage ? styles.userBubble : styles.otherBubble,
        isKageAutoMessage ? styles.kageAutoBubble : null
      ]}>
        <Text style={styles.messageText}>{message}</Text>
        <Text style={styles.timestamp}>{timestamp}</Text>
      </View>
      
      {isUserMessage && (
        <View style={styles.senderIndicator}>
          <Text style={styles.senderText}>あなた</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    flexDirection: 'row',
    marginVertical: 4,
    paddingHorizontal: 8,
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  otherMessageContainer: {
    justifyContent: 'flex-start',
  },
  senderIndicator: {
    alignSelf: 'flex-end',
    marginBottom: 2,
  },
  senderText: {
    fontSize: 10,
    color: '#999',
    fontWeight: '600',
  },
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
    position: 'relative',
  },
  userBubble: {
    backgroundColor: '#6C5CE7', // 用户消息使用蓝色气泡
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: '#f0f0f0', // 对方消息使用灰色气泡
    borderBottomLeftRadius: 4,
  },
  kageAutoBubble: {
    backgroundColor: '#e6d7f5', // Kage自动消息使用浅紫色气泡
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  timestamp: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
    textAlign: 'right',
  },
});

export default ChatMessageBubble;