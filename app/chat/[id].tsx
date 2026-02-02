import { useLocalSearchParams } from 'expo-router';
import ChatRoom from '../components/ChatRoom';

export default function ChatRoomScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();

  return <ChatRoom eventId={id} eventName={name} />;
} 