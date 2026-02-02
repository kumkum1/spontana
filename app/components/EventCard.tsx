import React from 'react';
import { View, Text, Image, Pressable, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cardStyles } from '../styles/cardStyle';
import { useRouter } from 'expo-router';

interface EventCardProps {
  id: string;
  image: string;
  category: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendingCount: number;
  onPress: () => void;
}

export default function EventCard({
  id,
  image,
  category,
  title,
  date,
  time,
  location,
  attendingCount,
  onPress,
}: EventCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  return (
    <Pressable
      onPress={() => {
        router.push({
          pathname: '/components/event',
          params: { id }
        });
      }}
      style={({ pressed }) => [
        cardStyles.container,
        {
          backgroundColor: isDark ? '#1c1c1e' : '#ffffff',
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={cardStyles.imageContainer}>
        <Image source={{ uri: image }} style={cardStyles.image} />
        <View style={cardStyles.categoryTag}>
          <Text style={cardStyles.categoryText}>{category}</Text>
        </View>
      </View>

      <View style={cardStyles.content}>
        <Text style={[cardStyles.title, { color: isDark ? '#ffffff' : '#000000' }]} numberOfLines={2}>
          {title}
        </Text>

        <View style={cardStyles.details}>
          <View style={cardStyles.detailRow}>
            <Ionicons name="calendar-outline" size={16} color={isDark ? '#8e8e93' : '#666666'} />
            <Text style={[cardStyles.detailText, { color: isDark ? '#8e8e93' : '#666666' }]}>
              {date} • {time}
            </Text>
          </View>

          <View style={cardStyles.detailRow}>
            <Ionicons name="location-outline" size={16} color={isDark ? '#8e8e93' : '#666666'} />
            <Text style={[cardStyles.detailText, { color: isDark ? '#8e8e93' : '#666666' }]} numberOfLines={1}>
              {location}
            </Text>
          </View>
        </View>

        <View style={cardStyles.footer}>
          <View style={cardStyles.attending}>
            <Ionicons name="people-outline" size={16} color={isDark ? '#8e8e93' : '#666666'} />
            <Text style={[cardStyles.attendingText, { color: isDark ? '#8e8e93' : '#666666' }]}>
              {attendingCount} attending
            </Text>
          </View>
          <Pressable
            style={({ pressed }) => [
              cardStyles.rsvpButton,
              { opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={cardStyles.rsvpText}>RSVP</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

