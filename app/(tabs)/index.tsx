/**
 * Tab: Hoy (Today) - Daily Tracking
 * Habits checklist + Meal logging
 */

import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Plus, Flame } from 'lucide-react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

// Mock data for initial development
const mockHabits = [
  { id: '1', name: 'Desayuno proteico', icon: '🍳', completed: true },
  { id: '2', name: 'Hidratación 3L', icon: '💧', completed: false },
  { id: '3', name: 'Suplementos AM', icon: '💊', completed: true },
  { id: '4', name: 'Entrenamiento', icon: '🏋️', completed: false },
  { id: '5', name: 'Comida post-workout', icon: '🥗', completed: false },
];

const mockMeals = [
  {
    id: '1',
    type: 'Desayuno',
    time: '7:30',
    calories: 520,
    protein: 35,
  },
  {
    id: '2',
    type: 'Snack AM',
    time: '10:00',
    calories: 180,
    protein: 15,
  },
];

export default function TodayScreen() {
  const router = useRouter();
  const completedCount = mockHabits.filter((h) => h.completed).length;
  const totalHabits = mockHabits.length;
  const progressPercent = Math.round((completedCount / totalHabits) * 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Buenos días</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('es-ES', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </Text>
          </View>
          <View style={styles.streakBadge}>
            <Flame size={16} color={colors.warning} />
            <Text style={styles.streakText}>7</Text>
          </View>
        </View>

        {/* Progress Summary */}
        <GlassCard style={styles.progressCard} glow>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Progreso del día</Text>
            <Text style={styles.progressPercent}>{progressPercent}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>
          <Text style={styles.progressSubtext}>
            {completedCount} de {totalHabits} hábitos completados
          </Text>
        </GlassCard>

        {/* Habits Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hábitos de hoy</Text>
          {mockHabits.map((habit) => (
            <GlassCard
              key={habit.id}
              style={styles.habitCard}
              variant="interactive"
              padding="md"
              onPress={() => router.push(`/habit/${habit.id}`)}
            >
              <View style={styles.habitRow}>
                <Text style={styles.habitIcon}>{habit.icon}</Text>
                <Text
                  style={[
                    styles.habitName,
                    habit.completed && styles.habitCompleted,
                  ]}
                >
                  {habit.name}
                </Text>
                <View
                  style={[
                    styles.checkbox,
                    habit.completed && styles.checkboxChecked,
                  ]}
                >
                  {habit.completed && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
              </View>
            </GlassCard>
          ))}
        </View>

        {/* Meals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Comidas</Text>
            <Pressable
              style={styles.addButton}
              onPress={() => router.push('/meal/add')}
            >
              <Plus size={20} color={colors.primary.DEFAULT} />
            </Pressable>
          </View>

          {/* Macro Summary */}
          <GlassCard style={styles.macroCard} padding="md">
            <View style={styles.macroRow}>
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>700</Text>
                <Text style={styles.macroLabel}>kcal</Text>
              </View>
              <View style={styles.macroDivider} />
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>50g</Text>
                <Text style={styles.macroLabel}>Proteína</Text>
              </View>
              <View style={styles.macroDivider} />
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>65g</Text>
                <Text style={styles.macroLabel}>Carbos</Text>
              </View>
              <View style={styles.macroDivider} />
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>28g</Text>
                <Text style={styles.macroLabel}>Grasa</Text>
              </View>
            </View>
          </GlassCard>

          {/* Meal Cards */}
          {mockMeals.map((meal) => (
            <GlassCard
              key={meal.id}
              style={styles.mealCard}
              variant="interactive"
              padding="md"
              onPress={() => router.push(`/meal/${meal.id}`)}
            >
              <View style={styles.mealRow}>
                <View>
                  <Text style={styles.mealType}>{meal.type}</Text>
                  <Text style={styles.mealTime}>{meal.time}</Text>
                </View>
                <View style={styles.mealMacros}>
                  <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
                  <Text style={styles.mealProtein}>{meal.protein}g prot</Text>
                </View>
              </View>
            </GlassCard>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 28,
    color: colors.text.primary,
  },
  date: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  streakText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 16,
    color: colors.warning,
  },
  progressCard: {
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.text.primary,
  },
  progressPercent: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 24,
    color: colors.primary.light,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.DEFAULT,
    borderRadius: 4,
  },
  progressSubtext: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 18,
    color: colors.text.primary,
    marginBottom: 12,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  habitCard: {
    marginBottom: 8,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  habitIcon: {
    fontSize: 20,
  },
  habitName: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 15,
    color: colors.text.primary,
  },
  habitCompleted: {
    color: colors.text.muted,
    textDecorationLine: 'line-through',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border.hover,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary.DEFAULT,
    borderColor: colors.primary.DEFAULT,
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  macroCard: {
    marginBottom: 12,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 20,
    color: colors.text.primary,
  },
  macroLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  macroDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.border.DEFAULT,
  },
  mealCard: {
    marginBottom: 8,
  },
  mealRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealType: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: colors.text.primary,
  },
  mealTime: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
    marginTop: 2,
  },
  mealMacros: {
    alignItems: 'flex-end',
  },
  mealCalories: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 15,
    color: colors.text.primary,
  },
  mealProtein: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.primary.light,
    marginTop: 2,
  },
});
