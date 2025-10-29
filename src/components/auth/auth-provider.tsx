
"use client";

import { useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // If there is no user and we are not in a loading state,
    // it means the initial auth check is complete and no user was found.
    // In this case, we initiate an anonymous sign-in to get a temporary UID.
    if (!isUserLoading && !user && auth) {
      signInAnonymously(auth).catch((error) => {
        console.error("Anonymous sign-in failed:", error);
      });
    }
  }, [user, isUserLoading, auth]);

  // Render the app content immediately.
  // The useAuthRequired hook and other components will handle showing user-specific UI
  // once the user state is determined.
  return <>{children}</>;
}
