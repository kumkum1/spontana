import { StyleSheet } from 'react-native';

// navbar theme 
export const navStyle = {
  light: {
    statusBar: 'dark-content' as const,
    tabBar: {
      backgroundColor: '#ffffff',
      borderTopColor: '#e0e0e0',
    },
    tabBarIcon: '#000000',
    tabBarActiveIcon: '#007AFF',
  },
  dark: {
    statusBar: 'light-content' as const,
    tabBar: {
      backgroundColor: '#1c1c1e',
      borderTopColor: '#2c2c2e',
    },
    tabBarIcon: '#ffffff',
    tabBarActiveIcon: '#0A84FF',
  },
};

// page theme
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 20,
  },
  text: {
    color: '#fff',
  },
  lightThemeText: {
    color: '#000',
  },
  darkThemeText: {
    color: '#fff',
  },
  lightContainer: {
    backgroundColor: '#f0f0f0',
  },
  darkContainer: {
    backgroundColor: '#1c1c1e',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
}); 