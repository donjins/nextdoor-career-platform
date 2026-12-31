export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

export const INITIAL_TECHNICAL_FIELDS = [
  {
    id: 'field-frontend',
    name: 'Frontend Development',
    tagline: 'Interfaces, browser mechanics & modern React architecture',
    description:
      'Evaluates practical command of semantic HTML, CSS layout systems, JavaScript runtime behavior, React rendering, and browser fundamentals.',
    accent: 'yellow',
    iconKey: 'frontend',
    active: true,
    subjects: [
      {
        id: 'subj-fe-html',
        name: 'HTML',
        topics: ['Semantic Elements', 'Forms & Validation', 'Accessibility & ARIA']
      },
      {
        id: 'subj-fe-css',
        name: 'CSS',
        topics: ['Flexbox & Grid', 'Responsive Layout', 'Positioning & Stacking']
      },
      {
        id: 'subj-fe-js',
        name: 'JavaScript',
        topics: ['Event Loop & Async', 'Closures & Scope', 'Array & Object Patterns']
      },
      {
        id: 'subj-fe-react',
        name: 'React',
        topics: ['Rendering & Keys', 'Hooks & Effects', 'State Architecture']
      },
      {
        id: 'subj-fe-browser',
        name: 'Browser Fundamentals',
        topics: ['DOM & Events', 'Storage & Caching', 'Performance & Reflow']
      }
    ]
  },
  {
    id: 'field-backend',
    name: 'Backend Development',
    tagline: 'APIs, data integrity, authentication & server reliability',
    description:
      'Measures server-side architecture across Node.js, Express.js, REST contracts, authentication flows, relational databases, and caching.',
    accent: 'orange',
    iconKey: 'backend',
    active: true,
    subjects: [
      {
        id: 'subj-be-node',
        name: 'Node.js',
        topics: ['Event Loop & Streams', 'Async I/O', 'Modules & Process']
      },
      {
        id: 'subj-be-express',
        name: 'Express.js',
        topics: ['Middleware Pipeline', 'Routing & Error Handling', 'Request Validation']
      },
      {
        id: 'subj-be-rest',
        name: 'REST APIs',
        topics: ['Status Codes & Contracts', 'Pagination & Filtering', 'Idempotency']
      },
      {
        id: 'subj-be-auth',
        name: 'Authentication',
        topics: ['JWT & Sessions', 'Password Hashing', 'RBAC & Authorization']
      },
      {
        id: 'subj-be-db',
        name: 'Databases',
        topics: ['Indexing & Query Plans', 'Transactions & ACID', 'Schema Normalization']
      },
      {
        id: 'subj-be-server',
        name: 'Server Fundamentals',
        topics: ['Caching & Rate Limiting', 'Logging & Health Checks', 'HTTP & TLS']
      }
    ]
  },
  {
    id: 'field-fullstack',
    name: 'Full Stack Development',
    tagline: 'End-to-end web delivery from UI state to SQL persistence',
    description:
      'Tests cohesive engineering judgment connecting HTML/CSS, JavaScript, React, Node.js, Express.js, SQL databases, and API integration.',
    accent: 'sage',
    iconKey: 'fullstack',
    active: true,
    subjects: [
      {
        id: 'subj-fs-htmlcss',
        name: 'HTML and CSS',
        topics: ['Semantic Layout', 'Responsive Grid']
      },
      {
        id: 'subj-fs-js',
        name: 'JavaScript',
        topics: ['Promises & Fetch', 'State & Immutability']
      },
      {
        id: 'subj-fs-react',
        name: 'React',
        topics: ['Component Composition', 'Client Routing']
      },
      {
        id: 'subj-fs-node',
        name: 'Node.js',
        topics: ['Async Services', 'Environment Config']
      },
      {
        id: 'subj-fs-express',
        name: 'Express.js',
        topics: ['API Controllers', 'Validation Middleware']
      },
      {
        id: 'subj-fs-sql',
        name: 'SQL and Databases',
        topics: ['Joins & Aggregations', 'Foreign Keys & Indexes']
      },
      {
        id: 'subj-fs-api',
        name: 'API Integration',
        topics: ['CORS & Auth Headers', 'Optimistic UI & Retries']
      }
    ]
  },
  {
    id: 'field-cloud',
    name: 'Cloud Computing',
    tagline: 'Multi-cloud infrastructure, networking & security posture',
    description:
      'Assesses architectural clarity across cloud fundamentals, AWS, Microsoft Azure, Google Cloud, virtual networking, IAM security, and compute/storage.',
    accent: 'pink',
    iconKey: 'cloud',
    active: true,
    subjects: [
      {
        id: 'subj-cl-fund',
        name: 'Cloud Fundamentals',
        topics: ['IaaS/PaaS/SaaS', 'High Availability', 'Shared Responsibility']
      },
      {
        id: 'subj-cl-aws',
        name: 'AWS',
        topics: ['EC2 & Lambda', 'S3 & IAM', 'VPC Subnets']
      },
      {
        id: 'subj-cl-azure',
        name: 'Microsoft Azure',
        topics: ['App Service & Functions', 'Azure AD & RBAC', 'Blob Storage']
      },
      {
        id: 'subj-cl-gcp',
        name: 'Google Cloud',
        topics: ['Cloud Run & GKE', 'Cloud IAM', 'Cloud Storage']
      },
      {
        id: 'subj-cl-net',
        name: 'Networking',
        topics: ['DNS & Load Balancing', 'Subnets & CIDRs', 'Firewalls & NAT']
      },
      {
        id: 'subj-cl-sec',
        name: 'Cloud Security',
        topics: ['Least Privilege IAM', 'Secrets & KMS', 'Encryption in Transit']
      },
      {
        id: 'subj-cl-stor',
        name: 'Storage and Compute',
        topics: ['Object vs Block Storage', 'Autoscaling & Regions']
      }
    ]
  },
  {
    id: 'field-java',
    name: 'Java Development',
    tagline: 'JVM internals, OOP design, collections & concurrency',
    description:
      'Evaluates production Java mastery across Core Java, object-oriented principles, Collections, exception handling, JDBC, and multithreading.',
    accent: 'coral',
    iconKey: 'java',
    active: true,
    subjects: [
      {
        id: 'subj-jv-core',
        name: 'Core Java',
        topics: ['JVM & Memory Model', 'Strings & Immutability', 'Generics']
      },
      {
        id: 'subj-jv-oop',
        name: 'OOP',
        topics: ['Inheritance & Polymorphism', 'Interfaces & Abstract Classes', 'SOLID Principles']
      },
      {
        id: 'subj-jv-col',
        name: 'Collections',
        topics: ['List/Set/Map Internals', 'HashCode & Equals', 'Streams API']
      },
      {
        id: 'subj-jv-exc',
        name: 'Exception Handling',
        topics: ['Checked vs Unchecked', 'Try-with-resources']
      },
      {
        id: 'subj-jv-jdbc',
        name: 'JDBC',
        topics: ['PreparedStatement', 'Connection Pooling', 'Transaction Management']
      },
      {
        id: 'subj-jv-mt',
        name: 'Multithreading',
        topics: ['Thread Lifecycle', 'Synchronization & Locks', 'ExecutorService']
      }
    ]
  },
  {
    id: 'field-python',
    name: 'Python Development',
    tagline: 'Idiomatic Python, data structures, OOP & database layers',
    description:
      'Covers Python fundamentals, object-oriented design, built-in data structures, exception handling, modular packaging, and database connectivity.',
    accent: 'sage',
    iconKey: 'python',
    active: true,
    subjects: [
      {
        id: 'subj-py-fund',
        name: 'Python Fundamentals',
        topics: ['Comprehensions & Generators', 'Decorators & Context Managers', 'Scope & Typing']
      },
      {
        id: 'subj-py-oop',
        name: 'OOP',
        topics: ['Classes & Dunder Methods', 'Inheritance & Mixins', 'Dataclasses']
      },
      {
        id: 'subj-py-ds',
        name: 'Data Structures',
        topics: ['Lists, Dicts & Sets Complexity', 'Tuples & Collections']
      },
      {
        id: 'subj-py-exc',
        name: 'Exception Handling',
        topics: ['Try/Except/Finally', 'Custom Exceptions']
      },
      {
        id: 'subj-py-mod',
        name: 'Modules',
        topics: ['Packages & Virtualenvs', 'Standard Library']
      },
      {
        id: 'subj-py-db',
        name: 'Database Connectivity',
        topics: ['Parameterized Queries', 'Connection Contexts', 'ORM Session Patterns']
      }
    ]
  },
  {
    id: 'field-devops',
    name: 'DevOps',
    tagline: 'Automation, containers, CI/CD & resilient deployments',
    description:
      'Tests operational readiness across Linux administration, Git workflows, CI/CD pipelines, Docker, container isolation, and cloud deployment.',
    accent: 'yellow',
    iconKey: 'devops',
    active: true,
    subjects: [
      {
        id: 'subj-do-linux',
        name: 'Linux',
        topics: ['Permissions & Processes', 'Shell & Networking Tools', 'Logs & Systemd']
      },
      {
        id: 'subj-do-git',
        name: 'Git',
        topics: ['Branching & Rebasing', 'Conflict Resolution', 'History Inspection']
      },
      {
        id: 'subj-do-cicd',
        name: 'CI/CD',
        topics: ['Pipeline Stages', 'Artifact Versioning', 'Rollback Strategies']
      },
      {
        id: 'subj-do-docker',
        name: 'Docker',
        topics: ['Dockerfile Layers', 'Multi-stage Builds', 'Volumes & Networks']
      },
      {
        id: 'subj-do-cont',
        name: 'Container Fundamentals',
        topics: ['Namespaces & Cgroups', 'Image Security', 'Health Probes']
      },
      {
        id: 'subj-do-deploy',
        name: 'Cloud Deployment',
        topics: ['Zero-Downtime Blue/Green', 'Reverse Proxies', 'Secrets Injection']
      }
    ]
  }
];

