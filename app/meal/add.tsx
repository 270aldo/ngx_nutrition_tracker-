/**
 * Add Meal Screen
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, Camera, ImageIcon, Sparkles } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';
import type { MealType } from '@/types';

const mealTypes: { id: MealType; label: string; icon: string }[] = [
  { id: 'breakfast', label: 'Desayuno', icon: '🌅' },
  { id: 'morning_snack', label: 'Snack AM', icon: '🍎' },
  { id: 'lunch', label: 'Almuerzo', icon: '🍱' },
  { id: 'afternoon_snack', label: 'Snack PM', icon: '🥜' },
  { id: 'dinner', label: 'Cena', icon: '🌙' },
  { id: 'evening_snack', label: 'Snack Noche', icon: '🍫' },
];

export default function AddMealScreen() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<MealType>('lunch');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // TODO: Send image to Gemini Vision for macro analysis
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSave = () => {
    // TODO: Save meal log to Supabase
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <X size={24} color={colors.text.secondary} />
        </Pressable>
        <Text style={styles.headerTitle}>Nueva comida</Text>
        <Pressable
          style={[styles.saveButton, !description && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!description}
        >
          <Text
            style={[
              styles.saveButtonText,
              !description && styles.saveButtonTextDisabled,
            ]}
          >
            Guardar
          </Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Meal Type Selector */}
        <Text style={styles.label}>Tipo de comida</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.typeScroll}
          contentContainerStyle={styles.typeContent}
        >
          {mealTypes.map((type) => (
            <Pressable
              key={type.id}
              style={[
                styles.typeButton,
                selectedType === type.id && styles.typeButtonActive,
              ]}
              onPress={() => setSelectedType(type.id)}
            >
              <Text style={styles.typeIcon}>{type.icon}</Text>
              <Text
                style={[
                  styles.typeLabel,
                  selectedType === type.id && styles.typeLabelActive,
                ]}
              >
                {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Photo Section */}
        <Text style={styles.label}>Foto (opcional)</Text>
        {imageUri ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUri }} style={styles.image} />
            <Pressable
              style={styles.analyzeButton}
              onPress={handleAnalyze}
              disabled={isAnalyzing}
            >
              <Sparkles size={18} color="#fff" />
              <Text style={styles.analyzeButtonText}>
                {isAnalyzing ? 'Analizando...' : 'Analizar con IA'}
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.photoButtons}>
            <Pressable style={styles.photoButton} onPress={takePhoto}>
              <Camera size={24} color={colors.primary.light} />
              <Text style={styles.photoButtonText}>Cámara</Text>
            </Pressable>
            <Pressable style={styles.photoButton} onPress={pickImage}>
              <ImageIcon size={24} color={colors.primary.light} />
              <Text style={styles.photoButtonText}>Galería</Text>
            </Pressable>
          </View>
        )}

        {/* Description */}
        <Text style={styles.label}>Descripción</Text>
        <GlassCard style={styles.inputCard} padding="none">
          <TextInput
            style={styles.textInput}
            placeholder="Ej: Huevos revueltos con aguacate y tostada integral"
            placeholderTextColor={colors.text.muted}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </GlassCard>

        {/* Macros (placeholder) */}
        <Text style={styles.label}>Macros estimados</Text>
        <GlassCard style={styles.macroCard} padding="md">
          <Text style={styles.macroPlaceholder}>
            {imageUri
              ? 'Usa "Analizar con IA" para estimar los macros'
              : 'Agrega una foto para analizar automáticamente'}
          </Text>
        </GlassCard>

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
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.primary.DEFAULT,
  },
  saveButtonDisabled: {
    backgroundColor: colors.background.surface,
  },
  saveButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#fff',
  },
  saveButtonTextDisabled: {
    color: colors.text.muted,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 12,
    marginTop: 20,
  },
  // Meal Type
  typeScroll: {
    marginHorizontal: -20,
  },
  typeContent: {
    paddingHorizontal: 20,
    gap: 10,
    flexDirection: 'row',
  },
  typeButton: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    minWidth: 80,
  },
  typeButtonActive: {
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    borderColor: colors.primary.DEFAULT,
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  typeLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: colors.text.secondary,
  },
  typeLabelActive: {
    color: colors.primary.light,
  },
  // Photo
  photoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  photoButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 12,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    borderStyle: 'dashed',
    gap: 8,
  },
  photoButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.text.secondary,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  analyzeButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary.DEFAULT,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  analyzeButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#fff',
  },
  // Input
  inputCard: {
    backgroundColor: colors.background.surface,
  },
  textInput: {
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.primary,
    padding: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  // Macros
  macroCard: {
    alignItems: 'center',
  },
  macroPlaceholder: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.muted,
    textAlign: 'center',
  },
});
