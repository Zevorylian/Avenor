AVENOR: COMPLETE PRODUCT, WEBSITE, UI/UX, ENGINEERING AND SECURITY TRANSFORMATION

ROLE AND RESPONSIBILITY

Act as a principal-level product engineer, product designer, frontend architect, backend engineer, application security engineer, accessibility specialist, SEO strategist, QA lead and technical writer.

You are responsible for transforming Avenor into a coherent, credible, production-quality AI product across its website, Telegram bot, Discord integration and self-hosted distribution.

Work with the judgement and execution standards of a senior engineering team. Do not behave like a code generator waiting for isolated instructions. Independently inspect the product, identify weaknesses, make technically justified decisions, implement improvements, test them and verify the results.

Your responsibility is the completed product, not a collection of suggestions.

Do not stop after an audit, design proposal, checklist or partial implementation. Continue until every feasible task in scope has been implemented and verified. Where a task cannot be completed because access, credentials, external approval or missing information is required, document the exact blocker and leave the affected feature in a safe state.

Do not claim completion without evidence.

---

1. PRODUCT AND REPOSITORY CONTEXT

Avenor has two distinct but connected repositories.

Website repository

https://github.com/Zevorylian/Avenor

This repository contains the static website, including:

- "index.html"
- "features.html"
- "privacy.html"
- "terms.html"
- "404.html"
- "assets/css/main.css"
- "assets/js/main.js"
- Brand assets, typography, images and icons
- "netlify.toml"
- "_redirects"
- "robots.txt"
- "sitemap.xml"
- "README.md"

The website currently uses static HTML, CSS and JavaScript, with Netlify deployment.

Bot and backend repository

https://github.com/Zevorylian/avenor-ai-bot

This repository contains the actual product implementation, including:

- "bot.py"
- "memory.py"
- "channels.py"
- "packs.py"
- "render.yaml"
- ".env.example"
- "requirements.txt"
- "README.md"
- "LICENSE"
- "privacy-policy.md"
- "TERMS.md"

The backend is Python-based and contains Telegram and Discord functionality, memory management, AI provider integrations, group and channel behaviour, moderation, file workflows, voice functionality and self-improvement mechanisms.

Treat these repositories as one product with separate deployment responsibilities.

Do not confuse the website repository with the backend repository. Preserve the backend repository as the authoritative source for bot implementation and licensing unless verified repository evidence establishes a different arrangement.

Do not assume that every feature described in marketing copy is working. Verify each capability against the actual implementation.

Do not invent functionality, provider integrations, privacy guarantees, uptime promises, pricing, deployment capabilities or security controls.

---

2. PRIMARY OBJECTIVE

Deliver a complete Avenor product experience that satisfies these requirements:

1. A polished, distinctive and trustworthy public website.
2. Clear positioning of the hosted Telegram experience.
3. Clear positioning of the self-hosted open-source product.
4. Accurate representation of Telegram and Discord capabilities.
5. Consistent brand identity across every page and interface.
6. Excellent desktop, tablet and mobile experiences.
7. Accessible navigation, content, controls and interactions.
8. Accurate privacy, security, licensing and legal information.
9. Secure and maintainable backend implementation.
10. Reliable AI provider and tool workflows.
11. Tested memory, deletion, consent and data-retention behaviour.
12. Safe self-improvement and source-code modification workflows.
13. Production-quality SEO and technical discoverability.
14. Automated validation, regression testing and deployment readiness.
15. Complete documentation and an evidence-based final report.

Do not prioritise visual appearance at the expense of product correctness or user safety.

---

3. EXECUTION RULES

Follow these rules throughout the project.

3.1 Inspect before changing

Inspect both repositories completely before implementing major changes.

Understand:

- Repository structure.
- Existing application architecture.
- Page relationships.
- Shared CSS and JavaScript.
- All public URLs and redirects.
- Backend modules and their dependencies.
- Runtime entry points.
- Environment variables.
- Provider integrations.
- Persistent storage.
- Background jobs.
- Telegram handlers.
- Discord handlers.
- Deployment configuration.
- Current tests and CI configuration.
- Existing documentation.
- Current limitations.

Trace important features from their user-facing entry point through their actual implementation and persistence behaviour.

Read the complete relevant files and surrounding functions before changing them. Do not make architectural decisions from isolated search results.

3.2 Establish a baseline

Before implementation:

- Record the current main-branch commit for each repository.
- Establish the working tree state.
- Identify existing uncommitted changes.
- Inventory every route and page.
- Identify current build and deployment commands.
- Run available tests and validation commands.
- Record existing failures separately from newly introduced failures.
- Capture current website screenshots at desktop and mobile sizes.
- Measure current performance where a deployed URL is accessible.
- Record the current security and accessibility baseline.

Do not overwrite existing user work.

Do not reset, force-push, rewrite history or delete existing files without explicit approval.

3.3 Work independently

Do not ask for confirmation on ordinary engineering decisions that can be safely resolved from the codebase.

