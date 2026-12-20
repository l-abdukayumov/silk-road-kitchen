import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function BookTableScreen() {
  return <View style={styles.container}><Text style={styles.title}>Book a table</Text><Text style={styles.message}>Table booking will be available here soon.</Text><Link href="/" style={styles.link}>Back to Home</Link></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16, backgroundColor: '#FFF8EE' },
  title: { color: '#2B2118', fontSize: 28, fontWeight: '700' },
  message: { color: '#2B2118', fontSize: 18, textAlign: 'center' },
  link: { color: '#B5472B', fontSize: 18, fontWeight: '700', padding: 16 },
});
