import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getDataConnect, connectDataConnectEmulator } from 'firebase/data-connect'
import { connectorConfig } from '@dataconnect/generated'

export const useEmulators = import.meta.env.VITE_USE_EMULATORS === 'true'

// Values come from .env.local (Firebase console > Project settings > Your apps).
// The emulators accept any values, so blank ones fall back to a demo- project
// rather than letting getAuth() throw auth/invalid-api-key and blank the page.
const env = (key, emulatorFallback) =>
  import.meta.env[key] || (useEmulators ? emulatorFallback : undefined)

export const app = initializeApp({
  apiKey: env('VITE_FIREBASE_API_KEY', 'demo-api-key'),
  authDomain: env('VITE_FIREBASE_AUTH_DOMAIN', 'localhost'),
  projectId: env('VITE_FIREBASE_PROJECT_ID', 'demo-ai-builds-tracker'),
  appId: env('VITE_FIREBASE_APP_ID', 'demo-app-id'),
})

export const auth = getAuth(app)
export const dataConnect = getDataConnect(app, connectorConfig)

// Ports match the emulators block in ../../firebase.json.
if (useEmulators) {
  connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true })
  connectDataConnectEmulator(dataConnect, 'localhost', 9399)
}
