/**
 * Tab: Biblioteca - Knowledge Library
 * Education modules + Recipes
 */

import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { BookOpen, ChefHat, Clock, Zap, Dumbbell } from 'lucide-react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

type TabType = 'modules' | 'recipes';

// Mock data
const categories = [
  { id: 'all', name: 'Todo', icon: '📚' },
  { id: 'fundamentals', name: 'Fundamentos', icon: '🎯' },
  { id: 'timing', name: 'Timing', icon: '⏰' },
  { id: 'supplements', name: 'Suplementos', icon: '💊' },
  { id: 'recovery', name: 'Recuperación', icon: '😴' },
];

const modules = [
  {
    id: '1',
    title: 'Proteínas: La base del músculo',
    category: 'fundamentals',
    level: 'beginner',
    estimatedMinutes: 12,
    progress: 100,
    thumbnail: null,
  },
  {
    id: '2',
    title: 'Timing nutricional',
    category: 'timing',
    level: 'intermediate',
    estimatedMinutes: 15,
    progress: 60,
    thumbnail: null,
  },
  {
    id: '3',
    title: 'Creatina: Guía completa',
    category: 'supplements',
    level: 'beginner',
    estimatedMinutes: 10,
    progress: 0,
    thumbnail: null,
  },
  {
    id: '4',
    title: 'Sueño y recuperación',
    category: 'recovery',
    level: 'intermediate',
    estimatedMinutes: 18,
    progress: 0,
    thumbnail: null,
  },
];

const recipes = [
  {
    id: '1',
    title: 'Bowl de proteína post-workout',
    prepTime: 10,
    calories: 520,
    protein: 45,
    difficulty: 'easy',
    mealType: 'lunch',
    thumbnail: null,
  },
  {
    id: '2',
    title: 'Overnight oats de chocolate',
    prepTime: 5,
    calories: 380,
    protein: 28,
    difficulty: 'easy',
    mealType: 'breakfast',
    thumbnail: null,
  },
  {
    id: '3',
    title: 'Batido de recuperación',
    prepTime: 3,
    calories: 350,
    protein: 35,
    difficulty: 'easy',
    mealType: 'shake',
    thumbnail: null,
  },
];

function TabSelector({
  activeTab,
  onTabChange,
}: {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}) {
  return (
    <View style={styles.tabSelector}>
      <Pressable
        style={[styles.tab, activeTab === 'modules' && styles.tabActive]}
        onPress={() => onTabChange('modules')}
      >
        <BookOpen
          size={18}
          color={
            activeTab === 'modules'
              ? colors.primary.DEFAULT
              : colors.text.muted
          }
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'modules' && styles.tabTextActive,
          ]}
        >
          Módulos
        </Text>
      </Pressable>
      <Pressable
        style={[styles.tab, activeTab === 'recipes' && styles.tabActive]}
        onPress={() => onTabChange('recipes')}
      >
        <ChefHat
          size={18}
          color={
            activeTab === 'recipes'
              ? colors.primary.DEFAULT
              : colors.text.muted
          }
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'recipes' && styles.tabTextActive,
          ]}
        >
          Recetas
        </Text>
      </Pressable>
    </View>
  );
}

