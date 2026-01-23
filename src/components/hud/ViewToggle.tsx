/**
 * ViewToggle - Button to switch between Reel and Graph views.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { useUIStore } from '@/store';

/** Reel view icon */
const ReelIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
  </svg>
);

/** Graph view icon */
const GraphIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="5" r="2" />
    <circle cx="6" cy="12" r="2" />
    <circle cx="18" cy="12" r="2" />
    <circle cx="8" cy="19" r="2" />
    <circle cx="16" cy="19" r="2" />
    <line x1="12" y1="7" x2="6" y2="10" />
    <line x1="12" y1="7" x2="18" y2="10" />
    <line x1="6" y1="14" x2="8" y2="17" />
    <line x1="18" y1="14" x2="16" y2="17" />
  </svg>
);

export const ViewToggle = memo(() => {
  const activeView = useUIStore(s => s.activeView);
  const toggleView = useUIStore(s => s.toggleView);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={toggleView}
      className={`
        fixed top-4 left-4 z-30
        flex items-center gap-2 px-3 py-2 rounded-lg
        bg-neutral-900/90 backdrop-blur-sm
        border border-neutral-700
        text-neutral-300 hover:text-white
        transition-colors duration-200
        shadow-lg
      `}
      title={activeView === 'reel' ? 'Switch to Graph View (G)' : 'Switch to Reel View (G)'}
    >
      {activeView === 'reel' ? <GraphIcon /> : <ReelIcon />}
      <span className="text-sm font-medium">
        {activeView === 'reel' ? 'Graph' : 'Reel'}
      </span>
    </motion.button>
  );
});

ViewToggle.displayName = 'ViewToggle';
