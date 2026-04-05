import admin from 'firebase-admin';

let initialized = false;

export function initFirebase(): void {
  if (initialized) return;
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccount || serviceAccount === '{}') {
    console.warn('⚠️  Firebase service account not configured — push notifications disabled');
    return;
  }
  admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(serviceAccount)),
  });
  initialized = true;
  console.log('✅ Firebase Admin initialized');
}

export { admin };
