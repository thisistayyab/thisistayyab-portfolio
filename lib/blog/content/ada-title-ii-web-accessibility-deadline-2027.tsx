import Image from "next/image"
import Link from "next/link"

export function AdaTitleIiWebAccessibilityDeadline2027Body() {
  return (
    <>
      <p>
        Four days before the original compliance date, the U.S. Department of Justice moved the
        deadline. On April 20, 2026, the DOJ issued an interim final rule under{" "}
        <a
          href="https://www.ecfr.gov/current/title-28/chapter-I/part-35"
          target="_blank"
          rel="noopener noreferrer"
        >
          <code>28 CFR Part 35</code>
        </a>{" "}
        pushing the <strong>ADA Title II web and mobile app accessibility deadline</strong> back by
        one year, to <strong>April 26, 2027</strong> for larger public entities and{" "}
        <strong>April 26, 2028</strong> for smaller ones. The technical standard (
        <a href="https://www.w3.org/TR/WCAG21/" target="_blank" rel="noopener noreferrer">
          WCAG 2.1 Level AA
        </a>
        ) did not change. The five narrow exceptions did not change. What changed is the clock,
        and for engineering and compliance teams that were either mid-remediation or hoping the rule
        would be watered down, the next twelve months are the remaining remediation runway.
      </p>

      <h2 id="what-changed-and-what-did-not">What Changed on April 20, 2026 - and What Did Not</h2>
      <p>
        The original final rule, published in the Federal Register on April 24, 2024 (
        <a
          href="https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state"
          target="_blank"
          rel="noopener noreferrer"
        >
          89 FR 31320
        </a>
        ) and summarized on the{" "}
        <a
          href="https://www.ada.gov/law-and-regs/regulations/title-ii-regulations/"
          target="_blank"
          rel="noopener noreferrer"
        >
          ADA.gov Title II Regulations hub
        </a>
        , gave state and local governments two years (or three, for smaller jurisdictions) to bring
        public-facing websites and mobile apps into conformance with WCAG 2.1 Level AA. On April 20,
        2026, the DOJ extended both compliance dates by one year while reviewing implementation
        costs for smaller entities.
      </p>

      <table>
        <thead>
          <tr>
            <th>Covered entity tier</th>
            <th>Original compliance date</th>
            <th>New compliance date</th>
            <th>Required standard</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>State and local governments with total population of 50,000 or more</td>
            <td>April 24, 2026</td>
            <td>
              <strong>April 26, 2027</strong>
            </td>
            <td>WCAG 2.1 Level AA</td>
          </tr>
          <tr>
            <td>Public entities with total population under 50,000</td>
            <td>April 26, 2027</td>
            <td>
              <strong>April 26, 2028</strong>
            </td>
            <td>WCAG 2.1 Level AA</td>
          </tr>
          <tr>
            <td>Special district governments (transit, water, school, library districts)</td>
            <td>April 26, 2027</td>
            <td>
              <strong>April 26, 2028</strong>
            </td>
            <td>WCAG 2.1 Level AA</td>
          </tr>
        </tbody>
      </table>

      <p>
        Two details in the rule matter for anyone writing code or signing vendor contracts:
      </p>
      <ul>
        <li>
          <strong>The underlying obligation under Title II did not pause.</strong> Public entities
          have had a general nondiscrimination obligation under the ADA since 1990. Moving the
          rule&apos;s compliance deadline to 2027 does not immunize a public agency from individual
          complaints or investigations today.
        </li>
        <li>
          <strong>Third-party vendor deliverables are explicitly in scope.</strong> Under{" "}
          <code>28 CFR § 35.200(b)</code>, a state or local government must ensure that web content
          and mobile apps provided through contractual, licensing, or other arrangements also
          conform to WCAG 2.1 AA. That clause is why SaaS companies, agencies, and freelance
          engineers selling to cities, counties, public universities, school districts, or transit
          authorities increasingly see WCAG 2.1 AA requirements inside RFPs and renewal contracts.
        </li>
      </ul>

      <h2 id="who-is-covered">Who Is Covered (Including Private Vendors)</h2>
      <p>
        ADA Title II applies directly to state and local government entities: state agencies,
        cities, counties, townships, public K-12 school districts, public universities and
        community colleges, municipal courts, public hospitals, public libraries, and regional
        transit authorities.
      </p>
      <p>
        For private software companies and agencies, Title II reaches your engineering team
        through public procurement. A city cannot outsource its utility billing portal, parking
        permit app, or LMS and blame the contractor when a screen-reader user cannot pay a bill.
        Procurement teams pass that risk into the Master Services Agreement through:
      </p>
      <ul>
        <li>
          <strong>VPAT / ACR documentation:</strong> An Accessibility Conformance Report built on the{" "}
          <a
            href="https://www.itic.org/policy/accessibility/vpat"
            target="_blank"
            rel="noopener noreferrer"
          >
            ITI VPAT 2.5 template
          </a>
          , evaluated against actual WCAG 2.1 Level A and AA success criteria rather than generic
          claims.
        </li>
        <li>
          <strong>Remediation SLAs:</strong> Contract language requiring critical accessibility
          blockers (keyboard traps, unlabeled payment inputs, missing focus indicators) to be
          resolved within a fixed window, typically 30 to 90 days.
        </li>
        <li>
          <strong>Automated and manual test evidence:</strong> CI regression proof via tools like{" "}
          <Link href="/blog/automated-accessibility-testing-axe-core-playwright">
            Playwright + axe-core
          </Link>{" "}
          paired with keyboard and screen-reader verification.
        </li>
      </ul>

      <h2 id="what-wcag-21-aa-requires">What WCAG 2.1 Level AA Requires in Engineering Terms</h2>
      <p>
        <a href="https://www.w3.org/TR/WCAG21/" target="_blank" rel="noopener noreferrer">
          WCAG 2.1 Level AA
        </a>{" "}
        comprises <strong>50 success criteria</strong> (30 at Level A and 20 at Level AA). Across
        real production audits run in <Link href="/projects/auditbloc">AuditBloc</Link>, most
        remediable defects fall into eight concrete categories:
      </p>
      <ol>
        <li>
          <strong>Insufficient color contrast (WCAG 1.4.3 &amp; 1.4.11):</strong> Normal body text
          needs at least a <code>4.5:1</code> contrast ratio against its rendered background; large
          text (18pt or 14pt bold) and interactive UI boundaries need <code>3:1</code>.
        </li>
        <li>
          <strong>Missing programmatic form labels (WCAG 1.3.1 &amp; 3.3.2):</strong> Visual
          placeholders disappear on input and are not valid accessible names. Every input needs a
          explicit <code>&lt;label htmlFor&gt;</code>, linked error text via{" "}
          <code>aria-describedby</code>, and <code>aria-invalid=&quot;true&quot;</code> on invalid
          submission.
        </li>
        <li>
          <strong>Keyboard traps and focus loss (WCAG 2.1.1, 2.1.2, 2.4.3, 2.4.7):</strong> Custom
          dialogs and mobile navigation sheets must move focus inside on open, trap <code>Tab</code>
          /<code>Shift+Tab</code> while open, close on <code>Escape</code>, and return focus to the
          trigger button on close.
        </li>
        <li>
          <strong>Non-semantic clickable containers (WCAG 4.1.2):</strong> Replace clickable{" "}
          <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> triggers with native{" "}
          <code>&lt;button type=&quot;button&quot;&gt;</code> actions and native{" "}
          <code>&lt;a href&gt;</code> links.
        </li>
        <li>
          <strong>Icon-only controls without labels (WCAG 1.1.1 &amp; 4.1.2):</strong> Provide an{" "}
          <code>aria-label</code> or visually hidden <code>.sr-only</code> label on icon buttons and
          mark decorative SVGs <code>aria-hidden=&quot;true&quot;</code>.
        </li>
        <li>
          <strong>Broken heading hierarchy and landmarks (WCAG 1.3.1 &amp; 2.4.1):</strong> Use
          single <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>,
          and <code>&lt;footer&gt;</code> regions and monotonic heading levels (<code>h1</code> to{" "}
          <code>h2</code> to <code>h3</code>).
        </li>
        <li>
          <strong>Reflow at 320px / 400% zoom (WCAG 1.4.4 &amp; 1.4.10):</strong> Layouts must wrap
          cleanly without horizontal scrolling or clipped fixed-height boxes when zoomed to 400%.
        </li>
        <li>
          <strong>Untagged PDFs and uncaptioned media (WCAG 1.2.2, 1.3.1):</strong> Convert
          frequently used public forms into semantic HTML or ensure PDFs contain real reading-order
          tags and table headers.
        </li>
      </ol>

      <figure className="my-8 overflow-hidden rounded-xl border border-white/10 bg-[#050818]">
        <Image
          src="/images/projects/auditbloc.webp"
          alt="AuditBloc accessibility scanner interface displaying WCAG 2.1 AA violation checks"
          width={1280}
          height={800}
          className="!my-0 h-auto w-full object-cover"
        />
        <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs text-slate-400">
          Automated baseline scanning in AuditBloc surfaces WCAG 2.1 AA DOM defects before manual
          keyboard and screen-reader testing.
        </figcaption>
      </figure>

      <h2 id="remediation-code-patterns">
        Two Production React &amp; TypeScript Patterns That Eliminate Common Violations
      </h2>
      <p>
        Before buying tooling or writing compliance reports, standardize your form inputs and
        interactive dialogs at the component library level. First, a form field component that
        guarantees accessible labels and error announcements across every page:
      </p>
      <pre>
        <code>{`type AccessibleFieldProps = {
  id: string
  label: string
  error?: string
  type?: "text" | "email" | "tel"
  value: string
  onChange: (value: string) => void
}

export function AccessibleField({
  id,
  label,
  error,
  type = "text",
  value,
  onChange,
}: AccessibleFieldProps) {
  const errorId = \`\${id}-error\`

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-100">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2 text-white"
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  )
}`}</code>
      </pre>
      <p>
        Second, a small focus-restoration hook for custom drawers and modals that enforces{" "}
        <code>Escape</code> dismissal and returns keyboard focus to the trigger control when the
        panel closes:
      </p>
      <pre>
        <code>{`import { useEffect, type RefObject } from "react"

export function useDialogFocusRestore(
  isOpen: boolean,
  onClose: () => void,
  triggerRef: RefObject<HTMLButtonElement | null>,
  panelRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!isOpen) return
    panelRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        triggerRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose, panelRef, triggerRef])
}`}</code>
      </pre>

      <h2 id="the-five-exceptions">The Five Exceptions, and Where Teams Misread Them</h2>
      <p>
        Under <code>28 CFR § 35.204</code>, five narrow categories do not require proactive WCAG 2.1
        AA remediation unless an individual with a disability requests an accessible version:
      </p>
      <ol>
        <li>
          <strong>Archived web content:</strong> Legacy content created before the compliance date,
          kept strictly for reference/recordkeeping in a clear archive area, and never modified or
          used for current services.
        </li>
        <li>
          <strong>Preexisting conventional electronic documents:</strong> Older PDFs, spreadsheets,
          and slides posted before the compliance date, <em>unless</em> currently required to apply
          for or access an active public service (an active permit form PDF is <strong>not</strong>{" "}
          exempt).
        </li>
        <li>
          <strong>Third-party user submissions:</strong> Content posted by unaffiliated third
          parties not acting under contract with the public entity.
        </li>
        <li>
          <strong>Individualized, password-protected documents:</strong> Account-specific billing or
          tax PDFs inside an authenticated portal (the portal itself must still conform).
        </li>
        <li>
          <strong>Preexisting social media posts:</strong> Social posts published before the
          compliance deadline (new posts still need alt text and video captions).
        </li>
      </ol>

      <h2 id="why-overlays-fail">Why Accessibility Overlays Are a Liability</h2>
      <p>
        One-line JavaScript &quot;accessibility overlay&quot; plugins do not repair underlying DOM
        semantics, missing labels, keyboard traps, or untagged PDFs. In 2025, the Federal Trade
        Commission issued a{" "}
        <a href="https://www.ftc.gov/accessiBe" target="_blank" rel="noopener noreferrer">
          $1 million settlement order regarding accessiBe&apos;s accessWidget
        </a>{" "}
        over deceptive claims that its automated plug-in could make any site WCAG-compliant on its
        own. Fix defects in your components and templates rather than bolting a toolbar script on
        top of broken markup.
      </p>

      <h2 id="twelve-month-roadmap">A 12-Month Remediation Plan Before April 2027</h2>
      <ul>
        <li>
          <strong>Months 1-3 (Inventory &amp; Automated Baseline):</strong> Crawl domains, portals,
          and PDF routes; archive obsolete documents cleanly; wire{" "}
          <Link href="/blog/automated-accessibility-testing-axe-core-playwright">
            Playwright + axe-core
          </Link>{" "}
          and <Link href="/projects/auditbloc">AuditBloc</Link> baseline scans into CI.
        </li>
        <li>
          <strong>Months 4-6 (Shared Design System Primitives):</strong> Remediate headers, mobile
          menus, form fields, selects, dialogs, and tables once so fixes propagate site-wide.
        </li>
        <li>
          <strong>Months 7-9 (Keyboard, Screen-Reader &amp; PDF Replacement):</strong> Audit core
          user journeys with keyboard navigation plus NVDA or VoiceOver, and convert active PDFs into
          semantic HTML forms.
        </li>
        <li>
          <strong>Months 10-12 (VPAT Documentation &amp; PR Gates):</strong> Publish an
          accessibility statement, complete your{" "}
          <a
            href="https://www.itic.org/policy/accessibility/vpat"
            target="_blank"
            rel="noopener noreferrer"
          >
            VPAT 2.5 report
          </a>
          , and fail pull requests on critical or serious WCAG regressions.
        </li>
      </ul>

      <p>
        Need help auditing or remediating a React, Next.js, or SaaS application ahead of 2027?
        Explore <Link href="/projects/auditbloc">AuditBloc</Link>, review my{" "}
        <Link href="/services">full stack engineering services</Link>, or{" "}
        <Link href="/contact">get in touch</Link> to scope a remediation sprint.
      </p>
    </>
  )
}
