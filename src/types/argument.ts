/**
 * Core domain types for the argument tree structure.
 * These are pure data types with no behavior attached.
 */

/** Unique identifier for an argument node */
export type ArgumentId = string;

/** Consensus status of an argument */
export type ConsensusStatus = 
  | 'accepted'    // Gold/Green - Community accepted / Official answer
  | 'contested'   // Gray - Under debate
  | 'flagged';    // Red - Fallacy/Spam

/** Vote breakdown for an argument */
export interface VoteBreakdown {
  readonly rationalityScore: number;  // -100 to 100
  readonly rawVotes: number;          // Net vote count
  readonly upvotes: number;
  readonly downvotes: number;
}

/** External citation attached to an argument */
export interface Citation {
  readonly id: string;
  readonly url: string;
  readonly title: string;
  readonly domain: string;
}

/** A single argument node in the logic tree */
export interface Argument {
  readonly id: ArgumentId;
  readonly content: string;
  readonly authorId: string;
  readonly createdAt: number;           // Unix timestamp
  readonly parentId: ArgumentId | null; // null for root arguments
  readonly status: ConsensusStatus;
  readonly votes: VoteBreakdown;
  readonly citation: Citation | null;
  readonly childCount: number;          // Number of direct counter-arguments
  readonly siblingCount: number;        // Number of sibling arguments
  readonly siblingIndex: number;        // Position among siblings (0-indexed)
  readonly isOfficial: boolean;         // Is this the "accepted" answer?
}

/** Minimal argument reference for navigation */
export interface ArgumentRef {
  readonly id: ArgumentId;
  readonly parentId: ArgumentId | null;
}

/** Arguments loaded for the current view */
export interface ArgumentContext {
  readonly parent: Argument | null;
  readonly focus: Argument;
  readonly siblings: readonly Argument[];  // All siblings including focus
  readonly children: readonly Argument[];  // Counter-arguments to focus
}
