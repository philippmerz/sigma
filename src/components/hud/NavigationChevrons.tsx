/**
 * NavigationChevrons - Left/Right navigation indicators.
 */

import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChevronState } from '@/hooks';
import { useNavigationStore } from '@/store';

const ChevronLeft = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const NavigationChevrons = memo(() => {
  const chevronState = useChevronState();
  const navigate = useNavigationStore(s => s.navigate);

  return (
    <>
      {/* Left Chevron */}
      <AnimatePresence>
        {chevronState.showLeft && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate('left')}
            className={`
              fixed left-2 md:left-4 top-1/2 -translate-y-1/2 z-30
              p-3 rounded-full
              bg-neutral-900/80 backdrop-blur-sm
              border border-neutral-700
              text-neutral-400 hover:text-neutral-100
              transition-colors duration-200
              ${chevronState.leftIsOfficial ? 'border-amber-500/50 shadow-amber-500/20 shadow-lg' : ''}
            `}
            title="Previous response (←)"
          >
            <ChevronLeft />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Right Chevron */}
      <AnimatePresence>
        {chevronState.showRight && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigate('right')}
            className={`
              fixed right-2 md:right-4 top-1/2 -translate-y-1/2 z-30
              p-3 rounded-full
              bg-neutral-900/80 backdrop-blur-sm
              border border-neutral-700
              text-neutral-400 hover:text-neutral-100
              transition-colors duration-200
              ${chevronState.rightIsOfficial ? 'border-amber-500/50 shadow-amber-500/20 shadow-lg' : ''}
            `}
            title="Next response (→)"
          >
            <ChevronRight />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
});

NavigationChevrons.displayName = 'NavigationChevrons';
