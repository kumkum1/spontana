import React from 'react';
import { View, FlatList, StyleSheet, useColorScheme } from 'react-native';
import { styles as themeStyles } from '../styles/theme';
import EventCard from '../components/EventCard';
import sampleEvents from '../data/events.json';

interface Event {
  id: string;
  image: string;
  category: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendingCount: number;
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const themeContainerStyle = colorScheme === 'light' ? themeStyles.lightContainer : themeStyles.darkContainer;

  const handleEventPress = (eventId: string) => {
    // Handle event press - navigate to event details
    console.log('Event pressed:', eventId);
  };

  return (
    <View style={[styles.container, themeContainerStyle]}>
      <FlatList
        data={sampleEvents as Event[]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            id={item.id}
            image={item.image}
            category={item.category}
            title={item.title}
            date={item.date}
            time={item.time}
            location={item.location}
            attendingCount={item.attendingCount}
            onPress={() => handleEventPress(item.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 16,
  },
});