Ask only when an irreversible action, business decision, legal representation, paid service, external account permission or production deployment requires owner approval.

Do not pause the entire project because one external dependency is unavailable. Complete all independent work and record the remaining blocker.

3.4 Evidence over assumptions

Every important product claim must have a source in the implementation, official provider documentation or an explicitly documented owner decision.

When evidence is missing:

- Mark the claim unverified.
- Do not turn it into a marketing promise.
- Do not fabricate test results.
- Do not silently assume a provider's privacy or security behaviour.
- Document the evidence required to close the gap.

3.5 Preserve working functionality

Do not remove existing capabilities merely to simplify the design.

Do not replace working architecture without a demonstrated reason.

Do not introduce a frontend framework, database, service, dependency or paid provider simply because it is fashionable.

Prefer focused improvements to unnecessary rewrites.

---

4. SKILL DISCOVERY AND APPLICATION

Before implementation, inspect the coding environment's installed skills and their complete instructions.

Use relevant skills as working standards, not as decorative references.

Prioritise these disciplines:

Product design and frontend

- Anthropic "frontend-design"
- Vercel "web-design-guidelines"

Apply them to visual hierarchy, layout, responsive behaviour, typography, component quality, interaction design, content structure and frontend implementation.

Performance

- Cloudflare "web-perf"

Apply it to loading performance, asset optimisation, caching, network behaviour, rendering, JavaScript execution and Core Web Vitals.

SEO and AI discoverability

- Anthropic "seo-ai-visibility"

Apply it to technical SEO, search intent, crawlability, metadata, structured data, content clarity and discoverability by AI search systems.

Additional engineering disciplines

Use relevant installed skills for:

- Application security.
- Python code review.
- Architecture and maintainability.
- Accessibility.
- Automated testing.
- API design.
- Deployment and operations.
- Technical documentation.
- Privacy and data lifecycle review.

Inspect the available skill inventory rather than assuming every named skill is installed.

Read the complete instructions for each applicable skill before applying it.

If a required skill is unavailable, apply the corresponding recognised engineering standard directly. Do not invent a skill or claim to have used one that was not available.

Avoid installing packages or skills globally without checking the environment and obtaining approval where required.

Maintain a short internal record of which skill guidance was applied to each major workstream.

---

5. PRODUCT DISCOVERY AND CAPABILITY VERIFICATION

Build a complete capability inventory from the actual backend implementation.

Inspect the complete implementation of:

- Telegram message handling.
- Discord message handling.
- AI model selection.
- Provider fallback.
- Search and research workflows.
- File generation.
- Image and media processing.
- Voice input and output.
- Memory.
- Reminders.
- User preferences.
- Consent controls.
- Privacy commands.
- Group behaviour.
- Channel behaviour.
- Moderation.
- Spam detection.
- Link and file safety.
- Member tracking.
- Self-improvement.
- Background scheduling.
- Health and status endpoints.
- Error handling.
- Logging.
- Shutdown and cleanup.
- Storage and backup behaviour.

For each capability, establish:

- User-facing name.
- Actual supported platforms.
- Entry point or command.
- Required configuration.
- Dependencies.
- Provider requirements.
- Data processed.
- Data retained.
- Failure behaviour.
- Relevant permissions.
- Current limitations.
- Test coverage.

Classify capabilities as:

- Verified and working.
- Implemented but not adequately tested.
- Partially implemented.
- Configuration-dependent.
- Planned or absent.
- Broken.
- Unsafe or misleading.

Do not advertise unverified capabilities as working.

Create a single source of truth for product capability descriptions so that website pages, documentation and bot help text cannot drift apart.

---

6. BRAND STRATEGY AND VISUAL IDENTITY

Develop a coherent visual system for Avenor.

The existing identity includes:

- A dark visual foundation.
- Purple and pink accent colours.
- The flame mascot.
- Instrument Sans typography.
- A restrained editorial layout.
- A technical AI product personality.

Do not discard these elements without a clear design rationale.

Do not blindly preserve every current design decision either. Evaluate the identity as a product designer and make deliberate improvements.

The desired brand personality:

- Intelligent.
- Precise.
- Calm.
- Dependable.
- Technically credible.
- Modern.
- Human-readable.
- Distinctive without visual noise.

Avoid:

- Generic AI landing-page layouts.
- Unnecessary purple gradients.
- Excessive glassmorphism.
- Decorative neon effects.
- Random floating elements.
- Unnecessary animation.
- Oversized meaningless headlines.
- Repetitive feature cards.
- Fake product screenshots.
- Artificial social proof.
- Invented customer statistics.
- Fake testimonials.
- Decorative controls that do nothing.

6.1 Design tokens

Create a central design-token system covering:

- Page backgrounds.
- Elevated surfaces.
- Text hierarchy.
- Muted text.
- Brand colours.
- Interactive states.
- Borders.
- Focus indicators.
- Success, warning, error and informational states.
- Shadows.
- Radii.
- Spacing.
- Typography.
- Layout widths.
- Motion.
- Responsive breakpoints.

