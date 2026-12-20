import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

const colors = { cream: '#FFF8EE', terracotta: '#B5472B', dark: '#2B2118' };

export default function TabLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.terracotta, tabBarInactiveTintColor: colors.dark, tabBarStyle: styles.tabBar, tabBarLabelStyle: styles.tabLabel }}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
        <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
        <Tabs.Screen name="book" options={{ href: null }} />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  tabBar: { minHeight: 64, backgroundColor: colors.cream, borderTopColor: '#E8D9C7' },
  tabLabel: { fontSize: 18, fontWeight: '600' },
});
