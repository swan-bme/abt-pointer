import { useEffect, useState } from 'react'
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { upsertUser } from '@dataconnect/generated'
import { auth, dataConnect, useEmulators } from '../lib/firebase.js'
import logo from '../assets/bme-logo.png'

// Every SQL Connect operation requires a verified @bmestrategies.com account.
const isStaff = (user) => user.emailVerified && user.email?.endsWith('@bmestrategies.com')

// Against the emulators, skip the sign-in screen and sign in as this test user.
// The Auth emulator accepts unsigned JSON in place of a Google ID token.
const EMULATOR_USER = GoogleAuthProvider.credential(
  JSON.stringify({
    sub: 'local-tester',
    email: 'tester@bmestrategies.com',
    email_verified: true,
    name: 'Local Tester',
  }),
)

// Renders children only once a staff member is signed in and has a User row,
// which CreateProject, CreateReport, etc. reference through auth.uid.
export function SignInGate({ children }) {
  // undefined = still checking, null = signed out.
  const [user, setUser] = useState(undefined)
  const [error, setError] = useState('')

  useEffect(
    () =>
      onAuthStateChanged(auth, async (next) => {
        if (next && !isStaff(next)) {
          setError(`${next.email} isn't a verified BME Strategies account.`)
          await signOut(auth)
          return
        }
        if (!next && useEmulators) {
          signInWithCredential(auth, EMULATOR_USER).catch((e) =>
            setError(`Couldn't sign in to the Auth emulator. Is it running? ${e.message}`),
          )
          return
        }
        if (next) {
          try {
            await upsertUser(dataConnect, { displayName: next.displayName })
          } catch (e) {
            setError(`Signed in, but the database rejected your profile: ${e.message}`)
            return
          }
        }
        setUser(next)
      }),
    [],
  )

  async function signIn() {
    setError('')
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ hd: 'bmestrategies.com' })
    try {
      await signInWithPopup(auth, provider)
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user') setError(e.message)
    }
  }

  if (user) return children(user)

  return (
    <div className="signin">
      <div className="card signin-card">
        <img src={logo} className="brand-logo" alt="BME Strategies" />
        <h1 className="page-title">AI Builds Tracker</h1>
        {(user === undefined && !error) || useEmulators ? (
          <p className="muted">{error ? 'Local test sign-in failed.' : 'Loading…'}</p>
        ) : (
          <>
            <p className="muted">Sign in with your BME Strategies Google account.</p>
            <button type="button" className="btn-primary" onClick={signIn}>
              Sign in with Google
            </button>
          </>
        )}
        {error && <p className="form-error">{error}</p>}
      </div>
    </div>
  )
}
