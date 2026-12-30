
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WorldScreen() {
  const steps = 3500;
  const goal = 10000;
  const progress = Math.min(steps / goal, 1);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Image
        source={require('../../assets/environments/world-1.png')}
        style={styles.backgroundImage}
        resizeMode="contain"
      />

      <SafeAreaView style={styles.overlay} edges={['top']}>

        <View style={styles.header}>
          <Text style={styles.logo}>✧ TrailQuest</Text>

          <Text style={styles.greeting}>
            Good evening, Wanderer.
          </Text>

          <Text style={styles.subtitle}>
            The trails are waiting for you.
          </Text>
        </View>

        <View style={styles.spacer} />

        <View style={styles.journeyCard}>
          <Text style={styles.cardLabel}>
            ✦  TODAY'S JOURNEY
          </Text>

          <Text style={styles.steps}>
            {steps.toLocaleString()}
            <Text style={styles.goal}>
              {' / '}{goal.toLocaleString()}
            </Text>
          </Text>

          <Text style={styles.stepDescription}>
            Steps travelled today
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>

          <Text style={styles.cardFooter}>
            {Math.round(progress * 100)}% of your daily expedition
          </Text>
        </View>

        <Text style={styles.footer}>
          ✧  Every step has a story  ✧
        </Text>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#263C37',
  },

  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  overlay: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },

  header: {
    backgroundColor: 'rgba(31, 48, 44, 0.82)',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(214, 180, 106, 0.5)',
  },

  logo: {
    color: '#E9C77E',
    fontFamily: 'EBGaramondBold',
    fontSize: 32,
    marginBottom: 10,
  },

  greeting: {
    color: '#F1E8D5',
    fontFamily: 'EBGaramondSemiBold',
    fontSize: 21,
  },

  subtitle: {
    color: '#D8D8AD',
    fontFamily: 'EBGaramond',
    fontSize: 17,
    marginTop: 5,
  },

  spacer: {
    flex: 1,
  },

  journeyCard: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: 'rgba(241, 232, 213, 0.96)',
    padding: 17,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#C49A55',
  },

  cardLabel: {
    color: '#65502F',
    fontFamily: 'EBGaramondSemiBold',
    fontSize: 15,
    letterSpacing: 1.5,
  },

  steps: {
    color: '#263C37',
    fontFamily: 'EBGaramondBold',
    fontSize: 39,
    marginTop: 8,
  },

  goal: {
    fontFamily: 'EBGaramond',
    fontSize: 21,
  },

  stepDescription: {
    color: '#65502F',
    fontFamily: 'EBGaramond',
    fontSize: 16,
    marginTop: 2,
    marginBottom: 13,
  },

  progressBackground: {
    height: 9,
    backgroundColor: '#C9B995',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: 9,
    backgroundColor: '#789477',
    borderRadius: 10,
  },

  cardFooter: {
    color: '#65502F',
    fontFamily: 'EBGaramond',
    fontSize: 16,
    marginTop: 10,
  },

  footer: {
    color: '#F1E8D5',
    textAlign: 'center',
    fontFamily: 'EBGaramondItalic',
    fontSize: 16,
    marginTop: 14,
    letterSpacing: 1,
  },
});