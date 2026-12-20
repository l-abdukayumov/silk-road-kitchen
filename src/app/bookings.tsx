import { StyleSheet, Text, View } from 'react-native';

export default function BookingsScreen() {
  return <View style={styles.container}><Text style={styles.title}>My Bookings</Text><Text style={styles.message}>Your bookings will appear here.</Text></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#FFF8EE' },
  title: { color: '#2B2118', fontSize: 28, fontWeight: '700' },
  message: { marginTop: 16, color: '#2B2118', fontSize: 18, textAlign: 'center' },
});