export const INITIAL_QUESTIONS = [
  // ================= FRONTEND DEVELOPMENT =================
  {
    id: 'q-fe-1',
    fieldId: 'field-frontend',
    subject: 'HTML',
    topic: 'Accessibility & ARIA',
    difficulty: 'Easy',
    stem: 'For an icon-only button without visible text, what is the cleanest way to make it accessible to screen readers?',
    options: [
      'Add a title attribute only',
      'Provide a descriptive aria-label or visually hidden text inside a native <button>',
      'Wrap an SVG inside a clickable <div>',
      'Increase the SVG stroke-width'
    ],
    correctIndex: 1,
    explanation:
      'A native <button> with aria-label or .sr-only text gives screen readers an explicit accessible name and built-in keyboard activation.'
  },
  {
    id: 'q-fe-2',
    fieldId: 'field-frontend',
    subject: 'CSS',
    topic: 'Positioning & Stacking',
    difficulty: 'Easy',
    stem: 'Which CSS positioning keeps an element in normal flow until scrolling reaches a threshold, then pins it within its container?',
    options: [
      'position: fixed; top: 0;',
      'position: sticky; top: 0;',
      'position: relative; z-index: 10;',
      'display: inline-grid;'
    ],
    correctIndex: 1,
    explanation:
      'position: sticky with an inset like top: 0 behaves like relative flow until the scroll offset crosses the threshold.'
  },
  {
    id: 'q-fe-3',
    fieldId: 'field-frontend',
    subject: 'JavaScript',
    topic: 'Array & Object Patterns',
    difficulty: 'Easy',
    stem: 'Which Array method creates a shallow copy of a portion of an array without mutating the original array?',
    options: ['splice()', 'slice()', 'sort()', 'reverse()'],
    correctIndex: 1,
    explanation:
      'slice() returns a new shallow-copied array while splice(), sort(), and reverse() mutate the original array in place.'
  },
  {
    id: 'q-fe-4',
    fieldId: 'field-frontend',
    subject: 'JavaScript',
    topic: 'Event Loop & Async',
    difficulty: 'Medium',
    stem: 'In a browser event loop, in what order do synchronous logs, Promise.then callbacks, and setTimeout(fn, 0) callbacks execute?',
    options: [
      'Synchronous -> setTimeout -> Promise.then',
      'Synchronous -> Promise.then -> setTimeout',
      'Promise.then -> Synchronous -> setTimeout',
      'Order varies randomly between renders'
    ],
    correctIndex: 1,
    explanation:
      'Microtasks (Promise.then) drain completely right after the synchronous call stack clears, before the next macrotask such as setTimeout.'
  },
  {
    id: 'q-fe-5',
    fieldId: 'field-frontend',
    subject: 'React',
    topic: 'Rendering & Keys',
    difficulty: 'Medium',
    stem: 'Why should you avoid using array indices as React list keys when items can be reordered or deleted?',
    options: [
      'Indices are invalid JavaScript values in JSX',
      'React can pair existing component state and DOM nodes with the wrong item identity',
      'It disables CSS Flexbox wrapping',
      'React throws a fatal runtime exception whenever index keys are used'
    ],
    correctIndex: 1,
    explanation:
      'Stable keys tie component identity across renders; shifting array indices causes state to stick to the wrong item.'
  },
  {
    id: 'q-fe-6',
    fieldId: 'field-frontend',
    subject: 'React',
    topic: 'State Architecture',
    difficulty: 'Medium',
    stem: 'When is computing a derived value directly during render better than synchronizing it with useEffect + setState?',
    options: [
      'Whenever the value can be computed directly from current props or state',
      'Only when calling an external REST API',
      'Never — useEffect is always required for derived values',
      'Only inside class components'
    ],
    correctIndex: 0,
    explanation:
      'Deriving during render avoids extra render passes, intermediate stale frames, and unnecessary effect synchronization.'
  },
  {
    id: 'q-fe-7',
    fieldId: 'field-frontend',
    subject: 'React',
    topic: 'Hooks & Effects',
    difficulty: 'Hard',
    stem: 'What is the primary architectural reason to return an AbortController cleanup function from a data-fetching useEffect?',
    options: [
      'To force the parent route to reload',
      'To cancel stale in-flight requests so older responses cannot overwrite newer state',
      'To cache JSON automatically in sessionStorage',
      'To skip React StrictMode warnings in production'
    ],
    correctIndex: 1,
    explanation:
      'Aborting stale requests prevents race conditions when parameters change faster than the network responds.'
  },
  {
    id: 'q-fe-8',
    fieldId: 'field-frontend',
    subject: 'Browser Fundamentals',
    topic: 'Performance & Reflow',
    difficulty: 'Hard',
    stem: 'Which CSS animation pattern avoids triggering main-thread layout recalculations (reflow) on every frame?',
    options: [
      'Animating width and margin-left continuously',
      'Animating transform and opacity on a composited layer',
      'Reading offsetHeight inside a requestAnimationFrame write loop',
      'Toggling display: none and block on scroll'
    ],
    correctIndex: 1,
    explanation:
      'transform and opacity can be handled by the compositor without re-running layout or paint across the document.'
  },

  // ================= BACKEND DEVELOPMENT =================
  {
    id: 'q-be-1',
    fieldId: 'field-backend',
    subject: 'REST APIs',
    topic: 'Status Codes & Contracts',
    difficulty: 'Easy',
    stem: 'Which HTTP status code is most appropriate when a POST request successfully creates a new resource?',
    options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
    correctIndex: 1,
    explanation:
      '201 Created specifically indicates that the request succeeded and led to the creation of one or more new resources.'
  },
  {
    id: 'q-be-2',
    fieldId: 'field-backend',
    subject: 'Databases',
    topic: 'Schema Normalization',
    difficulty: 'Easy',
    stem: 'Which SQL clause filters aggregated groups created by GROUP BY?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    correctIndex: 1,
    explanation:
      'WHERE filters rows before grouping, whereas HAVING filters groups after aggregate functions are evaluated.'
  },
  {
    id: 'q-be-3',
    fieldId: 'field-backend',
    subject: 'Authentication',
    topic: 'Password Hashing',
    difficulty: 'Easy',
    stem: 'Why should user passwords be stored using a slow salted adaptive hash (such as Argon2 or bcrypt) instead of SHA-256?',
    options: [
      'SHA-256 is too fast, making offline brute-force attacks far cheaper if a database leaks',
      'Argon2 allows passwords to be decrypted back to plain text',
      'SHA-256 cannot hash strings longer than 16 characters',
      'bcrypt automatically validates JWT signatures'
    ],
    correctIndex: 0,
    explanation:
      'General-purpose digests like SHA-256 are designed for speed, whereas salted memory-hard password hashes resist GPU cracking.'
  },
  {
    id: 'q-be-4',
    fieldId: 'field-backend',
    subject: 'Express.js',
    topic: 'Middleware Pipeline',
    difficulty: 'Medium',
    stem: 'In Express.js, what distinguishes an error-handling middleware signature from standard route middleware?',
    options: [
      'It is registered with app.error()',
      'It accepts four parameters: (err, req, res, next)',
      'It must return a Promise instead of calling next()',
      'It runs before express.json() automatically'
    ],
    correctIndex: 1,
    explanation:
      'Express identifies error-handling middleware specifically by its arity of four arguments: (err, req, res, next).'
  },
  {
    id: 'q-be-5',
    fieldId: 'field-backend',
    subject: 'Databases',
    topic: 'Indexing & Query Plans',
    difficulty: 'Medium',
    stem: 'What query pattern benefits most directly from a composite B-tree index on (account_id, created_at)?',
    options: [
      'Queries filtering by created_at alone across all accounts',
      'Queries filtering by account_id and sorting or range-filtering by created_at',
      'Full-text wildcard searches with leading %',
      'Deleting all rows in the table'
    ],
    correctIndex: 1,
    explanation:
      'Following the leftmost prefix rule, (account_id, created_at) narrows to one account and reads created_at in sorted order.'
  },
  {
    id: 'q-be-6',
    fieldId: 'field-backend',
    subject: 'Node.js',
    topic: 'Event Loop & Streams',
    difficulty: 'Medium',
    stem: 'Why is streaming a 2 GB file through fs.createReadStream() preferred over fs.readFile() in a Node.js API?',
    options: [
      'Streams bypass TCP sockets',
      'Streams process data in bounded chunks without loading the entire 2 GB into process memory',
      'readFile() only supports JSON files',
      'Streams automatically run on separate CPU cores'
    ],
    correctIndex: 1,
    explanation:
      'Streaming keeps memory usage flat and supports backpressure instead of buffering huge payloads in heap memory.'
  },
  {
    id: 'q-be-7',
    fieldId: 'field-backend',
    subject: 'REST APIs',
    topic: 'Idempotency',
    difficulty: 'Hard',
    stem: 'How does an idempotency key protect a payment or order-creation POST endpoint during network retries?',
    options: [
      'It encrypts the JSON body with AES-256',
      'It lets the server detect a retried request and return the original stored outcome without executing twice',
      'It disables browser CORS preflight checks',
      'It converts POST requests into GET requests'
    ],
    correctIndex: 1,
    explanation:
      'By persisting the idempotency key alongside the outcome atomically, retries return the original response instead of double-charging.'
  },
  {
    id: 'q-be-8',
    fieldId: 'field-backend',
    subject: 'Server Fundamentals',
    topic: 'Caching & Rate Limiting',
    difficulty: 'Hard',
    stem: 'What is a cache stampede (thundering herd) and how do teams commonly mitigate it?',
    options: [
      'When a hot cache key expires and many concurrent requests hit the database simultaneously; mitigated with request coalescing or jittered TTLs',
      'When Redis runs out of port numbers; mitigated by switching to HTTP/1.0',
      'When TLS certificates expire every minute',
      'When SQL joins return zero rows'
    ],
    correctIndex: 0,
    explanation:
      'Request coalescing (singleflight) or early probabilistic refresh ensures only one worker recomputes an expired hot key.'
  },

  // ================= FULL STACK DEVELOPMENT =================
  {
    id: 'q-fs-1',
    fieldId: 'field-fullstack',
    subject: 'HTML and CSS',
    topic: 'Responsive Grid',
    difficulty: 'Easy',
    stem: 'Which CSS Grid expression creates responsive columns that wrap automatically when space drops below 260px?',
    options: [
      'grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));',
      'grid-template-columns: 260px 260px 260px;',
      'display: block; float: left;',
      'flex-direction: column-reverse;'
    ],
    correctIndex: 0,
    explanation:
      'repeat(auto-fit, minmax(260px, 1fr)) distributes available width cleanly and wraps tracks automatically.'
  },
  {
    id: 'q-fs-2',
    fieldId: 'field-fullstack',
    subject: 'JavaScript',
    topic: 'Promises & Fetch',
    difficulty: 'Easy',
    stem: 'When using the browser fetch() API, does a 404 or 500 HTTP response reject the returned Promise?',
    options: [
      'Yes, fetch rejects on any 4xx or 5xx status',
      'No — fetch only rejects on network failures; you must check response.ok',
      'Only 500 rejects; 404 resolves',
      'fetch returns synchronous JSON without a Promise'
    ],
    correctIndex: 1,
    explanation:
      'fetch resolves whenever an HTTP response arrives, so callers should inspect response.ok or response.status before parsing.'
  },
  {
    id: 'q-fs-3',
    fieldId: 'field-fullstack',
    subject: 'React',
    topic: 'Client Routing',
    difficulty: 'Easy',
    stem: 'In React Router, why should internal navigation use <Link> instead of a standard <a href="..."> tag?',
    options: [
      '<Link> updates URL and renders the matched route without a full browser page reload',
      '<a> tags cannot be styled with CSS',
      '<Link> automatically authenticates API requests',
      '<a> tags do not work in Chrome'
    ],
    correctIndex: 0,
    explanation:
      '<Link> intercepts navigation via the History API so React state stays intact without tearing down the JS bundle.'
  },
  {
    id: 'q-fs-4',
    fieldId: 'field-fullstack',
    subject: 'SQL and Databases',
    topic: 'Joins & Aggregations',
    difficulty: 'Medium',
    stem: 'What does a LEFT JOIN between candidates and applications return for a candidate with zero applications?',
    options: [
      'The candidate is excluded from the result set',
      'The candidate row is included with NULL values for application columns',
      'PostgreSQL raises a foreign-key violation',
      'Every application in the table is duplicated'
    ],
    correctIndex: 1,
    explanation:
      'LEFT JOIN preserves all rows from the left table and fills unmatched right-side columns with NULL.'
  },
  {
    id: 'q-fs-5',
    fieldId: 'field-fullstack',
    subject: 'Express.js',
    topic: 'Validation Middleware',
    difficulty: 'Medium',
    stem: 'Why should request payloads be validated on the backend even when the React form already validates inputs?',
    options: [
      'Because anyone can call API endpoints directly with curl or modified requests, bypassing browser checks',
      'Because React strips all string fields before sending JSON',
      'Because Express cannot parse JSON without validation',
      'Because CSS hides invalid fields'
    ],
    correctIndex: 0,
    explanation:
      'Client validation improves UX, while server validation is a mandatory security and data-integrity boundary.'
  },
  {
    id: 'q-fs-6',
    fieldId: 'field-fullstack',
    subject: 'API Integration',
    topic: 'CORS & Auth Headers',
    difficulty: 'Medium',
    stem: 'When does a browser send an HTTP OPTIONS preflight request before an API call?',
    options: [
      'Before every same-origin GET request',
      'For cross-origin requests with non-simple methods (like PUT/DELETE) or custom headers (like Authorization)',
      'Only when using WebSockets',
      'Only when localStorage is empty'
    ],
    correctIndex: 1,
    explanation:
      'Browsers issue a CORS OPTIONS preflight when a cross-origin request uses custom headers, JSON content-types, or non-simple methods.'
  },
  {
    id: 'q-fs-7',
    fieldId: 'field-fullstack',
    subject: 'API Integration',
    topic: 'Optimistic UI & Retries',
    difficulty: 'Hard',
    stem: 'What is required to implement an optimistic UI update safely when bookmarking a job?',
    options: [
      'Disable error handling completely',
      'Update UI immediately, keep a snapshot of prior state, and roll back with user feedback if the API request fails',
      'Reload the entire window after every click',
      'Store database credentials in React state'
    ],
    correctIndex: 1,
    explanation:
      'Optimistic updates require clean rollback logic using the previous state snapshot if the server rejects or fails.'
  },

  // ================= CLOUD COMPUTING =================
  {
    id: 'q-cl-1',
    fieldId: 'field-cloud',
    subject: 'Cloud Fundamentals',
    topic: 'Shared Responsibility',
    difficulty: 'Easy',
    stem: 'Under the Cloud Shared Responsibility Model for IaaS (like virtual machines), who is typically responsible for patching the guest OS and application dependencies?',
    options: [
      'The cloud provider exclusively',
      'The customer / engineering team running the workload',
      'The DNS registrar',
      'No patching is required in cloud environments'
    ],
    correctIndex: 1,
    explanation:
      'Cloud providers secure physical hardware and hypervisors ("security OF the cloud"), while customers patch guest OS, IAM policies, and app code ("security IN the cloud").'
  },
  {
    id: 'q-cl-2',
    fieldId: 'field-cloud',
    subject: 'Storage and Compute',
    topic: 'Object vs Block Storage',
    difficulty: 'Easy',
    stem: 'Which storage type (such as AWS S3, Azure Blob, or GCS) is best suited for storing user-uploaded PDFs and static assets at high durability?',
    options: ['Object storage', 'Local ephemeral NVMe swap', 'CPU L2 cache', 'ICMP packets'],
    correctIndex: 0,
    explanation:
      'Object storage provides virtually unlimited scale, HTTP access, lifecycle policies, and high durability for unstructured files.'
  },
  {
    id: 'q-cl-3',
    fieldId: 'field-cloud',
    subject: 'AWS',
    topic: 'S3 & IAM',
    difficulty: 'Easy',
    stem: 'Why should an application running on EC2 or ECS use an IAM Role instead of hardcoding AWS access keys in environment files?',
    options: [
      'IAM Roles provide temporary, automatically rotated credentials scoped by policy',
      'IAM Roles bypass TLS encryption',
      'Access keys do not work inside AWS regions',
      'IAM Roles double network bandwidth'
    ],
    correctIndex: 0,
    explanation:
      'IAM Roles issue short-lived STS tokens automatically, eliminating static secret leakage risks.'
  },
  {
    id: 'q-cl-4',
    fieldId: 'field-cloud',
    subject: 'Networking',
    topic: 'Subnets & CIDRs',
    difficulty: 'Medium',
    stem: 'What makes a VPC subnet a "public subnet" vs a "private subnet"?',
    options: [
      'Public subnets have a route table entry directing 0.0.0.0/0 traffic to an Internet Gateway',
      'Public subnets use IPv6 while private subnets use MAC addresses',
      'Private subnets cannot talk to other subnets in the same VPC',
      'Public subnets disable all security groups'
    ],
    correctIndex: 0,
    explanation:
      'A subnet is public when its route table routes internet-bound traffic through an Internet Gateway; private subnets route via a NAT gateway or stay internal.'
  },
  {
    id: 'q-cl-5',
    fieldId: 'field-cloud',
    subject: 'Google Cloud',
    topic: 'Cloud Run & GKE',
    difficulty: 'Medium',
    stem: 'When is Google Cloud Run generally preferred over managing a full GKE Kubernetes cluster?',
    options: [
      'For stateless HTTP containers where automatic scale-to-zero and minimal cluster operations are desired',
      'When you need custom Linux kernel modules on bare metal',
      'When you cannot package an app as a container',
      'When you want to disable HTTPS endpoints'
    ],
    correctIndex: 0,
    explanation:
      'Cloud Run abstracts node management and autoscaling for containerized HTTP services without Kubernetes operational overhead.'
  },
  {
    id: 'q-cl-6',
    fieldId: 'field-cloud',
    subject: 'Microsoft Azure',
    topic: 'Azure AD & RBAC',
    difficulty: 'Medium',
    stem: 'In Microsoft Azure RBAC, if a user is assigned Reader at the Subscription scope and Contributor on one Resource Group, what access do they have inside that Resource Group?',
    options: [
      'Reader only, because Subscription scope always blocks Resource Group permissions',
      'Contributor inside that Resource Group, because Azure RBAC permissions are additive',
      'Owner across the entire Subscription',
      'Access is denied until both roles match'
    ],
    correctIndex: 1,
    explanation:
      'Azure RBAC evaluates role assignments additively (minus explicit Deny assignments), so Contributor applies within that Resource Group.'
  },
  {
    id: 'q-cl-7',
    fieldId: 'field-cloud',
    subject: 'Cloud Security',
    topic: 'Least Privilege IAM',
    difficulty: 'Hard',
    stem: 'What happens if an IAM policy has both an explicit Allow and an explicit Deny for the same action on the same resource?',
    options: [
      'The explicit Allow wins if attached directly to the user',
      'The explicit Deny always overrides any Allow',
      'The policy attached most recently wins',
      'Cloud IAM prompts the admin interactively'
    ],
    correctIndex: 1,
    explanation:
      'Across AWS, GCP, and Azure IAM models, an explicit Deny always takes precedence over any Allow statements.'
  },

  // ================= JAVA DEVELOPMENT =================
  {
    id: 'q-jv-1',
    fieldId: 'field-java',
    subject: 'Core Java',
    topic: 'Strings & Immutability',
    difficulty: 'Easy',
    stem: 'Why is String immutable in Java?',
    options: [
      'To enable String pool sharing, thread safety, and safe hashcode caching in HashMaps',
      'Because Java does not support mutable character arrays',
      'Because String implements AutoCloseable',
      'So Strings can only hold ASCII digits'
    ],
    correctIndex: 0,
    explanation:
      'Immutability makes Strings safe across threads, shareable in the String constant pool, and reliable as HashMap keys.'
  },
  {
    id: 'q-jv-2',
    fieldId: 'field-java',
    subject: 'OOP',
    topic: 'Interfaces & Abstract Classes',
    difficulty: 'Easy',
    stem: 'Which keyword allows a Java class to promise it implements the behavior defined by an interface?',
    options: ['extends', 'implements', 'inherits', 'imports'],
    correctIndex: 1,
    explanation:
      'A class uses implements to adopt one or more interfaces, and extends to inherit from a single superclass.'
  },
  {
    id: 'q-jv-3',
    fieldId: 'field-java',
    subject: 'Exception Handling',
    topic: 'Try-with-resources',
    difficulty: 'Easy',
    stem: 'What interface must a resource implement to be used inside a Java try-with-resources block?',
    options: ['Serializable', 'AutoCloseable', 'Comparable', 'Cloneable'],
    correctIndex: 1,
    explanation:
      'Any object implementing java.lang.AutoCloseable (including Closeable) is closed automatically when exiting try-with-resources.'
  },
  {
    id: 'q-jv-4',
    fieldId: 'field-java',
    subject: 'Collections',
    topic: 'HashCode & Equals',
    difficulty: 'Medium',
    stem: 'What breaks if two Java objects are equal according to equals() but return different hashCode() values when placed in a HashMap?',
    options: [
      'The code fails to compile',
      'HashMap may place and search them in different buckets, failing to locate the key',
      'Garbage collection deletes the HashMap',
      'All keys automatically sort alphabetically'
    ],
    correctIndex: 1,
    explanation:
      'The hashCode/equals contract mandates that equal objects must share identical hashCode values so hash buckets match.'
  },
  {
    id: 'q-jv-5',
    fieldId: 'field-java',
    subject: 'JDBC',
    topic: 'PreparedStatement',
    difficulty: 'Medium',
    stem: 'Why should PreparedStatement be preferred over concatenating user input into a Statement SQL string?',
    options: [
      'PreparedStatement prevents SQL injection via parameter binding and allows query plan reuse',
      'Statement cannot execute SELECT queries',
      'PreparedStatement skips database transactions',
      'PreparedStatement stores results in browser cookies'
    ],
    correctIndex: 0,
    explanation:
      'Bind parameters treat user input strictly as data rather than executable SQL syntax.'
  },
  {
    id: 'q-jv-6',
    fieldId: 'field-java',
    subject: 'Multithreading',
    topic: 'ExecutorService',
    difficulty: 'Medium',
    stem: 'Why do production Java services use ExecutorService thread pools instead of spawning new Thread().start() per request?',
    options: [
      'Bounding thread count prevents memory exhaustion and reduces thread-creation overhead under load',
      'Thread pools disable garbage collection pauses',
      'new Thread() only runs once per JVM launch',
      'ExecutorService runs Java code in the browser'
    ],
    correctIndex: 0,
    explanation:
      'Thread pools reuse worker threads and bound concurrency cleanly rather than exhausting OS threads during traffic spikes.'
  },
  {
    id: 'q-jv-7',
    fieldId: 'field-java',
    subject: 'Core Java',
    topic: 'JVM & Memory Model',
    difficulty: 'Hard',
    stem: 'What guarantee does the Java volatile keyword provide on a shared field?',
    options: [
      'It makes compound operations like count++ atomic',
      'It guarantees cross-thread visibility and prevents instruction reordering around reads/writes, without mutual exclusion',
      'It pins the variable inside CPU L1 cache forever',
      'It replaces synchronized blocks for multi-step invariants'
    ],
    correctIndex: 1,
    explanation:
      'volatile ensures happens-before visibility across threads, while compound updates still require AtomicInteger or locks.'
  },

  // ================= PYTHON DEVELOPMENT =================
  {
    id: 'q-py-1',
    fieldId: 'field-python',
    subject: 'Data Structures',
    topic: 'Lists, Dicts & Sets Complexity',
    difficulty: 'Easy',
    stem: 'What is the average time complexity of checking membership (x in collection) in a Python set vs a Python list?',
    options: [
      'O(1) for set, O(n) for list',
      'O(n) for set, O(1) for list',
      'O(log n) for both',
      'O(n^2) for both'
    ],
    correctIndex: 0,
    explanation:
      'Python sets use hash tables giving average O(1) lookup, while lists scan sequentially in O(n).'
  },
  {
    id: 'q-py-2',
    fieldId: 'field-python',
    subject: 'Exception Handling',
    topic: 'Try/Except/Finally',
    difficulty: 'Easy',
    stem: 'When does the finally block execute in a Python try / except / finally statement?',
    options: [
      'Only if an exception was raised',
      'Only if no exception was raised',
      'Always, whether an exception occurred, was handled, or a return statement ran',
      'Only when running inside unittest'
    ],
    correctIndex: 2,
    explanation:
      'finally runs unconditionally on exit from the try/except block, making it reliable for cleanup.'
  },
  {
    id: 'q-py-3',
    fieldId: 'field-python',
    subject: 'Modules',
    topic: 'Packages & Virtualenvs',
    difficulty: 'Easy',
    stem: 'Why are Python virtual environments (venv) used per project?',
    options: [
      'To isolate project package dependencies and versions from the global Python interpreter',
      'To compile Python into C++ binaries',
      'To bypass syntax errors at runtime',
      'To run Python inside CSS'
    ],
    correctIndex: 0,
    explanation:
      'Virtual environments prevent conflicting dependency versions across separate applications on the same machine.'
  },
  {
    id: 'q-py-4',
    fieldId: 'field-python',
    subject: 'Python Fundamentals',
    topic: 'Comprehensions & Generators',
    difficulty: 'Medium',
    stem: 'What is the main advantage of a generator expression (x * 2 for x in range(1_000_000)) over a list comprehension?',
    options: [
      'It yields items lazily one at a time without allocating a million-element list in memory',
      'It supports random indexing like gen[500]',
      'It runs automatically across 16 processes',
      'It persists data to SQLite'
    ],
    correctIndex: 0,
    explanation:
      'Generators compute values on demand, keeping memory footprint O(1) when iterating large streams.'
  },
  {
    id: 'q-py-5',
    fieldId: 'field-python',
    subject: 'OOP',
    topic: 'Classes & Dunder Methods',
    difficulty: 'Medium',
    stem: 'What bug commonly occurs when using a mutable list as a default argument in def add_item(item, target=[]):?',
    options: [
      'Python raises a SyntaxError immediately',
      'The same list object is shared across every call that omits target',
      'The list becomes immutable',
      'Every item is converted to a tuple'
    ],
    correctIndex: 1,
    explanation:
      'Default argument expressions are evaluated once at function definition time; use target=None and initialize inside the function.'
  },
  {
    id: 'q-py-6',
    fieldId: 'field-python',
    subject: 'Database Connectivity',
    topic: 'Parameterized Queries',
    difficulty: 'Medium',
    stem: 'How should variables be passed into a Python DB-API cursor.execute() call?',
    options: [
      'Using f-strings directly inside the SQL string',
      'Using driver placeholders and passing values as a separate parameter tuple/dict',
      'Using eval() on the query string',
      'Encoding values in Base64 manually'
    ],
    correctIndex: 1,
    explanation:
      'Driver-level placeholders let the database bind parameters safely without SQL injection risks.'
  },
  {
    id: 'q-py-7',
    fieldId: 'field-python',
    subject: 'Python Fundamentals',
    topic: 'Decorators & Context Managers',
    difficulty: 'Hard',
    stem: 'Why should decorator wrappers in Python apply @functools.wraps(func)?',
    options: [
      'To preserve the wrapped function’s __name__, __doc__, and introspection metadata',
      'To convert synchronous functions into async coroutines',
      'To remove the Global Interpreter Lock (GIL)',
      'To cache every function return value forever'
    ],
    correctIndex: 0,
    explanation:
      'Without @functools.wraps, debugging tools, frameworks, and doc generators see the inner wrapper metadata instead of the original function.'
  },

  // ================= DEVOPS =================
  {
    id: 'q-do-1',
    fieldId: 'field-devops',
    subject: 'Git',
    topic: 'Branching & Rebasing',
    difficulty: 'Easy',
    stem: 'Which Git command switches to an existing branch or creates a new branch without discarding local history?',
    options: ['git reset --hard HEAD~3', 'git switch -c feature-name', 'git clean -fdx', 'git rm -rf .'],
    correctIndex: 1,
    explanation:
      'git switch -c (or git checkout -b) creates and switches to a new branch safely.'
  },
  {
    id: 'q-do-2',
    fieldId: 'field-devops',
    subject: 'Linux',
    topic: 'Permissions & Processes',
    difficulty: 'Easy',
    stem: 'What do the Linux permission digits 750 represent for owner, group, and others?',
    options: [
      'Owner: rwx, Group: r-x, Others: ---',
      'Owner: r--, Group: rwx, Others: --x',
      'Owner: rwx, Group: rwx, Others: rwx',
      'Owner: rw-, Group: r--, Others: r--'
    ],
    correctIndex: 0,
    explanation:
      '7 = 4+2+1 (read, write, execute), 5 = 4+1 (read, execute), 0 = no permissions.'
  },
  {
    id: 'q-do-3',
    fieldId: 'field-devops',
    subject: 'Docker',
    topic: 'Dockerfile Layers',
    difficulty: 'Easy',
    stem: 'Why do Dockerfiles commonly copy package.json and run npm install before copying the rest of the application source code?',
    options: [
      'To leverage Docker layer caching so dependencies are not reinstalled when only source files change',
      'Because Docker cannot copy folders larger than 1 MB',
      'Because npm install deletes source files',
      'To bypass image tagging'
    ],
    correctIndex: 0,
    explanation:
      'Placing rarely changing dependency installation earlier in the Dockerfile preserves cached layers during routine code edits.'
  },
  {
    id: 'q-do-4',
    fieldId: 'field-devops',
    subject: 'Docker',
    topic: 'Multi-stage Builds',
    difficulty: 'Medium',
    stem: 'What is the primary benefit of a multi-stage Dockerfile build?',
    options: [
      'Keeping build compilers and dev tools out of the final runtime image for smaller size and reduced attack surface',
      'Running two databases inside one container automatically',
      'Avoiding the need for container registries',
      'Disabling container port mapping'
    ],
    correctIndex: 0,
    explanation:
      'Multi-stage builds compile artifacts in a builder stage and copy only runtime outputs into a minimal final image.'
  },
  {
    id: 'q-do-5',
    fieldId: 'field-devops',
    subject: 'CI/CD',
    topic: 'Rollback Strategies',
    difficulty: 'Medium',
    stem: 'Why do mature CI/CD pipelines build an immutable versioned artifact once and promote it across staging and production?',
    options: [
      'So the exact tested binary/image runs in production rather than rebuilding from source with potentially drifted dependencies',
      'Because staging servers cannot run Git',
      'To skip automated tests in staging',
      'To ensure every server compiles different dependency versions'
    ],
    correctIndex: 0,
    explanation:
      'Build-once, promote-everywhere guarantees parity between verified staging artifacts and production deployments.'
  },
  {
    id: 'q-do-6',
    fieldId: 'field-devops',
    subject: 'Container Fundamentals',
    topic: 'Health Probes',
    difficulty: 'Medium',
    stem: 'In container orchestration, how does a readiness probe differ from a liveness probe?',
    options: [
      'Readiness controls whether traffic is routed to the container; liveness determines whether the container should be restarted',
      'Liveness stops logs from printing; readiness encrypts traffic',
      'They are identical aliases',
      'Readiness only runs during docker build'
    ],
    correctIndex: 0,
    explanation:
      'Temporarily overloaded or warming containers fail readiness without being killed, whereas deadlocked containers fail liveness and restart.'
  },
  {
    id: 'q-do-7',
    fieldId: 'field-devops',
    subject: 'Cloud Deployment',
    topic: 'Zero-Downtime Blue/Green',
    difficulty: 'Hard',
    stem: 'When performing a Blue/Green deployment with backward-compatible database migrations, why should schema changes follow an expand-and-contract pattern?',
    options: [
      'So both the old (Blue) and new (Green) application versions can run safely against the same database schema during cutover and rollback',
      'Because SQL databases cannot drop tables',
      'To avoid writing rollback scripts in Git',
      'To run migrations inside browser localStorage'
    ],
    correctIndex: 0,
    explanation:
      'Expand-and-contract keeps additive columns compatible with both versions so traffic can shift back instantly if Green exhibits issues.'
  }
];

