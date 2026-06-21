// Local fallback data used when no LLM API is configured.
// Questions are now shuffled on every session so you never see the same set twice.

export const DOMAINS = [
  {
    id: "dsa",
    label: "Data Structures & Algorithms",
    short: "DSA",
    icon: "code",
    blurb: "Arrays, trees, graphs, complexity trade-offs.",
  },
  {
    id: "webdev",
    label: "Web Development",
    short: "Web Dev",
    icon: "global",
    blurb: "React, REST APIs, browser fundamentals.",
  },
  {
    id: "java",
    label: "Core Java",
    short: "Java",
    icon: "coffee",
    blurb: "OOP, collections, JVM internals.",
  },
  {
    id: "hr",
    label: "HR & Behavioral",
    short: "HR",
    icon: "team",
    blurb: "Communication, ownership, conflict handling.",
  },
];

export const DIFFICULTIES = [
  { id: "easy", label: "Easy", desc: "Warm up with fundamentals" },
  { id: "medium", label: "Medium", desc: "Typical screening round" },
  { id: "hard", label: "Hard", desc: "Bar-raiser, onsite level" },
];

// ─── Expanded Question Bank ────────────────────────────────────────────────────
// 8-10 questions per domain × difficulty so randomisation always produces a
// fresh set even when no LLM is configured.
const QUESTION_BANK = {
  dsa: {
    easy: [
      "What is the time complexity of binary search, and why does the input need to be sorted?",
      "Explain the difference between an array and a linked list. Give one real use case for each.",
      "What is a stack? Describe its two core operations and name a real-world use case.",
      "What is a queue? How does it differ from a stack, and where would you use one?",
      "What does O(n) mean? Give an example of an O(n) algorithm and an O(1) algorithm.",
      "How does bubble sort work? What is its best and worst-case time complexity?",
      "What is a hash table and why are lookups typically O(1)?",
      "Explain the difference between a tree and a graph with one example of each.",
      "What is recursion? Write the base case for computing the factorial of n.",
      "What is the difference between depth-first search (DFS) and breadth-first search (BFS)?",
    ],
    medium: [
      "How would you detect a cycle in a linked list? Walk through the two-pointer approach step by step.",
      "Given an array of integers, how do you find two numbers that add up to a target sum in O(n)?",
      "Explain how a binary search tree (BST) insertion works and what happens when it becomes unbalanced.",
      "How does merge sort work? Why is its time complexity O(n log n) even in the worst case?",
      "What is dynamic programming? Explain it using the Fibonacci sequence as an example.",
      "How would you implement a Min Stack that supports push, pop, top, and getMin all in O(1)?",
      "Explain the sliding window technique and describe a problem it solves efficiently.",
      "How do you find the longest common subsequence of two strings? What is the time complexity?",
      "Describe how Dijkstra's algorithm works and when it cannot be applied.",
      "What is the difference between a min-heap and a max-heap? How do you build one in O(n)?",
    ],
    hard: [
      "Design an LRU cache from scratch. Which data structures back it, and what is the time complexity of get and put?",
      "How would you find the shortest path in a weighted graph with no negative edges? Compare Dijkstra vs Bellman-Ford.",
      "Explain the union-find (disjoint set union) data structure. How does path compression improve it?",
      "How would you solve the N-Queens problem? Describe the backtracking approach and its time complexity.",
      "What is the difference between NP-hard and NP-complete problems? Give one example of each.",
      "Design a system that finds the top-K most frequent elements in a stream of integers efficiently.",
      "How does the Aho-Corasick algorithm improve multi-pattern string searching over naive approaches?",
      "Explain segment trees. What problems do they solve that a simple prefix-sum array cannot?",
      "How would you implement a thread-safe bounded blocking queue without using Java's BlockingQueue?",
      "Describe the difference between greedy and dynamic programming approaches. Give a problem where greedy fails but DP succeeds.",
    ],
  },
  webdev: {
    easy: [
      "What is the difference between let, const, and var in JavaScript?",
      "Explain what the Virtual DOM is and why React uses it instead of updating the real DOM directly.",
      "What is the difference between == and === in JavaScript?",
      "What does the box model in CSS consist of? Name all four parts.",
      "What is the difference between display: block, display: inline, and display: inline-block?",
      "What is an HTTP status code? Name one 2xx, one 4xx, and one 5xx code and what they mean.",
      "What is the difference between GET and POST HTTP methods?",
      "What does async/await do in JavaScript? How is it related to Promises?",
      "What is a closure in JavaScript? Give a practical example of where you'd use one.",
      "What is the difference between localStorage, sessionStorage, and cookies?",
    ],
    medium: [
      "How does useEffect's dependency array work, and what bug appears when you omit a dependency?",
      "Walk through exactly what happens between typing a URL into a browser and the page fully rendering.",
      "What is CORS? Why does it exist and how would you correctly resolve a CORS error in production?",
      "Explain the difference between server-side rendering (SSR) and client-side rendering (CSR). When would you choose each?",
      "What is event delegation in JavaScript and why is it more efficient than attaching listeners to every element?",
      "How does the JavaScript event loop work? Explain the call stack, task queue, and microtask queue.",
      "What is memoization in React? Explain useMemo and useCallback and when they should be used.",
      "Explain how React's Context API works. When should you prefer it over prop-drilling, and when should you prefer a state manager?",
      "What is a REST API? Describe the key constraints of REST architecture.",
      "What is the difference between SQL and NoSQL databases? Give a use case where you'd choose each.",
    ],
    hard: [
      "How would you optimize a React app that re-renders a large list on every keystroke?",
      "Describe a strategy for implementing infinite scroll on a feed with 10 million posts. What are the performance trade-offs?",
      "How does the browser's critical rendering path work? What would you do to reduce time-to-first-contentful-paint?",
      "What is a Content Security Policy (CSP)? How does it protect against XSS attacks and how do you set one up?",
      "Explain micro-frontend architecture. What problems does it solve and what are its main drawbacks?",
      "How would you design a real-time collaborative editing feature (like Google Docs) for the web?",
      "What is tree shaking in JavaScript bundlers? How does it work and what prevents it from removing code?",
      "Explain how HTTP/2 differs from HTTP/1.1. What are Server-Sent Events and when would you prefer them over WebSockets?",
      "How would you implement optimistic UI updates in a React app with potential network failures?",
      "Describe how you would architect a design system used across 5 independently deployed React apps.",
    ],
  },
  java: {
    easy: [
      "What is the difference between an interface and an abstract class in Java?",
      "Explain method overloading vs method overriding with an example of each.",
      "What are the four pillars of OOP? Give a one-sentence definition of each.",
      "What is the difference between checked and unchecked exceptions in Java?",
      "What does the final keyword do when applied to a variable, a method, and a class?",
      "Explain the difference between String, StringBuilder, and StringBuffer in Java.",
      "What is autoboxing in Java? Name two pitfalls it can cause.",
      "What is the difference between == and .equals() when comparing Java objects?",
      "What is a static method in Java? When would you use one over an instance method?",
      "Explain the Java garbage collection concept. What does it do automatically?",
    ],
    medium: [
      "How does the JVM manage memory? Explain the stack vs heap and where objects live.",
      "What is the difference between ArrayList and LinkedList? When would you pick one over the other?",
      "How does HashMap work internally in Java, including how it handles hash collisions?",
      "What is the difference between Comparable and Comparator in Java? When would you use each?",
      "Explain Java generics. What is type erasure and how does it affect runtime behaviour?",
      "What is the difference between HashMap, TreeMap, and LinkedHashMap? When would you use each?",
      "Explain the concept of Java streams. How does filter, map, and collect work together?",
      "What is a functional interface in Java? Name three from the java.util.function package.",
      "How does synchronization work in Java? What is the difference between synchronized blocks and methods?",
      "What is the Optional class in Java and why was it introduced? Show an example of proper usage.",
    ],
    hard: [
      "What are Java's concurrency tools (synchronized, volatile, ReentrantLock, ExecutorService) and when would you use each?",
      "Explain the Java Memory Model. What visibility and ordering guarantees does it provide, and when is volatile sufficient?",
      "How does the G1 garbage collector work? How does it differ from the older Parallel GC?",
      "What is a deadlock in Java? Write a simple code example and explain three ways to prevent it.",
      "Explain the open/closed principle and demonstrate it with a Java code example.",
      "How does Java's reflection API work? What are its practical uses and what are its performance costs?",
      "What is the difference between a CountDownLatch, a CyclicBarrier, and a Semaphore in Java?",
      "Explain how Java's CompletableFuture works. How is it different from Future<T>?",
      "How would you design a thread-safe singleton in Java? What is the double-checked locking pattern?",
      "Describe the SOLID principles. Show a Java example that violates the Single Responsibility Principle and how you'd fix it.",
    ],
  },
  hr: {
    easy: [
      "Tell me about yourself and why you're applying for this role.",
      "Describe a time you had to learn something new quickly. What was your approach?",
      "What are your three greatest professional strengths? Give an example for at least one.",
      "Where do you see yourself in 3 years and how does this role fit your goals?",
      "Tell me about a project you're proud of. What was your specific contribution?",
      "How do you prioritise tasks when you have multiple deadlines at the same time?",
      "Describe your ideal work environment. What helps you do your best work?",
      "Tell me about a time you received constructive feedback. How did you respond to it?",
      "What motivates you at work beyond a salary?",
      "Describe a situation where you had to work with someone whose work style was very different from yours.",
    ],
    medium: [
      "Tell me about a conflict with a teammate and how you resolved it.",
      "Describe a project that did not go as planned. What happened and what did you learn from it?",
      "Tell me about a time you had to meet a very tight deadline. What trade-offs did you make?",
      "Describe a situation where you had to influence someone who had no direct reporting line to you.",
      "Tell me about a time you identified a problem before it became serious. What did you do?",
      "Describe a situation where you had to balance quality with speed. How did you decide what was good enough?",
      "Tell me about a time you had to adapt quickly to a major change in direction. How did you handle the ambiguity?",
      "Describe a time when you had to say no to a stakeholder's request. How did you handle it?",
      "Tell me about a time you took ownership of something outside your formal responsibilities.",
      "Describe a situation where you disagreed with a team decision. Did you go along with it? Why or why not?",
    ],
    hard: [
      "Tell me about a time you disagreed with your manager's decision. How did you handle it and what was the outcome?",
      "Describe a situation where you had to make a high-stakes decision with incomplete or conflicting information.",
      "Tell me about the most technically or strategically complex problem you have ever solved. Walk me through your thinking.",
      "Describe a time you failed significantly. What would you do differently if you could go back?",
      "Tell me about a time you had to drive alignment across multiple teams with conflicting priorities.",
      "Describe a situation where you had to push back on a product requirement you believed was wrong. What happened?",
      "Tell me about a time you had to let a project fail (or stop it early). How did you make that call?",
      "Describe a situation where you had to build trust quickly with a new team or stakeholder. What was your approach?",
      "Tell me about a time you saw a cultural or process problem no one else was addressing. What did you do about it?",
      "Describe how you have mentored or developed someone more junior than you. What was your approach and the outcome?",
    ],
  },
};