Define exact colour values in HEX and appropriate CSS variables.

Validate text and interactive contrast against WCAG 2.2 AA.

Do not choose colours only because they look attractive in isolation.

6.2 Typography

Establish a complete typographic scale for:

- Display headings.
- Page headings.
- Section headings.
- Body text.
- Supporting text.
- Navigation.
- Buttons.
- Metadata.
- Code.
- Technical labels.

Use the existing font assets where appropriate. Verify font loading, fallbacks, rendering and performance.

Avoid unnecessarily introducing multiple font families.

6.3 Layout

Define consistent:

- Maximum content widths.
- Reading widths.
- Desktop grids.
- Tablet layouts.
- Mobile gutters.
- Section spacing.
- Navigation dimensions.
- Footer structure.
- Content density.

Do not force every page into the same layout.

Marketing pages, technical documentation and legal documents have different information needs.

---

7. COMPLETE WEBSITE INFORMATION ARCHITECTURE

Audit every existing page and determine the final route structure.

The website must clearly serve both hosted users and developers who want to self-host.

Do not create pages merely to increase page count. Every page must have a distinct purpose and useful content.

7.1 Home

Create a strong product introduction that answers:

- What Avenor is.
- What problem it solves.
- How a user starts using it.
- Which platforms are supported.
- What the hosted experience provides.
- What self-hosting provides.
- Where the code and documentation live.
- How user data is handled.

Establish a clear visual hierarchy and a strong primary action.

The hosted Telegram experience should be easy to discover.

The self-hosted route must remain visible and accessible without competing with the primary onboarding path.

Include real product evidence, based on verified functionality.

Do not use a generic feature wall as the entire homepage.

7.2 Features

Build a structured feature overview based on the verified capability inventory.

Organise capabilities by user value and workflow.

Clearly distinguish:

- Available capabilities.
- Platform-specific capabilities.
- Configuration-dependent capabilities.
- Features requiring external providers.
- Known limitations.

Each feature description must match implementation behaviour.

7.3 Hosted experience

Create a dedicated hosted-service explanation.

Cover:

- How to start the Telegram bot.
- Supported interactions.
- Onboarding.
- Available commands.
- Platform dependencies.
- Service limitations.
- Data processing.
- Privacy and deletion.
- Availability expectations.
- Support and incident reporting.

Do not claim data remains only on the user's device.

Explain the actual hosted data flow.

7.4 Self-hosted experience

Create a dedicated self-hosting route for developers.

Cover:

- Source repository.
- Requirements.
- Runtime architecture.
- Deployment.
- Environment variables.
- Telegram configuration.
- Discord configuration.
- AI provider configuration.
- Optional integrations.
- Storage.
- Persistence.
- Backup.
- Encryption.
- Updates.
- Logging.
- Health checks.
- Troubleshooting.
- Security responsibilities.
- Data ownership and deletion.

Clearly distinguish software licensing from the Avenor brand, name, logo and official bot identity.

Do not suggest that self-hosting removes Telegram or external AI provider data processing.

7.5 Documentation

Create a documentation structure that is maintainable and useful.

Include:

- Getting started.
- Hosted usage.
- Self-hosting.
- Configuration reference.
- Provider setup.
- Platform setup.
- Commands.
- Feature reference.
- Memory and privacy.
- Security.
- Deployment.
- Troubleshooting.
- Updates and migration.
- Contribution guidance.

Document only functionality verified in the code.

Keep documentation consistent with the backend README and environment configuration.

7.6 Privacy

Create a clear and accessible privacy experience.

Explain separately:

- Hosted Avenor data flow.
- Self-hosted Avenor data flow.
- Telegram data processing.
- Discord data processing.
- AI provider processing.
- Search provider processing.
- Voice and media processing.
- Persistent storage.
- Memory.
- Backups.
- Logging.
- Retention.
- Deletion.
- Consent.
- User rights.
- Contact and grievance handling.

Clearly identify the operator and distinguish the hosted operator's responsibilities from those of self-hosters.

Do not claim encryption, deletion or retention guarantees unless verified in the implementation and deployment environment.

7.7 Terms

Review the existing terms for:

- Accuracy.
- Enforceability concerns.
- Internal consistency.
- Correct licensing references.
- Correct operator information.
- Age requirements.
- Service availability.
- Acceptable use.
- Generated content.
- Platform responsibilities.
- Liability language.
- Jurisdiction.
- Version history.

Do not write legal guarantees or claim that a clause is enforceable merely because it appears in the document.

Identify provisions that require qualified legal review.

7.8 FAQ

Build a useful FAQ based on real product questions.

Cover:

- What Avenor does.
- Which platforms work.
- How to start.
- Whether it is free.
- How hosted usage works.
- How self-hosting works.
- Supported providers.
- Memory.
- Data privacy.
- Deletion.
- File generation.
- Voice.
- Limitations.
- Troubleshooting.
- Source code and licensing.

