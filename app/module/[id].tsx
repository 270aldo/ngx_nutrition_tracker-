/**
 * Knowledge Module Detail Screen
 */

import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Clock, CheckCircle, Circle } from 'lucide-react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

export default function ModuleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState(0);

  // Mock module data
  const module = {
    id,
    title: 'Proteínas: La base del músculo',
    description: 'Aprende todo sobre las proteínas y su rol en la construcción muscular',
    level: 'beginner',
    estimatedMinutes: 12,
    sections: [
      {
        id: '1',
        heading: '¿Qué son las proteínas?',
        content:
          'Las proteínas son macronutrientes esenciales formados por cadenas de aminoácidos. Son fundamentales para la reparación y construcción de tejido muscular.\n\nExisten 20 aminoácidos diferentes, de los cuales 9 son esenciales - tu cuerpo no puede producirlos y debes obtenerlos de la alimentación.',
        completed: true,
      },
      {
        id: '2',
        heading: '¿Cuánta proteína necesitas?',
        content:
          'Para deportistas y personas activas, la recomendación es:\n\n• Sedentarios: 0.8g/kg de peso corporal\n• Activos: 1.2-1.6g/kg\n• Atletas de fuerza: 1.6-2.2g/kg\n• Durante déficit calórico: 2.0-2.4g/kg\n\nEjemplo: Un atleta de 80kg debería consumir entre 128-176g de proteína al día.',
        completed: true,
      },
      {
        id: '3',
        heading: 'Mejores fuentes de proteína',
        content:
          'Fuentes animales (proteína completa):\n• Pollo/Pavo: 30g por 100g\n• Pescado: 20-25g por 100g\n• Huevos: 6g por huevo\n• Lácteos: 10-25g por porción\n\nFuentes vegetales:\n• Legumbres: 15-20g por taza cocida\n• Tofu: 15g por 100g\n• Quinoa: 8g por taza cocida',
        completed: false,
      },
      {
        id: '4',
        heading: 'Timing de proteína',
        content:
          'La distribución a lo largo del día es importante:\n\n1. Después del entrenamiento (0-2h): 20-40g\n2. Cada comida principal: 30-40g\n3. Antes de dormir: 20-40g (caseína ideal)\n\nMito: No necesitas consumir proteína inmediatamente después de entrenar. La "ventana anabólica" dura varias horas.',
        completed: false,
      },
    ],
  };

  const completedSections = module.sections.filter((s) => s.completed).length;
  const progress = Math.round(
    (completedSections / module.sections.length) * 100
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.text.primary} />
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {module.title}
          </Text>
          <View style={styles.headerMeta}>
            <Clock size={12} color={colors.text.muted} />
            <Text style={styles.headerMetaText}>
              {module.estimatedMinutes} min
            </Text>
          </View>
        </View>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {completedSections}/{module.sections.length} secciones
        </Text>
      </View>

      {/* Section Navigation */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.sectionNav}
        contentContainerStyle={styles.sectionNavContent}
      >
        {module.sections.map((section, index) => (
          <Pressable
            key={section.id}
            style={[
              styles.sectionNavItem,
              currentSection === index && styles.sectionNavItemActive,
            ]}
            onPress={() => setCurrentSection(index)}
          >
            {section.completed ? (
              <CheckCircle size={16} color={colors.success} />
            ) : (
              <Circle size={16} color={colors.text.muted} />
            )}
            <Text
              style={[
                styles.sectionNavText,
                currentSection === index && styles.sectionNavTextActive,
              ]}
              numberOfLines={1}
            >
              {index + 1}. {section.heading}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <GlassCard padding="lg">
          <Text style={styles.sectionHeading}>
            {module.sections[currentSection].heading}
          </Text>
          <Text style={styles.sectionContent}>
            {module.sections[currentSection].content}
          </Text>
        </GlassCard>

        {/* Navigation Buttons */}
        <View style={styles.navButtons}>
          {currentSection > 0 && (
            <Pressable
              style={styles.navButton}
              onPress={() => setCurrentSection((prev) => prev - 1)}
            >
              <Text style={styles.navButtonText}>← Anterior</Text>
            </Pressable>
          )}
          <View style={{ flex: 1 }} />
          {currentSection < module.sections.length - 1 ? (
            <Pressable
              style={[styles.navButton, styles.navButtonPrimary]}
              onPress={() => setCurrentSection((prev) => prev + 1)}
            >
              <Text style={styles.navButtonTextPrimary}>Siguiente →</Text>
            </Pressable>
          ) : (
            <Pressable
              style={[styles.navButton, styles.navButtonPrimary]}
              onPress={() => router.back()}
            >
              <Text style={styles.navButtonTextPrimary}>Completar ✓</Text>
            </Pressable>
          )}
        </View>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 18,
    color: colors.text.primary,
  },
  headerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  headerMetaText: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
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
  sectionNav: {
    maxHeight: 44,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  sectionNavContent: {
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  sectionNavItemActive: {
    backgroundColor: colors.background.surface,
  },
  sectionNavText: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
    maxWidth: 120,
  },
  sectionNavTextActive: {
    color: colors.text.primary,
    fontFamily: 'Inter-Medium',
  },
  contentScroll: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  sectionHeading: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 22,
    color: colors.text.primary,
    marginBottom: 16,
  },
  sectionContent: {
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  navButtons: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  },
  navButton: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
  },
  navButtonPrimary: {
    backgroundColor: colors.primary.DEFAULT,
    borderColor: colors.primary.DEFAULT,
  },
  navButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.text.secondary,
  },
  navButtonTextPrimary: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#fff',
  },
});
