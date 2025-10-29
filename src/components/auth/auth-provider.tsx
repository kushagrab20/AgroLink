
"use client";

import { useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { Sprout } from 'lucide-react';
import { useAuthModal } from '@/context/auth-modal-context';
import { signInAnonymously } from 'firebase/auth';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { isAuthModalOpen, setIsAuthModalOpen } = useAuthModal();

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

  // If loading, show a splash screen.
  if (isUserLoading) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center gap-4">
        <Sprout className="w-16 h-16 text-primary animate-bounce" />
        <p className="text-primary/80">Connecting to Farmverse...</p>
      </div>
    );
  }

  // Once loading is complete, always render the app content.
  // The useAuthRequired hook will handle showing the login modal for protected actions.
  return <>{children}</>;
}
