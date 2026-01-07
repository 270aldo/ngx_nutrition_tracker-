/**
 * Tab: Coach - AI Chat Interface
 * Text chat with Gemini + Voice with ElevenLabs
 */

import { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Mic, Sparkles } from 'lucide-react-native';
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing } from '@/lib/theme';

// Mock messages
const mockMessages = [
  {
    id: '1',
    role: 'assistant' as const,
    content:
      '¡Hola! Soy tu coach de nutrición. Vi que completaste tu entrenamiento hoy. ¿Cómo te sientes? ¿Necesitas ayuda con tu comida post-workout?',
    timestamp: new Date().toISOString(),
  },
];

// Quick prompts
const quickPrompts = [
  { id: '1', text: '¿Qué debo comer ahora?', icon: '🍽️' },
  { id: '2', text: 'Analiza mis macros', icon: '📊' },
  { id: '3', text: 'Ideas de snacks', icon: '🥜' },
  { id: '4', text: 'Explica la proteína', icon: '📚' },
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <Animated.View
      entering={FadeInUp.springify().damping(15)}
      style={[styles.bubbleContainer, isUser && styles.bubbleContainerUser]}
    >
      <View
        style={[
          styles.bubble,
          isUser ? styles.bubbleUser : styles.bubbleAssistant,
        ]}
      >
        <Text
          style={[
            styles.bubbleText,
            isUser ? styles.bubbleTextUser : styles.bubbleTextAssistant,
          ]}
        >
          {message.content}
        </Text>
      </View>
    </Animated.View>
  );
}

function TypingIndicator() {
  const opacity = useSharedValue(0.3);

  opacity.value = withRepeat(
    withTiming(1, { duration: 600 }),
    -1,
    true
  );

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.typingContainer}>
      <View style={styles.bubbleAssistant}>
        <View style={styles.typingDots}>
          {[0, 1, 2].map((i) => (
            <Animated.View
              key={i}
              style={[styles.typingDot, animatedStyle]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

export default function CoachScreen() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response (will be replaced with real Gemini integration)
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          'Gracias por tu mensaje. Esta es una respuesta de demostración. Cuando integre Gemini 2.0 Flash, tendré respuestas personalizadas basadas en tu perfil y progreso.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);

    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  const handleQuickPrompt = (text: string) => {
    setInputText(text);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={10}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Sparkles size={24} color={colors.primary.light} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Coach Nutricional</Text>
            <Text style={styles.headerSubtitle}>Gemini 2.0 Flash</Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}
          {isTyping && <TypingIndicator />}
          <View style={{ height: 20 }} />
        </ScrollView>

        {/* Quick Prompts */}
        <ScrollView
          horizontal
          style={styles.quickPromptsContainer}
          contentContainerStyle={styles.quickPromptsContent}
          showsHorizontalScrollIndicator={false}
        >
          {quickPrompts.map((prompt) => (
            <Pressable
              key={prompt.id}
              style={styles.quickPrompt}
              onPress={() => handleQuickPrompt(prompt.text)}
            >
              <Text style={styles.quickPromptIcon}>{prompt.icon}</Text>
              <Text style={styles.quickPromptText}>{prompt.text}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Input Area */}
        <GlassCard style={styles.inputCard} padding="sm">
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Escribe tu mensaje..."
              placeholderTextColor={colors.text.muted}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            <Pressable
              style={styles.voiceButton}
              onPress={() => {
                // Voice will be implemented with ElevenLabs
              }}
            >
              <Mic size={22} color={colors.text.secondary} />
            </Pressable>
            <Pressable
              style={[
                styles.sendButton,
                inputText.trim() && styles.sendButtonActive,
              ]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Send
                size={20}
                color={inputText.trim() ? '#fff' : colors.text.muted}
              />
            </Pressable>
          </View>
        </GlassCard>

        {/* Bottom spacing for tab bar */}
        <View style={{ height: spacing.tabBarHeight }} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.DEFAULT,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(109, 0, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 20,
    color: colors.text.primary,
  },
  headerSubtitle: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: colors.text.muted,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  bubbleContainer: {
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  bubbleContainerUser: {
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 18,
  },
  bubbleUser: {
    backgroundColor: colors.primary.DEFAULT,
    borderBottomRightRadius: 4,
  },
  bubbleAssistant: {
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontFamily: 'Inter',
    fontSize: 15,
    lineHeight: 22,
  },
  bubbleTextUser: {
    color: '#fff',
  },
  bubbleTextAssistant: {
    color: colors.text.primary,
  },
  typingContainer: {
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 6,
    padding: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.text.muted,
  },
  quickPromptsContainer: {
    maxHeight: 50,
  },
  quickPromptsContent: {
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: 'row',
  },
  quickPrompt: {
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
  quickPromptIcon: {
    fontSize: 14,
  },
  quickPromptText: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    color: colors.text.secondary,
  },
  inputCard: {
    margin: 16,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 15,
    color: colors.text.primary,
    maxHeight: 100,
    padding: 0,
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surfaceHover,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.surfaceHover,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonActive: {
    backgroundColor: colors.primary.DEFAULT,
  },
});
