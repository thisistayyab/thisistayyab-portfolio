import Image from "next/image"
import Link from "next/link"

export function AiOverviewsCutClicksWhatSmallSitesShouldPublishInsteadBody() {
  return (
    <>
      <p>
        For years, the reliable organic growth formula for a small SaaS, engineering agency, or
        independent developer blog was straightforward: pick an informational query, write a clear
        1,500-word explainer, rank in the top three, and collect steady search clicks. Today, a page
        can hold position one in Google Search Console with rising impressions while actual organic
        clicks drop steeply.
      </p>
      <p>
        Here is what published click-through telemetry shows about{" "}
        <strong>Google AI Overviews</strong>, zero-click search, and <code>llms.txt</code>, plus
        the concrete technical artifacts small sites and developer portfolios should ship instead of
        commodity explainer essays.
      </p>

      <h2 id="the-2026-numbers">The Search Telemetry: Rising Impressions, Fewer Top-Position Clicks</h2>
      <p>
        Independent studies from Ahrefs, Seer Interactive, and Similarweb documented the same
        directional trend across informational queries:
      </p>

      <table>
        <thead>
          <tr>
            <th>Study / Source</th>
            <th>Dataset &amp; methodology</th>
            <th>Key finding</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <a
                href="https://ahrefs.com/blog/update-ai-overviews-reduce-clicks/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ahrefs (Feb 2026 update)
              </a>
            </td>
            <td>300,000 keywords (150k AI Overview vs. 150k control, Dec 2023 vs. Dec 2025 desktop)</td>
            <td>
              Position-one organic CTR dropped by <strong>58%</strong> when an AI Overview appeared
              compared with baseline keywords without an AI Overview.
            </td>
          </tr>
          <tr>
            <td>
              <a href="https://www.seerinteractive.com/" target="_blank" rel="noopener noreferrer">
                Seer Interactive
              </a>
            </td>
            <td>3,100+ informational queries across 42 client organizations</td>
            <td>
              Informational queries triggering AI Overviews saw organic CTR fall by{" "}
              <strong>61% year-over-year</strong>, though sites directly cited in AI Overviews
              earned significantly higher click share than uncited pages.
            </td>
          </tr>
          <tr>
            <td>
              <a href="https://www.similarweb.com/" target="_blank" rel="noopener noreferrer">
                Similarweb Global Insights
              </a>
            </td>
            <td>Top global news and informational domains</td>
            <td>
              Zero-click searches continue expanding across definitional queries while AI assistant
              referrals still replace only a small fraction of lost organic search volume for most
              publishers.
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        As explained in{" "}
        <a
          href="https://developers.google.com/search/docs/appearance/ai-features"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Search Central&apos;s AI Features documentation
        </a>
        , being referenced inside AI features still records standard Search Console impressions and
        links, which is why many small sites see rising impressions alongside falling clicks. When a
        searcher only needs a quick summary, the SERP answers them immediately.
      </p>

      <h2 id="what-about-llms-txt-and-aeo">
        What About <code>llms.txt</code> and Structured Data?
      </h2>
      <p>
        Separating <strong>clean technical hygiene</strong> from <strong>hype</strong> keeps your
        roadmap grounded:
      </p>
      <ul>
        <li>
          <strong>
            <code>llms.txt</code> is a lightweight index, not a shortcut to rankings.
          </strong>{" "}
          Following the open{" "}
          <a href="https://llmstxt.org/" target="_blank" rel="noopener noreferrer">
            <code>llms.txt</code> specification
          </a>{" "}
          takes minutes and documents your primary pages, live software, and feeds cleanly alongside{" "}
          <code>sitemap.xml</code> and <code>robots.txt</code>. However, publishing an{" "}
          <code>llms.txt</code> file cannot compensate for thin or derivative content.
        </li>
        <li>
          <strong>
            Connected Schema.org JSON-LD clarifies entities; original artifacts earn clicks.
          </strong>{" "}
          Pair clean <code>Person</code>, <code>SoftwareApplication</code>, and{" "}
          <code>BlogPosting</code> structured data (detailed in our{" "}
          <Link href="/blog/core-web-vitals-optimization-nextjs-guide">
            Core Web Vitals &amp; Technical SEO for Next.js guide
          </Link>
          ) with pages people actually have to open in order to use.
        </li>
      </ul>

      <h2 id="what-to-publish-instead">What Small Sites Should Publish Instead: Artifacts Over Essays</h2>
      <p>
        A search summary can condense documentation, but it cannot execute a live workflow against a
        user&apos;s URL, open a direct peer-to-peer WebRTC channel, or replicate real production
        database constraints. Focus editorial effort on four durable formats:
      </p>

      <h3>1. Free Interactive Web Tools</h3>
      <p>
        Users still visit domains directly when software performs work for them. Compare a static
        definition article with live utilities such as{" "}
        <Link href="/projects/auditbloc">AuditBloc</Link> (running Playwright + axe-core + cookie
        inspections on live URLs) or <Link href="/projects/relay">Relay</Link> (establishing a
        zero-account WebRTC file transfer room between two devices). Interactive tools earn repeat
        direct traffic and natural references that summaries cannot intercept.
      </p>

      <figure className="my-8 overflow-hidden rounded-xl border border-white/10 bg-[#050818]">
        <Image
          src="/images/projects/auditbloc.webp"
          alt="AuditBloc interactive accessibility and cookie scanner running against a live website URL"
          width={1280}
          height={800}
          className="!my-0 h-auto w-full object-cover"
        />
        <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs text-slate-400">
          Interactive tools like AuditBloc require an actual visit to run browser-level checks,
          making them resilient to SERP zero-click summaries.
        </figcaption>
      </figure>

      <h3>2. Production Engineering Case Studies With Real Trade-Offs</h3>
      <p>
        Instead of generic framework comparisons, document real constraints from production systems:
      </p>
      <ul>
        <li>
          How <Link href="/projects/tillqorin">Tillqorin POS</Link> enforces atomic multi-table
          inventory locks and 80mm thermal receipt CSS (
          <Link href="/blog/how-i-built-tillqorin-pos-commerce-os">read the POS case study</Link>).
        </li>
        <li>
          How <Link href="/projects/relay">Relay</Link> handles 64 KB SCTP chunking and{" "}
          <code>bufferedAmountLowThreshold</code> backpressure over DTLS-encrypted channels (
          <Link href="/blog/webrtc-peer-to-peer-file-transfer-tutorial">
            read the WebRTC tutorial
          </Link>
          ).
        </li>
        <li>
          How <Link href="/projects/taylance-crm">Taylance CRM</Link> structures multi-workspace
          B2B sales pipelines and role-based workflows.
        </li>
      </ul>

      <h3>3. Dated Regulatory and Technical References</h3>
      <p>
        When exact dates, thresholds, or CFR citations carry compliance weight (such as our{" "}
        <Link href="/blog/ada-title-ii-web-accessibility-deadline-2027">
          ADA Title II April 2027 deadline guide
        </Link>
        ), readers click through to verify tables, procurement clauses, and code implementations.
      </p>

      <h3>4. Clear Technical Scoping &amp; Architecture Pages</h3>
      <p>
        Decision-makers evaluating vendors click transparent{" "}
        <Link href="/services">engineering service scopes</Link> and live product architecture
        pages over generic hiring checklists filled with filler advice.
      </p>

      <h2 id="the-prune-and-consolidate-audit">Pruning and Redirecting Low-Value Posts in Next.js</h2>
      <p>
        If your site accumulated overlapping tutorials or thin informational articles, consolidate
        them cleanly so authority flows to your canonical references and live products via permanent{" "}
        <code>301</code> redirects in <code>next.config.ts</code>:
      </p>
      <pre>
        <code>{`// next.config.ts: consolidate retired blog slugs cleanly with single-hop 301 redirects
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/blog/old-thin-checklist-post",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/blog/overlapping-lcp-notes",
        destination: "/blog/core-web-vitals-optimization-nextjs-guide",
        permanent: true,
      },
    ]
  },
}

export default nextConfig`}</code>
      </pre>
      <ol>
        <li>
          <strong>Audit in Search Console:</strong> Identify pages with zero conversions, declining
          CTR, and overlapping search intent.
        </li>
        <li>
          <strong>Merge or remove:</strong> Fold unique code examples into a flagship guide and
          redirect retired URLs with single-hop <code>301</code> rules rather than leaving orphaned{" "}
          <code>404</code>s or thin pages in your sitemap.
        </li>
      </ol>

      <p>
        Building a Next.js product, interactive tool, or clean technical SEO architecture? Explore my{" "}
        <Link href="/projects">live projects</Link>, review my{" "}
        <Link href="/services">development services</Link>, or{" "}
        <Link href="/contact">get in touch</Link>.
      </p>
    </>
  )
}
