import Link from "next/link"

export function CompetitiveProgrammingLeetcodeJourney2027Body() {
  return (
    <>
      <p>
        I have solved more than <strong>1,150 problems on LeetCode</strong> in C++. That single
        sentence has opened more conversations than any line on my CV. It has also taught me a
        less comfortable lesson: the number means very little by itself. What matters is what
        happened inside my head while I earned it: how I break down a problem, how I pick a data
        structure, how I notice the edge case that breaks a naive solution, and how I stay calm
        when a timer is running.
      </p>
      <p>
        This article is a complete, honest look at competitive programming: what it is, what it
        teaches, what it does not teach, how my own LeetCode journey unfolded, and what data
        structures and algorithms (DSA) look like as we move into 2027. It is written for students,
        self-taught developers, career switchers, and working engineers who want a clear answer to
        one question: <em>is this worth my time, and if yes, how should I do it?</em>
      </p>

      <h2 id="what-is-competitive-programming">What Competitive Programming Actually Is</h2>
      <p>
        Competitive programming is a sport built on a simple loop. You receive a written problem
        with exact input and output rules. You write a program that reads the input, solves the
        problem, and prints the right answer. A judge runs your code against hidden test cases
        under strict time and memory limits. Your submission is marked correct only when every
        test passes and your program finishes inside the limit.
      </p>
      <p>
        That is different from everyday software work in three important ways:
      </p>
      <ul>
        <li>
          <strong>The problem is fully specified.</strong> In real projects, requirements are
          fuzzy and change weekly. In competitive programming, the rules are fixed and complete.
        </li>
        <li>
          <strong>Correctness is binary.</strong> A feature can be 95% done. A competitive
          programming solution is either accepted or wrong. There is no partial credit in your
          head when the judge says “Wrong Answer”.
        </li>
        <li>
          <strong>Complexity is part of correctness.</strong> A solution that gives the right
          answer but takes ten seconds on a large input is considered wrong. This forces you to
          think about scale, not just behavior.
        </li>
      </ul>

      <h3>Common contest formats</h3>
      <p>
        The same skill is tested in several formats. Each has a different rhythm:
      </p>
      <ul>
        <li>
          <strong>LeetCode contests:</strong> weekly and biweekly timed sets of four problems,
          usually easy to hard, with a rating system. LeetCode also hosts a huge library of
          interview-style problems organized by topic and company.
        </li>
        <li>
          <strong>Codeforces rounds:</strong> short contests with tricky math, greedy, and
          implementation problems. The rating system is well known and quite competitive.
        </li>
        <li>
          <strong>AtCoder contests:</strong> clean problem statements and a strong focus on
          algorithmic depth, especially for beginners through advanced competitors.
        </li>
        <li>
          <strong>CodeChef, HackerRank, and similar platforms:</strong> a mix of timed contests,
          interview preparation tracks, and practice libraries.
        </li>
        <li>
          <strong>ICPC and team contests:</strong> university teams share one computer and solve
          a set of problems in a few hours. This format adds strategy, communication, and team
          division of work.
        </li>
      </ul>
      <p>
        Most platforms use a rating that works roughly like chess: you gain points when you beat
        expectations and lose points when you do worse. A rating is a fun way to measure progress,
        but it is noisy. One bad contest can drop it, one good contest can spike it. Use it as a
        signal, not as an identity.
      </p>

      <h2 id="the-core-toolkit">The Core Toolkit: What DSA Really Means</h2>
      <p>
        Data structures are ways to organize data. Algorithms are step-by-step methods to process
        that data. That sounds academic until you see the difference in practice. Searching
        through a sorted list with binary search takes about 20 checks for a million items.
        Scanning the same list one by one can take a million checks. Same answer, wildly different
        cost.
      </p>
      <p>
        We describe that cost with Big-O notation. It is not scary math. It answers one question:
        <em>when the input grows, how does the work grow?</em>
      </p>
      <table>
        <thead>
          <tr>
            <th>Notation</th>
            <th>Plain meaning</th>
            <th>Typical example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>O(1)</code>
            </td>
            <td>Constant. Work does not depend on input size.</td>
            <td>Hash map lookup, array index access</td>
          </tr>
          <tr>
            <td>
              <code>O(log n)</code>
            </td>
            <td>Grows very slowly. Each step cuts the problem in half.</td>
            <td>Binary search, balanced tree lookup</td>
          </tr>
          <tr>
            <td>
              <code>O(n)</code>
            </td>
            <td>Work grows in line with the input.</td>
            <td>One pass over an array</td>
          </tr>
          <tr>
            <td>
              <code>O(n log n)</code>
            </td>
            <td>Slightly more than linear. Common for sorting.</td>
            <td>Merge sort, heap sort, many efficient algorithms</td>
          </tr>
          <tr>
            <td>
              <code>O(n²)</code>
            </td>
            <td>Work grows with the square of the input.</td>
            <td>Nested loops over the same array</td>
          </tr>
          <tr>
            <td>
              <code>O(2ⁿ)</code>
            </td>
            <td>Doubles with every new item. Only small inputs survive.</td>
            <td>Enumerating every subset, naive recursion</td>
          </tr>
        </tbody>
      </table>
      <p>
        On top of that cost model sits a set of patterns that show up again and again:
      </p>
      <ul>
        <li>
          <strong>Arrays, strings, and hash maps:</strong> storing, counting, deduplicating, and
          looking up values in constant or near-constant time.
        </li>
        <li>
          <strong>Two pointers and sliding windows:</strong> scanning a sequence with two moving
          indexes to avoid nested loops. Useful for substrings, sorted pairs, and streaming
          windows.
        </li>
        <li>
          <strong>Stacks, queues, and linked lists:</strong> managing order, undo history,
          scheduling, breadth-first traversal, and nested structures.
        </li>
        <li>
          <strong>Binary search and sorting:</strong> searching ordered data and reducing a
          range of possible answers. This includes binary search on the answer, not just on an
          array.
        </li>
        <li>
          <strong>Trees, heaps, and graphs:</strong> representing hierarchy, priority, networks,
          dependencies, and relationships. Breadth-first and depth-first search are the backbone
          here.
        </li>
        <li>
          <strong>Recursion, backtracking, and dynamic programming (DP):</strong> exploring
          choices, pruning impossible branches, and reusing results of smaller subproblems
          instead of recomputing them.
        </li>
        <li>
          <strong>Greedy algorithms and intervals:</strong> making the locally best choice when
          the problem structure guarantees it works, and merging or scheduling ranges of time.
        </li>
      </ul>
      <p>
        Competitive programming compresses all of this into short, sharp exercises. You do not
        need to memorize every implementation. You need to recognize a problem’s shape, choose the
        right tool, and implement it without bugs under pressure.
      </p>

      <h2 id="my-journey">My Journey to LeetCode</h2>
      <p>
        I did not start as a competitive programmer. I started as a web developer. In 2023 I was
        building React interfaces and Node.js APIs and learning how full stack applications fit
        together. The work was practical, but I noticed a gap. I could wire up a CRUD feature
        quickly, yet I froze when a problem needed real reasoning about time, memory, or tricky
        logical cases.
      </p>

      <h3>Phase 1: Choosing C++ and facing the first wall</h3>
      <p>
        I chose <strong>C++</strong> for LeetCode. That decision was partly practical: C++ is fast,
        strongly typed, and has the standard template library (STL) with ready-made vectors,
        sets, maps, and priority queues. It also exposes memory and overflow behavior that
        higher-level languages hide. That friction is a feature while learning. You feel the cost
        of a copy, the danger of an integer overflow, and the difference between indexed access
        and a map lookup.
      </p>
      <p>
        The first weeks were humbling. Easy problems still took me too long. I made silly
        mistakes: off-by-one indexes, missing empty inputs, forgetting to handle duplicates. I
        had to read editorials. At first that felt like cheating. Later I understood that reading
        a solution is not failure; it is feedback. The real failure is copying a solution and
        moving on without being able to reproduce the idea from memory.
      </p>

      <h3>Phase 2: From random problems to patterns</h3>
      <p>
        My progress changed when I stopped picking random problems. I started grouping them by
        pattern: first arrays and hashing, then two pointers and sliding windows, then binary
        search, stacks, queues, linked lists, trees, heaps, graphs, and finally dynamic
        programming and backtracking.
      </p>
      <p>
        I kept a small problem journal. For each problem I wrote four lines: the pattern, the
        clue in the statement that pointed to that pattern, the complexity I aimed for, and the
        mistake I made. That journal became more valuable than the solved count. After a few
        months, I could read a statement and feel the shape of the answer before writing a line
        of code.
      </p>

      <h3>Phase 3: Contests and healthy pressure</h3>
      <p>
        Contests added a dimension that practice alone cannot. In a timed contest you must choose
        which problem to solve first, abandon a stuck idea before it eats your whole time, and
        accept that you will not solve everything. That is very close to real engineering under a
        deadline.
      </p>
      <p>
        My rating went up and down. The down weeks were the most useful. I learned to review every
        wrong submission and ask one question: was the mistake about knowledge, complexity, or
        care? Usually it was care: a missing boundary condition or a rushed implementation.
      </p>

      <h3>Phase 4: Consistency over intensity</h3>
      <p>
        Eventually the habit became normal. Some days I solved one problem. Some days I entered a
        contest. Some weeks were light. The total climbed past 1,000 and then past
        <strong>1,150 problems</strong>, mostly medium difficulty, with a long tail of easy and
        hard problems across every major topic.
      </p>
      <p>
        Here is what I want you to take from this: the number is a record of hours spent thinking,
        not a trophy. I use it as proof of consistency, not as proof of intelligence. Plenty of
        developers with 300 well-understood problems reason better than someone who rushed
        through 1,000. If you want to see my progress, my submissions, and the topics I work on,
        you can visit my LeetCode profile at{" "}
        <a
          href="https://leetcode.com/u/thisistayyab/"
          target="_blank"
          rel="noopener noreferrer"
        >
          leetcode.com/u/thisistayyab
        </a>
        .
      </p>

      <h2 id="what-i-gained">What I Actually Gained From 1,150+ Problems</h2>
      <p>
        The benefits did not show up as “I can now invert a binary tree”. They showed up in how I
        write and debug real software. These are the concrete gains I noticed while shipping
        production projects:
      </p>

      <h3>1. Faster problem decomposition</h3>
      <p>
        Every messy engineering task becomes easier when you turn it into inputs, outputs,
        constraints, and state. That is exactly what a competitive programming statement forces
        you to do. When I built the billing flow for{" "}
        <Link href="/projects/tillqorin">Tillqorin POS</Link>, the hard part was not the UI. It
        was keeping stock counts and account balances correct when a sale, return, or purchase
        happens at the same moment. Thinking in terms of invariants and atomic steps made that
        design much simpler.
      </p>

      <h3>2. A permanent habit of edge-case thinking</h3>
      <p>
        Competitive programming punishes you for forgetting the empty array, the single element,
        duplicate values, negative numbers, and large inputs. That reflex now carries into forms,
        APIs, pagination, permissions, and payments. Before I write a function, I ask: what if
        the list is empty? What if two records share a key? What if the number is huge? What if
        the request arrives twice?
      </p>

      <h3>3. Complexity intuition before coding</h3>
      <p>
        I now feel the cost of a design before I implement it. A nested loop over user data is
        not “just a loop”; it is a future slow page. Choosing a hash set for membership checks,
        a map for counts, a heap for the next most urgent item, or a cache for repeated lookups
        is a direct consequence of DSA practice. On the real-time file transfer app{" "}
        <Link href="/projects/relay">Relay</Link>, large files are streamed in chunks with
        backpressure control instead of dumping the whole file into memory. That is a systems
        problem, but the reasoning about buffers and limits started with algorithmic thinking.
      </p>

      <h3>4. Cleaner logic and fewer bugs</h3>
      <p>
        LeetCode is not a style contest, but it trains correctness. You learn to test small cases
        by hand, trace your code with a sample input, and check boundaries before submitting.
        That habit reduces silly bugs in production code and makes debugging faster. Instead of
        guessing, you form a hypothesis, shrink the input, and test the cause.
      </p>

      <h3>5. Calm under time pressure</h3>
      <p>
        Contests simulate pressure. You have limited time, a problem that does not make sense yet,
        and a visible timer. Over time you learn to slow down, read carefully, pick a path, and
        stay calm when the first idea fails. This helps in technical interviews and even more in
        production incidents, when the right move is usually to pause and reason, not to thrash.
      </p>

      <h3>6. Stronger data modeling</h3>
      <p>
        Graphs, trees, maps, and sets are not only interview topics. They are how you model real
        domains: role hierarchies and permissions in{" "}
        <Link href="/projects/taylance-crm">Taylance CRM</Link>, dependency trees in a dashboard,
        relational data in PostgreSQL, and search indexes. Knowing the operations each structure
        supports, and their costs, helps me choose schemas and indexes that hold up as data
        grows.
      </p>

      <h3>7. Better interviews and clearer explanations</h3>
      <p>
        Technical interviews often use the same structure as a contest: take an ambiguous
        problem, ask clarifying questions, propose a solution, analyze its cost, then code it.
        LeetCode practice makes the pattern familiar. Writing editorials and explaining solutions
        also improved how I write documentation and technical specs.
      </p>
      <p>
        One honest warning: these benefits do not come automatically from reaching a number. They
        come from <em>how</em> you practice. Mindless grinding produces a large number and weak
        intuition. Deliberate practice produces a smaller number and real skill. The next sections
        show the difference.
      </p>

      <h2 id="limits-of-leetcode">What LeetCode Does Not Teach You</h2>
      <p>
        I want this article to be useful, not promotional. Competitive programming is powerful,
        but it is not a complete education. It will not make you a senior engineer by itself.
        Here is what it leaves out:
      </p>
      <ul>
        <li>
          <strong>Working inside a real codebase.</strong> Real systems have thousands of files,
          legacy decisions, unclear ownership, and tests that may or may not run. Learning to
          navigate and change existing code is a different skill.
        </li>
        <li>
          <strong>Ambiguous requirements.</strong> A product manager does not hand you “return the
          length of the longest substring without repeating characters”. They hand you a vague
          business goal. You must ask questions and define the problem yourself.
        </li>
        <li>
          <strong>Teamwork and communication.</strong> Code review, writing design documents,
          giving estimates, and disagreeing politely are not scored by a judge.
        </li>
        <li>
          <strong>Systems and operations.</strong> Databases, caching, queues, deployment,
          monitoring, security, and accessibility are mostly outside the contest world.
        </li>
        <li>
          <strong>Product sense and taste.</strong> Knowing what to build, and what not to build,
          is not algorithmic.
        </li>
      </ul>
      <p>
        So do not choose between DSA and project work. Use both. The strongest profile looks like
        this: solid fundamentals, a few real products you can show, and the ability to explain
        your decisions clearly.
      </p>

      <h2 id="dsa-reality-2027">The DSA Reality in 2027</h2>
      <p>
        This is the question I hear most from students and junior developers: <em>with AI coding
        tools everywhere, will data structures and algorithms still matter in 2027?</em> The
        honest answer is yes, but the shape of the test is changing. Here is my read of the
        signals, clearly marked as analysis and not as a guaranteed prediction.
      </p>

      <h3>1. AI makes textbook code cheap, so reasoning becomes the differentiator</h3>
      <p>
        AI assistants can already write a standard binary search, a BFS template, or a basic
        dynamic programming solution in seconds. That removes a lot of value from memorizing one
        specific implementation. What remains valuable is knowing <em>which</em> approach fits,
        why the cost is acceptable, where the edge cases are, and how to verify the output. An
        engineer who cannot reason about complexity cannot judge whether AI-generated code will
        survive real traffic.
      </p>
      <p>
        In interviews, this is showing up as more discussion: “explain your approach”, “what is
        the complexity”, “what happens if the input doubles”, “how would you test this”. That is
        DSA in its most useful form.
      </p>

      <h3>2. DSA remains a gate, especially for early-career roles</h3>
      <p>
        Large tech companies, product companies, and many remote-first startups still use
        algorithm screens because they are structured, comparable, and hard to fake completely.
        For students and first-job seekers, DSA is likely still the main gate in 2027. Skipping it
        closes doors. Ignoring your portfolio closes other doors. The winning strategy is to pass
        the gate and then prove you can ship.
      </p>

      <h3>3. Practical rounds are growing</h3>
      <p>
        More teams now mix formats: a short algorithmic screen, a live coding round where you may
        use AI tools, a debugging exercise in an existing repository, a small take-home, or a
        conversation about a real project you built. The trend is away from pure trick puzzles
        and toward evidence of how you work. Expect more “fix this bug in a real file” and “design
        this feature” and less “solve this obscure math trick” in the coming years. The exact mix
        will depend on the company and region, so always read current job posts and interview
        reports.
      </p>

      <h3>4. Fundamentals compound, memorized tricks decay</h3>
      <p>
        A pattern you truly understand, such as sliding window, binary search on an answer, graph
        traversal, or dynamic programming state design, survives changes in tools and languages.
        A solution you memorized for one problem dies fast. In 2027, the developers who win are
        not the ones who saw a list of 500 problems. They are the ones who can learn a new
        framework quickly, spot where it will break, and choose the right data model because
        they understand the cost of their choices.
      </p>

      <h3>5. The remote market rewards proof plus fundamentals</h3>
      <p>
        Competition for remote work keeps growing because location is less of a barrier. When
        hundreds of people apply, two things stand out: a live product or open-source work that
        a stranger can inspect, and the ability to solve a reasoning problem while explaining it
        out loud. DSA practice builds the second half. Shipped projects build the first. Neither
        one is enough alone.
      </p>

      <h2 id="what-to-do-2027">What You Should Do in 2027: A Practical Plan</h2>
      <p>
        Forget the vague advice “solve more problems”. Here is a plan you can actually follow.
      </p>

      <h3>Rule 1: Practice by pattern, not by random list</h3>
      <p>
        Study one pattern at a time. Solve five to eight problems of that pattern until you can
        recognize the trigger in a new statement. Then mix old patterns in timed sets so you also
        practice choosing the right tool.
      </p>

      <h3>Rule 2: Follow a 12-week topic order</h3>
      <table>
        <thead>
          <tr>
            <th>Weeks</th>
            <th>Focus</th>
            <th>What “done” looks like</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1-2</td>
            <td>Arrays, strings, hash maps, two pointers, sliding window</td>
            <td>You can write a linear-pass solution without nested loops</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Stacks, queues, linked lists, monotonic stack</td>
            <td>You use the right structure for order and history problems</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Sorting, binary search, binary search on answer</td>
            <td>You spot a monotonic condition in a statement</td>
          </tr>
          <tr>
            <td>5-6</td>
            <td>Trees, binary search trees, BFS, DFS, recursion</td>
            <td>You can traverse and return values level by level and depth by depth</td>
          </tr>
          <tr>
            <td>7</td>
            <td>Heaps and priority queues, intervals</td>
            <td>You pick a heap for “next best” and merge ranges correctly</td>
          </tr>
          <tr>
            <td>8</td>
            <td>Graphs: traversal, connected components, shortest paths, topological sort</td>
            <td>You turn a real scenario into nodes and edges</td>
          </tr>
          <tr>
            <td>9-10</td>
            <td>Dynamic programming: one-dimensional and two-dimensional states</td>
            <td>You can define state, transition, and base case before coding</td>
          </tr>
          <tr>
            <td>11</td>
            <td>Greedy, backtracking, bit manipulation basics</td>
            <td>You know when pruning or sorting a choice set is valid</td>
          </tr>
          <tr>
            <td>12</td>
            <td>Mixed timed sets and mock interviews</td>
            <td>You solve one medium problem in 25-30 minutes while explaining aloud</td>
          </tr>
        </tbody>
      </table>

      <h3>Rule 3: Use a daily loop that fits a real life</h3>
      <p>
        You do not need five hours a day. Consistency beats intensity. A 45-60 minute session is
        enough:
      </p>
      <ol>
        <li>
          <strong>Attempt for 20-25 minutes.</strong> Read twice. Write small examples. Try an
          idea. If you are stuck, note what you tried.
        </li>
        <li>
          <strong>Study the solution for 15 minutes.</strong> Read the editorial or a clear
          explanation. Understand why the approach works, not just what the code says.
        </li>
        <li>
          <strong>Close it and rewrite from memory for 10 minutes.</strong> Then run it and handle
          the edge cases yourself.
        </li>
        <li>
          <strong>Write three lines in your journal.</strong> Pattern, clue, and mistake.
        </li>
      </ol>
      <p>
        If you are truly stuck after 25-30 minutes, read a hint. Hitting your head on a wall for
        an hour is not learning. The goal is to spend time at the edge of your ability, with
        feedback.
      </p>

      <h3>Rule 4: Read the constraints like a detective</h3>
      <p>
        Constraints tell you the expected complexity before you write code:
      </p>
      <table>
        <thead>
          <tr>
            <th>Input size</th>
            <th>What is probably expected</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>n &lt;= 15-20</code>
            </td>
            <td>Exponential, bitmask, subsets, strong pruning</td>
          </tr>
          <tr>
            <td>
              <code>n &lt;= 5,000</code>
            </td>
            <td>
              <code>O(n²)</code> is usually fine
            </td>
          </tr>
          <tr>
            <td>
              <code>n &lt;= 10⁵</code>
            </td>
            <td>
              <code>O(n log n)</code> or <code>O(n)</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>n &lt;= 10⁹</code>
            </td>
            <td>
              <code>O(log n)</code>, math, or binary search on the answer
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Rule 5: Add pressure with contests and mock interviews</h3>
      <p>
        Once a week, take a timed contest or a virtual contest. Once every two weeks, do a mock
        interview with a friend, or record yourself solving a medium problem while talking through
        your thinking. Interviews test communication as much as code. If you can only solve
        silently, you will lose points for no reason.
      </p>

      <h3>Rule 6: Build something real alongside the problems</h3>
      <p>
        Pick one small project per quarter that uses the patterns you learned. A rate limiter, a
        search suggestion box, an inventory ledger, a job scheduler, a file chunk uploader, or a
        permission system. This is how you turn interview prep into proof that a stranger can
        inspect. My own projects (<Link href="/projects/tillqorin">Tillqorin POS</Link>,{" "}
        <Link href="/projects/relay">Relay</Link>,{" "}
        <Link href="/projects/auditbloc">AuditBloc</Link>, and{" "}
        <Link href="/projects/taylance-crm">Taylance CRM</Link>) are where that connection became
        visible to me.
      </p>

      <h3>Rule 7: Avoid the common traps</h3>
      <ul>
        <li>
          <strong>Do not copy solutions.</strong> Rewrite them from memory. Respect platform rules
          and never share answers during a live contest.
        </li>
        <li>
          <strong>Do not chase the solved counter.</strong> A pattern you can reproduce under
          pressure is worth ten problems you skimmed.
        </li>
        <li>
          <strong>Do not compare ratings with strangers.</strong> Compare against your own
          understanding last month.
        </li>
        <li>
          <strong>Do not buy “guaranteed job” courses.</strong> No course can guarantee a job.
          Free official study plans and consistent practice are enough.
        </li>
        <li>
          <strong>Do not grind only easy problems.</strong> Easy problems feel productive but stop
          teaching you. Move to mediums when easy ones become automatic.
        </li>
      </ul>

      <h2 id="learning-perspective">The Learning Perspective: How to Actually Get Better</h2>
      <p>
        Most people who quit LeetCode do not quit because it is too hard. They quit because they
        practice in a way that produces frustration instead of growth. The difference is how you
        learn.
      </p>

      <h3>Deliberate practice beats repetition</h3>
      <p>
        Deliberate practice means working on something just beyond your current ability, where
        you can get quick feedback. If a problem is too easy, you are rehearsing. If it is so
        hard that you have no idea where to start, you are guessing. The sweet spot is a problem
        where you can make progress but need one new idea.
      </p>

      <h3>Active recall: close the editor</h3>
      <p>
        After reading a solution, close it and rebuild the code from memory. Then explain the
        idea in three sentences without looking. If you cannot, you have not learned it; you have
        only recognized it. Recognition feels like knowledge, but it disappears in an interview.
      </p>

      <h3>Spaced repetition for problems</h3>
      <p>
        Revisit important problems after a few days, then after a few weeks. Not to memorize
        code, but to test whether the pattern comes back. A small list of 30-50 essential problems
        that you can re-solve cleanly is more valuable than a huge list you saw once.
      </p>

      <h3>Interleave topics</h3>
      <p>
        Practicing one pattern in a block is useful at the start. Later, mix patterns in random
        order. Real problems, interviews, and production bugs do not tell you which tool to use.
        Interleaving trains the recognition step.
      </p>

      <h3>Keep an error log</h3>
      <p>
        Classify each mistake: misread the statement, wrong complexity, off-by-one, overflow,
        wrong edge case, or implementation bug. After a month, you will see your personal pattern.
        Most people make the same three mistakes repeatedly. Fixing those three raises
        performance more than solving 100 more problems.
      </p>

      <h3>Learn to use solutions correctly</h3>
      <p>
        Reading solutions is part of learning, not a confession. The rule is simple: after you
        read it, reproduce it from memory, then solve a similar problem without help. That closes
        the loop. Copying and moving on leaves the loop open.
      </p>

      <h3>Teach it back</h3>
      <p>
        Explain a solution to a friend, write it in a note, or describe it in plain words. If you
        can explain why a sliding window works and when it fails, you own the idea. This is also
        exactly the skill interviewers look for.
      </p>

      <h3>Protect your energy</h3>
      <p>
        Practice is a long game. Set a small weekly goal you can hit even on a busy week, such as
        five problems or one contest plus review. Take rest days. Sleep helps memory more than an
        extra late-night session. Burnout usually comes from all-or-nothing goals, not from the
        subject itself.
      </p>

      <h2 id="seven-day-start">Starting Tomorrow: A 7-Day Mini Plan</h2>
      <p>
        If you want to begin today with no pressure, try this simple week:
      </p>
      <ol>
        <li>
          <strong>Day 1:</strong> Create your LeetCode profile, pick one language, and solve two
          easy array problems. Write the pattern and complexity.
        </li>
        <li>
          <strong>Day 2:</strong> Two easy hash map or set problems. Focus on counting and
          lookups.
        </li>
        <li>
          <strong>Day 3:</strong> Two easy two-pointer problems. Draw the indexes on paper before
          coding.
        </li>
        <li>
          <strong>Day 4:</strong> Two easy sliding-window problems. Track the window boundaries.
        </li>
        <li>
          <strong>Day 5:</strong> Two easy string problems. Handle empty strings and duplicates.
        </li>
        <li>
          <strong>Day 6:</strong> Re-solve the two problems you liked least, from memory. No
          editorials.
        </li>
        <li>
          <strong>Day 7:</strong> Take one timed set of two easy problems and one medium. Review
          the mistakes, not the score.
        </li>
      </ol>
      <p>
        After one week you will know whether this style of practice fits you. After one month the
        routine will feel normal. After three months you will notice that problems that used to
        look impossible now have visible shapes.
      </p>


      <h2 id="final-thoughts">Final Thoughts</h2>
      <p>
        1,150 LeetCode problems did not make me a great engineer by themselves. They gave me
        something more durable: a way of thinking. I break problems into states and constraints.
        I ask about cost before I write code. I look for the case that breaks the happy path. I
        stay calm when the first idea fails. Those habits show up every day in the products I
        build, and they will still matter in 2027, whatever new tools appear.
      </p>
      <p>
        If you are starting out, do not aim for a big number. Aim for a clear understanding of one
        new pattern each week, one contest or mock interview to test it, and one real project
        where you apply it. Do that long enough, and the number takes care of itself.
      </p>
      <p>
        You can follow my practice and submissions on{" "}
        <a
          href="https://leetcode.com/u/thisistayyab/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LeetCode (@thisistayyab)
        </a>
        . If you want to see how these fundamentals turn into shipped software, explore my{" "}
        <Link href="/projects">production projects</Link> or read the{" "}
        <Link href="/blog/webrtc-peer-to-peer-file-transfer-tutorial">
          Relay WebRTC engineering case study
        </Link>
        . Building something that needs careful reasoning about data and scale?{" "}
        <Link href="/contact">Get in touch</Link> and tell me about it.
      </p>
    </>
  )
}
