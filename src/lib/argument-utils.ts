/**
 * Pure utility functions for argument tree operations.
 * No side effects, no mutations, fully testable.
 */

import type { 
  Argument, 
  ArgumentId, 
  ArgumentContext,
  ConsensusStatus,
  VoteBreakdown 
} from '@/types';

/** Calculate net score from vote breakdown */
export const calculateNetScore = (votes: VoteBreakdown): number =>
  votes.upvotes - votes.downvotes;

/** Calculate weighted score (rationality + raw) */
export const calculateWeightedScore = (votes: VoteBreakdown): number =>
  votes.rationalityScore * 0.7 + (votes.rawVotes / 10) * 0.3;

/** Sort arguments by weighted score (highest first) */
export const sortByScore = (args: readonly Argument[]): Argument[] =>
  [...args].sort((a, b) => 
    calculateWeightedScore(b.votes) - calculateWeightedScore(a.votes)
  );

/** Find argument by ID in a collection */
export const findById = (
  args: readonly Argument[], 
  id: ArgumentId
): Argument | undefined =>
  args.find(arg => arg.id === id);

/** Get sibling at relative offset from current */
export const getSiblingAtOffset = (
  siblings: readonly Argument[],
  currentId: ArgumentId,
  offset: number
): Argument | null => {
  const currentIndex = siblings.findIndex(s => s.id === currentId);
  if (currentIndex === -1) return null;
  
  const newIndex = currentIndex + offset;
  if (newIndex < 0 || newIndex >= siblings.length) return null;
  
  return siblings[newIndex] ?? null;
};

/** Get the highest-ranked child (for preview) */
export const getTopChild = (children: readonly Argument[]): Argument | null =>
  children.length > 0 ? sortByScore(children)[0] ?? null : null;

/** Determine if navigation in a direction is possible */
export const canNavigate = (
  context: ArgumentContext,
  direction: 'up' | 'down' | 'left' | 'right'
): boolean => {
  switch (direction) {
    case 'up':
      return context.parent !== null;
    case 'down':
      return context.children.length > 0;
    case 'left':
      return context.focus.siblingIndex > 0;
    case 'right':
      return context.focus.siblingIndex < context.siblings.length - 1;
  }
};

/** Get status color class */
export const getStatusColor = (status: ConsensusStatus): string => {
  const colors: Record<ConsensusStatus, string> = {
    accepted: 'border-amber-400',
    contested: 'border-neutral-500',
    flagged: 'border-red-500',
  };
  return colors[status];
};

/** Get status glow class */
export const getStatusGlow = (status: ConsensusStatus): string => {
  const glows: Record<ConsensusStatus, string> = {
    accepted: 'shadow-amber-400/20',
    contested: 'shadow-neutral-500/10',
    flagged: 'shadow-red-500/20',
  };
  return glows[status];
};

/** Format vote count for display */
export const formatVoteCount = (count: number): string => {
  if (Math.abs(count) >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (Math.abs(count) >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

/** Format timestamp to relative time */
export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  
  return new Date(timestamp).toLocaleDateString();
};

/** Truncate text with ellipsis */
export const truncateText = (text: string, maxLength: number): string =>
  text.length <= maxLength ? text : `${text.slice(0, maxLength - 1)}…`;
