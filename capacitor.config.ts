import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cngapp.static',
  appName: 'CNG App',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0071e3',
      splashFullscreen: true
    }
  },
  ios: {
    contentInset: 'always',
    scrollPadding: true
  },
  android: {
    minSdkVersion: 22,
    allowMixedContent: false
  }
};

export default config;