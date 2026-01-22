/**
 * VerticalNavHints - Visual hints for up/down navigation.
 */

import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigationStore } from '@/store';
import { canNavigate } from '@/lib';

const ChevronUp = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const ChevronDown = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const VerticalNavHints = memo(() => {
  const context = useNavigationStore(s => s.context);
  const navigate = useNavigationStore(s => s.navigate);

  if (!context) return null;

  const canGoUp = canNavigate(context, 'up');
  const canGoDown = canNavigate(context, 'down');

  return (
    <>
      {/* Up Hint */}
      <AnimatePresence>
        {canGoUp && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate('up')}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-30 p-2 rounded-full bg-neutral-900/50 text-neutral-500 hover:text-neutral-300"
            title="Go to parent (↑)"
          >
            <ChevronUp />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Down Hint */}
      <AnimatePresence>
        {canGoDown && (
          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate('down')}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 p-2 rounded-full bg-neutral-900/50 text-neutral-500 hover:text-neutral-300"
            title="Go to counter-argument (↓)"
          >
            <ChevronDown />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
});

VerticalNavHints.displayName = 'VerticalNavHints';
