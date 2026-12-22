import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    include: [
      'src/WortWeltApp.test.tsx',
      'src/subscriptionDisclosure.test.tsx',
      'src/domain/germanLetters.test.ts',
      'src/domain/premiumAccess.test.ts',
      'src/domain/wortweltMvp.test.ts',
      'src/services/wortweltAudio.test.ts',
      'src/services/subscriptions.test.ts',
      'src/services/parentShare.test.ts',
      'src/pwa.wortwelt.test.ts',
      'src/components/TracePad.test.ts',
      'src/codemagic.wortwelt.test.ts',
      'src/androidReleaseSigning.test.ts',
      'src/config/commerce.test.ts',
      'src/storeMetadata.test.ts',
      'src/organicMetadata.test.ts',
      'src/organicSocialLinks.test.ts',
      'src/organicBuild.test.ts',
      'src/indexNowKey.test.ts',
      'src/shareBehavior.test.ts',
      'scripts/native-build-env.test.mjs'
    ]
  }
});
