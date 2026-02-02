import { Text, View, useColorScheme, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { profileStyles } from '../styles/profileStyle';
import { styles } from '../styles/theme';
import { useState } from 'react';
import eventsData from '../data/events.json';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const themeTextStyle = colorScheme === 'light' ? styles.lightThemeText : styles.darkThemeText;
  const themeContainerStyle = colorScheme === 'light' ? styles.lightContainer : styles.darkContainer;
  const [activeTab, setActiveTab] = useState('posted');
  const router = useRouter();

  const screenWidth = Dimensions.get('window').width;
  const gridItemWidth = (screenWidth - 40) / 3; // 40 accounts for padding and gaps

  const handleEventPress = (eventId: string) => {
    router.push(`/components/event?id=${eventId}`);
  };

  // Filter events based on active tab
  const filteredEvents = activeTab === 'posted' 
    ? eventsData.filter(event => event.id === '1' || event.id === '4')
    : eventsData.filter(event => event.id !== '1' && event.id !== '4');

  return (
    <ScrollView 
      style={[profileStyles.container, themeContainerStyle]}
      contentContainerStyle={profileStyles.scrollContent}
    >
      {/* Profile Section */}
      <View style={profileStyles.profileSection}>
        <View style={profileStyles.profilePhotoContainer}>
          <MaterialIcons name="person" size={80} color="#666" />
        </View>
        <Text style={[profileStyles.userName, themeTextStyle]}>John Doe</Text>
        <Text style={[profileStyles.userBio, themeTextStyle]}>
          Your bio goes here. Share a little about yourself!
        </Text>
        <TouchableOpacity style={profileStyles.editProfileButton}>
          <Text style={profileStyles.editProfileButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Toggle Tabs */}
      <View style={profileStyles.tabContainer}>
        <View style={profileStyles.tabLine}>
          <TouchableOpacity 
            style={[profileStyles.tab, activeTab === 'posted' && profileStyles.activeTab]} 
            onPress={() => setActiveTab('posted')}
          >
            <Text style={[profileStyles.tabText, activeTab === 'posted' && profileStyles.activeTabText]}>
              Posted Events
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[profileStyles.tab, activeTab === 'rsvpd' && profileStyles.activeTab]} 
            onPress={() => setActiveTab('rsvpd')}
          >
            <Text style={[profileStyles.tabText, activeTab === 'rsvpd' && profileStyles.activeTabText]}>
              RSVP Events
            </Text>
          </TouchableOpacity>
        </View>
        <View style={profileStyles.tabIndicator}>
          <View style={[
            profileStyles.tabIndicatorLine,
            { transform: [{ translateX: activeTab === 'posted' ? 0 : screenWidth / 2 - 20 }] }
          ]} />
        </View>
      </View>

      {/* Event Grid */}
      <View style={profileStyles.gridContainer}>
        {filteredEvents.map((event) => (
          <TouchableOpacity 
            key={event.id} 
            style={[profileStyles.gridItem, { width: gridItemWidth }]}
            onPress={() => handleEventPress(event.id)}
          >
            <Image source={{ uri: event.image }} style={profileStyles.eventImage} />
            <View style={profileStyles.dateBadge}>
              <Text style={profileStyles.dateText}>{event.date}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