// Keywords used by the smart mock scorer — maps domains to relevant technical terms
const DOMAIN_KEYWORDS = {
  dsa: [
    "time complexity", "space complexity", "o(n)", "o(log n)", "o(1)", "o(n^2)", "big o",
    "array", "linked list", "stack", "queue", "tree", "graph", "hash", "heap",
    "sort", "search", "binary", "recursion", "dynamic programming", "greedy",
    "pointer", "node", "index", "iteration", "loop", "base case",
    "cache", "memoization", "optimal", "efficient", "traversal", "depth", "breadth",
  ],
  webdev: [
    "dom", "virtual dom", "react", "component", "state", "props", "hook",
    "useeffect", "usememo", "usecallback", "usestate", "context",
    "async", "await", "promise", "fetch", "api", "rest", "http", "request", "response",
    "css", "flexbox", "grid", "responsive", "event", "listener", "closure",
    "server", "client", "render", "ssr", "csr", "bundle", "webpack", "vite",
    "cors", "cookie", "localstorage", "session", "authentication", "token", "jwt",
  ],
  java: [
    "class", "object", "interface", "abstract", "extends", "implements", "override",
    "polymorphism", "encapsulation", "inheritance", "abstraction",
    "jvm", "garbage collection", "heap", "stack", "thread", "synchronize", "concurrent",
    "exception", "try", "catch", "finally", "checked", "unchecked",
    "generics", "collection", "arraylist", "hashmap", "iterator", "stream", "lambda",
    "optional", "final", "static", "volatile", "synchronized",
  ],
  hr: [
    "team", "collaborate", "communicate", "conflict", "resolve", "stakeholder",
    "deadline", "prioritize", "feedback", "result", "outcome", "learned",
    "lead", "ownership", "responsibility", "initiative", "challenge",
    "approach", "decision", "impact", "solution", "improved", "achieved",
    "situation", "action", "result", "star", "example", "specific",
  ],
};

