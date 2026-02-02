import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { styles as themeStyles } from '../styles/theme';
import { chatRoomStyles } from '../styles/chatRoom';
import { useRouter } from 'expo-router';

interface Message {
  id: string;
  text: string;
  isMine: boolean;
  timestamp: string;
}

interface ChatRoomProps {
  eventName: string;
  eventId: string;
}

export default function ChatRoom({ eventName, eventId }: ChatRoomProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hey everyone! Who's bringing the speakers?",
      isMine: false,
      timestamp: '2m ago',
    },
    {
      id: '2',
      text: "I'll bring my portable speaker!",
      isMine: true,
      timestamp: '1m ago',
    },
    {
      id: '3',
      text: "Great! I'll bring some snacks.",
      isMine: false,
      timestamp: 'just now',
    },
  ]);

  const colorScheme = useColorScheme();
  const themeTextStyle = colorScheme === 'light' ? themeStyles.lightThemeText : themeStyles.darkThemeText;
  const router = useRouter();

  const handleSend = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message.trim(),
        isMine: true,
        timestamp: 'just now',
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        chatRoomStyles.messageBubble,
        item.isMine ? chatRoomStyles.myMessage : chatRoomStyles.otherMessage,
      ]}
    >
      <Text
        style={[
          chatRoomStyles.messageText,
          item.isMine ? chatRoomStyles.myMessageText : chatRoomStyles.otherMessageText,
        ]}
      >
        {item.text}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[chatRoomStyles.container, { backgroundColor: colorScheme === 'light' ? '#FFFFFF' : '#000000' }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={chatRoomStyles.header}>
        <Pressable onPress={() => router.back()} style={chatRoomStyles.backButton}>
          <Text style={chatRoomStyles.backButtonText}>←</Text>
        </Pressable>
        <Text style={[chatRoomStyles.headerTitle, themeTextStyle]}>{eventName}</Text>
      </View>

      <FlatList
        style={chatRoomStyles.messagesContainer}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        inverted={false}
      />

      <View style={chatRoomStyles.inputContainer}>
        <TextInput
          style={chatRoomStyles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message..."
          placeholderTextColor="#8E8E93"
          multiline
        />
        <Pressable
          style={chatRoomStyles.sendButton}
          onPress={handleSend}
          disabled={!message.trim()}
        >
          <Text style={chatRoomStyles.sendButtonText}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
} 