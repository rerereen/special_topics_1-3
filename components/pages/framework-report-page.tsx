import { DocumentTemplate } from "@/components/templates/document-template";

const scores = [
  ["Bundle size and performance", "20%", "4.5", "4.5"],
  ["Developer velocity", "15%", "4.5", "4.0"],
  ["Official documentation", "10%", "4.5", "4.5"],
  ["Learning curve", "10%", "4.0", "4.0"],
  ["Component architecture", "10%", "4.5", "4.5"],
  ["Framework ecosystem", "10%", "4.5", "4.5"],
  ["Suitability for this project", "25%", "5.0", "4.5"]
];

export function FrameworkReportPage() {
  return (
    <DocumentTemplate
      eyebrow="Deliverable 1.1 · Framework selection"
      intro="A project-specific, weighted comparison of React with Next.js 14 (App Router) and Vue with Nuxt.js 3 for a small, content-led heritage showcase."
      title="Choosing the framework"
    >
      <section className="report-section" aria-labelledby="decision-heading">
        <h2 id="decision-heading">Decision</h2>
        <p>
          <strong>Selected for this coursework: React with Next.js 14 App Router.</strong>{" "}
          Its file-based routes and supported static export fit a mostly
          read-only showcase that should deploy as static files. Server
          Components can keep most page composition outside the browser bundle;
          the search filter is the one small interactive client area.
        </p>
        <p className="warning-note">
          <strong>Public-deployment warning:</strong> this version is pinned to
          meet the assignment. Vercel&apos;s May 7, 2026 security notice says all
          Next.js 14.x versions are affected and recommends 15.5.18 or 16.2.6.
          Do not publicly deploy this Next.js 14 prototype; upgrade to a
          currently supported, patched release and retest first. Static export
          removes the Next.js server requirement at runtime, but it does not
          make an unsupported build dependency safe.
        </p>
      </section>

      <section className="report-section" aria-labelledby="method-heading">
        <h2 id="method-heading">Scoring method</h2>
        <p>
          Scores use a 1–5 scale (5 = strongest fit); weights total 100%.
          Weighted total = sum of (criterion weight × score ÷ 5), expressed as
          a percentage. Ratings are an explicit project-fit judgment based on
          the cited framework capabilities, not benchmark measurements or
          claims that either ecosystem is universally superior.
        </p>
        <div className="table-scroll">
          <table className="score-table">
            <caption>Project-fit ratings and weighted comparison</caption>
            <thead>
              <tr>
                <th scope="col">Criterion</th>
                <th scope="col">Weight</th>
                <th scope="col">React + Next.js 14</th>
                <th scope="col">Vue + Nuxt.js 3</th>
                <th scope="col">Reason for rating</th>
              </tr>
            </thead>
            <tbody>
              {scores.map(([criterion, weight, next, nuxt]) => (
                <tr key={criterion}>
                  <th scope="row">{criterion}</th>
                  <td>{weight}</td>
                  <td>{next} / 5</td>
                  <td>{nuxt} / 5</td>
                  <td>{criterionReason(criterion)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>Weighted total</th>
                <td>91.5 / 100</td>
                <td>89.0 / 100</td>
                <td>Next.js leads by 2.5 points under this rubric.</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="report-section" aria-labelledby="criteria-heading">
        <h2 id="criteria-heading">What the comparison means</h2>
        <ul className="report-list">
          <li>
            <strong>Performance and bundle:</strong> Next.js 14 documents
            static HTML export and React Server Components, which can avoid
            sending unnecessary client JavaScript. Nuxt 3 documents static
            generation and universal rendering too. No bundle-size winner is
            asserted: actual transfer size depends on implementation, images,
            routes, and client-side dependencies, and must be measured from
            equivalent builds.
          </li>
          <li>
            <strong>Velocity and learning:</strong> both options provide
            framework-level routing and static-site capabilities. Next.js
            follows React&apos;s JSX and component model; Nuxt adds Vue
            single-file components and conventions. The scores reflect this
            prior familiarity or measured development time; actual velocity
            depends on the team.
          </li>
          <li>
            <strong>Ecosystem, architecture, and support:</strong> the
            component split maps cleanly to either framework. Both provide
            official framework documentation and established component
            patterns; no package counts or support guarantees are inferred.
          </li>
          <li>
            <strong>Deployment and accessibility:</strong> both frameworks can
            generate static output. Accessibility comes from semantic markup,
            contrast, keyboard behavior, testing, and content—not from choosing
            React or Vue alone.
          </li>
        </ul>
      </section>

      <section className="report-section" aria-labelledby="conclusion-heading">
        <h2 id="conclusion-heading">Conclusion</h2>
        <p>
          Under the stated weights, Next.js 14 scores 91.5 and Nuxt.js 3 scores
          89.0. Choose Next.js for this assignment because its static export,
          App Router structure, and required React component approach directly
          support the showcase. Nuxt remains a credible alternative and is
          close on performance and architecture. The Next.js 14 security
          support caveat overrides the score for production: use a currently
          patched version before public deployment.
        </p>
      </section>

      <section className="report-section" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Sources and verification</h2>
        <ol className="source-list">
          <li>
            Next.js 14, <a href="https://nextjs.org/docs/14/app/building-your-application/deploying/static-exports">Static Exports</a>:
            static export output, Server Components, and deployment constraints.
          </li>
          <li>
            Next.js 14, <a href="https://nextjs.org/docs/14/app">App Router</a>:
            file-based routing and App Router concepts.
          </li>
          <li>
            Nuxt 3, <a href="https://nuxt.com/docs/3.x/guide/concepts/rendering">Rendering Modes</a>:
            universal rendering, hybrid rendering, and static prerendering.
          </li>
          <li>
            Vercel, <a href="https://vercel.com/changelog/next-js-may-2026-security-release">Next.js May 2026 security release</a>,
            published May 7, 2026: affected versions and recommended patched releases.
          </li>
          <li>
            Vue, <a href="https://vuejs.org/guide/scaling-up/tooling.html">Tooling</a>:
            official project tooling and IDE guidance.
          </li>
        </ol>
        <p className="report-meta">
          This report evaluates the options for the Pangasinan Heritage Digital
          Showcase activity; re-check current support advisories before reuse.
        </p>
      </section>
    </DocumentTemplate>
  );
}

function criterionReason(criterion: string) {
  switch (criterion) {
    case "Bundle size and performance":
      return "Both support static delivery and SSR/SSG patterns; no measured bundle comparison is available.";
    case "Developer velocity":
      return "Both have routing and reusable-component workflows; actual velocity depends on team experience.";
    case "Official documentation":
      return "Both frameworks provide official documentation; no documentation coverage count is claimed.";
    case "Learning curve":
      return "Both introduce framework-specific conventions; learning effort depends on team experience.";
    case "Component architecture":
      return "Both support reusable composition; React is directly required by the selected approach.";
    case "Framework ecosystem":
      return "Both ecosystems support reusable composition; this is a qualitative project-fit rating, not a package count.";
    default:
      return "Next.js 14 App Router static export aligns with the assignment and static deployment goal.";
  }
}
