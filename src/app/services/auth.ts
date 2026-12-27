import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);
  private firestore = inject(Firestore);

  async login(email: string, password: string) {

    const credential = await signInWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    const userDoc = await getDoc(
      doc(this.firestore, 'users', credential.user.uid)
    );

    if (!userDoc.exists()) {
      await signOut(this.auth);
      throw new Error('User profile not found');
    }

    const userData = userDoc.data();
    const role = userData['role'];
    const status = userData['status'];

    if (status !== 'Active') {
      await signOut(this.auth);
      throw new Error('Your account is inactive. Contact admin.');
    }

    if (role !== 'admin' && role !== 'user') {
      await signOut(this.auth);
      throw new Error('Invalid user role');
    }

    return role;
  }
}

