/**
 * LoadingScreen - Full screen loading state.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { LoadingSpinner } from './LoadingSpinner';

export const LoadingScreen = memo(() => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="h-screen w-screen flex items-center justify-center bg-neutral-950"
  >
    <div className="flex flex-col items-center gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-neutral-500">Loading argument tree...</p>
    </div>
  </motion.div>
));

LoadingScreen.displayName = 'LoadingScreen';
