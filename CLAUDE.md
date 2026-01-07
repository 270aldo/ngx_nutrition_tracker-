# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

genesis_Macro is a nutrition and habit-tracking app for athletes built with Expo SDK 54. The app uses the **LiquidGlass NGX** design system (dark mode only, glassmorphism aesthetics) with violet primary (#6D00FF) and ultra-dark background (#030005).

## Development Commands

```bash
# Start development server
npm start           # or: npx expo start

# Platform-specific
npm run ios         # iOS simulator
npm run android     # Android emulator
npm run web         # Web browser

# Clear cache on startup
npx expo start --clear

# Install dependencies (use --legacy-peer-deps due to React 19)
npm install <package> --legacy-peer-deps
```

## Architecture

### Tech Stack
- **Framework:** Expo SDK 54 with Expo Router (file-based navigation)
- **Styling:** NativeWind v4 + Tailwind CSS v3 (NOT v4)
- **State:** TanStack React Query (server) + Zustand (local)
- **Backend:** Supabase (auth, database, storage)
- **Icons:** lucide-react-native
- **Animations:** react-native-reanimated

### Directory Structure
```
app/                    # Expo Router file-based routes
├── _layout.tsx         # Root layout (providers, fonts)
├── (tabs)/             # Bottom tab navigator (4 tabs)
│   ├── index.tsx       # Hoy - Daily tracking
│   ├── coach.tsx       # Coach - AI chat
│   ├── progress.tsx    # Progreso - Dashboard
│   └── library.tsx     # Biblioteca - Knowledge
├── (auth)/             # Auth flow screens
└── [modal routes]      # habit/[id], meal/add, etc.

src/
├── components/         # Reusable components by domain
│   └── ui/            # Base UI components (GlassCard)
├── lib/
│   ├── theme.ts       # LiquidGlass NGX color tokens
│   └── supabase.ts    # Supabase client + Database types
├── hooks/             # React Query hooks (to be created)
├── stores/            # Zustand stores (to be created)
└── types/             # TypeScript interfaces
```

### Path Aliases
Configured in `tsconfig.json`:
- `@/*` → `./src/*`
- `@/components/*`, `@/lib/*`, `@/hooks/*`, `@/stores/*`, `@/types/*`

## Key Patterns

### Design System (LiquidGlass NGX)
- Import colors from `@/lib/theme` - never hardcode hex values
- Use `GlassCard` component for glassmorphism containers
- Fonts: Space Grotesk (headings), Inter (body) - loaded via `@expo-google-fonts`
- All screens must have `backgroundColor: colors.background.DEFAULT`

### Data Flow
- Server state: TanStack React Query with 5-minute stale time
- Create hooks in `src/hooks/` using React Query patterns
- Local UI state: Zustand stores in `src/stores/`

### Navigation
- Tab icons: ClipboardCheck (Hoy), Bot (Coach), TrendingUp (Progreso), BookOpen (Biblioteca)
- Modal routes use `presentation: 'modal'` with `slide_from_bottom`
- Typed routes enabled via `experiments.typedRoutes` in app.json

## Environment Variables

Required in `.env` (see `.env.example`):
```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

## Important Constraints

1. **React 19 Peer Dependencies:** Always use `--legacy-peer-deps` when installing packages
2. **NativeWind + Tailwind:** Must use Tailwind CSS v3.x (v4 is incompatible with NativeWind)
3. **Reanimated Plugin:** Must be last in babel.config.js plugins array
4. **Supabase Auth:** Uses SecureStore adapter for native, localStorage for web

## Database Schema

Tables defined in `src/lib/supabase.ts`: athlete_profiles, habits, habit_logs, meal_logs, chat_messages. Full TypeScript types available via the `Database` export.
