# HustleLedger AI Project Guide

## Overview
HustleLedger is a modern, millennial-friendly personal finance and budgeting app built with **Expo (React Native)**, **Firebase**, and **AI integrations (OpenAI GPT-4o-mini)**.  

It uses a minimalist, Apple-inspired dark design and focuses on helping users track spending, manage bank + crypto balances, and receive AI-powered insights.

## Tech Stack
- Expo SDK 51+
- React Native Paper (for UI components)
- React Navigation (for routing)
- Firebase (Auth + Firestore)
- AsyncStorage (for persistence)
- OpenAI API (AI Money Copilot)
- LinearGradient & GlassCard (for premium, Apple-like visuals)

## Folder Structure
app/
├── screens/
│ ├── Welcome.js
│ ├── SignIn.js
│ ├── SignUp.js
│ ├── Dashboard.js
│ ├── ForgotPassword.js
│ ├── AppLock.js
│ └── LinkBank.js
├── components/
│ ├── GlassCard.js
│ ├── HLButton.js
│ ├── ProgressRing.js
│ ├── Row.js
│ ├── AIChat.js
│ └── AnimatedNumber.js
├── navigation/
│ └── RootTabs.js
└── lib/
├── firebase.js
└── theme.js


## Design Goals
- **Fun + Polished:** Feels like an iOS-native finance app (Apple-inspired).
- **Tech-Driven:** Neon gradients, motion, glassmorphism.
- **Human:** Uses casual, modern copywriting that appeals to Gen Z / Millennials.
- **Secure:** Firebase Auth with AsyncStorage persistence and AppLock support.

## Behavior Rules for AI (Codex)
1. Follow ESLint and React Native best practices.
2. Never break the existing design system (use `useColors`, `spacing`, and `radii`).
3. If creating a new component, place it in `app/components/` and use functional components with hooks.
4. Avoid nested ScrollViews — use `FlatList` or `SectionList` when necessary.
5. Ensure all Firebase calls are async/await and wrapped in try/catch.
6. Always maintain accessibility labels and consistent naming.
7. Use comments to explain logic in beginner-friendly terms.
8. Do not commit or expose API keys (keep them in `app/config.local.js`).
9. Ensure dark mode compatibility by using the existing theme utilities.
10. When creating new screens, register them in `App.js` inside `<Stack.Navigator>`.

## Future Enhancements
- Add Plaid integration for real bank linking.
- Add real crypto balance tracking via CoinGecko API.
- Add Lottie animations for onboarding.
- Add haptic feedback throughout.
- Add premium subscription tier for advanced AI insights.

---

> Last updated: October 2025  
> Author: Jamil Nunn  
> AI Assistant: Codex / ChatGPT (GPT-5)
