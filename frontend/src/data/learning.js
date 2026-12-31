export const INITIAL_LEARNING_RESOURCES = [
  {
    id: 'lr-1',
    title: 'Browser Rendering Pipeline, Reflow & Compositing',
    field: 'Frontend Development',
    subject: 'Browser Fundamentals',
    topic: 'Performance & Reflow',
    type: 'Engineering Guide',
    duration: '25 mins',
    difficulty: 'Hard',
    recommendedReason: 'Missed Performance & Reflow in Frontend Development examination.',
    completed: false,
    progress: 35,
    summary:
      'Understand why animating layout properties like width triggers main-thread reflow, whereas transform and opacity animate cleanly on compositor layers.',
    keyTakeaways: [
      'Avoid interleaved DOM reads and style writes that force synchronous layout thrashing.',
      'Prefer transform and opacity for smooth 60fps transitions.'
    ],
    url: 'https://web.dev/articles/animations-guide'
  },
  {
    id: 'lr-2',
    title: 'SQL Joins, Aggregations & Composite Indexing',
    field: 'Full Stack Development',
    subject: 'SQL and Databases',
    topic: 'Joins & Aggregations',
    type: 'Hands-on Lab',
    duration: '40 mins',
    difficulty: 'Medium',
    recommendedReason: 'Recommended after your Full Stack Development assessment.',
    completed: false,
    progress: 20,
    summary:
      'Master LEFT vs INNER JOIN semantics, HAVING vs WHERE evaluation order, and leftmost-prefix composite indexing in PostgreSQL.',
    keyTakeaways: [
      'LEFT JOIN retains all left rows with NULLs for unmatched right rows.',
      'Put equality columns before range/sort columns in composite B-tree indexes.'
    ],
    url: 'https://use-the-index-luke.com/'
  },
  {
    id: 'lr-3',
    title: 'CORS Preflight, Auth Headers & Optimistic UI Rollbacks',
    field: 'Full Stack Development',
    subject: 'API Integration',
    topic: 'CORS & Auth Headers',
    type: 'Architecture Brief',
    duration: '30 mins',
    difficulty: 'Medium',
    recommendedReason: 'Strengthens Full Stack API Integration performance.',
    completed: false,
    progress: 0,
    summary:
      'Learn when browsers issue OPTIONS preflight requests, how Authorization headers interact with CORS, and how to roll back failed optimistic updates.',
    keyTakeaways: [
      'Custom headers such as Authorization and application/json trigger CORS preflight.',
      'Snapshot previous state before optimistic writes so failures revert cleanly.'
    ],
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS'
  },
  {
    id: 'lr-4',
    title: 'React Effect Cleanup & Derived State Patterns',
    field: 'Frontend Development',
    subject: 'React',
    topic: 'Hooks & Effects',
    type: 'Engineering Note',
    duration: '30 mins',
    difficulty: 'Medium',
    recommendedReason: 'Core React architecture pattern for production web apps.',
    completed: false,
    progress: 65,
    summary:
      'Eliminate redundant state synchronization effects, handle AbortController cancellation cleanly, and compute derived values during render.',
    keyTakeaways: [
      'Compute derived values inline during render instead of duplicating state.',
      'Abort in-flight requests inside useEffect cleanup to prevent stale overwrites.'
    ],
    url: 'https://react.dev/learn/you-might-not-need-an-effect'
  },
  {
    id: 'lr-5',
    title: 'Browser Event Loop & Microtask Queues',
    field: 'Frontend Development',
    subject: 'JavaScript',
    topic: 'Event Loop & Async',
    type: 'Concept Refresher',
    duration: '20 mins',
    difficulty: 'Easy',
    recommendedReason: 'Completed with 100% accuracy in Frontend Development.',
    completed: true,
    progress: 100,
    summary:
      'Clear mental model of call stack, microtask queue, and macrotasks like setTimeout.',
    keyTakeaways: [
      'Microtasks execute immediately after the synchronous stack empties.',
      'Promise.allSettled resolves with status objects even if individual promises reject.'
    ],
    url: 'https://javascript.info/event-loop'
  },
  {
    id: 'lr-6',
    title: 'Idempotent APIs & Cache Stampede Prevention',
    field: 'Backend Development',
    subject: 'REST APIs',
    topic: 'Idempotency',
    type: 'Architecture Brief',
    duration: '35 mins',
    difficulty: 'Hard',
    recommendedReason: 'Key reliability pattern for Backend Development exams.',
    completed: false,
    progress: 0,
    summary:
      'Design safe POST retries with idempotency keys and protect databases from cache thundering-herd spikes.',
    keyTakeaways: [
      'Persist idempotency keys atomically alongside the stored response.',
      'Use request coalescing or jittered TTLs on hot cache keys.'
    ],
    url: 'https://stripe.com/docs/api/idempotent_requests'
  }
];
