import React from 'react';
import { View, Text, StyleSheet, ProgressBarAndroid, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface KageStatusBarProps {
  kageName: string;
  status: 'exploring' | 'found_match' | 'idle';
  syncRate: number;
}

const KageStatusBar: React.FC<KageStatusBarProps> = ({ kageName, status, syncRate }) => {
  const getStatusText = () => {
    switch (status) {
      case 'exploring':
        return '探索中…';
      case 'found_match':
        return '新しい友達を見つけたかも！';
      case 'idle':
        return '待機中';
      default:
        return '探索中…';
    }
  };

  const statusText = getStatusText();

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Ionicons name="person-circle" size={40} color="#6C5CE7" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.kageName}>{kageName}</Text>
        <Text style={styles.statusText}>{statusText}</Text>
        <View style={styles.syncRateContainer}>
          <Text style={styles.syncRateLabel}>シンクロ率</Text>
          {Platform.OS === 'android' ? (
            <ProgressBarAndroid 
              styleAttr="Horizontal"
              indeterminate={false}
              progress={syncRate / 100}
              style={styles.progressBar}
            />
          ) : (
            // iOS 使用自定义进度条
            <View style={styles.progressBarContainer}>
              <View 
                style={[styles.progressBarFill, { width: `${syncRate}%` }]} 
              />
            </View>
          )}
          <Text style={styles.syncRateValue}>{syncRate}%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatarContainer: {
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  kageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  syncRateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  syncRateLabel: {
    fontSize: 12,
    color: '#999',
    marginRight: 8,
  },
  progressBarContainer: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    marginRight: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6C5CE7',
    borderRadius: 3,
  },
  progressBar: {
    flex: 1,
    height: 6,
    marginRight: 8,
  },
  syncRateValue: {
    fontSize: 12,
    color: '#6C5CE7',
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'right',
  },
});

export default KageStatusBar;