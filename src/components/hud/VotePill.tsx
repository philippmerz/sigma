/**
 * VotePill - Displays vote count with expandable breakdown.
 */

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { VoteBreakdown, ConsensusStatus } from '@/types';
import { formatVoteCount } from '@/lib';

interface VotePillProps {
  readonly votes: VoteBreakdown;
  readonly status?: ConsensusStatus;
}

export const VotePill = memo<VotePillProps>(({ votes }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const netScore = votes.upvotes - votes.downvotes;
  const isPositive = netScore >= 0;

  return (
    <div className="relative">
      {/* Main Pill */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-full
          text-sm font-medium
          transition-colors duration-200
          ${isPositive 
            ? 'bg-neutral-800 text-neutral-100 hover:bg-neutral-700' 
            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
          }
        `}
      >
        <span className={isPositive ? 'text-emerald-400' : 'text-red-400'}>
          {isPositive ? '+' : ''}{formatVoteCount(netScore)}
        </span>
      </button>

      {/* Expanded Breakdown */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 p-3 rounded-lg bg-neutral-800 border border-neutral-700 shadow-xl z-30 min-w-[160px]"
          >
            <div className="space-y-2 text-sm">
              {/* Rationality Score */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-400">Rationality</span>
                <span className={`font-medium ${
                  votes.rationalityScore >= 70 ? 'text-emerald-400' :
                  votes.rationalityScore >= 40 ? 'text-amber-400' :
                  'text-red-400'
                }`}>
                  {votes.rationalityScore}%
                </span>
              </div>
              
              {/* Rationality Bar */}
              <div className="h-1.5 bg-neutral-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${votes.rationalityScore}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    votes.rationalityScore >= 70 ? 'bg-emerald-400' :
                    votes.rationalityScore >= 40 ? 'bg-amber-400' :
                    'bg-red-400'
                  }`}
                />
              </div>

              <div className="border-t border-neutral-700 my-2" />

              {/* Vote counts */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-400">Upvotes</span>
                <span className="text-emerald-400 font-medium">
                  {formatVoteCount(votes.upvotes)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neutral-400">Downvotes</span>
                <span className="text-red-400 font-medium">
                  {formatVoteCount(votes.downvotes)}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

VotePill.displayName = 'VotePill';
