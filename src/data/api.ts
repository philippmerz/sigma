/**
 * API interface and mock implementation.
 * Pure async functions that simulate network requests.
 */

import type { Argument, ArgumentId, ArgumentContext } from '@/types';
import { 
  MOCK_ARGUMENTS_BY_ID, 
  MOCK_CHILDREN_BY_PARENT 
} from './mock-arguments';
import { sortByScore } from '@/lib';

/** Simulated network delay */
const delay = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

/** Random delay between min and max ms */
const randomDelay = (min: number, max: number): Promise<void> =>
  delay(min + Math.random() * (max - min));

/**
 * Fetch a single argument by ID.
 */
export const fetchArgument = async (id: ArgumentId): Promise<Argument | null> => {
  await randomDelay(50, 150);
  return MOCK_ARGUMENTS_BY_ID.get(id) ?? null;
};

/**
 * Fetch children (counter-arguments) of a given argument.
 * Returns sorted by score (highest first).
 */
export const fetchChildren = async (parentId: ArgumentId): Promise<readonly Argument[]> => {
  await randomDelay(80, 200);
  const children = MOCK_CHILDREN_BY_PARENT.get(parentId) ?? [];
  return sortByScore(children);
};

/**
 * Fetch siblings of a given argument (including the argument itself).
 * Returns sorted by score (highest first).
 */
export const fetchSiblings = async (argumentId: ArgumentId): Promise<readonly Argument[]> => {
  await randomDelay(80, 200);
  const arg = MOCK_ARGUMENTS_BY_ID.get(argumentId);
  if (!arg) return [];
  
  const siblings = MOCK_CHILDREN_BY_PARENT.get(arg.parentId) ?? [];
  return sortByScore(siblings);
};

/**
 * Fetch complete context for a focus argument.
 * This is the primary data fetch for rendering the reel.
 */
export const fetchArgumentContext = async (focusId: ArgumentId): Promise<ArgumentContext | null> => {
  await randomDelay(100, 250);
  
  const focus = MOCK_ARGUMENTS_BY_ID.get(focusId);
  if (!focus) return null;
  
  // Get parent
  const parent = focus.parentId 
    ? MOCK_ARGUMENTS_BY_ID.get(focus.parentId) ?? null 
    : null;
  
  // Get siblings (including focus)
  const siblings = sortByScore(MOCK_CHILDREN_BY_PARENT.get(focus.parentId) ?? [focus]);
  
  // Get children (counter-arguments)
  const children = sortByScore(MOCK_CHILDREN_BY_PARENT.get(focus.id) ?? []);
  
  return { parent, focus, siblings, children };
};

/**
 * Fetch root arguments (no parent).
 */
export const fetchRootArguments = async (): Promise<readonly Argument[]> => {
  await randomDelay(100, 200);
  return sortByScore(MOCK_CHILDREN_BY_PARENT.get(null) ?? []);
};

/**
 * Get the initial/default argument to show on load.
 */
export const fetchInitialArgument = async (): Promise<Argument | null> => {
  const roots = await fetchRootArguments();
  return roots[0] ?? null;
};

/** API interface type for dependency injection */
export interface ArgumentApi {
  fetchArgument: typeof fetchArgument;
  fetchChildren: typeof fetchChildren;
  fetchSiblings: typeof fetchSiblings;
  fetchArgumentContext: typeof fetchArgumentContext;
  fetchRootArguments: typeof fetchRootArguments;
  fetchInitialArgument: typeof fetchInitialArgument;
}

/** Default API implementation using mock data */
export const mockApi: ArgumentApi = {
  fetchArgument,
  fetchChildren,
  fetchSiblings,
  fetchArgumentContext,
  fetchRootArguments,
  fetchInitialArgument,
};
