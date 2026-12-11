import { PdfPageContent } from '../types/content';

/**
 * YuvaSetu Independently Written Curriculum Reference Notes
 * Subject: Data Structures & Algorithms — Searching, Sorting & Hashing
 *
 * Authorship & References Notice:
 * These notes were newly structured and written for YuvaSetu using canonical computer
 * science definitions, freshly constructed worked examples, and standard academic
 * references cited at the end of each module (CLRS 4th ed., Knuth TAOCP Vol. 3,
 * Sedgewick & Wayne 4th ed., Carter & Wegman 1979, Fagin et al. 1979, Pugh 1990).
 */

export const DSA_SEARCHING_SORTING_PAGES: PdfPageContent[] = [
  {
    pageNumber: 1,
    title: 'Data Organization, Memory Layout & Abstract Data Types',
    content: `Unit I: Foundations of Data Organization, Searching, and Sorting

1. Why Memory Organization Determines Performance
Software systems spend most of their execution budget moving bytes between CPU registers, caches, main memory (RAM), and secondary storage. Choosing how records are laid out in memory directly governs how fast an application can locate, update, or reorder information.

2. Abstract Data Types (ADTs) vs. Concrete Data Structures
• Abstract Data Type (ADT): A behavioral contract specifying *what* operations are supported and their semantics (for example, a Priority Queue exposes insert and extract-min) without dictating internal storage.
• Data Structure: A concrete memory representation implementing an ADT (for example, backing a Priority Queue with a binary heap stored in a contiguous array).

3. Core Engineering Trade-offs
Every data structure balances four competing dimensions:
  1. Access latency (random indexing vs. sequential traversal)
  2. Mutation cost (in-place update vs. shifting or pointer relinking)
  3. Cache locality (spatial adjacency in contiguous arrays vs. scattered heap allocations)
  4. Memory overhead (raw payload bytes vs. metadata pointers and alignment padding)`,
    keyPoints: [
      'ADTs specify operational behavior; data structures specify memory layout',
      'Contiguous storage favors CPU cache locality; linked storage favors dynamic insertion',
      'Design selection depends on read-heavy vs. write-heavy workload ratios',
    ],
    diagramText: `[ ADT Contract (What) ] ──(Implemented By)──> [ Memory Layout (How) ] ──(Governs)──> [ Time & Cache Cost ]`,
  },
  {
    pageNumber: 2,
    title: 'Structural Taxonomy & Mutability Models',
    content: `1. Classification by Element Topology
• Scalar / Built-in Types: Machine-level values such as fixed-width integers, IEEE-754 floating-point numbers, booleans, and memory addresses.
• Linear Collections: Elements maintain a single predecessor-successor chain.
  - Contiguous Arrays: O(1) indexed access via base_address + i * element_size; costly middle insertions due to element shifting.
  - Linked Lists: O(1) splice/unlink once a node reference is known; O(n) positional lookup due to pointer chasing.
  - Restricted-End Structures: Stacks (LIFO — push/pop at one end) and Queues (FIFO — enqueue at rear, dequeue at front).
• Non-Linear Collections: Elements connect in multi-way hierarchies (Trees) or arbitrary pairwise relations (Graphs).

2. Allocation Lifetime & Version Semantics
• Fixed-Capacity (Static) Layouts: Size determined at allocation time; predictable memory footprint with no allocator fragmentation.
• Resizable (Dynamic) Layouts: Capacity grows or shrinks at runtime (e.g., geometric array doubling or node-per-record heap allocation).
• Ephemeral vs. Persistent Structures:
  - Ephemeral structures overwrite state in place, discarding prior versions.
  - Persistent structures retain earlier snapshots via path copying (partial persistence allows reading old snapshots while writing only the latest; full persistence allows branching writes on any snapshot).`,
    keyPoints: [
      'Arrays compute addresses in O(1); linked lists require sequential traversal',
      'Stacks enforce LIFO order; Queues enforce FIFO order',
      'Persistent structures preserve prior states using immutable path copying',
    ],
  },
  {
    pageNumber: 3,
    title: 'Resource Accounting: RAM Model & Space Complexity',
    content: `1. The Random-Access Machine (RAM) Analytical Model
To compare algorithms independently of CPU clock speed, compiler flags, or operating-system scheduling, algorithm analysis uses the single-processor RAM model:
• Basic arithmetic, comparisons, assignments, and array indexing each take O(1) constant time.
• Loops and recursive calls accumulate cost proportionally to how many times their bodies execute.

2. Total Space vs. Auxiliary Space
• Input Space: Memory occupied by the caller-supplied input arguments.
• Auxiliary Space: Extra working memory allocated by the algorithm itself (loop counters, temporary buffers, and recursion call-stack frames).
• Total Space = Input Space + Auxiliary Space.

3. Worked Memory Accounting Example
Consider computing a rolling maximum over an array readings[0..n-1] of 32-bit integers:
  function maxReading(readings, n):
      best = readings[0]          // 1 scalar variable
      for i = 1 to n - 1:         // 1 loop counter
          if readings[i] > best:
              best = readings[i]
      return best

• Input Space: n integers -> Theta(n)
• Auxiliary Space: variables {n, best, i} -> 3 words -> O(1) in-place working memory.`,
    keyPoints: [
      'RAM model abstracts away hardware differences for fair algorithm comparison',
      'Auxiliary space excludes the input buffer and measures algorithm overhead',
      'Recursive algorithms must count call-stack frames in auxiliary space',
    ],
  },
  {
    pageNumber: 4,
    title: 'Operation Counting & Worst- vs. Average-Case Analysis',
    content: `1. Analytical Step Counting
Rather than timing a program with a wall clock (which varies across CPUs and background load), we express primitive operations as a function T(n) of input size n.

Example — Counting readings above a threshold in an array of length n:
  count = 0                         // executes 1 time
  for i = 0 to n - 1:               // condition evaluated (n + 1) times
      if readings[i] > threshold:   // evaluated n times
          count = count + 1         // executes between 0 and n times
  return count                      // executes 1 time

Total primitive steps:
• Minimum (no reading exceeds threshold): T_min(n) = 2n + 3
• Maximum (every reading exceeds threshold): T_max(n) = 3n + 3
Both expressions grow linearly with n, yielding Theta(n).

2. Input Distribution Cases
• Worst Case: Maximum work across all valid inputs of size n; provides a hard latency guarantee for real-time and production services.
• Best Case: Minimum work on the most favorable input; useful for checking adaptivity (e.g., Insertion Sort on nearly sorted input) but never a performance guarantee.
• Average Case: Expected cost over a stated probability distribution of inputs (or randomized algorithm coin flips).`,
    keyPoints: [
      'Operation counting produces hardware-independent cost polynomials',
      'Worst-case bounds provide reliable service-level guarantees',
      'Average-case analysis requires explicitly stating the input distribution',
    ],
  },
  {
    pageNumber: 5,
    title: 'Asymptotic Notation: Big-O, Big-Omega & Big-Theta',
    content: `Asymptotic notation classifies functions by their dominant growth rate as input size n approaches infinity, suppressing constant multipliers and lower-order terms.

1. Formal Definitions (for non-negative functions f(n), g(n))
• Big-O (Asymptotic Upper Bound):
  f(n) ∈ O(g(n)) if there exist positive constants c and n0 such that
  0 <= f(n) <= c · g(n) for all n >= n0.
  Meaning: f(n) grows no faster than g(n) up to a constant factor.

• Big-Omega (Asymptotic Lower Bound):
  f(n) ∈ Ω(g(n)) if there exist positive constants c and n0 such that
  0 <= c · g(n) <= f(n) for all n >= n0.
  Meaning: f(n) grows at least as fast as g(n) up to a constant factor.

• Big-Theta (Asymptotically Tight Bound):
  f(n) ∈ Θ(g(n)) if there exist positive constants c1, c2, and n0 such that
  0 <= c1 · g(n) <= f(n) <= c2 · g(n) for all n >= n0.
  Equivalently: f(n) ∈ O(g(n)) AND f(n) ∈ Ω(g(n)).

2. Common Misconception to Avoid
Big-O does NOT mean "worst case," and Big-Omega does NOT mean "best case."
You can state a Big-O upper bound on a best-case running time, or a Big-Omega lower bound on a worst-case running time (for example, any comparison sort requires Ω(n log n) comparisons in the worst case).`,
    keyPoints: [
      'Big-O = upper bound; Big-Omega = lower bound; Big-Theta = tight bound',
      'Asymptotic bounds describe function growth, independent of best/worst case',
      'Drop lower-order terms and leading constants when simplifying polynomials',
    ],
    diagramText: `Cost ^        / c2*g(n) (Upper)\n     |       /-- f(n)   (Actual)\n     |      /--- c1*g(n) (Lower)\n     +-----*-------------------> n\n          n0`,
  },
  {
    pageNumber: 6,
    title: 'Growth Rate Hierarchy & Loop Structure Patterns',
    content: `Understanding how common code patterns map to growth classes helps engineers spot scalability bottlenecks before deployment.

| Growth Class | Typical Code Structure | Ops for n = 1,000 | Ops for n = 1,000,000 |
| :--- | :--- | :--- | :--- |
| O(1) Constant | Hash lookup, array index | 1 | 1 |
| O(log n) Logarithmic | Halving search space (Binary Search) | ~10 | ~20 |
| O(n) Linear | Single sequential pass over n items | 1,000 | 1,000,000 |
| O(n log n) Linearithmic | Divide-and-conquer sort (Merge Sort) | ~10,000 | ~20,000,000 |
| O(n^2) Quadratic | Nested pair comparison loops | 1,000,000 | 10^12 (impractical) |
| O(n^3) Cubic | Triple nested loops (naive matrix mult.) | 10^9 | 10^18 |

Key Engineering Takeaways:
1. Halving input size each step (n -> n/2 -> n/4 -> ... -> 1) terminates in floor(log2 n) + 1 iterations.
2. Independent sequential loops ADD: O(n) + O(n) = O(n).
3. Nested dependent loops MULTIPLY: an outer loop of n iterations running an inner loop of i iterations executes n(n - 1)/2 = Θ(n^2) steps.`,
    keyPoints: [
      'O(log n) scales from 10 to 20 steps even when n grows 1,000x',
      'Sequential blocks add; nested loops multiply',
      'Quadratic O(n^2) algorithms become latency bottlenecks well before n = 10^5',
    ],
  },
  {
    pageNumber: 7,
    title: 'Linear Search & Sentinel Search Optimization',
    content: `1. Linear (Sequential) Search
When data is unordered or stored in a singly linked list without auxiliary indexes, locating a target key requires inspecting elements one by one until a match is found or the collection ends.

Pseudocode:
  function linearSearch(arr, n, target):
      for i = 0 to n - 1:
          if arr[i] == target:
              return i
      return -1

2. Fresh Worked Trace
Dataset: arr = [14, 37, 9, 52, 28, 63], Target = 52
• i = 0: arr[0] = 14 != 52
• i = 1: arr[1] = 37 != 52
• i = 2: arr[2] =  9 != 52
• i = 3: arr[3] = 52 == 52 -> Match found at index 3 (4 comparisons).

3. Sentinel Search Variation
Standard linear search performs TWO checks per iteration (i < n AND arr[i] != target). By temporarily saving arr[n - 1], overwriting arr[n - 1] with target, and scanning with while (arr[i] != target) i++, the loop bound check is eliminated. After the loop, restore arr[n - 1] and verify whether i < n - 1 or saved == target. Asymptotic time remains Θ(n), but branch overhead drops nearly in half.

4. Complexity Summary
• Best Case: O(1) (match at index 0)
• Average Case (uniform hit): (n + 1)/2 comparisons -> Θ(n)
• Worst Case (miss or last slot): n comparisons -> Θ(n)
• Auxiliary Space: O(1)`,
    keyPoints: [
      'Works on unsorted arrays and linked lists with O(1) auxiliary space',
      'Sentinel placement removes per-iteration index bounds checking',
      'Worst-case and average-case time complexity are both Θ(n)',
    ],
  },
  {
    pageNumber: 8,
    title: 'Binary Search: Invariants, Overflow Safety & Trace',
    content: `1. Precondition & Core Invariant
Binary search operates exclusively on a randomly accessible sequence sorted in monotonic order. It maintains an active index interval [low, high] satisfying the loop invariant:
  "If target exists in arr, its index lies within [low, high]."

2. Overflow-Safe Iterative Implementation
  function binarySearch(arr, n, target):
      low = 0, high = n - 1
      while low <= high:
          mid = low + floor((high - low) / 2)   // prevents 32-bit signed overflow
          if arr[mid] == target:
              return mid
          else if arr[mid] < target:
              low = mid + 1
          else:
              high = mid - 1
      return -1

3. Fresh Worked Trace
Sorted Dataset: arr = [12, 19, 27, 34, 41, 58, 73, 86], Target = 73
• Pass 1: low = 0, high = 7 -> mid = 3 -> arr[3] = 34 < 73 -> discard [0..3], low = 4
• Pass 2: low = 4, high = 7 -> mid = 5 -> arr[5] = 58 < 73 -> discard [4..5], low = 6
• Pass 3: low = 6, high = 7 -> mid = 6 -> arr[6] = 73 == 73 -> Match at index 6!

4. Complexity Analysis
• Recurrence: T(n) = T(n/2) + O(1) -> Worst & Average Case: Θ(log n)
• Best Case: O(1) (target equals initial midpoint)
• Auxiliary Space: O(1) iterative; O(log n) recursive call stack.`,
    keyPoints: [
      'Always compute mid = low + floor((high - low) / 2) to prevent integer overflow',
      'Requires sorted random-access storage (arrays, not linked lists)',
      'Worst-case search completes in at most floor(log2 n) + 1 comparisons',
    ],
  },
  {
    pageNumber: 9,
    title: 'Sorting Foundations: Stability, In-Place & Lower Bounds',
    content: `1. Why Sorting Is Foundational
Ordering records accelerates subsequent binary searches, deduplication, range scans, join algorithms in relational databases, and greedy scheduling.

2. Key Classification Properties
• Stability: A sorting algorithm is *stable* if two elements with equal sort keys retain their original relative input order. Stability is critical for multi-key sorting (e.g., sorting students by name, then stably by semester).
• In-Place Execution: Uses O(1) (or O(log n) stack) auxiliary memory beyond the input array.
• Adaptivity: Runs faster than its worst-case bound when the input is already partially ordered.
• Comparison vs. Non-Comparison:
  - Comparison sorts rely solely on pairwise <= queries (Selection, Bubble, Insertion, Merge, Quick, Heap).
  - Non-comparison sorts exploit key structure such as digits or bounded integer ranges (Counting, Radix, Bucket).

3. Information-Theoretic Lower Bound (Decision Tree Proof Sketch)
There are n! distinct permutations of n elements. A binary decision tree of height h has at most 2^h leaves. To distinguish all n! permutations, 2^h >= n!, so h >= log2(n!) = Ω(n log n) by Stirling's approximation. No comparison-based sort can beat Ω(n log n) worst-case comparisons.`,
    keyPoints: [
      'Stable sorts preserve equal-key ordering for chained multi-field sorts',
      'Decision-tree proof establishes Ω(n log n) lower bound for comparison sorts',
      'Non-comparison sorts bypass Ω(n log n) by inspecting key representation directly',
    ],
  },
  {
    pageNumber: 10,
    title: 'Selection Sort: Minimum-Write In-Place Selection',
    content: `1. Core Strategy
Selection Sort partitions the array into a growing sorted prefix arr[0..i-1] and an unsorted suffix arr[i..n-1]. On each pass i, it scans the unsorted suffix to locate the index minIdx of the smallest remaining element and performs at most one swap with arr[i].

2. Fresh Worked Trace
Input Array: [42, 17, 31, 8, 26]
• Pass 1 (i = 0): Minimum in [42, 17, 31, 8, 26] is 8 (idx 3). Swap idx 0 <-> 3.
  State: [ 8 | 17, 31, 42, 26 ]
• Pass 2 (i = 1): Minimum in [17, 31, 42, 26] is 17 (idx 1). Already in place.
  State: [ 8, 17 | 31, 42, 26 ]
• Pass 3 (i = 2): Minimum in [31, 42, 26] is 26 (idx 4). Swap idx 2 <-> 4.
  State: [ 8, 17, 26 | 42, 31 ]
• Pass 4 (i = 3): Minimum in [42, 31] is 31 (idx 4). Swap idx 3 <-> 4.
  Final Sorted Array: [ 8, 17, 26, 31, 42 ]

3. Engineering Profile
• Comparisons: Always n(n - 1)/2 -> Θ(n^2) in best, average, and worst cases (not adaptive).
• Swaps: At most (n - 1) -> O(n) writes, useful when flash/EEPROM writes are far more expensive than reads.
• Auxiliary Space: O(1) (in-place).
• Stability: Unstable in standard swap form (swapping a minimum across equal keys can invert their order).`,
    keyPoints: [
      'Always performs n(n - 1)/2 comparisons -> Θ(n^2) even on sorted input',
      'Minimizes array writes to at most n - 1 swaps',
      'In-place O(1) space, but not stable by default',
    ],
  },
  {
    pageNumber: 11,
    title: 'Bubble Sort & Early-Termination Optimization',
    content: `1. Core Strategy
Bubble Sort performs repeated sweeps across the unsorted prefix, comparing adjacent pairs (arr[j], arr[j + 1]) and swapping them whenever arr[j] > arr[j + 1]. Each complete pass guarantees that the largest remaining element settles into its final slot at the right boundary.

2. Early-Exit Adaptive Check
Tracking a boolean flag swapped during each pass lets the algorithm halt immediately once a full pass completes with zero swaps, lowering best-case time on already-sorted arrays from O(n^2) to O(n).

3. Fresh Worked Trace
Input Array: [29, 14, 35, 11]
• Pass 1 (j = 0..2):
  - Compare (29, 14) -> swap -> [14, 29, 35, 11]
  - Compare (29, 35) -> keep -> [14, 29, 35, 11]
  - Compare (35, 11) -> swap -> [14, 29, 11 | 35]  (35 locked)
• Pass 2 (j = 0..1):
  - Compare (14, 29) -> keep -> [14, 29, 11 | 35]
  - Compare (29, 11) -> swap -> [14, 11 | 29, 35]  (29 locked)
• Pass 3 (j = 0..0):
  - Compare (14, 11) -> swap -> [11 | 14, 29, 35]
Final Sorted Array: [11, 14, 29, 35]

4. Engineering Profile
• Best Case (with swapped flag): O(n) | Average & Worst Case: Θ(n^2)
• Auxiliary Space: O(1) | Stability: Stable (only swaps on strict inequality >).`,
    keyPoints: [
      'Strict > comparison preserves stability for equal keys',
      'Early-exit flag yields O(n) best-case performance on sorted arrays',
      'Primarily pedagogical; outperformed by Insertion Sort in practice',
    ],
  },
  {
    pageNumber: 12,
    title: 'Insertion Sort: Adaptive Shifting & Real-World Utility',
    content: `1. Core Strategy
Insertion Sort builds a sorted prefix arr[0..i-1] one item at a time. For each new element key = arr[i], it shifts larger elements in the sorted prefix one slot to the right and drops key into the vacated slot—avoiding unnecessary three-assignment swaps.

2. Fresh Worked Trace
Input Array: [34, 15, 27, 9, 21]
• Start: [ 34 | 15, 27, 9, 21 ]
• i = 1 (key = 15): Shift 34 right -> insert 15 at idx 0 -> [ 15, 34 | 27, 9, 21 ]
• i = 2 (key = 27): Shift 34 right; 15 <= 27 stop -> insert at idx 1 -> [ 15, 27, 34 | 9, 21 ]
• i = 3 (key = 9):  Shift 34, 27, 15 right -> insert at idx 0 -> [ 9, 15, 27, 34 | 21 ]
• i = 4 (key = 21): Shift 34, 27 right; 15 <= 21 stop -> insert at idx 2 -> [ 9, 15, 21, 27, 34 ]

3. Inversion Count Relationship
If an array contains I inversions (pairs p < q with arr[p] > arr[q]), Insertion Sort performs exactly Θ(n + I) operations. Thus, when input is nearly sorted (I = O(n)), Insertion Sort runs in linear time!

4. Practical Production Role
Modern hybrid library sorts (such as Timsort in Python/Java and Introsort in C++ STL) switch to Insertion Sort for small partitions (typically n <= 16 to 32) due to minimal overhead and optimal cache behavior.
• Time: Best O(n), Average/Worst Θ(n^2) | Space: O(1) | Stable: Yes.`,
    keyPoints: [
      'Running time Θ(n + I) adapts directly to input inversion count',
      'Uses half-swaps (shifts) rather than full 3-move swaps',
      'Widely used as the base-case sorter inside Timsort and Introsort',
    ],
  },
  {
    pageNumber: 13,
    title: 'Merge Sort: Divide-and-Conquer Decomposition & Merging',
    content: `1. Divide-and-Conquer Blueprint
Merge Sort guarantees O(n log n) worst-case execution by unconditionally splitting the workload into balanced halves:
  1. Divide: Compute mid = low + floor((high - low) / 2).
  2. Conquer: Recursively sort arr[low..mid] and arr[mid+1..high] until sub-arrays have length <= 1.
  3. Combine (Merge): Sweep two pointers across both sorted halves, writing the smaller element (<= on left for stability) into an auxiliary buffer, then copy back.

2. Fresh Worked Trace
Input Array: [45, 18, 62, 29, 11, 37]
Splitting Phase:
              [45, 18, 62, 29, 11, 37]
                 /                 \\
          [45, 18, 62]         [29, 11, 37]
           /       \\            /       \\
       [45, 18]    [62]     [29, 11]    [37]
        /   \\                /   \\
      [45]  [18]           [29]  [11]

Merging Phase:
• [45] + [18] -> [18, 45] ; merge with [62] -> [18, 45, 62]
• [29] + [11] -> [11, 29] ; merge with [37] -> [11, 29, 37]
• Final Merge: [18, 45, 62] + [11, 29, 37] -> [11, 18, 29, 37, 45, 62]

3. Recurrence & Engineering Profile
• Recurrence: T(n) = 2T(n/2) + Θ(n) -> By Master Theorem (Case 2): Θ(n log n) in ALL cases.
• Auxiliary Space: O(n) for arrays (O(log n) stack + O(1) extra nodes for linked lists).
• Stability: Stable. Ideal for external disk sorting of datasets larger than RAM.`,
    keyPoints: [
      'T(n) = 2T(n/2) + Θ(n) solves to guaranteed Θ(n log n) across all inputs',
      'Stable and well suited to linked lists and external disk merge-sorting',
      'Requires O(n) auxiliary merge buffer for contiguous arrays',
    ],
  },
  {
    pageNumber: 14,
    title: 'Quick Sort: Partition Invariants & Pivot Strategy',
    content: `1. Core Strategy
Unlike Merge Sort (which does work during the merge step), Quick Sort does its work during the *partition* step: it selects a pivot element p and rearranges the sub-array in place so that all elements <= p sit to its left and all elements > p sit to its right, placing p at its final sorted index.

2. Fresh Worked Trace (Lomuto Partition with Last-Element Pivot)
Input Array: [33, 12, 48, 21, 57, 19, 30]
• Pivot = 30:
  Elements <= 30: [12, 21, 19] | Pivot: [30] | Elements > 30: [33, 48, 57]
• Left Sub-array [12, 21, 19], Pivot = 19:
  Left: [12] | Pivot: [19] | Right: [21]  -> [12, 19, 21]
• Right Sub-array [33, 48, 57], Pivot = 57:
  Left: [33, 48] -> Pivot 48 -> [33, 48] | Pivot: [57] -> [33, 48, 57]
• Combined In-Place Result: [12, 19, 21, 30, 33, 48, 57]

3. Avoiding O(n^2) Degeneracy
Always picking the first or last element causes Θ(n^2) behavior on already-sorted or reverse-sorted arrays. Production implementations prevent this via:
• Randomized pivot selection or Median-of-Three (first, middle, last).
• Recursing on the smaller partition first and iterating on the larger one to cap stack depth at O(log n).
• Three-way partitioning (Dutch National Flag) when many duplicate keys exist.

4. Complexity Summary
• Best & Average Case: Θ(n log n) | Worst Case: O(n^2)
• Auxiliary Space: O(log n) expected stack | Stability: Unstable in standard in-place form.`,
    keyPoints: [
      'In-place partitioning gives strong CPU cache locality and fast average runtime',
      'Randomized or median-of-three pivot selection mitigates sorted-input O(n^2) risk',
      'Tail-call elimination on the larger partition bounds call stack to O(log n)',
    ],
  },
  {
    pageNumber: 15,
    title: 'Radix Sort: Non-Comparison Digit-Wise Sorting',
    content: `1. Bypassing the Ω(n log n) Comparison Barrier
Radix Sort orders fixed-width integers or strings without comparing whole keys directly. Least Significant Digit (LSD) Radix Sort processes one digit position at a time—from units to most significant digit—using a *stable* bucket subroutine (typically Counting Sort) on each pass. Stability ensures that ties on higher-order digits preserve the ordering established by earlier lower-order passes.

2. Fresh Worked Trace (Base b = 10, d = 3 digits)
Input Array: [418, 27, 503, 92, 145, 6]
Zero-Padded View: [418, 027, 503, 092, 145, 006]

• Pass 1 (1s digit — stable distribution into buckets 0..9):
  2: 092 | 3: 503 | 5: 145 | 6: 006 | 7: 027 | 8: 418
  After Pass 1: [092, 503, 145, 006, 027, 418]

• Pass 2 (10s digit — ties preserve Pass 1 order):
  0: 503, 006 | 1: 418 | 2: 027 | 4: 145 | 9: 092
  After Pass 2: [503, 006, 418, 027, 145, 092]

• Pass 3 (100s digit — ties preserve Pass 2 order):
  0: 006, 027, 092 | 1: 145 | 4: 418 | 5: 503
  Final Sorted Array: [6, 27, 92, 145, 418, 503]

3. Complexity Analysis
• Time Complexity: Θ(d · (n + b)), where d is digit count and b is radix/base.
• Auxiliary Space: Θ(n + b) | Stability: Stable.`,
    keyPoints: [
      'Requires a stable per-digit pass (Counting Sort) to preserve lower-digit order',
      'Runs in linear time Θ(n) when digit count d and base b are bounded constants',
      'Choice of base b (e.g., 256 byte-wise radix) balances pass count vs. histogram memory',
    ],
  },
  {
    pageNumber: 16,
    title: 'Comparative Decision Matrix & Academic References',
    content: `1. Algorithm Selection Summary

| Algorithm | Best Time | Avg Time | Worst Time | Aux. Space | Stable? | Best Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Linear Search | O(1) | Θ(n) | Θ(n) | O(1) | N/A | Small or unsorted lists |
| Binary Search | O(1) | Θ(log n) | Θ(log n) | O(1) | N/A | Static sorted arrays |
| Selection Sort | Θ(n^2) | Θ(n^2) | Θ(n^2) | O(1) | No | Minimizing swap writes |
| Bubble Sort* | O(n) | Θ(n^2) | Θ(n^2) | O(1) | Yes | Teaching / tiny inputs |
| Insertion Sort | O(n) | Θ(n^2) | Θ(n^2) | O(1) | Yes | Nearly sorted / small slices |
| Merge Sort | Θ(n log n) | Θ(n log n) | Θ(n log n) | O(n) | Yes | Guaranteed worst case / external sort |
| Quick Sort | Θ(n log n) | Θ(n log n) | O(n^2) | O(log n) | No | General in-memory array sort |
| Radix Sort | Θ(d(n+b)) | Θ(d(n+b)) | Θ(d(n+b)) | Θ(n+b) | Yes | Fixed-width integer / key batches |

*With early-exit swapped flag enabled.

2. Academic & Textbook References (Further Reading)
1. T. H. Cormen, C. E. Leiserson, R. L. Rivest, and C. Stein, *Introduction to Algorithms*, 4th ed., MIT Press, 2022 (Chapters 2, 3, 7, 8).
2. D. E. Knuth, *The Art of Computer Programming, Vol. 3: Sorting and Searching*, 2nd ed., Addison-Wesley, 1998.
3. R. Sedgewick and K. Wayne, *Algorithms*, 4th ed., Addison-Wesley, 2011 (Chapter 2).
4. M. A. Weiss, *Data Structures and Algorithm Analysis in C++*, 4th ed., Pearson, 2014.`,
    keyPoints: [
      'Match sorting choice to stability, memory budget, and input distribution',
      'All mathematical bounds above follow standard peer-reviewed algorithm analysis',
      'Consult cited textbooks for formal proofs of Master Theorem and Stirling bounds',
    ],
  },
];

