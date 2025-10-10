// App.js
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './app/lib/firebase'; // ensure this path exists

// screens
import Welcome from './app/screens/Welcome';
import SignIn from './app/screens/SignIn';
import SignUp from './app/screens/SignUp';
import AppLock from './app/screens/AppLock';
import RootTabs from './app/navigation/RootTabs';
import LinkBank from './app/screens/LinkBank';
import ForgotPassword from './app/screens/ForgotPassword';

const Stack = createNativeStackNavigator();

function AuthGate() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u ?? null);
      if (!ready) setReady(true);
    });
    return unsub;
  }, [ready]);

  if (!ready) {
    // optional: return a tiny splash/loading gradient to avoid a blank flash
    return <View style={{ flex: 1 }} />;
  }

  // When signed in -> show the “app” stack only
  // When signed out  -> show the “auth” stack only
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}
      initialRouteName={user ? 'RootTabs' : 'Welcome'}
    >
      {user ? (
        <>
          <Stack.Screen name="RootTabs" component={RootTabs} />
          <Stack.Screen name="AppLock" component={AppLock} />
          <Stack.Screen name="LinkBank" component={LinkBank} />
          {/* You can add other signed-in screens here */}
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="SignIn" component={SignIn} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <LinearGradient colors={['#040510', '#10133a', '#261d52']} style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            <NavigationContainer>
              <AuthGate />
            </NavigationContainer>
          </View>
        </LinearGradient>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
