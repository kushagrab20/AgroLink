
"use client";

import { useUser } from '@/firebase';
import { useAuthModal } from '@/context/auth-modal-context';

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