export const INITIAL_EXAMS = [
  {
    id: 'exam-fe-core',
    fieldId: 'field-frontend',
    title: 'Frontend Engineering Readiness Examination',
    description:
      'Comprehensive evaluation across HTML accessibility, CSS positioning, JavaScript async mechanics, React rendering, and browser performance.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 2, Hard: 2 },
    durationMinutes: 18,
    marksPerQuestion: 2,
    negativeMarking: 0.5,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: true,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      windowLabel: 'Open window · Dec 2026'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'All questions are multiple-choice (MCQ) randomly selected by difficulty from the Frontend Development question bank.',
      'Each correct answer awards 2 marks; incorrect answers carry -0.5 negative marking. Unanswered questions score 0.',
      'Your answers save automatically whenever you select an option.',
      'Browser full-screen mode and live camera preview (permission status only — no recording or image capture) are checked before entry.'
    ]
  },
  {
    id: 'exam-fe-quick',
    fieldId: 'field-frontend',
    title: 'Frontend Quick Diagnostic (Non-Camera)',
    description:
      'Focused 5-question practice evaluation covering core HTML, CSS, JavaScript, and React fundamentals without negative marking.',
    totalQuestions: 5,
    difficultyDistribution: { Easy: 2, Medium: 2, Hard: 1 },
    durationMinutes: 12,
    marksPerQuestion: 1,
    negativeMarking: 0,
    passingPercentage: 60,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: false,
      startDate: '',
      endDate: '',
      windowLabel: 'Available anytime'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: false,
      maxWarnings: 4,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'Contains 5 MCQs across Easy, Medium, and Hard difficulty levels.',
      'No negative marking applies in this diagnostic.',
      'Browser tab-switch and full-screen exit monitoring remain active during the session.'
    ]
  },
  {
    id: 'exam-be-core',
    fieldId: 'field-backend',
    title: 'Backend Systems & API Architecture Exam',
    description:
      'Tests Node.js streams, Express.js middleware, REST idempotency, password security, SQL indexing, and caching reliability.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 2, Hard: 2 },
    durationMinutes: 20,
    marksPerQuestion: 2,
    negativeMarking: 0.5,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: true,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      windowLabel: 'Open window · Dec 2026'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'Evaluates Backend Development subjects across Easy, Medium, and Hard items.',
      '2 marks per question; -0.5 negative marking for incorrect selections.',
      'Full-screen mode and live camera preview status check are required before launching.'
    ]
  },
  {
    id: 'exam-fs-core',
    fieldId: 'field-fullstack',
    title: 'Full Stack Web Delivery Examination',
    description:
      'Covers responsive grid layout, fetch semantics, client routing, SQL joins, backend validation, CORS, and optimistic UI.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 3, Hard: 1 },
    durationMinutes: 18,
    marksPerQuestion: 2,
    negativeMarking: 0,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: false,
      startDate: '',
      endDate: '',
      windowLabel: 'Available anytime'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      '6 random MCQs spanning HTML/CSS, JavaScript, React, Express.js, SQL, and API Integration.',
      'No negative marking; 2 marks per correct response.'
    ]
  },
  {
    id: 'exam-cl-core',
    fieldId: 'field-cloud',
    title: 'Multi-Cloud & Security Architecture Exam',
    description:
      'Evaluates Cloud Fundamentals, AWS, Microsoft Azure, Google Cloud, VPC networking, IAM policy evaluation, and object storage.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 3, Hard: 1 },
    durationMinutes: 18,
    marksPerQuestion: 2,
    negativeMarking: 0.25,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: true,
      startDate: '2026-12-05',
      endDate: '2026-12-30',
      windowLabel: 'Dec Cohort Window'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'Tests conceptual clarity across AWS, Azure, GCP, and cloud networking.',
      '2 marks per correct answer; -0.25 penalty for wrong choices.'
    ]
  },
  {
    id: 'exam-jv-core',
    fieldId: 'field-java',
    title: 'Java Engineering & Concurrency Examination',
    description:
      'Covers Core Java immutability, OOP contracts, Collections hashCode/equals, try-with-resources, JDBC PreparedStatement, and concurrency.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 3, Hard: 1 },
    durationMinutes: 20,
    marksPerQuestion: 2,
    negativeMarking: 0.5,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: false,
      startDate: '',
      endDate: '',
      windowLabel: 'Available anytime'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'MCQ-only assessment for Java Development; no code editor required.',
      'Keep your camera preview active and avoid leaving full-screen mode.'
    ]
  },
  {
    id: 'exam-py-core',
    fieldId: 'field-python',
    title: 'Python Software Engineering Examination',
    description:
      'Evaluates Python data structures, generators, OOP pitfalls, exception flow, virtualenvs, decorators, and parameterized DB access.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 3, Hard: 1 },
    durationMinutes: 18,
    marksPerQuestion: 2,
    negativeMarking: 0,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: false,
      startDate: '',
      endDate: '',
      windowLabel: 'Available anytime'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: false,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'Evaluates Python Development topics across Easy, Medium, and Hard difficulties.',
      'Answers save automatically on selection.'
    ]
  },
  {
    id: 'exam-do-core',
    fieldId: 'field-devops',
    title: 'DevOps & Delivery Automation Examination',
    description:
      'Measures operational knowledge across Linux permissions, Git branching, CI/CD artifact promotion, Docker multi-stage builds, probes, and Blue/Green rollouts.',
    totalQuestions: 6,
    difficultyDistribution: { Easy: 2, Medium: 3, Hard: 1 },
    durationMinutes: 18,
    marksPerQuestion: 2,
    negativeMarking: 0.25,
    passingPercentage: 65,
    published: true,
    releaseResultsImmediately: true,
    schedule: {
      enabled: false,
      startDate: '',
      endDate: '',
      windowLabel: 'Available anytime'
    },
    monitoring: {
      requireFullscreen: true,
      requireCamera: true,
      maxWarnings: 3,
      trackTabSwitch: true,
      trackWindowBlur: true
    },
    instructions: [
      'MCQ assessment spanning Linux, Git, CI/CD, Docker, Containers, and Cloud Deployment.',
      'Full-screen monitoring active throughout.'
    ]
  }
];

