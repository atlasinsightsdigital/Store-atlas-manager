'use server';

import { getAuth, EmailAuthProvider } from 'firebase-admin/auth';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { initializeAdminApp } from '@/firebase/admin-config';

// Initialize Firebase Admin SDK
const adminApp = initializeAdminApp();
const auth = getAuth(adminApp);
const db = getFirestore(adminApp);

interface CreateUserPayload {
    name: string;
    email: string;
    role: 'admin' | 'staff' | 'superadmin';
    password?: string;
}

interface UpdateUserPayload {
    userId: string;
    name?: string;
    role?: 'admin' | 'staff' | 'superadmin';
}

interface UpdatePasswordPayload {
    currentPassword?: string;
    newPassword?: string;
}


export async function createUser(payload: CreateUserPayload) {
  const { email, password, name, role } = payload;
  
  if (!password) {
    throw new Error('Password is required to create a user.');
  }

  try {
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
      emailVerified: true, // Or false, depending on your flow
    });

    // Now create the user profile in Firestore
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
    // Handle specific errors, e.g., email-already-exists
    console.error('Error creating user:', error);
    throw new Error(error.message || 'Failed to create user.');
  }
}

export async function updateUser(payload: UpdateUserPayload) {
  const { userId, ...updateData } = payload;

  try {
    const userRef = db.collection('users').doc(userId);
    await userRef.update(updateData);

    // If name is being updated, update it in Auth as well
    if (updateData.name) {
      await auth.updateUser(userId, { displayName: updateData.name });
    }

    return { success: true };
  } catch (error: any) {
    console.error('Error updating user:', error);
    throw new Error(error.message || 'Failed to update user.');
  }
}

export async function updateUserPassword(payload: UpdatePasswordPayload) {
    const { currentPassword, newPassword } = payload;
    // This is a server-side function, so we need a way to get the user
    // This is not possible in a simple server action without the user's ID token
    // This function needs to be re-architected to be called from the client
    // with an ID token, or this needs to be a client-side only operation.
    // For now, this will fail.
    throw new Error('Password update from server action is not implemented securely. Please implement on client.');
}


export async function disableUser({ userId }: { userId: string }) {
  try {
    // Soft delete in Firestore
    const userRef = db.collection('users').doc(userId);
    await userRef.update({ active: false });

    // Disable in Firebase Auth
    await auth.updateUser(userId, { disabled: true });

    return { success: true };
  } catch (error: any) {
    console.error('Error disabling user:', error);
    throw new Error(error.message || 'Failed to disable user.');
  }
}
