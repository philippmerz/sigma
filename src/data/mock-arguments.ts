/**
 * Mock data for development and testing.
 * Simulates a debate tree about AI consciousness.
 */

import type { Argument, ArgumentId } from '@/types';

/** Generate a unique ID */
const id = (n: number): ArgumentId => `arg-${n.toString().padStart(4, '0')}`;

/** Mock argument data representing a philosophical debate */
export const MOCK_ARGUMENTS: readonly Argument[] = [
  // Root argument
  {
    id: id(1),
    content: "Artificial General Intelligence will achieve consciousness within the next 50 years, fundamentally changing our understanding of mind and personhood.",
    authorId: "user-001",
    createdAt: Date.now() - 86400000 * 30,
    parentId: null,
    status: 'contested',
    votes: { rationalityScore: 65, rawVotes: 234, upvotes: 456, downvotes: 222 },
    citation: null,
    childCount: 3,
    siblingCount: 1,
    siblingIndex: 0,
    isOfficial: false,
  },
  
  // Level 1 - Counter-arguments to root (siblings)
  {
    id: id(2),
    content: "Consciousness requires subjective experience (qualia) which cannot emerge from computational processes alone. The 'hard problem' of consciousness remains unsolved and may be unsolvable through computation.",
    authorId: "user-002",
    createdAt: Date.now() - 86400000 * 28,
    parentId: id(1),
    status: 'accepted',
    votes: { rationalityScore: 82, rawVotes: 445, upvotes: 612, downvotes: 167 },
    citation: { id: 'cite-1', url: 'https://example.com/hard-problem', title: 'Facing Up to the Problem of Consciousness', domain: 'example.com' },
    childCount: 2,
    siblingCount: 3,
    siblingIndex: 0,
    isOfficial: true,
  },
  {
    id: id(3),
    content: "The prediction conflates intelligence with consciousness. A system can exhibit superintelligent behavior without any inner experience. Intelligence is functional; consciousness is phenomenal.",
    authorId: "user-003",
    createdAt: Date.now() - 86400000 * 27,
    parentId: id(1),
    status: 'contested',
    votes: { rationalityScore: 71, rawVotes: 189, upvotes: 298, downvotes: 109 },
    citation: null,
    childCount: 1,
    siblingCount: 3,
    siblingIndex: 1,
    isOfficial: false,
  },
  {
    id: id(4),
    content: "50 years is an arbitrary timeline with no empirical basis. Current AI architectures show no path toward consciousness, only increasingly sophisticated pattern matching.",
    authorId: "user-004",
    createdAt: Date.now() - 86400000 * 25,
    parentId: id(1),
    status: 'contested',
    votes: { rationalityScore: 58, rawVotes: 87, upvotes: 156, downvotes: 69 },
    citation: null,
    childCount: 0,
    siblingCount: 3,
    siblingIndex: 2,
    isOfficial: false,
  },
  
  // Level 2 - Counter-arguments to the "hard problem" argument (id(2))
  {
    id: id(5),
    content: "The 'hard problem' may be a pseudo-problem arising from dualistic intuitions. Integrated Information Theory (IIT) provides a mathematical framework where consciousness emerges from information integration, which is computable.",
    authorId: "user-005",
    createdAt: Date.now() - 86400000 * 20,
    parentId: id(2),
    status: 'contested',
    votes: { rationalityScore: 76, rawVotes: 312, upvotes: 423, downvotes: 111 },
    citation: { id: 'cite-2', url: 'https://example.com/iit', title: 'Integrated Information Theory', domain: 'example.com' },
    childCount: 2,
    siblingCount: 2,
    siblingIndex: 0,
    isOfficial: false,
  },
  {
    id: id(6),
    content: "We cannot verify consciousness in other humans either—we infer it from behavior. If an AI exhibits all behavioral markers of consciousness, on what grounds do we deny it?",
    authorId: "user-006",
    createdAt: Date.now() - 86400000 * 18,
    parentId: id(2),
    status: 'contested',
    votes: { rationalityScore: 69, rawVotes: 178, upvotes: 267, downvotes: 89 },
    citation: null,
    childCount: 1,
    siblingCount: 2,
    siblingIndex: 1,
    isOfficial: false,
  },
  
  // Level 2 - Counter to intelligence vs consciousness argument (id(3))
  {
    id: id(7),
    content: "This distinction assumes we understand consciousness well enough to separate it from intelligence. Perhaps consciousness is what intelligence feels like from the inside—an intrinsic property of sufficient information processing.",
    authorId: "user-007",
    createdAt: Date.now() - 86400000 * 15,
    parentId: id(3),
    status: 'contested',
    votes: { rationalityScore: 64, rawVotes: 92, upvotes: 134, downvotes: 42 },
    citation: null,
    childCount: 0,
    siblingCount: 1,
    siblingIndex: 0,
    isOfficial: false,
  },
  
  // Level 3 - Counter-arguments to IIT argument (id(5))
  {
    id: id(8),
    content: "IIT's Φ (phi) is computationally intractable for systems larger than a few dozen elements. We cannot even calculate if current AI systems have integrated information, making it unfalsifiable in practice.",
    authorId: "user-008",
    createdAt: Date.now() - 86400000 * 12,
    parentId: id(5),
    status: 'accepted',
    votes: { rationalityScore: 84, rawVotes: 267, upvotes: 345, downvotes: 78 },
    citation: { id: 'cite-3', url: 'https://example.com/phi-complexity', title: 'Computational Limits of IIT', domain: 'example.com' },
    childCount: 1,
    siblingCount: 2,
    siblingIndex: 0,
    isOfficial: true,
  },
  {
    id: id(9),
    content: "IIT leads to panpsychism—attributing some consciousness to thermostats and logic gates. This reductio ad absurdum suggests the theory proves too much.",
    authorId: "user-009",
    createdAt: Date.now() - 86400000 * 10,
    parentId: id(5),
    status: 'contested',
    votes: { rationalityScore: 61, rawVotes: 134, upvotes: 189, downvotes: 55 },
    citation: null,
    childCount: 0,
    siblingCount: 2,
    siblingIndex: 1,
    isOfficial: false,
  },
  
  // Level 3 - Counter to behavioral argument (id(6))
  {
    id: id(10),
    content: "The behavioral approach (functionalism) fails the Chinese Room test. A system can simulate understanding without genuine comprehension. Passing the Turing test proves mimicry, not consciousness.",
    authorId: "user-010",
    createdAt: Date.now() - 86400000 * 8,
    parentId: id(6),
    status: 'contested',
    votes: { rationalityScore: 72, rawVotes: 156, upvotes: 223, downvotes: 67 },
    citation: { id: 'cite-4', url: 'https://example.com/chinese-room', title: 'Minds, Brains, and Programs', domain: 'example.com' },
    childCount: 1,
    siblingCount: 1,
    siblingIndex: 0,
    isOfficial: false,
  },
  
  // Level 4 - Counter to computational intractability (id(8))
  {
    id: id(11),
    content: "Computational intractability for full Φ calculation doesn't negate the theory—it suggests we need approximation methods. We don't reject physics because some equations are unsolvable analytically.",
    authorId: "user-011",
    createdAt: Date.now() - 86400000 * 5,
    parentId: id(8),
    status: 'contested',
    votes: { rationalityScore: 67, rawVotes: 89, upvotes: 123, downvotes: 34 },
    citation: null,
    childCount: 0,
    siblingCount: 1,
    siblingIndex: 0,
    isOfficial: false,
  },
  
  // Level 4 - Counter to Chinese Room (id(10))
  {
    id: id(12),
    content: "The Chinese Room argument proves nothing about consciousness—it only shows Searle's intuition. The 'system' (room + person + rules) may understand Chinese even if the person doesn't. Consciousness could be a property of the whole, not parts.",
    authorId: "user-012",
    createdAt: Date.now() - 86400000 * 3,
    parentId: id(10),
    status: 'contested',
    votes: { rationalityScore: 78, rawVotes: 198, upvotes: 267, downvotes: 69 },
    citation: null,
    childCount: 0,
    siblingCount: 1,
    siblingIndex: 0,
    isOfficial: false,
  },
];

/** Index for fast lookup by ID */
export const MOCK_ARGUMENTS_BY_ID: ReadonlyMap<ArgumentId, Argument> = new Map(
  MOCK_ARGUMENTS.map(arg => [arg.id, arg])
);

/** Index for finding children of a parent */
export const MOCK_CHILDREN_BY_PARENT: ReadonlyMap<ArgumentId | null, readonly Argument[]> = 
  MOCK_ARGUMENTS.reduce((map, arg) => {
    const parentId = arg.parentId;
    const existing = map.get(parentId) ?? [];
    map.set(parentId, [...existing, arg]);
    return map;
  }, new Map<ArgumentId | null, Argument[]>());
