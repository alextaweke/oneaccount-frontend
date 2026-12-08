import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'et.oneaccount.app',
  appName: 'OneAccount',
  webDir: 'dist',
  server: { androidScheme: 'https' }
};
export default config;
