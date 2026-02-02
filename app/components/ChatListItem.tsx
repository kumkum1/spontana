import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { useColorScheme } from 'react-native';
import { styles as themeStyles } from '../styles/theme';

interface ChatListItemProps {
  eventImage: string;
  eventName: string;
  lastMessage: string;
  timestamp: string;
  onPress: () => void;
}

export default function ChatListItem({ 
  eventImage, 
  eventName, 
  lastMessage, 
  timestamp, 
  onPress 
}: ChatListItemProps) {
  const colorScheme = useColorScheme();
  const themeTextStyle = colorScheme === 'light' ? themeStyles.lightThemeText : themeStyles.darkThemeText;

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Image source={{ uri: eventImage }} style={styles.image} />
      <View style={styles.contentContainer}>
        <View style={styles.headerContainer}>
          <Text style={[styles.eventName, themeTextStyle]}>{eventName}</Text>
          <Text style={[styles.timestamp, themeTextStyle]}>{timestamp}</Text>
        </View>
        <Text style={[styles.lastMessage, themeTextStyle]} numberOfLines={1}>
          {lastMessage}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
  },
}); 