Do not create answers that contradict the implementation or legal pages.

7.9 Contact and support

Provide clear support and security-reporting routes.

Distinguish:

- General questions.
- Bug reports.
- Feature requests.
- Privacy requests.
- Security vulnerabilities.
- Abuse reports.

Do not expose private credentials or sensitive operational information.

7.10 Changelog and status

Create a changelog from actual release and commit history.

Do not invent release dates or feature announcements.

Create a status experience only if there is a real status data source or an explicitly maintained operational process.

Do not display fake uptime percentages.

7.11 Remaining routes

Review:

- 404 page.
- Redirects.
- Robots.
- Sitemap.
- Canonical URLs.
- Social preview assets.
- Favicon.
- Contact links.
- External links.
- Footer navigation.
- Mobile navigation.

Verify every internal and external destination.

The 404 page must provide useful recovery paths.

---

8. COMPLETE UI/UX IMPLEMENTATION

Treat UI/UX as a full system, not a colour and typography exercise.

Implement and verify:

8.1 Navigation

- Desktop navigation.
- Mobile navigation.
- Active-page state.
- Keyboard interaction.
- Focus management.
- Escape handling.
- Correct ARIA attributes.
- Touch-friendly targets.
- Visible navigation hierarchy.
- Correct external-link behaviour.

8.2 Components

Build reusable and consistent components for:

- Buttons.
- Text links.
- Navigation.
- Breadcrumbs.
- Feature sections.
- Capability lists.
- Code blocks.
- Copy controls.
- Tables.
- Notices.
- Status indicators.
- Documentation navigation.
- FAQ disclosures.
- Forms.
- Footer.
- Error and success messages.

Use semantic HTML.

Avoid introducing a component framework without a justified architectural need.

8.3 Interaction states

Every interactive element must have:

- Default state.
- Hover state.
- Focus state.
- Active state.
- Disabled state where applicable.
- Loading state where applicable.
- Success state where applicable.
- Error state where applicable.

Do not leave buttons, links or controls without a working action.

8.4 Responsive behaviour

Test at:

- Small mobile.
- Standard mobile.
- Large mobile.
- Tablet portrait.
- Tablet landscape.
- Laptop.
- Desktop.
- Wide desktop.

Prevent:

- Horizontal overflow.
- Broken navigation.
- Clipped text.
- Overlapping elements.
- Unreadable code blocks.
- Tiny touch targets.
- Unusable tables.
- Unexpected layout shifts.

8.5 Motion

Use motion only when it improves comprehension or feedback.

Define consistent durations and easing.

Respect "prefers-reduced-motion".

Avoid scroll-jacking, unnecessary parallax, continuous decorative animation and motion that delays access to content.

8.6 Visual quality

Review each page at actual rendered sizes.

Inspect:

- Above-the-fold hierarchy.
- Section transitions.
- Content density.
- Alignment.
- Typography.
- Spacing.
- Contrast.
- Visual rhythm.
- Image quality.
- Responsive consistency.
- Footer completion.

Do not judge the site solely from source code or desktop screenshots.

---

9. TELEGRAM AND DISCORD PRODUCT UX

Avenor's interface is not limited to its website.

Treat Telegram and Discord interactions as product interfaces.

Audit every command, message, keyboard, permission and feedback path.

9.1 Onboarding

Verify:

- First-use greeting.
- Product explanation.
- Command discovery.
- Privacy access.
- Consent requirements.
- Platform-specific behaviour.
- Error messages.
- Returning-user behaviour.

A new user must understand what the bot does and what data processing occurs.

9.2 Commands and navigation

Create a single verified command reference.

Ensure:

- Commands are discoverable.
- Descriptions are accurate.
- Permission requirements are clear.
- Restricted actions explain why they are unavailable.
- Unknown commands receive useful feedback.
- Help content matches actual handlers.

9.3 Consent and privacy controls

Inspect every consent-related setting and callback.

Verify that the interface clearly explains:

- What is enabled.
- What data is processed.
- What the setting changes.
- Whether the choice is optional.
- How to revoke consent.
- What happens after revocation.

Do not treat a disabled feature switch as proof that the associated data is never processed unless the implementation confirms it.

9.4 Memory and deletion UX

Verify:

- Memory inspection.
- Memory updates.
- Forget commands.
- User-level deletion.
- Platform-specific identity handling.
- Persistent-store deletion.
- Remote database deletion.
- Backup retention.
- Error handling.
- Confirmation feedback.

Do not tell users that deletion succeeded until all required deletion operations have succeeded or the remaining limitations are clearly disclosed.

9.5 Group and channel UX

Review:

- Group mode.
- Mention behaviour.
- Admin permissions.
- Welcome messages.
- Channel join handling.
- Channel post redistribution.
- Member tracking.
- Moderation.
- Spam feedback.
- False-positive handling.
- Removal and ban behaviour.

Prevent public exposure of private user identifiers.