// Fisher-Yates shuffle — produces a new random ordering every call
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getMockQuestions(domainId, difficultyId, count = 5) {
  const pool = QUESTION_BANK[domainId]?.[difficultyId] || QUESTION_BANK.dsa.easy;
  // Shuffle the pool every call so the set is different each session
  const shuffled = shuffle(pool);
  return shuffled.slice(0, count).map((prompt, i) => ({
    id: `${domainId}-${difficultyId}-${Date.now()}-${i}`,
    prompt,
  }));
}

// ─── Smart Mock Feedback ──────────────────────────────────────────────────────
// Scores based on BOTH word count AND keyword relevance so a real answer
// with technical terms scores much higher than filler text.
export function getMockFeedback(question, answer) {
  const trimmed = (answer || "").trim();
  const lower = trimmed.toLowerCase();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  if (wordCount === 0) {
    return {
      questionId: question.id,
      prompt: question.prompt,
      answer: trimmed,
      score: 0,
      whatWasCorrect: "No answer was submitted, so nothing could be evaluated.",
      whatWasMissing: "Please write a structured answer covering the definition, reasoning, and a concrete example.",
      idealAnswer:
        "A strong answer defines the concept precisely, explains the reasoning behind it, walks through a concrete example, and addresses trade-offs or edge cases.",
    };
  }

  // --- Keyword relevance check ---
  // Detect the domain from the question id (e.g. "dsa-easy-3") or fall back to all keywords
  const domainId = question.id?.split("-")[0] || "dsa";
  const keywordList = DOMAIN_KEYWORDS[domainId] || [];
  const keywordsFound = keywordList.filter((kw) => lower.includes(kw));
  const keywordRatio = keywordList.length > 0 ? keywordsFound.length / keywordList.length : 0;

  // --- Length score component (0-50 points) ---
  let lengthScore;
  if (wordCount < 10) lengthScore = 10;
  else if (wordCount < 30) lengthScore = 22;
  else if (wordCount < 60) lengthScore = 35;
  else if (wordCount < 100) lengthScore = 43;
  else lengthScore = 50;

  // --- Keyword score component (0-50 points) ---
  const keywordScore = Math.round(keywordRatio * 50);

  // Combine + add slight randomness to simulate variability
  const jitter = Math.round((Math.random() - 0.5) * 6);
  const raw = lengthScore + keywordScore + jitter;
  const score = Math.min(100, Math.max(8, raw));

  // --- Dynamic feedback based on performance ---
  const isStrong = score >= 70;
  const isMid = score >= 45 && score < 70;

  const correctPhrases = isStrong
    ? [
        "Your answer covered the core concept accurately and included relevant technical detail.",
        "You demonstrated a clear understanding and used precise terminology.",
        "Good explanation — you addressed both the what and the why effectively.",
      ]
    : isMid
    ? [
        "You identified the right concept and showed some understanding of the topic.",
        "You were on the right track with your explanation.",
        "The foundation of your answer is correct.",
      ]
    : [
        "You attempted an answer, which is a good start.",
        "You touched on the topic but the explanation needed more depth.",
      ];

  const missingPhrases = isStrong
    ? [
        "Consider adding edge cases or a concrete code example to make this answer stand out.",
        "You could strengthen this further by discussing trade-offs or alternative approaches.",
      ]
    : isMid
    ? [
        `Try to include specific technical terms like: ${keywordList.slice(0, 4).join(", ")}.`,
        "Expand with a concrete example or walk through the concept step by step.",
        "Adding time/space complexity or trade-offs would push this to a stronger answer.",
      ]
    : [
        `The answer needs more technical depth. Key terms to cover: ${keywordList.slice(0, 5).join(", ")}.`,
        "Structure your answer: start with a definition, explain the reasoning, then give a real example.",
        "Aim for at least 3-4 sentences covering the concept, how it works, and when you'd use it.",
      ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  return {
    questionId: question.id,
    prompt: question.prompt,
    answer: trimmed,
    score,
    whatWasCorrect: pick(correctPhrases),
    whatWasMissing: pick(missingPhrases),
    idealAnswer:
      "A strong answer precisely defines the concept, explains the reasoning or mechanism behind it, provides at least one concrete example (with code or numbers if applicable), and mentions trade-offs, time complexity, or edge cases that an interviewer would probe next.",
  };
}

export const MOCK_HISTORY = [
  {
    id: "s1",
    domain: "DSA",
    difficulty: "Medium",
    date: "2026-06-18",
    score: 78,
    questionCount: 5,
  },
  {
    id: "s2",
    domain: "Web Dev",
    difficulty: "Easy",
    date: "2026-06-15",
    score: 88,
    questionCount: 5,
  },
  {
    id: "s3",
    domain: "HR",
    difficulty: "Hard",
    date: "2026-06-10",
    score: 64,
    questionCount: 3,
  },
  {
    id: "s4",
    domain: "Java",
    difficulty: "Medium",
    date: "2026-06-04",
    score: 71,
    questionCount: 5,
  },
];
