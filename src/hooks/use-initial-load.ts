/**
 * Hook to load initial argument on mount.
 */

import { useEffect } from 'react';
import { useNavigationStore } from '@/store';
import { fetchInitialArgument } from '@/data';

export const useInitialLoad = () => {
  const loadContext = useNavigationStore(s => s.loadContext);
  const context = useNavigationStore(s => s.context);
  const isLoading = useNavigationStore(s => s.isLoading);

  useEffect(() => {
    if (context || isLoading) return;

    const load = async () => {
      const initial = await fetchInitialArgument();
      if (initial) {
        loadContext(initial.id);
      }
    };

    load();
  }, [context, isLoading, loadContext]);
};
