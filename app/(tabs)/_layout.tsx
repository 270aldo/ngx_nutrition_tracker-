/**
 * genesis_Macro - Tab Layout
 * Bottom tab navigator with 4 tabs
 */

import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import {
  ClipboardCheck,
  Bot,
  TrendingUp,
  BookOpen,
} from 'lucide-react-native';
import { colors, effects, spacing } from '@/lib/theme';

interface TabIconProps {
  name: 'today' | 'coach' | 'progress' | 'library';
  focused: boolean;
}

const TabIcon = ({ name, focused }: TabIconProps) => {
  const iconProps = {
    size: 24,
    color: focused ? colors.tab.active : colors.tab.inactive,
    strokeWidth: focused ? 2.5 : 2,
  };

  const icons = {
    today: <ClipboardCheck {...iconProps} />,
    coach: <Bot {...iconProps} />,
    progress: <TrendingUp {...iconProps} />,
    library: <BookOpen {...iconProps} />,
  };

  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.iconContainerActive,
      ]}
    >
      {icons[name]}
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (
          <BlurView
            intensity={effects.glassPanelBlur}
            tint="dark"
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarActiveTintColor: colors.tab.activeLabel,
        tabBarInactiveTintColor: colors.tab.inactive,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Hoy',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="today" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="coach"
        options={{
          title: 'Coach',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="coach" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progreso',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="progress" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Biblioteca',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="library" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: spacing.tabBarHeight,
    paddingBottom: Platform.OS === 'ios' ? spacing.safeAreaBottom : 10,
    backgroundColor: 'transparent',
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    elevation: 0,
  },
  tabLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    marginTop: 4,
  },
  tabItem: {
    paddingTop: 8,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 32,
    borderRadius: 16,
  },
  iconContainerActive: {
    backgroundColor: colors.tab.activeBg,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.tab.active,
  },
});
