// src/types/env.d.ts
declare module '@env' {
  // API 설정
  export const API_BASE_URL: string;
  export const APP_ENV: string;

  // Cloudinary 설정
  export const CLOUDINARY_CLOUD_NAME: string;
  export const CLOUDINARY_UPLOAD_PRESET: string;

  // Firebase 설정
  export const FIREBASE_API_KEY: string;
  export const FIREBASE_AUTH_DOMAIN: string;
  export const FIREBASE_PROJECT_ID: string;
  export const FIREBASE_STORAGE_BUCKET: string;
  export const FIREBASE_MESSAGING_SENDER_ID: string;
  export const FIREBASE_APP_ID: string;
  export const FIREBASE_VAPID_KEY: string;
}