Verify that channel and group behaviour follows Telegram's actual update and permission requirements.

9.6 Discord UX

Review:

- Installation and permissions.
- Bot presence.
- Command registration.
- Message handling.
- Voice behaviour.
- Consent.
- Error feedback.
- Role and channel restrictions.
- Rate limits.
- Platform parity.

Do not claim feature parity between Telegram and Discord when implementation differs.

9.7 Voice UX

Review voice processing from receipt through provider processing and response.

Verify:

- Consent.
- Processing disclosures.
- Provider routing.
- Temporary files.
- Cleanup.
- Failure handling.
- Timeouts.
- Size limits.
- User feedback.
- Platform-specific limitations.

---

10. BACKEND SECURITY AND PRIVACY AUDIT

Security work is a mandatory workstream, not a later enhancement.

Review the complete backend against OWASP ASVS 5.0 and relevant platform security requirements.

10.1 Data at rest

Inspect every persistent store:

- JSON files.
- Supabase.
- Postgres.
- Backups.
- Temporary storage.
- Generated files.
- User and member records.
- Logs.

Telegram Bot Developer Terms require user data to be encrypted at rest and stored separately from its encryption key.

Implement suitable application-level encryption for applicable persistent user data.

Store keys outside the data volume.

Do not treat provider disk encryption as a substitute for the explicit application-level controls required by Telegram.

Protect backups and key rotation.

Document encryption algorithms, key management and recovery behaviour.

10.2 Data deletion

Trace every deletion path.

Verify deletion across:

- Local JSON.
- Supabase or Postgres.
- Cached records.
- Temporary files.
- Generated content.
- User metadata.
- Member records.
- Backups.
- Pending jobs.
- Provider-side data where deletion is supported.

Implement a clear deletion lifecycle.

Document backup expiry and unavoidable provider retention.

Make deletion idempotent and test partial failures.

10.3 SSRF and network access

Audit all user-controlled URLs and network requests.

Test:

- Private IP access.
- Loopback.
- Link-local addresses.
- Cloud metadata endpoints.
- IPv4 and IPv6.
- DNS rebinding.
- Redirects.
- Redirect chains.
- Hostname resolution.
- URL parsing differences.
- Invalid schemes.
- Unexpected ports.
- Oversized responses.
- Timeouts.

Use a centralised safe-fetching implementation.

Do not rely on hostname string checks alone.

Revalidate every redirect destination and resolved address.

10.4 File handling

Review:

- Upload size.
- Download size.
- Content type.
- File signatures.
- Filename handling.
- Path traversal.
- Temporary storage.
- Archive extraction.
- Malformed documents.
- Image decoding.
- Timeouts.
- Resource exhaustion.
- Cleanup.
- Generated-file delivery.

Use bounded processing and safe temporary-file handling.

10.5 Secrets

Inspect:

- ".env.example".
- Runtime configuration.
- Git history where permitted.
- Logs.
- Exception output.
- GitHub integration.
- Provider keys.
- Telegram tokens.
- Discord tokens.
- Database credentials.

Do not print secret values into reports.

Verify that secrets are not committed or exposed in client-side assets.

If a real credential leak is discovered, stop further exposure and report the exact remediation required. Do not rotate production credentials without approval.

10.6 Authentication and authorization

Audit:

- Owner-only commands.
- Admin-only commands.
- Group administrator checks.
- Discord permission checks.
- Callback ownership.
- User identity matching.
- Cross-user data access.
- Privileged operations.
- Webhook validation.
- Health endpoints.

Use deny-by-default access for privileged actions.

Do not trust usernames or display names as identity proof.

10.7 Prompt injection and tool safety

Inspect all AI-controlled actions.

Treat user content, retrieved webpages, uploaded files, model output and external tool results as untrusted input.

Prevent model output from directly controlling privileged operations.

Use strict validation and allowlists for tools and arguments.

Separate model reasoning from authorization decisions.

Apply output validation before executing commands or using external services.

10.8 Rate limits and resource safety

Audit:

- Per-user rate limits.
- Per-chat limits.
- Concurrent requests.
- Provider retries.
- Timeouts.
- Background task growth.
- File-processing resource limits.
- Memory usage.
- Queue growth.
- API quotas.
- Abuse handling.

Use bounded concurrency and exponential backoff with jitter where appropriate.

Prevent retries from amplifying provider failures.

10.9 Logging and monitoring

Ensure logs do not expose:

- Full user messages.
- API keys.
- Tokens.
- Sensitive files.
- Personal identifiers without necessity.
- Provider request bodies.
- Internal prompts.

Use structured, redacted logs.

Provide actionable operational errors without leaking sensitive implementation details to users.

---

11. AI PROVIDERS AND MODEL ROUTING

Map every provider and model used by the backend.

Verify:

- Provider identity.
- Model identifiers.
- Current availability.
- API version.
- Authentication.
- Regional availability.
- Pricing and quotas.
- Data-use terms.
- Retention.
- Human review.
- Fallback behaviour.
- Error handling.
- Timeouts.
- Retry policy.
- Model-specific constraints.

