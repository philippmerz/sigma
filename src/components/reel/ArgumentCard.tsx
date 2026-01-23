/**
 * ArgumentCard - Renders a single argument with status ring.
 * Pure presentational component.
 */

import { memo } from 'react';
import type { Argument, NodeSlot } from '@/types';
import { getStatusColor, getStatusGlow } from '@/lib';
import { VotePill } from '@/components/hud/VotePill';
import { ActionBar } from '@/components/hud/ActionBar';

interface ArgumentCardProps {
  readonly argument: Argument;
  readonly slot: NodeSlot;
}

/** Status ring border styles */
const STATUS_RING_BASE = 'border-2 rounded-2xl';

export const ArgumentCard = memo<ArgumentCardProps>(({ 
  argument, 
  slot 
}) => {
  const isFocus = slot === 'focus';
  const statusColor = getStatusColor(argument.status);
  const statusGlow = getStatusGlow(argument.status);

  return (
    <div
      className={`
        relative w-full max-w-2xl mx-auto
        ${isFocus ? 'pointer-events-auto' : 'pointer-events-none'}
      `}
    >
      {/* Status Ring */}
      <div
        className={`
          ${STATUS_RING_BASE}
          ${statusColor}
          ${isFocus ? statusGlow : ''}
          ${isFocus ? 'shadow-lg' : ''}
          bg-neutral-900
          transition-shadow duration-300
        `}
      >
        {/* Card Content */}
        <div className="p-6 md:p-8">
          {/* Vote Pill - only on focus */}
          {isFocus && (
            <div className="absolute -top-3 right-4">
              <VotePill votes={argument.votes} status={argument.status} />
            </div>
          )}

          {/* Argument Text */}
          <p
            className={`
              text-neutral-100 leading-relaxed
              ${isFocus ? 'text-lg md:text-xl' : 'text-base'}
              ${slot === 'context' ? 'line-clamp-3' : ''}
              ${slot === 'preview' ? 'line-clamp-3' : ''}
            `}
          >
            {argument.content}
          </p>

          {/* Meta info - only on focus */}
          {isFocus && (
            <div className="mt-4 flex items-center justify-between text-sm text-neutral-500">
              <span>
                {argument.siblingCount > 1 && (
                  <span className="text-neutral-400">
                    {argument.siblingIndex + 1} of {argument.siblingCount} responses
                  </span>
                )}
              </span>
              
              {argument.childCount > 0 && (
                <span className="text-neutral-400">
                  {argument.childCount} counter{argument.childCount !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          )}

          {/* Action Bar - only on focus */}
          {isFocus && (
            <ActionBar argument={argument} />
          )}
        </div>
      </div>

      {/* Official Badge */}
      {argument.isOfficial && isFocus && (
        <div className="absolute -top-3 left-4">
          <span className="px-2 py-1 text-xs font-medium bg-amber-500 text-neutral-900 rounded-full">
            Official
          </span>
        </div>
      )}
    </div>
  );
});

ArgumentCard.displayName = 'ArgumentCard';
