"use client";

import { useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Sprout } from 'lucide-react';

export default function AnonymousSignIn() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  if (isUserLoading || !user) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center gap-4">
        <Sprout className="w-16 h-16 text-primary animate-bounce" />
        <p className="text-primary/80">Connecting to Farmverse...</p>
      </div>
    );
  }

  return null;
}