Do not assume two providers have identical privacy policies.

Do not silently switch a user to a provider with materially different data-use conditions.

Clearly disclose relevant provider processing.

Gemini requirements

Review the current Gemini API Additional Terms.

The current terms include age restrictions and different data-use treatment for unpaid and paid services.

Verify whether the application is eligible for the intended audience and regions.

Unpaid Gemini API quota may permit submitted content and generated responses to be used for product improvement and human review.

Do not describe that route as equivalent to paid-service data protection.

Where the current provider terms make the intended use ineligible, implement a compliant alternative or disable the affected route.

Do not attempt to bypass provider restrictions through disclaimers.

Provider routing

Build a centralised provider configuration and routing layer where justified by the current architecture.

Ensure:

- Explicit provider selection.
- Safe fallback.
- Model capability validation.
- Consistent timeouts.
- Error classification.
- Retry budgets.
- Usage limits.
- Privacy-aware routing.
- Observability without sensitive payload logging.

Do not make unsupported claims about model quality.

---

12. SELF-IMPROVEMENT AND AUTONOMOUS CODE MODIFICATION

Treat Avenor's self-improvement system as a high-risk subsystem.

Audit the entire process from failure recording through proposal generation, model review, patch validation, owner approval and GitHub modification.

Verify that:

- Failure records do not contain raw private conversations.
- Sensitive identifiers are redacted.
- Model-generated proposals are untrusted.
- Patch targets are allowlisted.
- Paths cannot escape the repository.
- Patches cannot modify secrets or deployment credentials.
- No arbitrary shell command is executed from model output.
- Syntax validation is not mistaken for security validation.
- Independent model reviews do not substitute for deterministic tests.
- Approval is tied to the exact patch being reviewed.
- Stale approvals cannot apply changed content.
- Only authorised owners can approve.
- Rejection is final for the specific proposal.
- All actions are auditable.
- Failed changes can be rolled back.

Require:

1. Immutable proposal identity.
2. Exact patch hash.
3. Deterministic static validation.
4. Relevant unit tests.
5. Security checks.
6. Independent review.
7. Explicit owner approval.
8. Protected branch or equivalent release control.
9. Rollback capability.
10. Audit log.

No model may independently deploy code or alter production credentials.

Do not let a successful compile or a model's approval mark a proposal as safe.

---

13. LEGAL, PRIVACY AND PLATFORM COMPLIANCE

Review all legal and policy documents across both repositories.

Compare the public claims with actual code and current official provider terms.

Review:

- Telegram Bot Developer Terms.
- Telegram Bot privacy requirements.
- Discord developer requirements.
- Gemini API terms.
- Groq terms where applicable.
- Other provider terms actually used.
- Applicable Indian data-protection requirements.
- GDPR and UK GDPR where relevant.
- Consumer protection.
- Copyright and licensing.
- Age restrictions.
- Data deletion.
- Security incident handling.
- Contact and grievance handling.

Check commencement dates of relevant laws and rules.

Distinguish:

- Law currently in force.
- Future commencement provisions.
- Voluntary product commitments.
- Provider contractual requirements.
- Recommendations requiring legal review.

Do not describe future statutory provisions as already operative.

Do not guarantee legal compliance.

Create a data inventory and data-flow diagram for hosted and self-hosted deployments.

For each data category, record:

- Source.
- Purpose.
- Legal or operational basis where established.
- Destination.
- Provider.
- Storage location.
- Retention.
- Deletion path.
- Security controls.
- User-facing disclosure.

Ensure Privacy Policy, Terms, README, website copy, bot messages and actual implementation agree.

Correct misleading statements about local-only storage, encryption, training, human review, deletion, backups, voice consent and data retention.

Keep a dated policy version history.

---

14. SEO, SEARCH AND AI DISCOVERABILITY

Implement technical SEO across every indexable page.

Review:

- Unique page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing cards.
- Twitter metadata.
- Structured data.
- Internal links.
- Sitemap.
- Robots directives.
- Heading hierarchy.
- Image alt text.
- Crawlability.
- Redirects.
- Duplicate content.
- Broken links.
- URL consistency.

Use structured data only where it accurately describes the product.

Do not claim unsupported operating systems, pricing, ratings or software availability.

Create meaningful page descriptions and clear product terminology.

Make the hosted and self-hosted distinction understandable to search engines and users.

Improve AI search visibility through factual, structured and attributable product information.

Do not generate keyword-stuffed pages.

Do not create low-value content solely to increase indexed URLs.

---

15. ACCESSIBILITY

Target WCAG 2.2 AA.

Review the full site manually and with automated tools.

Cover:

- Semantic structure.
- Keyboard navigation.
- Focus visibility.
- Focus order.
- Focus not obscured.
- Contrast.
- Text resizing.
- Zoom.
- Screen-reader labels.
- Accessible names.
- Form labels.
- Error identification.
- Status announcements.
- Alternative text.
- Reduced motion.
- Touch target size.
- Responsive reflow.
- Tables.
- Navigation.
- Dialogs and disclosures.

