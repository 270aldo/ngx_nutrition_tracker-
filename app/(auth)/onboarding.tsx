/**
 * Onboarding Screen - Initial user setup
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors } from '@/lib/theme';

const steps = ['name', 'sport', 'goals', 'level'] as const;
type Step = (typeof steps)[number];

const sports = [
  { id: 'gym', label: 'Gimnasio', icon: '🏋️' },
  { id: 'crossfit', label: 'CrossFit', icon: '💪' },
  { id: 'running', label: 'Running', icon: '🏃' },
  { id: 'cycling', label: 'Ciclismo', icon: '🚴' },
  { id: 'swimming', label: 'Natación', icon: '🏊' },
  { id: 'other', label: 'Otro', icon: '⚡' },
];

const goals = [
  { id: 'muscle', label: 'Ganar músculo', icon: '💪' },
  { id: 'lose_fat', label: 'Perder grasa', icon: '🔥' },
  { id: 'maintain', label: 'Mantenerme', icon: '⚖️' },
  { id: 'performance', label: 'Mejorar rendimiento', icon: '🚀' },
  { id: 'health', label: 'Mejorar salud', icon: '❤️' },
];

const levels = [
  {
    id: 'beginner',
    label: 'Principiante',
    description: 'Empezando a aprender sobre nutrición',
  },
  {
    id: 'intermediate',
    label: 'Intermedio',
    description: 'Conozco los básicos de macros',
  },
  {
    id: 'advanced',
    label: 'Avanzado',
    description: 'Domino conceptos de nutrición deportiva',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const currentIndex = steps.indexOf(currentStep);
  const progress = ((currentIndex + 1) / steps.length) * 100;

  const canProceed = () => {
    switch (currentStep) {
      case 'name':
        return name.trim().length > 0;
      case 'sport':
        return selectedSport !== null;
      case 'goals':
        return selectedGoals.length > 0;
      case 'level':
        return selectedLevel !== null;
      default:
        return false;
    }
  };

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
    } else {
      // Save profile and navigate to main app
      // TODO: Save to Supabase
      router.replace('/(tabs)');
    }
  };

  const handleBack = () => {
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((g) => g !== goalId)
        : [...prev, goalId]
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'name':
        return (
          <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.stepContent}
          >
            <Text style={styles.stepTitle}>¿Cómo te llamas?</Text>
            <Text style={styles.stepSubtitle}>
              Así te llamará tu coach de nutrición
            </Text>
            <GlassCard style={styles.inputCard} padding="none">
              <TextInput
                style={styles.textInput}
                placeholder="Tu nombre"
                placeholderTextColor={colors.text.muted}
                value={name}
                onChangeText={setName}
                autoFocus
              />
            </GlassCard>
          </Animated.View>
        );

      case 'sport':
        return (
          <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.stepContent}
          >
            <Text style={styles.stepTitle}>¿Qué deporte practicas?</Text>
            <Text style={styles.stepSubtitle}>
              Personalizaremos las recomendaciones
            </Text>
            <View style={styles.optionsGrid}>
              {sports.map((sport) => (
                <Pressable
                  key={sport.id}
                  style={[
                    styles.optionCard,
                    selectedSport === sport.id && styles.optionCardSelected,
                  ]}
                  onPress={() => setSelectedSport(sport.id)}
                >
                  <Text style={styles.optionIcon}>{sport.icon}</Text>
                  <Text
                    style={[
                      styles.optionLabel,
                      selectedSport === sport.id && styles.optionLabelSelected,
                    ]}
                  >
                    {sport.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        );

      case 'goals':
        return (
          <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.stepContent}
          >
            <Text style={styles.stepTitle}>¿Cuáles son tus objetivos?</Text>
            <Text style={styles.stepSubtitle}>
              Puedes seleccionar varios
            </Text>
            <View style={styles.optionsList}>
              {goals.map((goal) => (
                <Pressable
                  key={goal.id}
                  style={[
                    styles.goalCard,
                    selectedGoals.includes(goal.id) && styles.goalCardSelected,
                  ]}
                  onPress={() => toggleGoal(goal.id)}
                >
                  <Text style={styles.goalIcon}>{goal.icon}</Text>
                  <Text
                    style={[
                      styles.goalLabel,
                      selectedGoals.includes(goal.id) &&
                        styles.goalLabelSelected,
                    ]}
                  >
                    {goal.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        );

      case 'level':
        return (
          <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.stepContent}
          >
            <Text style={styles.stepTitle}>
              ¿Cuál es tu nivel de conocimiento?
            </Text>
            <Text style={styles.stepSubtitle}>
              Adaptaremos el contenido educativo
            </Text>
            <View style={styles.optionsList}>
              {levels.map((level) => (
                <Pressable
                  key={level.id}
                  style={[
                    styles.levelCard,
                    selectedLevel === level.id && styles.levelCardSelected,
                  ]}
                  onPress={() => setSelectedLevel(level.id)}
                >
                  <Text
                    style={[
                      styles.levelLabel,
                      selectedLevel === level.id && styles.levelLabelSelected,
                    ]}
                  >
                    {level.label}
                  </Text>
                  <Text style={styles.levelDescription}>{level.description}</Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {currentIndex + 1} de {steps.length}
        </Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {renderStep()}
      </ScrollView>

      {/* Navigation */}
      <View style={styles.navigation}>
        {currentIndex > 0 && (
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>Atrás</Text>
          </Pressable>
        )}
        <View style={{ flex: 1 }} />
        <Pressable
          style={[
            styles.nextButton,
            !canProceed() && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={!canProceed()}
        >
          <Text
            style={[
              styles.nextButtonText,
              !canProceed() && styles.nextButtonTextDisabled,
            ]}
          >
            {currentIndex === steps.length - 1 ? 'Comenzar' : 'Siguiente'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 12,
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
    fontSize: 12,
    color: colors.text.muted,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 28,
    color: colors.text.primary,
    marginBottom: 8,
  },
  stepSubtitle: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: colors.text.secondary,
    marginBottom: 32,
  },
  inputCard: {
    backgroundColor: colors.background.surface,
  },
  textInput: {
    fontFamily: 'Inter',
    fontSize: 18,
    color: colors.text.primary,
    padding: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionCard: {
    width: '47%',
    alignItems: 'center',
    padding: 20,
    borderRadius: 14,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
  },
  optionCardSelected: {
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    borderColor: colors.primary.DEFAULT,
  },
  optionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  optionLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.text.secondary,
  },
  optionLabelSelected: {
    color: colors.primary.light,
  },
  optionsList: {
    gap: 12,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 14,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    gap: 14,
  },
  goalCardSelected: {
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    borderColor: colors.primary.DEFAULT,
  },
  goalIcon: {
    fontSize: 24,
  },
  goalLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: colors.text.secondary,
  },
  goalLabelSelected: {
    color: colors.primary.light,
  },
  levelCard: {
    padding: 18,
    borderRadius: 14,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
  },
  levelCardSelected: {
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    borderColor: colors.primary.DEFAULT,
  },
  levelLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: 4,
  },
  levelLabelSelected: {
    color: colors.primary.light,
  },
  levelDescription: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.muted,
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  backButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: colors.text.secondary,
  },
  nextButton: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.primary.DEFAULT,
  },
  nextButtonDisabled: {
    backgroundColor: colors.background.surface,
  },
  nextButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#fff',
  },
  nextButtonTextDisabled: {
    color: colors.text.muted,
  },
});
