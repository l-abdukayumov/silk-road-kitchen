import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const colors = { cream: '#FFF8EE', terracotta: '#B5472B', dark: '#2B2118' };

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <View accessible accessibilityLabel="Restaurant photo placeholder" style={styles.photo}>
        <Text style={styles.photoIcon}>🍽️</Text>
        <Text style={styles.photoText}>A taste of Tashkent</Text>
      </View>
      <Text style={styles.hours}>Open daily 11:00-23:00</Text>
      <Link href="/book" style={styles.primaryButton}>Book a table</Link>
      <Link href="/menu" style={styles.secondaryButton}>View menu</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 20, backgroundColor: colors.cream },
  title: { color: colors.dark, fontSize: 32, fontWeight: '700', textAlign: 'center' },
  photo: { minHeight: 220, borderRadius: 18, backgroundColor: '#E8C9A8', alignItems: 'center', justifyContent: 'center', gap: 8 },
  photoIcon: { fontSize: 52 },
  photoText: { color: colors.dark, fontSize: 20, fontWeight: '600' },
  hours: { color: colors.dark, fontSize: 20, textAlign: 'center' },
  primaryButton: { minHeight: 56, overflow: 'hidden', borderRadius: 12, backgroundColor: colors.terracotta, color: '#FFFFFF', fontSize: 20, fontWeight: '700', textAlign: 'center', textAlignVertical: 'center', paddingVertical: 16 },
  secondaryButton: { minHeight: 56, overflow: 'hidden', borderRadius: 12, borderWidth: 2, borderColor: colors.terracotta, color: colors.terracotta, fontSize: 20, fontWeight: '700', textAlign: 'center', textAlignVertical: 'center', paddingVertical: 14 },
});
