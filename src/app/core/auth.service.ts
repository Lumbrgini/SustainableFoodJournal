import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import {
  User,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from './firebase';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user$: Observable<User | null> = new Observable<User | null>((sub) =>
    onAuthStateChanged(
      auth,
      (u) => sub.next(u),
      (e) => sub.error(e),
    ),
  ).pipe(shareReplay(1));

  get currentUser() {
    return auth.currentUser;
  }

  async register(email: string, password: string, name?: string) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(cred.user, { displayName: name });
    await sendEmailVerification(cred.user);
    return cred.user;
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  logout() {
    return signOut(auth);
  }

  resetPassword(email: string) {
    return sendPasswordResetEmail(auth, email);
  }

  errorMessage(e: unknown): string {
    if (!(e instanceof FirebaseError)) return 'Unbekannter Fehler';
    switch (e.code) {
      case 'auth/invalid-credential':
        return 'E-Mail or Password are incorrect';
      case 'auth/email-already-in-use':
        return 'This E-Mail is already in use';
      case 'auth/weak-password':
        return 'Password is too weak (min. 6 characters)';
      case 'auth/invalid-email':
        return 'Invalid E-Mail';
      case 'auth/too-many-requests':
        return 'Too many requests, please try again later';
      default:
        return e.message;
    }
  }
}
