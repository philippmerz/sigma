/**
 * LoadingSpinner - Minimal loading indicator.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  readonly size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export const LoadingSpinner = memo<LoadingSpinnerProps>(({ size = 'md' }) => (
  <motion.div
    className={`${SIZES[size]} border-2 border-neutral-700 border-t-neutral-400 rounded-full`}
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
  />
));

LoadingSpinner.displayName = 'LoadingSpinner';
