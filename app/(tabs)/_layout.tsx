import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { TopNav } from '../../components/TopNav';
import { Loading, Logo } from '../../components/ui';
import { useAuth } from '../../lib/auth';
import { useStore } from '../../lib/store';
import { colors, fonts } from '../../lib/theme';
import { useTheme } from '../../lib/theme-provider';

export default function TabsLayout() {
  const { loading, profile } = useAuth();
  useTheme();
  const { ready } = useStore();
  const { width } = useWindowDimensions();
  const wide = width >= 900;

  if (loading) return <Loading />;
  if (!profile) return <Redirect href="/login" />;
  if (profile.role === 'admin') return <Redirect href="/admin" />;
  if (!ready) return <Loading />;

  const icon = (name: keyof typeof Ionicons.glyphMap) =>
    ({ color, size }: { color: any; size: number }) => <Ionicons name={name} size={size} color={color} />;

  return (
    <Tabs
      tabBar={wide ? (p: any) => <TopNav {...p} /> : undefined}
      screenOptions={{
        tabBarPosition: wide ? 'top' : 'bottom',
        animation: 'fade',
        tabBarHideOnKeyboard: true,
        headerShown: !wide,
        headerTitle: () => <Logo size={20} />,
        headerTitleAlign: 'left',
        headerTitleStyle: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.text },
        headerStyle: { backgroundColor: colors.paper },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.velvet,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
        tabBarStyle: { backgroundColor: colors.card, borderColor: colors.line },
        sceneStyle: { backgroundColor: colors.paper },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="opportunities" options={{ title: 'Explore', tabBarIcon: icon('compass-outline') }} />
      <Tabs.Screen name="discover" options={{ title: 'Discover', tabBarIcon: icon('people-outline') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-circle-outline') }} />
    </Tabs>
  );
}
