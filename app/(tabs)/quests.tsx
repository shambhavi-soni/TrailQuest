import { StyleSheet, Text, View } from 'react-native';

export default function QuestsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>The Quest Board</Text>
      <Text style={styles.subtitle}>
        New adventures await, wanderer.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#263C37',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#F1E8D5',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D8D8AD',
    fontSize: 15,
    marginTop: 12,
  },
});