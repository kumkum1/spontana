import { Stack, useRouter } from 'expo-router';
import { Pressable, useColorScheme} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { navStyle } from './styles/theme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'light' ? navStyle.light : navStyle.dark;
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.tabBar.backgroundColor,
        },
        headerShadowVisible: false,
        headerTintColor: theme.tabBarIcon,
      }}
    >
      <Stack.Screen 
        name="(tabs)" 
        options={{ 
          headerShown: true,
          title: 'Spontana',
          headerRight: () => (
            <Pressable
              onPress={() => {
                router.push('/chat');
              }}
            >
              <Ionicons name="chatbubbles-outline" size={24} color={theme.tabBarIcon} />
            </Pressable>
          ),
        }} 
      />
      <Stack.Screen 
        name="chat" 
        options={{ 
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="chat/[id]" 
        options={{ 
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="components/event" 
        options={{ 
          headerShown: false,
        }} 
      />
    </Stack>
  );
}


