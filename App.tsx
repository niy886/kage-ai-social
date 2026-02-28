import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ThemeProvider } from './src/theme';
import { OnboardingScreen } from './src/screens/onboarding/OnboardingScreen';
import { DiscoverScreen } from './src/screens/DiscoverScreen';
import { ChatScreen } from './src/screens/ChatScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { AnimationDemoScreen } from './src/screens/AnimationDemoScreen';
import LocalizationService from './src/services/LocalizationService';

// Icons (you'll need to install @expo/vector-icons or react-native-vector-icons)
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  const [completedOnboarding, setCompletedOnboarding] = React.useState(false);
  const [language, setLanguage] = React.useState<'ja' | 'en' | 'zh'>('ja');

  // 设置应用语言
  React.useEffect(() => {
    // 这里可以从 AsyncStorage 读取用户选择的语言
    // 现在默认使用日文
    LocalizationService.setLanguage(language);
  }, [language]);

  // Check if onboarding is completed (you can store this in AsyncStorage)
  React.useEffect(() => {
    // TODO: Check AsyncStorage for onboarding completion
    // For now, we'll assume it's not completed
    setCompletedOnboarding(false);
  }, []);

  if (!completedOnboarding) {
    return <OnboardingScreen onComplete={() => setCompletedOnboarding(true)} />;
  }

  return (
    <ThemeProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: string;
              
              switch (route.name) {
                case 'Home':
                  iconName = 'home';
                  break;
                case 'Discover':
                  iconName = 'search';
                  break;
                case 'Chat':
                  iconName = 'chatbubble-ellipses';
                  break;
                case 'Profile':
                  iconName = 'person';
                  break;
                default:
                  iconName = 'home';
              }
              
              return <Ionicons name={iconName as any} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#6C5CE7',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen 
            name="Home" 
            component={DiscoverScreen} 
            options={{ 
              title: LocalizationService.t('common.home'),
              headerTitle: LocalizationService.t('common.home')
            }} 
          />
          <Tab.Screen 
            name="Discover" 
            component={DiscoverScreen} 
            options={{ 
              title: LocalizationService.t('common.discover'),
              headerTitle: LocalizationService.t('common.discover')
            }} 
          />
          <Tab.Screen 
            name="Chat" 
            component={ChatScreen} 
            options={{ 
              title: LocalizationService.t('common.chat'),
              headerTitle: LocalizationService.t('common.chat')
            }} 
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ 
              title: LocalizationService.t('common.profile'),
              headerTitle: LocalizationService.t('common.profile')
            }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}