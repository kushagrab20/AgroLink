
"use client";

import { useUser } from '@/firebase';
import { useAuthModal } from '@/context/auth-modal-context';

/**
 * A hook that provides a function to check if a user is authenticated.
 * If the user is anonymous or not logged in, it opens an authentication modal.
 * @returns A function `checkAuth` that returns `true` if authenticated, and `false` otherwise.
 */
export function useAuthRequired() {
  const { user } = useUser();
  const { setIsAuthModalOpen } = useAuthModal();

  const checkAuth = () => {
    if (!user || user.isAnonymous) {
      setIsAuthModalOpen(true);
      return false; // User is not properly authenticated
    }
    return true; // User is authenticated
  };

  return checkAuth;
}
