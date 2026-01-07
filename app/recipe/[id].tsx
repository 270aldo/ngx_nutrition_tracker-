/**
 * Recipe Detail Screen
 */

import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Clock,
  Users,
  Zap,
  Dumbbell,
  ChefHat,
} from 'lucide-react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Mock recipe data
  const recipe = {
    id,
    title: 'Bowl de proteína post-workout',
    description:
      'Un bowl nutritivo y delicioso perfecto para recuperar después del entrenamiento',
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: 'easy',
    macrosPerServing: {
      calories: 520,
      protein: 45,
      carbs: 48,
      fat: 18,
      fiber: 8,
    },
    ingredients: [
      { name: 'Pechuga de pollo', amount: '300', unit: 'g' },
      { name: 'Arroz integral', amount: '150', unit: 'g' },
      { name: 'Aguacate', amount: '1', unit: 'unidad' },
      { name: 'Huevo', amount: '2', unit: 'unidades' },
      { name: 'Espinacas', amount: '100', unit: 'g' },
      { name: 'Tomate cherry', amount: '100', unit: 'g' },
      { name: 'Aceite de oliva', amount: '2', unit: 'cdas' },
      { name: 'Sal y pimienta', amount: '', unit: 'al gusto' },
    ],
    instructions: [
      'Cocina el arroz integral según las instrucciones del paquete.',
      'Sazona la pechuga de pollo con sal y pimienta. Cocínala a la plancha hasta que esté dorada y cocida por completo.',
      'Hierve los huevos durante 6-7 minutos para que queden con la yema ligeramente líquida.',
      'Corta el aguacate en rodajas y los tomates cherry por la mitad.',
      'Saltea las espinacas con un poco de aceite de oliva hasta que se marchiten.',
      'Arma el bowl: coloca el arroz en la base, añade el pollo cortado en tiras, el huevo partido por la mitad, el aguacate, las espinacas y los tomates.',
      'Aliña con aceite de oliva y sirve inmediatamente.',
    ],
    tips: [
      'Puedes preparar el arroz y el pollo con anticipación para ahorrar tiempo.',
      'Sustituye el pollo por tofu firme para una versión vegetariana.',
      'Añade semillas de sésamo o salsa de soja para más sabor.',
    ],
  };

  const difficultyLabels = {
    easy: 'Fácil',
    medium: 'Media',
    hard: 'Difícil',
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.text.primary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Title & Meta */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{recipe.title}</Text>
          <Text style={styles.description}>{recipe.description}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Clock size={16} color={colors.text.muted} />
              <Text style={styles.metaText}>
                {recipe.prepTime + recipe.cookTime} min
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Users size={16} color={colors.text.muted} />
              <Text style={styles.metaText}>{recipe.servings} porciones</Text>
            </View>
            <View style={styles.metaItem}>
              <ChefHat size={16} color={colors.text.muted} />
              <Text style={styles.metaText}>
                {difficultyLabels[recipe.difficulty as keyof typeof difficultyLabels]}
              </Text>
            </View>
          </View>
        </View>

        {/* Macros */}
        <GlassCard style={styles.macroCard} padding="lg" glow>
          <Text style={styles.sectionTitle}>Por porción</Text>
          <View style={styles.macroGrid}>
            <View style={styles.macroItem}>
              <Zap size={20} color={colors.warning} />
              <Text style={styles.macroValue}>
                {recipe.macrosPerServing.calories}
              </Text>
              <Text style={styles.macroLabel}>kcal</Text>
            </View>
            <View style={styles.macroItem}>
              <Dumbbell size={20} color={colors.primary.light} />
              <Text style={styles.macroValue}>
                {recipe.macrosPerServing.protein}g
              </Text>
              <Text style={styles.macroLabel}>Proteína</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroIcon}>🍞</Text>
              <Text style={styles.macroValue}>
                {recipe.macrosPerServing.carbs}g
              </Text>
              <Text style={styles.macroLabel}>Carbos</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroIcon}>🥑</Text>
              <Text style={styles.macroValue}>
                {recipe.macrosPerServing.fat}g
              </Text>
              <Text style={styles.macroLabel}>Grasa</Text>
            </View>
          </View>
        </GlassCard>

        {/* Ingredients */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredientes</Text>
          <GlassCard padding="md">
            {recipe.ingredients.map((ingredient, index) => (
              <View
                key={index}
                style={[
                  styles.ingredientRow,
                  index < recipe.ingredients.length - 1 &&
                    styles.ingredientBorder,
                ]}
              >
                <Text style={styles.ingredientName}>{ingredient.name}</Text>
                <Text style={styles.ingredientAmount}>
                  {ingredient.amount} {ingredient.unit}
                </Text>
              </View>
            ))}
          </GlassCard>
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preparación</Text>
          {recipe.instructions.map((step, index) => (
            <GlassCard
              key={index}
              style={styles.stepCard}
              padding="md"
            >
              <View style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            </GlassCard>
          ))}
        </View>

        {/* Tips */}
        {recipe.tips && recipe.tips.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💡 Tips</Text>
            <GlassCard
              padding="md"
              style={{ backgroundColor: 'rgba(109, 0, 255, 0.08)' }}
            >
              {recipe.tips.map((tip, index) => (
                <Text key={index} style={styles.tipText}>
                  • {tip}
                </Text>
              ))}
            </GlassCard>
          </View>
        )}

        <View style={{ height: spacing.tabBarHeight + 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  header: {
    padding: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  titleSection: {
    marginBottom: 24,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 26,
    color: colors.text.primary,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.secondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 18,
    color: colors.text.primary,
    marginBottom: 12,
  },
  // Macros
  macroCard: {
    marginBottom: 24,
  },
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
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
    fontSize: 20,
    color: colors.text.primary,
  },
  macroLabel: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: colors.text.muted,
  },
  // Ingredients
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  ingredientBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  ingredientName: {
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.primary,
  },
  ingredientAmount: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.text.muted,
  },
  // Steps
  stepCard: {
    marginBottom: 10,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 14,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary.DEFAULT,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  stepNumberText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#fff',
  },
  stepText: {
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  // Tips
  tipText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 22,
    marginBottom: 8,
  },
});
