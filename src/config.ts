// src/config.ts
import {
  API_BASE_URL,
  APP_ENV,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_UPLOAD_PRESET,
} from '@env';

export const config = {
  api: {
    baseURL: API_BASE_URL || 'https://vita-check.com',
    timeout: 10000,
  },
  app: {
    env: APP_ENV || 'development',
    isDev: APP_ENV === 'development',
    isStaging: APP_ENV === 'staging',
    isProd: APP_ENV === 'production',
  },
  cloudinary: {
    cloudName: CLOUDINARY_CLOUD_NAME || '',
    uploadPreset: CLOUDINARY_UPLOAD_PRESET || '',
    apiUrl: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME || ''}`,
  },

  features: {
    enableLogging: APP_ENV !== 'production',
    enableDebugMenu: APP_ENV === 'development',
    enableCloudinary: !!(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET),
  },
};

// 개발 환경에서만 로그 출력
if (__DEV__) {
  console.log('🔧 App Configuration:');
  console.log('Environment:', config.app.env);
  console.log('API URL:', config.api.baseURL);
  console.log('Cloudinary enabled:', config.features.enableCloudinary);
}

export default config;
