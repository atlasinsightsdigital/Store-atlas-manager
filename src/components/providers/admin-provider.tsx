'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { UserProfile } from '@/components/users/users-table';

interface AdminContextType {
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isCheckingAdmin: boolean;
}

const AdminContext = createContext<AdminContextType>({
  isAdmin: false,
  isSuperAdmin: false,
  isCheckingAdmin: true,
});

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  
  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading, error } = useDoc<UserProfile>(userProfileRef);

  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  useEffect(() => {
    const loading = isUserLoading || isProfileLoading;
    setIsCheckingAdmin(loading);
    if (!loading) {
      if (error || !userProfile) {
        setIsAdmin(false);
        setIsSuperAdmin(false);
        return;
      }
      
      const isSuper = userProfile.role === 'superadmin' && userProfile.active === true;
      const isAdminUser = (userProfile.role === 'admin' && userProfile.active === true) || isSuper;
      
      setIsAdmin(isAdminUser);
      setIsSuperAdmin(isSuper);
    }
  }, [isUserLoading, isProfileLoading, userProfile, error]);

  return (
    <AdminContext.Provider value={{ isAdmin, isSuperAdmin, isCheckingAdmin }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