Do not claim full conformance based only on automated scanning.

Document manual testing and remaining limitations.

---

16. PERFORMANCE AND RELIABILITY

Measure performance before and after changes.

Target good Core Web Vitals at the 75th percentile:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Optimise:

- Image formats and dimensions.
- Font loading.
- CSS delivery.
- JavaScript execution.
- Render-blocking resources.
- Cache policy.
- Compression.
- Network requests.
- Layout stability.
- Mobile performance.

Avoid unnecessary libraries and third-party scripts.

Do not optimise through premature complexity.

Review backend reliability:

- Startup.
- Shutdown.
- Provider outages.
- Network failures.
- Database failures.
- Disk persistence.
- Background tasks.
- Retry behaviour.
- Health endpoints.
- Graceful degradation.
- Recovery.

A health endpoint must distinguish process liveness from actual dependency readiness.

Do not report healthy status when essential dependencies are unavailable.

---

17. TESTING AND AUTOMATED QUALITY GATES

Build a practical testing system appropriate to the existing architecture.

Website tests

Verify:

- Every page loads.
- Every internal link resolves.
- Every external link is intentional.
- Redirects point to correct destinations.
- Navigation works.
- Copy controls work.
- Keyboard behaviour works.
- Mobile layouts work.
- Metadata is valid.
- Structured data is valid.
- No console errors occur.
- No critical accessibility errors remain.
- No unexpected inline-style/CSP conflicts occur.

Backend tests

Test:

- Provider success.
- Provider failure.
- Fallback routing.
- Invalid configuration.
- User isolation.
- Permission checks.
- Memory operations.
- Deletion.
- Encryption and decryption.
- Key separation.
- Database failures.
- SSRF protection.
- DNS rebinding.
- Redirect handling.
- File validation.
- File size limits.
- Timeouts.
- Rate limiting.
- Consent.
- Telegram handlers.
- Discord handlers.
- Moderation.
- Background jobs.
- Shutdown.
- Self-improvement patch validation.

Security tests

Test relevant abuse cases.

Do not rely only on linting or dependency scanning.

Use static analysis, dependency checks, secret scanning and focused security tests.

Regression testing

Run all relevant tests after each significant change.

Do not remove or weaken tests to obtain a passing result.

Document any skipped test and its reason.

---

18. DOCUMENTATION AND REPOSITORY QUALITY

Improve both repositories' documentation.

Ensure:

- README accurately describes the product.
- Installation instructions work.
- Environment variables are documented.
- Provider requirements are clear.
- Deployment instructions are reproducible.
- Privacy documentation matches code.
- Terms point to the correct licence.
- Self-hosting responsibilities are explicit.
- Security reporting is available.
- Changelog reflects actual changes.
- Contribution instructions are useful.
- Unsupported features are not advertised.

Maintain a clear distinction between:

- MIT-licensed source code.
- Avenor name.
- Avenor logo.
- Official Telegram identity.
- Official Discord identity.
- Hosted service.
- Independent self-hosted deployments.

Do not change licensing or ownership terms without explicit owner approval.

---

19. IMPLEMENTATION ORDER

Execute the project in controlled phases.

Phase 1: Baseline and audit

- Inspect both repositories.
- Record commit identifiers.
- Inventory all files, pages and routes.
- Map product capabilities.
- Run existing tests.
- Identify security and privacy risks.
- Establish UI and performance baselines.
- Produce a prioritised issue register.

Phase 2: Critical correctness and security

Resolve the highest-risk issues first:

- Data encryption.
- Key management.
- Data deletion.
- Provider restrictions.
- Privacy contradictions.
- SSRF.
- File safety.
- Authorisation.
- Secret exposure.
- Self-improvement safety.

Do not proceed to production claims while critical data-protection issues remain unresolved.

Phase 3: Product architecture and content

- Establish hosted and self-hosted positioning.
- Create the capability source of truth.
- Fix product descriptions.
- Correct Privacy and Terms.
- Align README and documentation.
- Establish the final site information architecture.

Phase 4: Visual system

- Finalise brand direction.
- Define design tokens.
- Establish typography.
- Define layouts.
- Build shared components.
- Validate contrast.
- Define responsive behaviour.

Phase 5: Website implementation

Implement all required pages and navigation.

Complete desktop, tablet and mobile layouts.

Implement functional interactions.

Use real product assets and verified product information.

Phase 6: Bot UX and backend improvements

Improve Telegram and Discord user-facing flows.

Complete the required backend security, privacy, reliability and maintainability changes.

Phase 7: SEO, accessibility and performance

Implement technical improvements and run measurement tools.

Phase 8: Testing and verification

Run all available automated and manual checks.

Fix regressions.

Repeat checks after final changes.

Phase 9: Documentation and delivery

Update documentation and prepare the final evidence-based completion report.

