/**
 * Meal Detail Screen
 */

import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { X, Trash2, Clock, Zap, Dumbbell } from 'lucide-react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors } from '@/lib/theme';

export default function MealDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Mock meal data
  const meal = {
    id,
    type: 'Desayuno',
    time: '7:30',
    description: 'Huevos revueltos con aguacate y tostada integral',
    photoUrl: null,
    macros: {
      calories: 520,
      protein: 35,
      carbs: 40,
      fat: 28,
      fiber: 8,
    },
    aiAnalysis: 'Excelente combinación de proteína completa y grasas saludables.',
  };

  const handleDelete = () => {
    // TODO: Delete meal from Supabase
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <X size={24} color={colors.text.secondary} />
        </Pressable>
        <Text style={styles.headerTitle}>{meal.type}</Text>
        <Pressable style={styles.deleteButton} onPress={handleDelete}>
          <Trash2 size={20} color={colors.error} />
        </Pressable>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Time */}
        <View style={styles.timeRow}>
          <Clock size={16} color={colors.text.muted} />
          <Text style={styles.timeText}>{meal.time}</Text>
        </View>

        {/* Description */}
        <Text style={styles.description}>{meal.description}</Text>

        {/* Macros Card */}
        <GlassCard style={styles.macroCard} padding="lg" glow>
          <Text style={styles.macroTitle}>Macronutrientes</Text>
          <View style={styles.macroGrid}>
            <View style={styles.macroItem}>
              <Zap size={20} color={colors.warning} />
              <Text style={styles.macroValue}>{meal.macros.calories}</Text>
              <Text style={styles.macroLabel}>kcal</Text>
            </View>
            <View style={styles.macroItem}>
              <Dumbbell size={20} color={colors.primary.light} />
              <Text style={styles.macroValue}>{meal.macros.protein}g</Text>
              <Text style={styles.macroLabel}>Proteína</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroIcon}>🍞</Text>
              <Text style={styles.macroValue}>{meal.macros.carbs}g</Text>
              <Text style={styles.macroLabel}>Carbos</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroIcon}>🥑</Text>
              <Text style={styles.macroValue}>{meal.macros.fat}g</Text>
              <Text style={styles.macroLabel}>Grasa</Text>
            </View>
          </View>
        </GlassCard>

        {/* AI Analysis */}
        {meal.aiAnalysis && (
          <GlassCard style={styles.analysisCard} padding="md">
            <Text style={styles.analysisTitle}>💡 Análisis del Coach</Text>
            <Text style={styles.analysisText}>{meal.aiAnalysis}</Text>
          </GlassCard>
        )}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 18,
    color: colors.text.primary,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  timeText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.muted,
  },
  description: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    color: colors.text.primary,
    lineHeight: 26,
    marginBottom: 24,
  },
  macroCard: {
    marginBottom: 16,
  },
  macroTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 16,
    textAlign: 'center',
  },
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
    gap: 4,
  },
  macroIcon: {
    fontSize: 20,
  },
  macroValue: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 22,
    color: colors.text.primary,
  },
  macroLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
  },
  analysisCard: {
    backgroundColor: 'rgba(109, 0, 255, 0.08)',
    borderColor: colors.border.primary,
  },
  analysisTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: colors.primary.light,
    marginBottom: 8,
  },
  analysisText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 22,
  },
});
