import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Document } from '../types/document.types';

interface DocumentCardProps {
  document: Document;
  onPress: (document: Document) => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(document)}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>PDF</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{document.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{document.description}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{document.access_type}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    color: '#D32F2F',
    fontWeight: 'bold',
    fontSize: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    color: '#1976D2',
    fontWeight: 'bold',
  },
});
