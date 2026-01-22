/**
 * ActionBar - Actions available for the focus argument.
 */

import { memo } from 'react';
import type { Argument } from '@/types';
import { useUIStore } from '@/store';

interface ActionBarProps {
  readonly argument: Argument;
}

/** Icon components as pure functions */
const MergeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 3v12" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="6" r="3" />
    <path d="M18 9v3a3 3 0 0 1-3 3H9" />
  </svg>
);

const LinkIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const ReplyIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export const ActionBar = memo<ActionBarProps>(({ argument }) => {
  const openModal = useUIStore(s => s.openModal);
  const showToast = useUIStore(s => s.showToast);

  const handleMerge = () => {
    openModal('merge', { argumentId: argument.id });
  };

  const handleCitation = () => {
    if (argument.citation) {
      window.open(argument.citation.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReply = () => {
    showToast('Reply feature coming soon', 'info');
  };

  return (
    <div className="mt-4 flex items-center justify-end gap-2">
      {/* Merge Button */}
      <button
        onClick={handleMerge}
        className="p-2 rounded-lg text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800 transition-colors"
        title="Propose merge"
      >
        <MergeIcon />
      </button>

      {/* Citation Link */}
      {argument.citation && (
        <button
          onClick={handleCitation}
          className="p-2 rounded-lg text-neutral-500 hover:text-blue-400 hover:bg-neutral-800 transition-colors"
          title={`Source: ${argument.citation.domain}`}
        >
          <LinkIcon />
        </button>
      )}

      {/* Reply Button */}
      <button
        onClick={handleReply}
        className="p-2 rounded-lg text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800 transition-colors"
        title="Add counter-argument"
      >
        <ReplyIcon />
      </button>
    </div>
  );
});

ActionBar.displayName = 'ActionBar';
