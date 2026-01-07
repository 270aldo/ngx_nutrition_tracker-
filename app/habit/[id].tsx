/**
 * Habit Detail Modal
 */

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { X, Check, RotateCcw } from 'lucide-react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors } from '@/lib/theme';

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Mock habit data - will be replaced with real data from Supabase
  const habit = {
    id,
    name: 'Desayuno proteico',
    description: 'Asegúrate de incluir al menos 30g de proteína en tu desayuno',
    icon: '🍳',
    streak: 7,
    todayStatus: 'pending' as const,
  };

  const handleComplete = () => {
    // TODO: Update habit log in Supabase
    router.back();
  };

  const handleSkip = () => {
    // TODO: Update habit log as skipped
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <X size={24} color={colors.text.secondary} />
        </Pressable>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.icon}>{habit.icon}</Text>
        <Text style={styles.title}>{habit.name}</Text>
        <Text style={styles.description}>{habit.description}</Text>

        <GlassCard style={styles.streakCard} padding="md">
          <Text style={styles.streakLabel}>Racha actual</Text>
          <Text style={styles.streakValue}>{habit.streak} días</Text>
        </GlassCard>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.actionButton, styles.completeButton]}
            onPress={handleComplete}
          >
            <Check size={24} color="#fff" />
            <Text style={styles.completeButtonText}>Completar</Text>
          </Pressable>

          <Pressable
            style={[styles.actionButton, styles.skipButton]}
            onPress={handleSkip}
          >
            <RotateCcw size={20} color={colors.text.secondary} />
            <Text style={styles.skipButtonText}>Saltar hoy</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 24,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  streakCard: {
    alignItems: 'center',
    marginBottom: 32,
  },
  streakLabel: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
    marginBottom: 4,
  },
  streakValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 32,
    color: colors.warning,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
  },
  completeButton: {
    backgroundColor: colors.primary.DEFAULT,
  },
  completeButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#fff',
  },
  skipButton: {
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
  },
  skipButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 15,
    color: colors.text.secondary,
  },
});
