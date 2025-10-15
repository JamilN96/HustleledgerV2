# Hustle Ledger

## Run Book

### Custom Dev Client (recommended)

```bash
npm run fix:clean
eas login
eas build:configure
eas device:create
eas build -p ios --profile development --clear-cache
npx expo start --dev-client --tunnel
```

### Expo Go (fallback)

```bash
npm run fix:clean
npx expo start -c
```

### Sanity checks

```bash
npm ls react             # matches the renderer version installed by Expo
npm ls react-native      # should align with the Expo SDK
```
