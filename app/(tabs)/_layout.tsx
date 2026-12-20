import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tabs } from 'expo-router';
import { Image, type ImageSourcePropType } from 'react-native';
import { colors } from '../../src/ui';

function tab(title: string, icon: ImageSourcePropType) {
  return {
    title,
    tabBarIcon: ({ color }: { color: string }) => (
      <Image source={icon} style={{ tintColor: color, width: 26, height: 26 }} />
    ),
  };
}

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs screenOptions={{
      tabBarStyle: { height: 64 + bottom }, tabBarItemStyle: { paddingTop: 3 },
      headerShown: false, tabBarActiveTintColor: colors.teal, tabBarInactiveTintColor: colors.muted,
      tabBarActiveBackgroundColor: colors.mint, tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
    }}>
      <Tabs.Screen name="index" options={tab('Home', require('../../assets/tab-home.png'))} />
      <Tabs.Screen name="menu" options={tab('Menu', require('../../assets/tab-menu.png'))} />
      <Tabs.Screen name="bookings" options={tab('My Bookings', require('../../assets/tab-bookings.png'))} />
    </Tabs>
  );
}