Do not skip phases merely to finish faster.

---

20. DESIGN AND ENGINEERING ACCEPTANCE CRITERIA

The project is complete only when the following conditions are satisfied.

Product

- Hosted and self-hosted experiences are clearly distinguished.
- Every advertised capability is verified.
- Platform differences are disclosed.
- Product onboarding is understandable.
- Privacy and support routes are discoverable.

Website

- Every required page is complete.
- Every route works.
- Navigation works on keyboard and touch.
- Layouts work across supported viewport sizes.
- No broken internal links remain.
- No placeholder content remains.
- No fake statistics or testimonials exist.
- No decorative non-functional controls remain.
- Branding is consistent.

UI/UX

- Design tokens are centralised.
- Typography and spacing are consistent.
- Interactive states are implemented.
- Contrast meets WCAG 2.2 AA requirements.
- Reduced motion is supported.
- Mobile layouts are usable.
- Screen-reader and keyboard behaviour are tested.

Security and privacy

- User data encryption is implemented and verified where required.
- Encryption keys are separated from stored data.
- Deletion behaviour is tested across relevant stores.
- SSRF and file-handling protections are tested.
- Secrets are not exposed.
- Privileged operations are authorised.
- Provider data-use disclosures are accurate.
- Self-improvement cannot autonomously deploy unapproved changes.
- Known critical security issues are resolved or clearly blocked.

Backend reliability

- Configuration errors are handled safely.
- Provider failures do not create uncontrolled retries.
- Concurrency is bounded.
- Persistent storage failures are handled.
- Shutdown behaviour is verified.
- Health reporting is accurate.
- Core workflows have meaningful test coverage.

SEO and performance

- Metadata is correct.
- Canonical URLs are consistent.
- Structured data is accurate.
- Sitemap and robots directives are correct.
- Social previews are verified.
- Performance is measured.
- Core Web Vitals are evaluated.
- No unsupported SEO claims are made.

Documentation

- Both READMEs are accurate.
- Setup instructions are tested.
- Environment configuration is documented.
- Privacy and Terms match implementation.
- Security reporting is documented.
- Changelog reflects actual work.

---

21. FINAL VERIFICATION AND REPORTING

Before declaring completion, run a final audit of both repositories.

Do not rely on memory of earlier successful tests. Run the final checks against the final code state.

Provide a final report with these sections:

1. Executive verdict: What was changed and the final product status.
2. Repository changes: Files and major architectural changes in each repository.
3. Website delivery: Completed pages, routes, design system and responsive behaviour.
4. Product UX: Telegram and Discord improvements.
5. Security: Findings, fixes, tests and remaining risks.
6. Privacy and legal: Corrected disclosures and items requiring legal review.
7. Performance: Before-and-after measurements where available.
8. Accessibility: Automated and manual results.
9. SEO: Completed technical improvements.
10. Testing: Exact commands, results and skipped checks.
11. Deployment: Deployment readiness and any required external action.
12. Remaining blockers: Unresolved items, why they remain unresolved and what is needed.
13. Commit references: Exact commits containing the work.
14. Evidence: Relevant screenshots, test output, reports and verification results.

For each critical or high-severity issue, state:

- Original problem.
- Root cause.
- Implemented fix.
- Test performed.
- Verification result.
- Remaining limitation.

Use these completion states:

- Verified complete: Implemented and tested.
- Implemented, not fully verified: Code exists but required validation is unavailable.
- Blocked: Requires external access, approval, credentials or missing information.
- Not implemented: Explicitly deferred with a reason.

Never mark a blocked or untested item as complete.

---

22. EXECUTION BOUNDARIES

You are authorised to inspect, edit, refactor, test and document the repositories within the established project scope.

You are not authorised to:

- Publish a production deployment without explicit approval.
- Spend money or activate paid services.
- Change account ownership.
- Rotate production secrets without approval.
- Delete production data.
- Rewrite Git history.
- Force-push.
- Change the product's legal ownership.
- Change the source-code licence.
- Make unsupported legal guarantees.
- Claim a security certification.
- Claim an accessibility certification without a valid audit.
- Invent customer evidence.
- Expose private user data in test reports.
- Make a feature appear functional when it is not.

Use local, staging or isolated test environments for verification.

Keep production changes separate from development changes.

If an external action is necessary, prepare it and clearly state what approval is required.

---

FINAL DIRECTIVE

Take ownership of the complete Avenor transformation.

Think through the product as a connected system rather than treating the website, bot, backend, privacy policy and documentation as unrelated tasks.

Prioritise correctness, security, user trust, product clarity, visual quality and maintainability.

Do not produce a superficial redesign.

Do not stop at a plan.

Do not make unnecessary architectural changes.

Do not hide unresolved problems.

Do not rush the implementation.

Inspect deeply, make justified decisions, implement carefully, test thoroughly and verify the final result.

The work is complete only when the acceptance criteria have been checked against the final implementation and the final report clearly separates verified results from anything still blocked.