export const DSA_HASHING_PAGES: PdfPageContent[] = [
  {
    pageNumber: 1,
    title: 'Direct-Address Tables vs. Hash Tables',
    content: `Unit II: Hashing, Dynamic Indexing, and Probabilistic Skip Lists

1. Engineering Motivation: Fast Dictionary Lookups
Many core software components—database indexes, compiler symbol tables, session caches, and DNS resolvers—require a Dictionary ADT supporting three primary operations by key: Insert(k, v), Lookup(k), and Delete(k).

• Unsorted Array / Linked List: O(n) lookup.
• Balanced Binary Search Tree (AVL / Red-Black): O(log n) worst-case lookup, insert, and delete.
• Direct-Address Array: If keys belong to a small integer range {0, 1, ..., U - 1}, storing record k at table[k] achieves O(1) worst-case access. However, when keys are 64-bit identifiers or strings (U >> actual stored records n), allocating an array of size U wastes gigabytes of unused memory.

2. The Hash Table Solution
A Hash Table compresses the huge key universe U into a compact array T[0..m - 1] of size m = Θ(n) using a deterministic mapping function:
  h : U -> {0, 1, ..., m - 1}
Under a well-chosen hash function and controlled occupancy, Insert, Lookup, and Delete achieve O(1) expected time while consuming O(n) memory.`,
    keyPoints: [
      'Direct addressing achieves O(1) time but fails when universe U >> n',
      'Hash functions map arbitrary keys into compact slot indices 0..m-1',
      'Target performance: O(1) expected time with O(n) storage footprint',
    ],
    diagramText: `[ Key Universe U ] ──(Hash Function h(k))──> [ Compact Table T[0..m-1] ] ──> [ Stored Record ]`,
  },
  {
    pageNumber: 2,
    title: 'Core Hashing Terminology & Load Factor Analysis',
    content: `Precision in hashing terminology is essential when reasoning about collision behavior and memory sizing:

• Table Size (m): Total number of addressable buckets/slots in the underlying array.
• Stored Record Count (n): Number of active key-value entries currently held in the table.
• Bucket & Slot: A bucket is a storage unit addressed by a hash value; in disk-backed hash files each bucket may hold s >= 1 record slots.
• Load Factor (α): The occupancy ratio measuring how full the table is:
    α = n / m   (or α = n / (b · s) for multi-slot buckets)
  - In Separate Chaining, α represents the average linked-list length per bucket and may exceed 1.
  - In Open Addressing, every item occupies a table slot directly, so α must strictly satisfy 0 <= α <= 1.
• Collision: Occurs whenever two distinct keys k1 != k2 map to the same home bucket: h(k1) = h(k2). By the Pigeonhole Principle, collisions are mathematically unavoidable whenever |U| > m.
• Synonyms: Distinct keys that share the same home hash index.
• Probe Sequence: The deterministic sequence of alternate indices inspected when resolving a collision in Open Addressing.
• Overflow: Attempting to insert into a bucket or fixed table that has reached full capacity.`,
    keyPoints: [
      'Load factor α = n / m governs average probe count and chain length',
      'Collisions occur whenever h(k1) = h(k2) for k1 != k2',
      'Open addressing requires α < 1; separate chaining tolerates α >= 1',
    ],
  },
  {
    pageNumber: 3,
    title: 'Hash Function Design: Division & Multiplication Methods',
    content: `A strong non-cryptographic hash function for data structures should (a) compute in O(1) time, (b) depend on every bit/character of the key, and (c) distribute real-world key patterns uniformly across {0..m - 1}.

1. Division Method
  h(k) = k mod m
• Choosing m: Avoid powers of 2 (since k mod 2^p keeps only the lowest p bits) and powers of 10 (for decimal keys). Selecting a prime m far from exact powers of 2 reduces systematic collisions.
• Fresh Worked Example (m = 13):
  - k = 104 -> 104 mod 13 = 0  -> Slot [0]
  - k = 119 -> 119 mod 13 = 2  -> Slot [2]
  - k = 207 -> 207 mod 13 = 12 -> Slot [12]

2. Multiplication Method (Knuth)
  h(k) = floor( m · ((k · A) mod 1) ),   where 0 < A < 1
• Advantage: Table size m is unconstrained and can be a convenient power of 2 (allowing bit-shift extraction in hardware).
• Donald Knuth suggested A ≈ (sqrt(5) - 1) / 2 ≈ 0.6180339887 (inverse golden ratio) to spread sequential keys evenly.
• Fresh Worked Example (k = 53, m = 16, A = 0.618034):
  - k · A = 53 × 0.618034 = 32.755802
  - Fractional part = 0.755802
  - floor(16 × 0.755802) = floor(12.0928) = 12 -> Slot [12]`,
    keyPoints: [
      'Division method works best with prime m not close to 2^p',
      'Multiplication method works cleanly with power-of-2 table sizes',
      'Bit-mixing across the full key prevents clustered hashes on structured IDs',
    ],
  },
  {
    pageNumber: 4,
    title: 'Folding, Mid-Square & Universal Hash Families',
    content: `1. Folding Method
Useful for multi-word keys (e.g., 8-digit account codes or strings): partition the key into fixed-width chunks and combine them via addition or bitwise XOR before applying mod m.
• Fresh Worked Example (key = 48129304, 4-digit chunks, m = 10000):
  - Split into 4812 and 9304 -> 4812 + 9304 = 14116 -> 14116 mod 10000 = 4116.

2. Mid-Square Method
Square the integer key k and extract the middle r digits/bits of k^2. Because middle bits depend on almost every input digit during multiplication, small input differences propagate into the hash index.
• Fresh Worked Example (key = 247, m = 1000):
  - 247^2 = 61009 -> middle 3 digits = 100 -> Slot [100].

3. Universal Hashing (Carter & Wegman, 1979)
For *any* fixed deterministic hash function h, an adversary can craft n keys that all collide in one bucket, degrading a web server's hash table to O(n) per request (Hash-Flooding DoS).
Universal hashing prevents this by choosing h uniformly at random at table initialization from a universal family H satisfying:
  Pr[h(x) = h(y)] <= 1 / m   for every distinct pair x != y.
A standard prime-field construction picks prime p > max key, random a ∈ {1..p-1}, random b ∈ {0..p-1}:
  h_{a,b}(k) = ((a · k + b) mod p) mod m`,
    keyPoints: [
      'Folding & mid-square mix all digits of large keys into compact indices',
      'Any fixed hash function is vulnerable to adversarial worst-case inputs',
      'Universal hashing guarantees O(1) expected lookup against arbitrary inputs',
    ],
  },
  {
    pageNumber: 5,
    title: 'Collision Resolution I: Separate Chaining',
    content: `1. Mechanism
Each bucket T[i] holds a pointer to a secondary dynamic container (commonly a singly or doubly linked list) storing all keys that hash to index i.

2. Fresh Worked Example
Table size m = 7, h(k) = k mod 7, Keys = {18, 25, 32, 41, 50, 11}
• 18 mod 7 = 4 -> T[4]: [18]
• 25 mod 7 = 4 -> T[4]: [25] -> [18]
• 32 mod 7 = 4 -> T[4]: [32] -> [25] -> [18]
• 41 mod 7 = 6 -> T[6]: [41]
• 50 mod 7 = 1 -> T[1]: [50]
• 11 mod 7 = 4 -> T[4]: [11] -> [32] -> [25] -> [18]

3. Performance Analysis (Simple Uniform Hashing Assumption)
• Insert (at list head): O(1) worst-case (or O(1 + α) if checking duplicates first).
• Unsuccessful Search: Θ(1 + α) expected time.
• Successful Search: Θ(1 + α / 2) = Θ(1 + α) expected time.
• Worst Case (all keys collide into one bucket): Θ(n).

4. Trade-offs
• Strengths: Simple deletion, graceful degradation when α > 1, insensitive to prime vs. composite m.
• Weaknesses: Extra memory per node for pointers; linked-list traversal causes CPU cache misses compared to contiguous probing.`,
    keyPoints: [
      'Expected search time under uniform hashing is Θ(1 + α)',
      'Supports straightforward deletion without tombstone markers',
      'Note: Java HashMap converts long chains (>= 8 nodes) into balanced trees for O(log n) worst-case defense',
    ],
  },
  {
    pageNumber: 6,
    title: 'Collision Resolution II: Open Addressing & Linear Probing',
    content: `1. Open Addressing Concept
All records live directly inside the table array T[0..m - 1] with zero external linked-list pointers. When slot h(k) is occupied, the table inspects a deterministic probe sequence h(k, 0), h(k, 1), ..., h(k, m - 1) until an empty slot (insert) or matching key (lookup) is reached.

2. Linear Probing
  h(k, i) = (h'(k) + i) mod m,   for i = 0, 1, ..., m - 1

Fresh Worked Trace (m = 11, h'(k) = k mod 11):
Insert Keys = {24, 35, 46, 15, 57}
• insert(24): 24 mod 11 = 2 -> Slot [2] (1 probe)
• insert(35): 35 mod 11 = 2 (Occupied) -> Slot [3] (2 probes)
• insert(46): 46 mod 11 = 2 (Occ), 3 (Occ) -> Slot [4] (3 probes)
• insert(15): 15 mod 11 = 4 (Occ) -> Slot [5] (2 probes)
• insert(57): 57 mod 11 = 2 (Occ), 3, 4, 5 (Occ) -> Slot [6] (5 probes)

3. Primary Clustering & Tombstone Deletion
• Primary Clustering: Notice how key 15 (home slot 4) merged into the contiguous block started at slot 2, causing key 57 to traverse 5 slots. Long occupied runs grow disproportionately faster because any key hashing inside the run extends its tail.
• Deletion Caveat: Marking a deleted slot simply EMPTY breaks lookup chains for later displaced keys! Open addressing therefore marks deleted slots with a special TOMBSTONE sentinel (skipped during search, reusable during insert) or uses backward-shift deletion.`,
    keyPoints: [
      'Excellent CPU cache locality at low load factors (α <= 0.5)',
      'Suffers from primary clustering as α approaches 1',
      'Deletions require TOMBSTONE markers or backward-shifting to preserve probe chains',
    ],
  },
  {
    pageNumber: 7,
    title: 'Quadratic Probing & Secondary Clustering',
    content: `1. Breaking Primary Clusters
Quadratic probing spaces successive probes quadratically instead of stepping by +1:
  h(k, i) = (h'(k) + c1·i + c2·i^2) mod m
A common simplified form uses c1 = 0, c2 = 1:
  h(k, i) = (h'(k) + i^2) mod m,   for i = 0, 1, 2, ...

2. Fresh Worked Trace (m = 11, h'(k) = k mod 11)
Insert Keys = {15, 26, 37, 48, 59}
• insert(15): 15 mod 11 = 4 -> Slot [4] (1 probe)
• insert(26): 26 mod 11 = 4 (Occ) -> (4 + 1^2) mod 11 = 5 -> Slot [5] (2 probes)
• insert(37): 37 mod 11 = 4 (Occ) -> 5 (Occ) -> (4 + 2^2) mod 11 = 8 -> Slot [8] (3 probes)
• insert(48): 48 mod 11 = 4 (Occ) -> 5, 8 (Occ) -> (4 + 3^2) mod 11 = 2 -> Slot [2] (4 probes)
• insert(59): 59 mod 11 = 4 (Occ) -> 5, 8, 2 (Occ) -> (4 + 4^2) mod 11 = 9 -> Slot [9] (5 probes)

3. Guaranteeing Probe Coverage & Secondary Clustering
• Slot Guarantee Theorem: With h(k, i) = (h'(k) + i^2) mod m, if m is prime and the table is at most half full (α <= 0.5), the first ceil(m / 2) probes are guaranteed distinct, so insertion always finds an empty slot. (With c1 = c2 = 1/2 and m = 2^p, all m slots are visited.)
• Secondary Clustering: Distinct keys sharing the exact same initial home index h'(k) still follow the identical quadratic probe path.`,
    keyPoints: [
      'Eliminates primary clustering runs caused by +1 linear steps',
      'Prime m and load factor α <= 0.5 guarantee an open slot is found',
      'Keys with identical h\'(k) still share the same probe sequence (secondary clustering)',
    ],
  },
  {
    pageNumber: 8,
    title: 'Double Hashing: Key-Dependent Probe Increments',
    content: `1. Eliminating Both Primary and Secondary Clustering
Double hashing computes a second independent hash function h2(k) that supplies a key-specific step stride:
  h(k, i) = (h1(k) + i · h2(k)) mod m,   for i = 0, 1, ..., m - 1

2. Validity Requirements for h2(k)
To guarantee that the probe sequence visits all m table slots before repeating:
  1. h2(k) must NEVER evaluate to 0 (otherwise every probe hits h1(k) forever).
  2. gcd(h2(k), m) must equal 1 (h2(k) and m are relatively prime).
Standard choices:
• Choose prime m and set h2(k) = q - (k mod q) for a prime q < m.
• Or choose m = 2^p and ensure h2(k) always produces an odd integer.

3. Fresh Worked Trace (m = 11, h1(k) = k mod 11, h2(k) = 7 - (k mod 7))
Insert Keys = {24, 35, 46, 57} (all have h1(k) = 2!)
• insert(24): h1(24) = 2 -> Slot [2] (1 probe)
• insert(35): h1(35) = 2 (Occ), h2(35) = 7 - (35 mod 7) = 7 -> (2 + 7) mod 11 = 9 -> Slot [9] (2 probes)
• insert(46): h1(46) = 2 (Occ), h2(46) = 7 - (46 mod 7) = 3 -> (2 + 3) mod 11 = 5 -> Slot [5] (2 probes)
• insert(57): h1(57) = 2 (Occ), h2(57) = 7 - (57 mod 7) = 6 -> (2 + 6) mod 11 = 8 -> Slot [8] (2 probes)
Notice that despite four synonyms sharing home slot 2, each followed a distinct stride!`,
    keyPoints: [
      'Generates Θ(m^2) distinct probe sequences instead of Θ(m)',
      'Requires h2(k) != 0 and gcd(h2(k), m) = 1',
      'Approximates uniform open-addressing probe bounds: 1 / (1 - α) unsuccessful probes',
    ],
  },
  {
    pageNumber: 9,
    title: 'Dynamic Resizing (Rehashing) & Amortized Cost',
    content: `1. Why Fixed Table Sizes Fail in Growing Systems
As stored items n increase, load factor α = n / m rises:
• In Open Addressing, expected unsuccessful probes grow as ~1 / (1 - α). At α = 0.5 probes average 2; at α = 0.9 probes jump to 10; at α = 0.99 probes reach 100.
• Rehashing preserves O(1) latency by allocating a larger array (typically ~2x current capacity, rounded to the next prime if using division hashing) whenever α crosses a threshold (commonly 0.5–0.7 for open addressing, 0.75–1.0 for chaining) and re-inserting all active keys using the new modulus.

2. Amortized Analysis (Why O(n) Rehash Still Yields O(1) Per Insert)
Suppose capacity doubles at powers of 2 (1 -> 2 -> 4 -> 8 -> ... -> n).
• Each regular insertion takes O(1) work.
• Rehash events across n insertions copy 1 + 2 + 4 + ... + n/2 < n elements in total.
• Total work across n insertions is n + (< n) = O(n), so the amortized cost per insertion is O(n) / n = O(1).

3. Practical Caveat: Tail Latency & Incremental Rehashing
In latency-sensitive systems (such as Redis), pausing for a single O(n) rehash spikes tail latency. Production engines use *incremental rehashing*: maintaining both old and new tables temporarily and migrating a small batch of buckets on each subsequent read/write.`,
    keyPoints: [
      'Geometric growth (2x) keeps amortized insertion cost at O(1)',
      'Rehashing also purges accumulated TOMBSTONE slots in open addressing',
      'Incremental rehashing eliminates stop-the-world latency spikes in production servers',
    ],
  },
  {
    pageNumber: 10,
    title: 'Extendible Hashing for Disk-Backed Storage',
    content: `1. Problem with Static Hashing on Disk
Rehashing a multi-gigabyte database table requires rewriting every disk page at once. Extendible Hashing (Fagin, Nievergelt, Pippenger, & Strong, 1979) avoids full-table rehashes by introducing an in-memory directory of pointers indexed by a prefix (or suffix) of key hash bits.

2. Structural Components
• Global Depth (D): Number of hash bits used to index the directory (directory contains 2^D entries).
• Local Depth (d_i <= D): Number of hash bits shared by all keys stored in bucket i. Multiple directory slots share one bucket whenever d_i < D.

3. Fresh Worked Trace (Bucket Capacity = 2, using Least Significant Bits)
Start: D = 1 -> Dir [0] -> B0 (d=1), Dir [1] -> B1 (d=1)
Keys (4-bit binary): 5 (0101), 13 (1101), 9 (1001), 2 (0010), 10 (1010)
• Insert 5 (..1) -> B1 = {5}; Insert 13 (..1) -> B1 = {5, 13} (full).
• Insert 9 (..01) -> B1 overflows! Since d(B1) == D == 1, double directory to D = 2 (entries 00, 01, 10, 11), split B1 into two buckets with d = 2:
  - [01] -> {5, 13, 9}? All end in 01! Still overflows -> double to D = 3 (3 LSBs):
    - [101] -> {5, 13} (d=3)
    - [001] -> {9} (d=3)
  - Meanwhile untouched even buckets [000, 010, 100, 110] still share B0 (d=1) without ever touching disk!
• Insert 2 (010) and 10 (010) -> B0 = {2, 10} (no extra split needed).

4. Key Benefit
Lookups require at most 2 disk I/Os (1 if directory is cached in RAM), and overflow splits affect only ONE bucket instead of the entire file.`,
    keyPoints: [
      'Global Depth D sizes the directory (2^D pointers); Local Depth d <= D tracks each bucket',
      'Bucket overflow splits only the affected bucket; directory doubles only when d == D',
      'Guarantees O(1) disk reads per lookup without full-file rehashing',
    ],
  },
  {
    pageNumber: 11,
    title: 'Skip Lists: Randomized Multi-Level Search Structures',
    content: `1. Design Intuition (William Pugh, 1990)
Hash tables offer O(1) point lookups but cannot efficiently answer ordered range queries (e.g., "find all scores between 75 and 90"). Balanced binary search trees (AVL, Red-Black) support ordered queries in O(log n) time but require complex tree rotations and coarse locking under concurrency.
A Skip List achieves O(log n) expected search, insert, and delete on sorted data by layering probabilistic "express lanes" atop a standard sorted linked list.

2. Probabilistic Level Promotion
• Level 0 contains every element in sorted order.
• When inserting a new key, it always enters Level 0, and repeatedly flips a fair coin (probability p = 1/2): on heads, the node is promoted to the next level up (capped at maxLevel).
• Consequently, roughly n/2 nodes appear at Level 1, n/4 at Level 2, and O(1) nodes at Level log2(n).

3. Search Mechanics
Start at the highest express level on the header sentinel:
  1. Advance forward while the next node's key is strictly less than target.
  2. Drop down one level when advancing would overshoot target (or hit NULL).
  3. Repeat until Level 0 determines whether target is present.

4. Complexity & Production Systems
• Expected Search / Insert / Delete: O(log n) | Expected Space: O(n) (average 2 pointers/node for p = 1/2).
• Real-World Use: Redis Sorted Sets (ZSET), LevelDB/RocksDB MemTables, and Java ConcurrentSkipListMap (favored because local pointer updates enable lock-free concurrency).`,
    keyPoints: [
      'Combines sorted range-query support with simpler concurrency than balanced trees',
      'Coin-flip level promotion (p = 1/2) gives O(log n) expected search height',
      'Powers Redis ZSETs, RocksDB/LevelDB MemTables, and concurrent sorted maps',
    ],
    diagramText: `L2: HEAD ────────────────────> [30] ────────────────────> NULL\nL1: HEAD ─────────> [15] ────> [30] ─────────> [48] ────> NULL\nL0: HEAD -> [8] --> [15] -> [22] -> [30] -> [41] -> [48] -> NULL`,
  },
  {
    pageNumber: 12,
    title: 'Hashing Strategy Matrix & Academic References',
    content: `1. Selecting the Right Indexing Structure

| Technique | Lookup (Avg) | Lookup (Worst) | Ordered Range Scan? | Primary Strength / Watchout |
| :--- | :--- | :--- | :--- | :--- |
| Separate Chaining | Θ(1 + α) | Θ(n) | No | Simple deletes, tolerates α > 1 |
| Linear Probing | O(1) (α < 0.7) | Θ(n) | No | Best cache locality; primary clustering |
| Quadratic Probing | O(1) (α <= 0.5) | Θ(n) | No | Avoids primary clustering; needs prime m |
| Double Hashing | O(1) (α < 0.8) | Θ(n) | No | Minimal clustering; extra hash calc |
| Extendible Hashing | 1–2 Disk I/Os | 2 Disk I/Os | No | Disk-friendly; no global rehash pauses |
| Skip List | O(log n) | O(n) (negligible) | Yes | Lock-free concurrency & range queries |

2. Academic & Primary Literature References
1. T. H. Cormen, C. E. Leiserson, R. L. Rivest, and C. Stein, *Introduction to Algorithms*, 4th ed., MIT Press, 2022 (Chapter 11: Hash Tables).
2. D. E. Knuth, *The Art of Computer Programming, Vol. 3: Sorting and Searching*, 2nd ed., Addison-Wesley, 1998 (Section 6.4: Hashing).
3. J. L. Carter and M. N. Wegman, "Universal Classes of Hash Functions," *Journal of Computer and System Sciences*, vol. 18, no. 2, pp. 143–154, 1979.
4. R. Fagin, J. Nievergelt, N. Pippenger, and H. R. Strong, "Extendible Hashing — A Fast Access Method for Dynamic Files," *ACM Transactions on Database Systems*, vol. 4, no. 3, pp. 315–344, 1979.
5. W. Pugh, "Skip Lists: A Probabilistic Alternative to Balanced Trees," *Communications of the ACM*, vol. 33, no. 6, pp. 668–676, 1990.`,
    keyPoints: [
      'Use hash tables for O(1) point lookups; use Skip Lists or B+ Trees for range scans',
      'Always monitor load factor and apply universal/salted hashing on untrusted inputs',
      'Primary peer-reviewed papers are cited above for formal proofs and deeper study',
    ],
  },
];
