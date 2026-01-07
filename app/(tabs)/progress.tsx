/**
 * Tab: Progreso - Progress Dashboard
 * Streaks, charts, and achievements
 */

import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Flame, Trophy, Target, TrendingUp } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock data
const streakData = {
  current: 7,
  best: 21,
  lastCompletedDate: new Date().toISOString(),
};

const weeklyData = [
  { day: 'L', completed: 5, total: 5 },
  { day: 'M', completed: 4, total: 5 },
  { day: 'X', completed: 5, total: 5 },
  { day: 'J', completed: 3, total: 5 },
  { day: 'V', completed: 5, total: 5 },
  { day: 'S', completed: 4, total: 5 },
  { day: 'D', completed: 2, total: 5 },
];

const achievements = [
  {
    id: '1',
    title: 'Primera semana',
    icon: '🎯',
    unlocked: true,
    description: '7 días consecutivos',
  },
  {
    id: '2',
    title: 'Maestro de macros',
    icon: '📊',
    unlocked: true,
    description: 'Registra 50 comidas',
  },
  {
    id: '3',
    title: 'Atleta dedicado',
    icon: '🏆',
    unlocked: false,
    description: '30 días consecutivos',
    progress: 7,
    requirement: 30,
  },
];

function WeeklyChart() {
  const maxHeight = 80;

  return (
    <View style={styles.chartContainer}>
      {weeklyData.map((day, index) => {
        const percentage = (day.completed / day.total) * 100;
        const barHeight = (percentage / 100) * maxHeight;
        const isToday = index === weeklyData.length - 1;

        return (
          <Animated.View
            key={day.day}
            entering={FadeInDown.delay(index * 50).springify()}
            style={styles.chartBar}
          >
            <View style={styles.barContainer}>
              <View style={[styles.barBackground, { height: maxHeight }]}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height: barHeight,
                      backgroundColor: isToday
                        ? colors.primary.DEFAULT
                        : percentage === 100
                        ? colors.success
                        : colors.primary.light,
                    },
                  ]}
                />
              </View>
            </View>
            <Text
              style={[styles.chartLabel, isToday && styles.chartLabelActive]}
            >
              {day.day}
            </Text>
          </Animated.View>
        );
      })}
    </View>
  );
}

function StreakCard() {
  return (
    <GlassCard style={styles.streakCard} glow>
      <View style={styles.streakContent}>
        <View style={styles.streakIconContainer}>
          <Flame size={32} color={colors.warning} />
        </View>
        <View style={styles.streakInfo}>
          <Text style={styles.streakNumber}>{streakData.current}</Text>
          <Text style={styles.streakLabel}>días consecutivos</Text>
        </View>
      </View>
      <View style={styles.streakBest}>
        <Trophy size={14} color={colors.text.muted} />
        <Text style={styles.streakBestText}>
          Mejor racha: {streakData.best} días
        </Text>
      </View>
    </GlassCard>
  );
}

function StatsGrid() {
  const stats = [
    { label: 'Hábitos este mes', value: '142', icon: Target },
    { label: 'Comidas registradas', value: '89', icon: TrendingUp },
  ];

  return (
    <View style={styles.statsGrid}>
      {stats.map((stat, index) => (
        <GlassCard key={stat.label} style={styles.statCard} padding="md">
          <stat.icon size={20} color={colors.primary.light} />
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </GlassCard>
      ))}
    </View>
  );
}

function AchievementCard({
  achievement,
}: {
  achievement: (typeof achievements)[0];
}) {
  return (
    <GlassCard
      style={[
        styles.achievementCard,
        !achievement.unlocked && styles.achievementLocked,
      ]}
      padding="md"
    >
      <Text style={styles.achievementIcon}>{achievement.icon}</Text>
      <View style={styles.achievementInfo}>
        <Text
          style={[
            styles.achievementTitle,
            !achievement.unlocked && styles.achievementTitleLocked,
          ]}
        >
          {achievement.title}
        </Text>
        <Text style={styles.achievementDescription}>
          {achievement.description}
        </Text>
        {!achievement.unlocked && achievement.progress !== undefined && (
          <View style={styles.achievementProgress}>
            <View style={styles.achievementProgressBar}>
              <View
                style={[
                  styles.achievementProgressFill,
                  {
                    width: `${
                      (achievement.progress / achievement.requirement!) * 100
                    }%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.achievementProgressText}>
              {achievement.progress}/{achievement.requirement}
            </Text>
          </View>
        )}
      </View>
    </GlassCard>
  );
}

export default function ProgressScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>Tu Progreso</Text>

        {/* Streak */}
        <StreakCard />

        {/* Weekly Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Esta semana</Text>
          <GlassCard padding="lg">
            <WeeklyChart />
          </GlassCard>
        </View>

        {/* Stats */}
        <StatsGrid />

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Logros</Text>
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </View>

        {/* Bottom spacing for tab bar */}
        <View style={{ height: spacing.tabBarHeight + 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 28,
    color: colors.text.primary,
    marginBottom: 24,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 18,
    color: colors.text.primary,
    marginBottom: 12,
  },
  // Streak Card
  streakCard: {
    marginBottom: 8,
  },
  streakContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  streakIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakInfo: {
    flex: 1,
  },
  streakNumber: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 48,
    color: colors.text.primary,
    lineHeight: 52,
  },
  streakLabel: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.secondary,
  },
  streakBest: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  streakBestText: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
  },
  // Chart
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    marginBottom: 8,
  },
  barBackground: {
    width: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 12,
  },
  chartLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: colors.text.muted,
  },
  chartLabelActive: {
    color: colors.primary.light,
  },
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 28,
    color: colors.text.primary,
  },
  statLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
    textAlign: 'center',
  },
  // Achievements
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 10,
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    fontSize: 32,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: colors.text.primary,
  },
  achievementTitleLocked: {
    color: colors.text.secondary,
  },
  achievementDescription: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
    marginTop: 2,
  },
  achievementProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  achievementProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  achievementProgressFill: {
    height: '100%',
    backgroundColor: colors.primary.DEFAULT,
    borderRadius: 2,
  },
  achievementProgressText: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: colors.text.muted,
  },
});
