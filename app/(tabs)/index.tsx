import { Text, View } from '@/components/Themed';
import { StyleSheet } from 'react-native';

export default function TabOneScreen() {
  const steps = 3500;
  const goal = 10000;
  const progress = steps / goal;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TrailQuest</Text>

      <Text style={styles.subtitle}>
        Your little everyday adventure.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's adventure</Text>

        <Text style={styles.steps}>{steps.toLocaleString()}</Text>

        <Text style={styles.description}>
          Steps walked today
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress * 100}%` },
            ]}
          />
        </View>

        <Text style={styles.description}>
          {Math.round(progress * 100)}% of your daily goal
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 15,
    marginTop: 6,
    marginBottom: 32,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: '#263C37',
    gap: 12,
  },
  cardTitle: {
    color: '#D8D8AD',
    fontSize: 15,
  },
  steps: {
    color: '#F1E8D5',
    fontSize: 42,
    fontWeight: 'bold',
  },
  description: {
    color: '#D8D8AD',
    fontSize: 13,
  },
  progressBackground: {
    height: 10,
    backgroundColor: '#52665A',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#E9B98C',
    borderRadius: 10,
  },
});