import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const STEPS = 3500; // Temporary sample data
const GOAL = 10000;

const milestones = [
  { steps: 2500, title: 'First Footsteps', xp: 25, icon: '✧' },
  { steps: 5000, title: 'Halfway There', xp: 50, icon: '✦' },
  { steps: 7500, title: 'Almost Home', xp: 75, icon: '⚜' },
  { steps: 10000, title: 'Expedition Complete', xp: 150, icon: '♛' },
];

export default function QuestsScreen() {
  const progress = Math.min(STEPS / GOAL, 1);

  const earnedXP = milestones
    .filter(item => STEPS >= item.steps)
    .reduce((total, item) => total + item.xp, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.eyebrow}>THE PATH IS YOURS</Text>
        <Text style={styles.heading}>Daily Expedition</Text>
        <Text style={styles.subtitle}>
          Every journey begins with a single step.
        </Text>

        <View style={styles.mainCard}>
          <Text style={styles.cardEyebrow}>✧ YOUR DAILY QUEST</Text>

          <Text style={styles.questTitle}>
            The Wanderer's Journey
          </Text>

          <Text style={styles.description}>
            Travel 10,000 steps today and complete your expedition.
          </Text>

          <View style={styles.stepRow}>
            <Text style={styles.stepNumber}>
              {STEPS.toLocaleString()}
            </Text>
            <Text style={styles.stepGoal}>
              {' / '}{GOAL.toLocaleString()}
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>

          <View style={styles.progressLabels}>
            <Text style={styles.progressText}>
              {Math.round(progress * 100)}% travelled
            </Text>
            <Text style={styles.progressText}>
              {(GOAL - STEPS).toLocaleString()} remaining
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.rewardRow}>
            <View>
              <Text style={styles.rewardLabel}>EXPERIENCE EARNED</Text>
              <Text style={styles.rewardValue}>{earnedXP} XP</Text>
            </View>

            <Text style={styles.rewardIcon}>✧</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Journey Milestones</Text>
          <Text style={styles.sectionCaption}>Daily rewards</Text>
        </View>

        {milestones.map((milestone, index) => {
          const reached = STEPS >= milestone.steps;

          return (
            <View
              key={milestone.steps}
              style={[
                styles.milestoneCard,
                reached && styles.milestoneReached,
              ]}
            >
              <View style={[
                styles.milestoneIcon,
                reached && styles.milestoneIconReached,
              ]}>
                <Text style={styles.milestoneSymbol}>
                  {reached ? '✓' : milestone.icon}
                </Text>
              </View>

              <View style={styles.milestoneDetails}>
                <Text style={styles.milestoneTitle}>
                  {milestone.title}
                </Text>
                <Text style={styles.milestoneSteps}>
                  {milestone.steps.toLocaleString()} steps
                </Text>
              </View>

              <Text style={styles.milestoneXP}>
                +{milestone.xp} XP
              </Text>
            </View>
          );
        })}

        <View style={styles.bottomNote}>
          <Text style={styles.bottomText}>
            ✧ Keep wandering. Your story is still unfolding. ✧
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#263C37',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  eyebrow: {
    color: '#D6B46A',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '600',
    marginTop: 12,
  },
  heading: {
    color: '#F1E8D5',
    fontFamily: 'EBGaramondBold',
    fontSize: 38,
    marginTop: 4,
  },
  subtitle: {
    color: '#D8D8AD',
    fontFamily: 'EBGaramond',
    fontSize: 17,
    marginBottom: 22,
  },
  mainCard: {
    backgroundColor: '#F1E8D5',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#C49A55',
  },
  cardEyebrow: {
    color: '#89652E',
    fontFamily: 'EBGaramondSemiBold',
    fontSize: 14,
    letterSpacing: 1.5,
  },
  questTitle: {
    color: '#263C37',
    fontFamily: 'EBGaramondBold',
    fontSize: 27,
    marginTop: 10,
  },
  description: {
    color: '#65502F',
    fontFamily: 'EBGaramond',
    fontSize: 16,
    marginTop: 3,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 22,
  },
  stepNumber: {
    color: '#263C37',
    fontFamily: 'EBGaramondBold',
    fontSize: 43,
  },
  stepGoal: {
    color: '#65502F',
    fontFamily: 'EBGaramond',
    fontSize: 20,
  },
  progressTrack: {
    height: 11,
    backgroundColor: '#C9B995',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#789477',
    borderRadius: 10,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
  },
  progressText: {
    color: '#65502F',
    fontSize: 11,
  },
  divider: {
    height: 1,
    backgroundColor: '#D5C7A8',
    marginVertical: 17,
  },
  rewardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardLabel: {
    color: '#89652E',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  rewardValue: {
    color: '#263C37',
    fontFamily: 'EBGaramondBold',
    fontSize: 26,
  },
  rewardIcon: {
    color: '#C49A55',
    fontSize: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 27,
    marginBottom: 13,
  },
  sectionTitle: {
    color: '#E9C77E',
    fontFamily: 'EBGaramondSemiBold',
    fontSize: 25,
  },
  sectionCaption: {
    color: '#D8D8AD',
    fontSize: 11,
  },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(241,232,213,0.09)',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(214,180,106,0.25)',
    padding: 13,
    marginBottom: 10,
  },
  milestoneReached: {
    backgroundColor: 'rgba(120,148,119,0.2)',
    borderColor: '#789477',
  },
  milestoneIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: 'rgba(241,232,213,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  milestoneIconReached: {
    backgroundColor: '#789477',
  },
  milestoneSymbol: {
    color: '#F1E8D5',
    fontSize: 19,
  },
  milestoneDetails: {
    flex: 1,
  },
  milestoneTitle: {
    color: '#F1E8D5',
    fontFamily: 'EBGaramondSemiBold',
    fontSize: 19,
  },
  milestoneSteps: {
    color: '#D8D8AD',
    fontSize: 11,
    marginTop: 1,
  },
  milestoneXP: {
    color: '#E9C77E',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomNote: {
    marginTop: 23,
    alignItems: 'center',
  },
  bottomText: {
    color: '#D8D8AD',
    fontFamily: 'EBGaramondItalic',
    fontSize: 15,
    textAlign: 'center',
  },
});