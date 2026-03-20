# Niveshak.AI
> Aapke sapno ke liye, sahi nivesh

India's first goal-matched investment discovery platform — built for Arun Jadav (auto driver, Ranchi) and Subhash Mukherjee (Product Manager, Bengaluru) alike.

---

## What It Does

Niveshak.AI asks 9 conversational questions, projects your inflation-adjusted corpus (6% p.a.), and matches you to the right instruments from a curated database — not the same SIP everyone recommends.

**9 instruments in scope:**
Sukanya Samriddhi · PPF · Post Office RD · Bank FD · NPS · Sovereign Gold Bonds · HDFC Balanced Advantage Fund · ELSS Tax-Saving Fund · Nifty 50 Index Fund

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo (managed workflow) |
| Language | TypeScript (strict mode) |
| Styling | NativeWind v4 (Tailwind CSS for React Native) |
| Navigation | React Navigation v6 (Bottom Tabs + Stack) |
| State | Zustand v4 |
| i18n | i18n-js v4 + expo-localization (EN + HI) |
| Backend | Supabase (Auth + PostgreSQL) |
| AI Layer | Anthropic Claude API (claude-opus-4-5) |
| Fonts | Sora + Noto Sans Devanagari |
| Icons | @expo/vector-icons (Ionicons) |
| Build | Expo EAS Build (Android APK) |
| Deploy | Vercel (Expo Web) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

---

## Folder Structure

```
niveshak-ai/
├── src/
│   ├── screens/          # LandingScreen, OnboardingScreen, ResultsScreen, PartnerScreen
│   ├── components/
│   │   ├── common/       # Button, ProgressBar, Badge, LanguageToggle, Disclaimer
│   │   ├── onboarding/   # QuestionCard, GoalGrid, GoalCard, OptionList, OptionCard, GoalSlider, InflationProjectionBox
│   │   ├── results/      # ScoreRing, CorpusCard, AllocationBar, AllocationCard, InstrumentCard
│   │   ├── landing/      # HeroSection, PersonaCard, HowItWorks, PartnerChips
│   │   └── partner/      # RevenueModelGrid, ValuePropCard, DemoRequestForm
│   ├── navigation/       # RootNavigator, BottomTabNavigator, types
│   ├── store/            # useOnboardingStore, useLanguageStore, useResultsStore
│   ├── i18n/             # index, en, hi
│   ├── engine/           # riskScorer, inflationProjector, instrumentMatcher, allocationBuilder
│   ├── data/             # instruments, steps, personas
│   ├── lib/              # supabase, anthropic
│   ├── constants/        # colors, fonts, spacing, radius
│   ├── hooks/            # useTranslation, useOnboarding, useRecommendation
│   └── types/            # index, onboarding, instruments, navigation
├── assets/
│   ├── fonts/
│   ├── images/
│   └── icons/
├── app.json
├── App.tsx
├── tailwind.config.js
├── babel.config.js
├── metro.config.js
├── tsconfig.json
├── .env.example
└── .gitignore
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `EXPO_PUBLIC_ANTHROPIC_API_KEY` | Anthropic Claude API key |
| `EXPO_PUBLIC_APP_ENV` | `development` / `staging` / `production` |
| `EXPO_PUBLIC_INFLATION_RATE` | Inflation rate for corpus projection (default: `0.06`) |

---

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `navy` | `#0A1628` | Primary brand, headers, CTAs |
| `gold` | `#F4A924` | Accent, highlights, selected states |
| `cream` | `#FDFAF4` | App background |
| `green` | `#2D9B6F` | Success, government scheme badge |

---

## Build (Android APK)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build Android APK
eas build --platform android --profile preview
```

---

## Business Model

| Revenue Stream | Rate |
|---------------|------|
| Lead fee | ₹150 / lead |
| Account opened | ₹800 / account |
| AUM trail | 0.3% p.a. |

---

## Tagline

*"Aapke sapno ke liye, sahi nivesh"*