function CategoryFilter({
  selectedCategory,
  onSelect,
}: {
  selectedCategory: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryScroll}
      contentContainerStyle={styles.categoryContent}
    >
      {categories.map((cat) => (
        <Pressable
          key={cat.id}
          style={[
            styles.categoryPill,
            selectedCategory === cat.id && styles.categoryPillActive,
          ]}
          onPress={() => onSelect(cat.id)}
        >
          <Text style={styles.categoryIcon}>{cat.icon}</Text>
          <Text
            style={[
              styles.categoryText,
              selectedCategory === cat.id && styles.categoryTextActive,
            ]}
          >
            {cat.name}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function ModuleCard({ module, index }: { module: (typeof modules)[0]; index: number }) {
  const router = useRouter();
  const levelColors = {
    beginner: colors.success,
    intermediate: colors.warning,
    advanced: colors.error,
  };
  const levelLabels = {
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 100).springify()}>
      <GlassCard
        style={styles.moduleCard}
        variant="interactive"
        padding="md"
        onPress={() => router.push(`/module/${module.id}`)}
      >
        <View style={styles.moduleHeader}>
          <View
            style={[
              styles.moduleThumbnail,
              { backgroundColor: 'rgba(109, 0, 255, 0.1)' },
            ]}
          >
            <BookOpen size={24} color={colors.primary.light} />
          </View>
          <View style={styles.moduleInfo}>
            <Text style={styles.moduleTitle}>{module.title}</Text>
            <View style={styles.moduleMeta}>
              <View
                style={[
                  styles.levelBadge,
                  {
                    backgroundColor: `${
                      levelColors[module.level as keyof typeof levelColors]
                    }20`,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.levelText,
                    {
                      color:
                        levelColors[module.level as keyof typeof levelColors],
                    },
                  ]}
                >
                  {levelLabels[module.level as keyof typeof levelLabels]}
                </Text>
              </View>
              <View style={styles.duration}>
                <Clock size={12} color={colors.text.muted} />
                <Text style={styles.durationText}>
                  {module.estimatedMinutes} min
                </Text>
              </View>
            </View>
          </View>
        </View>
        {module.progress > 0 && (
          <View style={styles.moduleProgress}>
            <View style={styles.progressBar}>
              <View
                style={[styles.progressFill, { width: `${module.progress}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{module.progress}%</Text>
          </View>
        )}
      </GlassCard>
    </Animated.View>
  );
}

function RecipeCard({ recipe, index }: { recipe: (typeof recipes)[0]; index: number }) {
  const router = useRouter();

  return (
    <Animated.View entering={FadeInRight.delay(index * 100).springify()}>
      <GlassCard
        style={styles.recipeCard}
        variant="interactive"
        padding="md"
        onPress={() => router.push(`/recipe/${recipe.id}`)}
      >
        <View style={styles.recipeHeader}>
          <View
            style={[
              styles.recipeThumbnail,
              { backgroundColor: 'rgba(34, 197, 94, 0.1)' },
            ]}
          >
            <ChefHat size={24} color={colors.success} />
          </View>
          <View style={styles.recipeInfo}>
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            <View style={styles.recipeMeta}>
              <View style={styles.recipeMetaItem}>
                <Clock size={12} color={colors.text.muted} />
                <Text style={styles.recipeMetaText}>{recipe.prepTime} min</Text>
              </View>
              <View style={styles.recipeMetaItem}>
                <Zap size={12} color={colors.warning} />
                <Text style={styles.recipeMetaText}>{recipe.calories} kcal</Text>
              </View>
              <View style={styles.recipeMetaItem}>
                <Dumbbell size={12} color={colors.primary.light} />
                <Text style={styles.recipeMetaText}>{recipe.protein}g prot</Text>
              </View>
            </View>
          </View>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

export default function LibraryScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('modules');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredModules =
    selectedCategory === 'all'
      ? modules
      : modules.filter((m) => m.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>Biblioteca</Text>

        {/* Tab Selector */}
        <TabSelector activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Category Filter (only for modules) */}
        {activeTab === 'modules' && (
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        )}

        {/* Content */}
        <View style={styles.cardList}>
          {activeTab === 'modules'
            ? filteredModules.map((module, index) => (
                <ModuleCard key={module.id} module={module} index={index} />
              ))
            : recipes.map((recipe, index) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={index} />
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
    marginBottom: 20,
  },
  // Tab Selector
  tabSelector: {
    flexDirection: 'row',
    backgroundColor: colors.background.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  tabActive: {
    backgroundColor: colors.background.elevated,
  },
  tabText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.text.muted,
  },
  tabTextActive: {
    color: colors.primary.DEFAULT,
  },
  // Category Filter
  categoryScroll: {
    marginBottom: 16,
    marginHorizontal: -20,
  },
  categoryContent: {
    paddingHorizontal: 20,
    gap: 8,
    flexDirection: 'row',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  categoryPillActive: {
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    borderColor: colors.primary.DEFAULT,
  },
  categoryIcon: {
    fontSize: 14,
  },
  categoryText: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    color: colors.text.secondary,
  },
  categoryTextActive: {
    color: colors.primary.light,
  },
  // Card List
  cardList: {
    gap: 12,
  },
  // Module Card
  moduleCard: {
    marginBottom: 0,
  },
  moduleHeader: {
    flexDirection: 'row',
    gap: 14,
  },
  moduleThumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: colors.text.primary,
    marginBottom: 8,
  },
  moduleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  levelText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
  },
  moduleProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.DEFAULT,
    borderRadius: 2,
  },
  progressText: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: colors.text.muted,
  },
  // Recipe Card
  recipeCard: {
    marginBottom: 0,
  },
  recipeHeader: {
    flexDirection: 'row',
    gap: 14,
  },
  recipeThumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipeInfo: {
    flex: 1,
  },
  recipeTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: colors.text.primary,
    marginBottom: 8,
  },
  recipeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recipeMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipeMetaText: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
  },
});
