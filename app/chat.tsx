import { View, Text, FlatList, Pressable, useColorScheme } from 'react-native';
import { styles as themeStyles } from './styles/theme';
import { chatStyles } from './styles/chat';
import ChatListItem from './components/ChatListItem';
import { getUserEventChats } from './utils/chatUtils';
import { useRouter } from 'expo-router';

// For demo purposes, we'll use a hardcoded user ID
const CURRENT_USER_ID = 'user1';

export default function ChatScreen() {
  const colorScheme = useColorScheme();
  const themeTextStyle = colorScheme === 'light' ? themeStyles.lightThemeText : themeStyles.darkThemeText;
  const themeContainerStyle = colorScheme === 'light' ? themeStyles.lightContainer : themeStyles.darkContainer;
  const router = useRouter();

  // Get chats for the current user
  const userChats = getUserEventChats(CURRENT_USER_ID);

  const handleChatPress = (eventId: string, eventName: string) => {
    router.push({
      pathname: '/chat/[id]',
      params: { id: eventId, name: eventName }
    });
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <View style={[chatStyles.container, themeContainerStyle]}>
      <Pressable onPress={handleBackPress} style={chatStyles.backButton}>
        <Text style={[chatStyles.backButtonText, themeTextStyle]}>← Back</Text>
      </Pressable>
      <FlatList
        style={chatStyles.listContainer}
        data={userChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatListItem
            eventImage={item.eventImage}
            eventName={item.eventName}
            lastMessage={item.lastMessage}
            timestamp={item.timestamp}
            onPress={() => handleChatPress(item.eventId, item.eventName)}
          />
        )}
        ListEmptyComponent={() => (
          <View style={chatStyles.emptyContainer}>
            <Text style={[chatStyles.emptyText, themeTextStyle]}>
              You haven't joined any event chats yet. RSVP to events to join their chats!
            </Text>
          </View>
        )}
      />
    </View>
  );
}


