import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const KEY_BIOMETRICS_ENABLED = 'hl_biometrics_enabled';
const SECURE_STORE_OPTIONS = { keychainService: 'hl.lock' };

export async function deviceSupportsBiometrics() {
  try {
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    return Boolean(isEnrolled && Array.isArray(types) && types.length > 0);
  } catch (error) {
    if (__DEV__) {
      console.warn('Biometrics support check failed', error);
    }
    return false;
  }
}

export async function getBiometricsEnabled() {
  try {
    const value = await SecureStore.getItemAsync(KEY_BIOMETRICS_ENABLED, SECURE_STORE_OPTIONS);
    return value === '1';
  } catch (error) {
    if (__DEV__) {
      console.warn('Failed to read biometrics preference', error);
    }
    return false;
  }
}

export async function setBiometricsEnabled(enabled) {
  try {
    if (enabled) {
      await SecureStore.setItemAsync(KEY_BIOMETRICS_ENABLED, '1', SECURE_STORE_OPTIONS);
    } else {
      await SecureStore.deleteItemAsync(KEY_BIOMETRICS_ENABLED, SECURE_STORE_OPTIONS);
    }
    return true;
  } catch (error) {
    if (__DEV__) {
      console.warn('Failed to persist biometrics preference', error);
    }
    return false;
  }
}

export async function promptBiometricUnlock() {
  try {
    return await LocalAuthentication.authenticateAsync({
      promptMessage: 'Unlock HustleLedger',
      fallbackLabel: 'Enter passcode',
      cancelLabel: 'Cancel',
      disableDeviceFallback: false,
      requireConfirmation: false,
    });
  } catch (error) {
    if (__DEV__) {
      console.warn('Biometric prompt failed to present', error);
    }
    return {
      success: false,
      error: 'Biometric authentication unavailable',
    };
  }
}