export const INITIAL_ATTEMPTS = [
  {
    id: 'att-fe-901',
    candidateName: 'Aarav Menon',
    examId: 'exam-fe-core',
    fieldId: 'field-frontend',
    fieldName: 'Frontend Development',
    examTitle: 'Frontend Engineering Readiness Examination',
    completedAt: '2026-12-10',
    durationUsedMinutes: 14,
    resultsReleased: true,
    totalScore: 9.5,
    maxScore: 12,
    percentage: 83,
    marksPerQuestion: 2,
    negativeMarking: 0.5,
    passingPercentage: 65,
    totalQuestions: 6,
    correctCount: 5,
    incorrectCount: 1,
    unansweredCount: 0,
    subjectBreakdown: [
      { subject: 'HTML', correct: 1, total: 1, accuracy: 100 },
      { subject: 'CSS', correct: 1, total: 1, accuracy: 100 },
      { subject: 'JavaScript', correct: 2, total: 2, accuracy: 100 },
      { subject: 'React', correct: 1, total: 1, accuracy: 100 },
      { subject: 'Browser Fundamentals', correct: 0, total: 1, accuracy: 0 }
    ],
    topicBreakdown: [
      { topic: 'Accessibility & ARIA', subject: 'HTML', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Positioning & Stacking', subject: 'CSS', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Event Loop & Async', subject: 'JavaScript', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Array & Object Patterns', subject: 'JavaScript', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Rendering & Keys', subject: 'React', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Performance & Reflow', subject: 'Browser Fundamentals', correct: 0, total: 1, accuracy: 0 }
    ],
    difficultyBreakdown: [
      { difficulty: 'Easy', correct: 2, total: 2, accuracy: 100 },
      { difficulty: 'Medium', correct: 2, total: 2, accuracy: 100 },
      { difficulty: 'Hard', correct: 1, total: 2, accuracy: 50 }
    ],
    monitoringSummary: {
      warningCount: 0,
      maxWarnings: 3,
      autoSubmittedReason: null,
      cameraStatus: 'Verified (Preview Active)',
      events: []
    },
    questionSnapshot: ['q-fe-1', 'q-fe-2', 'q-fe-3', 'q-fe-4', 'q-fe-5', 'q-fe-8'],
    answers: {
      'q-fe-1': 1,
      'q-fe-2': 1,
      'q-fe-3': 1,
      'q-fe-4': 1,
      'q-fe-5': 1,
      'q-fe-8': 0
    }
  },
  {
    id: 'att-fs-902',
    candidateName: 'Aarav Menon',
    examId: 'exam-fs-core',
    fieldId: 'field-fullstack',
    fieldName: 'Full Stack Development',
    examTitle: 'Full Stack Web Delivery Examination',
    completedAt: '2026-11-24',
    durationUsedMinutes: 15,
    resultsReleased: true,
    totalScore: 8,
    maxScore: 12,
    percentage: 67,
    marksPerQuestion: 2,
    negativeMarking: 0,
    passingPercentage: 65,
    totalQuestions: 6,
    correctCount: 4,
    incorrectCount: 2,
    unansweredCount: 0,
    subjectBreakdown: [
      { subject: 'HTML and CSS', correct: 1, total: 1, accuracy: 100 },
      { subject: 'JavaScript', correct: 1, total: 1, accuracy: 100 },
      { subject: 'React', correct: 1, total: 1, accuracy: 100 },
      { subject: 'SQL and Databases', correct: 0, total: 1, accuracy: 0 },
      { subject: 'Express.js', correct: 1, total: 1, accuracy: 100 },
      { subject: 'API Integration', correct: 0, total: 1, accuracy: 0 }
    ],
    topicBreakdown: [
      { topic: 'Responsive Grid', subject: 'HTML and CSS', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Promises & Fetch', subject: 'JavaScript', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Client Routing', subject: 'React', correct: 1, total: 1, accuracy: 100 },
      { topic: 'Joins & Aggregations', subject: 'SQL and Databases', correct: 0, total: 1, accuracy: 0 },
      { topic: 'Validation Middleware', subject: 'Express.js', correct: 1, total: 1, accuracy: 100 },
      { topic: 'CORS & Auth Headers', subject: 'API Integration', correct: 0, total: 1, accuracy: 0 }
    ],
    difficultyBreakdown: [
      { difficulty: 'Easy', correct: 2, total: 2, accuracy: 100 },
      { difficulty: 'Medium', correct: 2, total: 3, accuracy: 67 },
      { difficulty: 'Hard', correct: 0, total: 1, accuracy: 0 }
    ],
    monitoringSummary: {
      warningCount: 1,
      maxWarnings: 3,
      autoSubmittedReason: null,
      cameraStatus: 'Verified (Preview Active)',
      events: [
        {
          type: 'tab_hidden',
          label: 'Tab visibility changed (switched away momentarily)',
          timestamp: '2026-11-24 16:12:08'
        }
      ]
    },
    questionSnapshot: ['q-fs-1', 'q-fs-2', 'q-fs-3', 'q-fs-4', 'q-fs-5', 'q-fs-6'],
    answers: {
      'q-fs-1': 0,
      'q-fs-2': 1,
      'q-fs-3': 0,
      'q-fs-4': 0,
      'q-fs-5': 0,
      'q-fs-6': 0
    }
  }
];
