import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StatusBar,
  FlatList,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { styles } from '../styles/eventsDetailStyle'
import { addUserToEventChat, isUserInEventChat } from '../utils/chatUtils';

// Import sample events data
import sampleEvents from '../data/events.json';

// For demo purposes, we'll use a hardcoded user ID
const CURRENT_USER_ID = 'user1';

interface Event {
  id: string;
  image: string;
  category: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendingCount: number;
  description: string;
  gallery: string[];
}

export default function EventScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isAttending, setIsAttending] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const windowWidth = Dimensions.get('window').width;
  
  // Find the event from our sample data
  const event = sampleEvents.find((e: Event) => e.id === id) as Event;
  
  // Initialize attendance state based on chat membership
  useEffect(() => {
    if (event) {
      setIsAttending(isUserInEventChat(CURRENT_USER_ID, event.id));
    }
  }, [event]);
  
  if (!event) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
        <Text style={{ color: isDark ? '#fff' : '#000' }}>Event not found</Text>
      </View>
    );
  }

  const handleBack = () => {
    router.back();
  };

  const toggleAttendance = () => {
    const newAttendanceState = !isAttending;
    setIsAttending(newAttendanceState);
    
    // If user is now attending, add them to the event chat
    if (newAttendanceState) {
      addUserToEventChat(CURRENT_USER_ID, event.id);
    }
  };

  const handleUploadPhoto = () => {
    // TODO: Implement photo upload functionality
    console.log('Upload photo');
  };

  const renderGalleryItem = ({ item, index }: { item: string; index: number }) => (
    <View style={[styles.galleryItem, { width: windowWidth - 40 }]}>
      <Image source={{ uri: item }} style={styles.galleryImage} />
    </View>
  );

  const renderGallery = () => {
    return (
      <View style={styles.galleryContainer}>
        <View style={styles.galleryHeader}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
            Event Gallery
          </Text>
          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadPhoto}>
            <Ionicons name="camera-outline" size={24} color="#007AFF" />
            <Text style={styles.uploadButtonText}>Add Photo</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={event.gallery}
          renderItem={renderGalleryItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / (windowWidth - 40));
            setActiveGalleryIndex(index);
          }}
          contentContainerStyle={styles.galleryList}
        />
        
        <View style={styles.galleryPagination}>
          {event.gallery.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                {
                  backgroundColor: index === activeGalleryIndex
                    ? '#007AFF'
                    : isDark ? '#333' : '#ddd',
                },
              ]}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderLocation = () => {
    return (
      <View style={styles.locationContainer}>
        <View style={styles.locationHeader}>
          <Ionicons name="location-outline" size={24} color={isDark ? '#8e8e93' : '#666'} />
          <Text style={[styles.locationTitle, { color: isDark ? '#fff' : '#000' }]}>Location</Text>
        </View>
        <View style={styles.locationDetails}>
          <Text style={[styles.locationText, { color: isDark ? '#8e8e93' : '#666' }]}>{event.location}</Text>
          <TouchableOpacity style={styles.directionsButton}>
            <Ionicons name="navigate-outline" size={20} color="#007AFF" />
            <Text style={styles.directionsButtonText}>Get Directions</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.mapPlaceholder}>
          <Image
            source={{ uri: 'https://placehold.co/600x300/1a1a1a/ffffff?text=Map+View' }}
            style={styles.mapImage}
            resizeMode="cover"
          />
          <View style={styles.mapOverlay}>
            <Text style={styles.mapOverlayText}>Interactive map available on mobile app</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      {/* Hero Section */}
      <View style={styles.heroContainer}>
        <Image
          source={{ uri: event.image }}
          style={styles.heroImage}
        />
        <TouchableOpacity 
          style={[styles.backButton, { top: StatusBar.currentHeight ? StatusBar.currentHeight + 8 : 48 }]} 
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <BlurView intensity={80} style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>{event.title}</Text>
        </BlurView>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Event Overview Section */}
        <View style={[styles.section, { borderBottomColor: isDark ? '#333' : '#eee' }]}>
          <View style={styles.categoryChip}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>
          <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>{event.title}</Text>
          <View style={styles.detailsRow}>
            <Ionicons name="calendar-outline" size={20} color={isDark ? '#8e8e93' : '#666'} />
            <Text style={[styles.detailsText, { color: isDark ? '#8e8e93' : '#666' }]}>{event.date} · {event.time}</Text>
          </View>
          <View style={styles.detailsRow}>
            <Ionicons name="location-outline" size={20} color={isDark ? '#8e8e93' : '#666'} />
            <Text style={[styles.detailsText, { color: isDark ? '#8e8e93' : '#666' }]}>{event.location}</Text>
          </View>
          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar" size={20} color="#007AFF" />
            <Text style={styles.calendarButtonText}>Add to Calendar</Text>
          </TouchableOpacity>
        </View>

        {/* Attendance Section */}
        <View style={[styles.section, { borderBottomColor: isDark ? '#333' : '#eee' }]}>
          <Text style={[styles.attendanceText, { color: isDark ? '#fff' : '#000' }]}>
            {event.attendingCount} People Attending
          </Text>
          <TouchableOpacity
            style={[styles.attendButton, isAttending && styles.attendingButton]}
            onPress={toggleAttendance}
          >
            <Text style={[styles.attendButtonText, isAttending && styles.attendingButtonText]}>
              {isAttending ? "I'm Going!" : "I'm Interested"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Description Section */}
        <View style={[styles.section, { borderBottomColor: isDark ? '#333' : '#eee' }]}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>About This Event</Text>
          <Text style={[styles.description, { color: isDark ? '#8e8e93' : '#333' }]}>
            {event.description}
          </Text>
        </View>

        {/* Location Section */}
        <View style={[styles.section, { borderBottomColor: isDark ? '#333' : '#eee' }]}>
          {renderLocation()}
        </View>

        {/* Gallery Section */}
        <View style={[styles.section, { borderBottomColor: isDark ? '#333' : '#eee' }]}>
          {renderGallery()}
        </View>
      </ScrollView>

      {/* Action Buttons Footer */}
      <View style={[styles.footer, { 
        borderTopColor: isDark ? '#333' : '#eee',
        backgroundColor: isDark ? '#000' : '#fff'
      }]}>
        <TouchableOpacity style={styles.footerButton}>
          <Ionicons name="share-outline" size={24} color="#007AFF" />
          <Text style={styles.footerButtonText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton}>
          <Ionicons name="chatbubble-outline" size={24} color="#007AFF" />
          <Text style={styles.footerButtonText}>Go to Event Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

