/**
 * Login Screen
 */

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors } from '@/lib/theme';

export default function LoginScreen() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    // TODO: Implement Supabase Google OAuth
    router.replace('/(tabs)');
  };

  const handleAppleSignIn = async () => {
    // TODO: Implement Supabase Apple OAuth
    router.replace('/(tabs)');
  };

  const handleSkip = () => {
    // For development - skip to main app
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo & Title */}
        <View style={styles.header}>
          <Text style={styles.logo}>🏋️</Text>
          <Text style={styles.title}>genesis_Macro</Text>
          <Text style={styles.subtitle}>
            Tu coach nutricional con inteligencia artificial
          </Text>
        </View>

        {/* Auth Buttons */}
        <View style={styles.authButtons}>
          <Pressable style={styles.googleButton} onPress={handleGoogleSignIn}>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.googleButtonText}>Continuar con Google</Text>
          </Pressable>

          <Pressable style={styles.appleButton} onPress={handleAppleSignIn}>
            <Text style={styles.appleIcon}></Text>
            <Text style={styles.appleButtonText}>Continuar con Apple</Text>
          </Pressable>
        </View>

        {/* Skip for Dev */}
        <Pressable style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>
            Saltar (modo desarrollo)
          </Text>
        </Pressable>

        {/* Terms */}
        <Text style={styles.terms}>
          Al continuar, aceptas nuestros Términos de Servicio y Política de
          Privacidad
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logo: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 32,
    color: colors.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  authButtons: {
    gap: 12,
    marginBottom: 24,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 12,
  },
  googleIcon: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: '#4285F4',
  },
  googleButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#333',
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 12,
  },
  appleIcon: {
    fontSize: 20,
    color: '#fff',
  },
  appleButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#fff',
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 24,
  },
  skipButtonText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: colors.text.muted,
    textDecorationLine: 'underline',
  },
  terms: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
