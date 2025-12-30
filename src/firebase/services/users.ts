'use client';

import {
  getAuth,
  updateProfile,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword as firebaseUpdatePassword,
  type Auth,
} from 'firebase/auth';
import { doc, updateDoc, type Firestore } from 'firebase/firestore';

interface UpdateUserPayload {
  firestore: Firestore;
  userId: string;
  name: string;
}

interface UpdatePasswordPayload {
  auth: Auth;
  currentPassword?: string;
  newPassword?: string;
}

// This is now a client-side function
export async function updateUser(payload: UpdateUserPayload) {
  const { firestore, userId, name } = payload;
  const auth = getAuth();
  const currentUser = auth.currentUser;

  if (!currentUser || currentUser.uid !== userId) {
    throw new Error('You are not authorized to perform this action.');
  }

  try {
    // Update Firebase Auth display name
    await updateProfile(currentUser, { displayName: name });

    // Update Firestore user profile
    const userRef = doc(firestore, 'users', userId);
    await updateDoc(userRef, { name });

    return { success: true };
  } catch (error: any) {
    console.error('Error updating user:', error);
    throw new Error(error.message || 'Failed to update user.');
  }
}

// This is now a client-side function
export async function updateUserPassword(payload: UpdatePasswordPayload) {
  const { auth, currentPassword, newPassword } = payload;
  const user = auth.currentUser;

  if (!user || !user.email || !currentPassword || !newPassword) {
    throw new Error('Invalid arguments for updating password.');
  }

  try {
    // Re-authenticate the user to ensure they are the legitimate user
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);

    // If re-authentication is successful, update the password
    await firebaseUpdatePassword(user, newPassword);

    return { success: true };
  } catch (error: any) {
    console.error('Error updating password:', error);
    // Provide more specific feedback for common errors
    if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      throw new Error('The current password you entered is incorrect. Please try again.');
    }
    throw new Error(error.message || 'Failed to update password.');
  }
}

// The following admin functions are kept for superadmin capabilities,
// but the client-side functions above will be used for user self-service.

import { initializeAdminApp } from '@/firebase/admin-config';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore, Timestamp } from 'firebase-admin/firestore';

let adminApp;
try {
  adminApp = initializeAdminApp();
} catch (e) {
  console.warn("Firebase Admin SDK not initialized. Server-side admin features will not work.");
}


interface CreateUserPayload {
    name: string;
    email: string;
    role: 'admin' | 'staff' | 'superadmin';
    password?: string;
}

export async function createUser(payload: CreateUserPayload) {
  if (!adminApp) throw new Error("Admin SDK not available.");
  const auth = getAdminAuth(adminApp);
  const db = getAdminFirestore(adminApp);

  const { email, password, name, role } = payload;
  
  if (!password) {
    throw new Error('Password is required to create a user.');
  }

  try {
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
      emailVerified: true,
    });

    const userProfile = {
      name,
      email,
      role,
      active: true,
      createdAt: Timestamp.now(),
    };
    await db.collection('users').doc(userRecord.uid).set(userProfile);

    return { uid: userRecord.uid, ...userProfile };
  } catch (error: any) {
    console.error('Error creating user:', error);
    throw new Error(error.message || 'Failed to create user.');
  }
}

export async function disableUser({ userId }: { userId: string }) {
  if (!adminApp) throw new Error("Admin SDK not available.");
  const auth = getAdminAuth(adminApp);
  const db = getAdminFirestore(adminApp);
  try {
    const userRef = db.collection('users').doc(userId);
    await userRef.update({ active: false });

    await auth.updateUser(userId, { disabled: true });

    return { success: true };
  } catch (error: any) {
    console.error('Error disabling user:', error);
    throw new Error(error.message || 'Failed to disable user.');
  }
}
