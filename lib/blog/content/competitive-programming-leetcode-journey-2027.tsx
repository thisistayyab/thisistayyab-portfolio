import Image from "next/image"
import Link from "next/link"

export function CompetitiveProgrammingLeetcodeJourney2027Body() {
  return (
    <>
      <p>
        I have solved more than <strong>1,150 problems on LeetCode</strong> in C++ (tracked on my
        public profile at{" "}
        <a
          href="https://leetcode.com/u/thisistayyab/"
          target="_blank"
          rel="noopener noreferrer"
        >
          leetcode.com/u/thisistayyab
        </a>
        ). That single metric opens more engineering conversations than almost any line on my CV,
        yet it also taught me a direct truth: the solved count means very little by itself. What
        transfers to shipping production software is the mental reflex behind it: spotting
        invariants, estimating time and memory cost before writing code, and handling boundary
        cases before a user hits them.
      </p>
      <p>
        This article breaks down how my C++ practice unfolded, three exact algorithmic patterns that
        translate directly into web/backend systems I have shipped, what DSA practice still does
        not teach, and a focused roadmap heading into 2027.
      </p>

      <h2 id="why-i-chose-cpp-and-patterns">My Journey: Choosing C++ and Learning by Pattern</h2>
      <p>
        I started as a full stack web developer building React UIs and Node.js APIs in 2023. CRUD
        endpoints came quickly, but whenever a system needed concurrency invariants, rate limits,
        chunked streaming, or dependency ordering, guessing broke down. I picked{" "}
        <strong>C++17</strong> and its{" "}
        <a
          href="https://en.cppreference.com/w/cpp/container"
          target="_blank"
          rel="noopener noreferrer"
        >
          Standard Template Library (STL)
        </a>{" "}
        (vectors, hash sets/maps, heaps, and explicit memory semantics) so performance and
        allocation costs were impossible to ignore.
      </p>
      <p>
        Progress accelerated once I stopped solving random lists and organized practice around core
        patterns from{" "}
        <a href="https://cp-algorithms.com/" target="_blank" rel="noopener noreferrer">
          CP-Algorithms
        </a>{" "}
        plus timed weekly contests, keeping a short error log noting the pattern clue, target Big-O,
        and edge-case failure on each miss.
      </p>

      <figure className="my-8 overflow-hidden rounded-xl border border-white/10 bg-[#050818]">
        <Image
          src="/images/projects/leetcode-profile.webp"
          alt="Tayyab's LeetCode profile showing 1,150+ problems solved in C++"
          width={1280}
          height={720}
          className="!my-0 h-auto w-full object-cover"
        />
        <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs text-slate-400">
          Consistent pattern-based practice and contest participation in C++ on{" "}
          <code>leetcode.com/u/thisistayyab</code>.
        </figcaption>
      </figure>

      <h2 id="the-core-toolkit">Big-O Intuition: How Work Scales With Input</h2>
      <p>
        Algorithm analysis answers one practical question: when input size multiplies by ten, does
        response latency stay flat or explode?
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
            <td>Constant work regardless of size</td>
            <td>Hash map lookup, ring-buffer index access</td>
          </tr>
          <tr>
            <td>
              <code>O(log n)</code>
            </td>
            <td>Halves search space per iteration</td>
            <td>Binary search, balanced B-tree index lookup</td>
          </tr>
          <tr>
            <td>
              <code>O(n)</code>
            </td>
            <td>Linear single scan</td>
            <td>Sliding window over timestamps or characters</td>
          </tr>
          <tr>
            <td>
              <code>O(n log n)</code>
            </td>
            <td>Linear-logarithmic sorting and sweep lines</td>
            <td>Merging intervals, sorting search candidates</td>
          </tr>
          <tr>
            <td>
              <code>O(n²)</code>
            </td>
            <td>Quadratic nested comparisons</td>
            <td>Double-loop scans that stall above a few thousand rows</td>
          </tr>
        </tbody>
      </table>

      <h2 id="three-cpp-patterns-that-carry-over">
        Three C++17 STL Patterns That Carry Straight Into Production Code
      </h2>
      <p>
        The best proof that DSA fundamentals transfer to product engineering is seeing the exact
        same logic show up in backend APIs and UI workflows:
      </p>

      <h3>1. Sliding Window in O(n): Stream &amp; Rate-Limit Buffers</h3>
      <p>
        Sliding windows avoid nested scans across sequences, logs, or timestamped API bursts. Here
        is the exact C++ pattern tracking the longest unique sequence in linear time and{" "}
        <code>O(min(n, charset))</code> space:
      </p>
      <pre>
        <code>{`#include <algorithm>
#include <string>
#include <unordered_map>

// O(n) time, O(k) space: expands right edge and contracts left on duplicates
int longestUniqueWindow(const std::string& s) {
    std::unordered_map<char, int> lastSeen;
    int left = 0;
    int best = 0;

    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        auto it = lastSeen.find(s[right]);
        if (it != lastSeen.end() && it->second >= left) {
            left = it->second + 1;
        }
        lastSeen[s[right]] = right;
        best = std::max(best, right - left + 1);
    }
    return best;
}`}</code>
      </pre>

      <h3>2. Binary Search on the Answer in O(n log M): Capacity &amp; Batch Sizing</h3>
      <p>
        Binary search works on any monotonic predicate, not only sorted arrays. Whether choosing
        minimal worker batch sizes to finish background jobs within an SLA window or throttling
        chunk throughput on <Link href="/projects/relay">Relay</Link>, you binary-search the
        smallest valid threshold:
      </p>
      <pre>
        <code>{`#include <algorithm>
#include <numeric>
#include <vector>

// O(n log(sum)) time, O(1) extra space: finds minimal per-window capacity
int minCapacityToFinish(const std::vector<int>& jobs, int maxWindows) {
    int low = *std::max_element(jobs.begin(), jobs.end());
    int high = std::accumulate(jobs.begin(), jobs.end(), 0);

    auto fitsWithin = [&](int cap) {
        int windows = 1, currentLoad = 0;
        for (int work : jobs) {
            if (currentLoad + work > cap) {
                ++windows;
                currentLoad = 0;
            }
            currentLoad += work;
        }
        return windows <= maxWindows;
    };

    while (low < high) {
        int mid = low + (high - low) / 2;
        if (fitsWithin(mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}`}</code>
      </pre>

      <h3>3. Kahn&apos;s Topological Sort in O(V + E): Build Pipelines &amp; Dependency Graphs</h3>
      <p>
        Whenever tasks, workflow stages (like those modeled in{" "}
        <Link href="/projects/taylance-crm">Taylance CRM</Link>), or database migrations depend on
        upstream steps, breadth-first topological sorting detects cycles cleanly in linear time:
      </p>
      <pre>
        <code>{`#include <queue>
#include <vector>

// O(V + E) time & space: returns empty vector if a dependency cycle exists
std::vector<int> topologicalOrder(int nodes, const std::vector<std::vector<int>>& adj) {
    std::vector<int> indegree(nodes, 0);
    for (int u = 0; u < nodes; ++u) {
        for (int v : adj[u]) ++indegree[v];
    }

    std::queue<int> ready;
    for (int i = 0; i < nodes; ++i) {
        if (indegree[i] == 0) ready.push(i);
    }

    std::vector<int> order;
    while (!ready.empty()) {
        int u = ready.front();
        ready.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) ready.push(v);
        }
    }
    return static_cast<int>(order.size()) == nodes ? order : std::vector<int>{};
}`}</code>
      </pre>

      <h2 id="what-leetcode-does-not-teach">
        What Competitive Programming Teaches vs. What It Leaves Out
      </h2>
      <p>
        Solving 1,150 problems changed how I decompose real engineering specs before writing code.
        When designing the multi-table checkout flow in{" "}
        <Link href="/projects/tillqorin">Tillqorin POS</Link>, thinking in invariants led directly
        to deterministic row lock ordering (<code>ORDER BY product_id</code>) before{" "}
        <code>FOR UPDATE</code> so concurrent cashiers never deadlock. Similarly, chunking buffers and
        low-watermark listeners in <Link href="/projects/relay">Relay</Link> grew out of explicit
        memory-bound thinking.
      </p>
      <p>
        At the same time, problem sets never substitute for full stack product delivery. Contests
        never teach you how to satisfy WCAG accessibility rules in{" "}
        <Link href="/projects/auditbloc">AuditBloc</Link>, model B2B workflows in{" "}
        <Link href="/projects/taylance-crm">Taylance CRM</Link>, clarify ambiguous business specs,
        manage schema migrations, or review another engineer&apos;s pull request. Pair algorithmic
        fundamentals with shipped, inspectable software.
      </p>

      <h2 id="how-to-practice-without-burnout">How to Practice Before 2027 Without Burnout</h2>
      <p>
        Even with AI assistants generating boilerplate code, engineers still have to select the right
        algorithm, recognize worst-case complexity before deploy, and spot subtle off-by-one bugs in
        generated patches. A structured 12-week sequence beats random grinding:
      </p>
      <table>
        <thead>
          <tr>
            <th>Weeks</th>
            <th>Core pattern focus</th>
            <th>Goal before moving on</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1-3</td>
            <td>Hash maps, two pointers, sliding window, monotonic stack</td>
            <td>Eliminate nested scans on sequence problems</td>
          </tr>
          <tr>
            <td>4-6</td>
            <td>Binary search on answer, trees, BFS/DFS</td>
            <td>Model monotonic bounds and level/depth traversals</td>
          </tr>
          <tr>
            <td>7-8</td>
            <td>Heaps, intervals, graph shortest paths &amp; topological sort</td>
            <td>Translate dependencies and priorities into clean graph code</td>
          </tr>
          <tr>
            <td>9-12</td>
            <td>1D/2D dynamic programming, backtracking, mixed timed mocks</td>
            <td>Reproduce core patterns cleanly while explaining complexity aloud</td>
          </tr>
        </tbody>
      </table>

      <h3>Reading Constraints Before Writing Code</h3>
      <table>
        <thead>
          <tr>
            <th>Input constraint</th>
            <th>Likely time complexity ceiling</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>n &le; 20</code>
            </td>
            <td>Backtracking, bitmask subsets</td>
          </tr>
          <tr>
            <td>
              <code>n &le; 5,000</code>
            </td>
            <td>
              <code>O(n²)</code> typically passes
            </td>
          </tr>
          <tr>
            <td>
              <code>n &le; 10⁵</code>
            </td>
            <td>
              <code>O(n log n)</code> or <code>O(n)</code> required
            </td>
          </tr>
          <tr>
            <td>
              <code>n &le; 10⁹</code>
            </td>
            <td>
              <code>O(log n)</code> binary search or constant math
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Follow two simple rules in your weekly loop: attempt a problem for 25 minutes before
        reading an editorial, and if you needed help, close the tab and rewrite it cleanly from
        memory alongside a tiny error log. Follow my submissions on{" "}
        <a
          href="https://leetcode.com/u/thisistayyab/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LeetCode (@thisistayyab)
        </a>
        , inspect my <Link href="/projects">production projects</Link>, or{" "}
        <Link href="/contact">get in touch</Link> if you need careful engineering on data and scale.
      </p>
    </>
  )
}
