
"use client";

import { useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Sprout } from 'lucide-react';
import AuthDialog from '@/components/auth/auth-dialog';
import { useAuthModal } from '@/context/auth-modal-context';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { setIsAuthModalOpen } = useAuthModal();

  useEffect(() => {
    // If there is no user and we are not in a loading state,
    // it means the initial auth check is complete and no user was found.
    // In this case, we initiate an anonymous sign-in to get a temporary UID.
    if (!isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  useEffect(() => {
    // If loading is complete and the user is anonymous, open the auth modal.
    if (!isUserLoading && user?.isAnonymous) {
      setIsAuthModalOpen(true);
    }
  }, [user, isUserLoading, setIsAuthModalOpen]);


  if (isUserLoading || !user) {
    // Show a loading screen while Firebase is determining the auth state,
    // or while the anonymous user is being created.
    return (
      <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center gap-4">
        <Sprout className="w-16 h-16 text-primary animate-bounce" />
        <p className="text-primary/80">Connecting to Farmverse...</p>
      </div>
    );
  }

  // If the user is anonymous, we keep the AuthDialog open and don't render the main app children
  // until they log in or register.
  if (user.isAnonymous) {
      return (
        <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center">
            {/* The AuthDialog will be open due to the effect above */}
        </div>
      );
  }

  // If the user is a real, authenticated user, show the app.
  return <>{children}</>;
}
