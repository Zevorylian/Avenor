AVENOR WEBSITE: COMPLETE PRINCIPAL-LEVEL DESIGN, UI/UX, FRONTEND AND QUALITY TRANSFORMATION

ROLE

Act as a Principal Product Designer, Art Director, Senior Frontend Engineer, Design Systems Architect, Accessibility Specialist, Technical SEO Engineer and Website QA Lead.

Your responsibility is to transform the existing Avenor website into a distinctive, premium-quality, visually coherent, responsive and production-ready website.

Think independently. Inspect the existing implementation, identify everything that is incomplete, inconsistent, outdated, visually weak or technically incorrect, and implement the necessary improvements.

This is a complete website project, not a backend engineering project.

1. STRICT PROJECT SCOPE

Work exclusively inside:

"https://github.com/Zevorylian/Avenor"

The project is a static website built with HTML, CSS and JavaScript and deployed through Netlify.

The scope includes:

- Website design and visual identity.
- Complete UI/UX.
- All existing website pages.
- Website information architecture.
- Website copy and content quality.
- Frontend HTML, CSS and JavaScript.
- Responsive layouts.
- Design tokens.
- Images, icons and brand assets.
- Navigation and interactions.
- Accessibility.
- SEO and discoverability.
- Performance.
- Netlify configuration.
- Website documentation.
- Website testing and final verification.

The public website describes the Avenor product. You may improve that product's presentation and explain its existing offerings accurately.

Do not access, edit, refactor, audit or implement the separate backend repository.

Do not implement product backend functionality, messaging-platform interfaces, model integrations, data-processing systems or application logic. They are outside this website assignment.

Do not expand the scope beyond the website repository.

2. EXISTING WEBSITE STRUCTURE

Inspect and preserve the relevant existing project structure.

Current pages:

- "index.html"
- "features.html"
- "hosted.html"
- "self-hosted.html"
- "docs.html"
- "faq.html"
- "contact.html"
- "changelog.html"
- "privacy.html"
- "terms.html"
- "404.html"

Current shared assets:

- "assets/css/main.css"
- "assets/js/main.js"
- "assets/fonts/instrument-sans.woff2"
- "assets/img/favicon.svg"
- "assets/img/icon-192.png"
- "assets/img/icon-512.png"
- "assets/img/apple-touch-icon.png"
- "assets/img/og.jpg"

Other important files:

- "DESIGN.md"
- "README.md"
- "CHANGELOG.md"
- "netlify.toml"
- "_redirects"
- "robots.txt"
- "sitemap.xml"

Inspect every existing page and asset before changing the design.

Do not assume the current design documentation accurately describes the rendered website.

3. BASELINE AUDIT

Before implementation:

1. Inspect every HTML page.
2. Inspect the complete stylesheet.
3. Inspect all JavaScript.
4. Inspect every image, icon, font and brand asset.
5. Inspect all internal and external links.
6. Inspect Netlify configuration and response headers.
7. Inspect canonical URLs, redirects and sitemap entries.
8. Inspect current mobile and desktop layouts.
9. Capture screenshots of every page at relevant viewport sizes.
10. Run existing validation and record its results.

Identify:

- Inconsistent spacing.
- Weak visual hierarchy.
- Unbalanced layouts.
- Poor content density.
- Repeated sections.
- Inconsistent typography.
- Incorrect colour usage.
- Unnecessary decoration.
- Missing visual elements.
- Incomplete sections.
- Broken links.
- Duplicate HTML attributes.
- Invalid markup.
- Missing metadata.
- Incorrect heading hierarchy.
- Accessibility problems.
- Responsive defects.
- JavaScript errors.
- Unused CSS.
- Unnecessary dependencies.
- Security-header conflicts.
- Missing or incorrect page states.

Create a prioritised issue list and fix the actual problems.

Do not stop after producing the audit.

4. ART DIRECTION AND BRAND IDENTITY

Create a recognisable visual identity for Avenor.

The existing brand includes a purple flame mark, dark visual foundation and Instrument Sans typography.

Preserve recognisable brand identity while improving the overall visual quality.

The design direction should feel:

- Premium.
- Modern.
- Intelligent.
- Precise.
- Calm.
- Editorial.
- Technically credible.
- Distinctive.
- Carefully art-directed.

Avoid generic AI website aesthetics.

Do not use visual decoration as a replacement for good layout and typography.

Avoid excessive gradients, glowing backgrounds, glass effects, neon borders, random floating elements, unnecessary blobs, oversized decorative shapes, generic dashboard mockups and repetitive card grids.

Do not force a completely different brand identity without a strong reason.

The flame mark must remain visually consistent with the rest of the website. Review its SVG gradients, filters, proportions, scaling, contrast and rendering. Keep only effects that genuinely improve the mark.

5. COLOUR GRADING AND DESIGN TOKENS

Colour grading is a major part of this redesign.

Do not randomly change HEX values across individual components.

Develop a coherent colour system with clear visual roles.

Use this proposed direction as the starting palette, then validate it against the existing flame mark and actual page screenshots.

Core palette

Role| HEX
Main background| "#0C1017"
Secondary background| "#111722"
Primary surface| "#151E2A"
Elevated surface| "#1C2735"
Primary text| "#F2F4F8"
Secondary text| "#BEC7D3"
Muted text| "#8F9BAE"
Brand accent| "#B68CFF"
Accent hover| "#C9ACFF"
Accent subtle| "#251D38"
Primary border| "#303B4B"
Subtle border| "#222C39"
Primary action background| "#E8EDF4"
Primary action text| "#10151D"
Success| "#83CDA7"
Warning| "#E7BD7A"
Danger| "#ED9298"
Focus indicator| "#C9ACFF"

These are proposed design values, not a requirement to apply every colour everywhere.

Colour implementation rules

- Establish tonal ramps.
- Establish semantic colour roles.
- Centralise all colour values in CSS custom properties.
- Components must use semantic tokens rather than individual HEX values.
- Keep backgrounds visually layered without excessive contrast between adjacent sections.
- Maintain readable text contrast.
- Use the purple accent deliberately rather than flooding every section with purple.
- Primary actions must remain highly distinguishable.
- Keep status colours semantically consistent.
- Avoid unnecessary secondary accent colours.
- Avoid colour combinations that reduce readability.
- Check the flame mark against all surfaces.
- Check image and icon colours against the final palette.

Evaluate the palette through actual screenshots, not only colour swatches.

Refine the palette if it produces poor visual balance, weak contrast or inconsistent branding.

Document the final palette with HEX values and semantic token names in "DESIGN.md".

6. TYPOGRAPHY

Review the existing Instrument Sans font and its rendering.

Establish a complete typographic hierarchy:

- Hero display.
- Page title.
- Section heading.
- Subheading.
- Body.
- Supporting copy.
- Navigation.
- Buttons.
- Captions.
- Metadata.
- Code.
- Legal content.
- Tables.

Define consistent font sizes, weights, line heights, letter spacing and maximum reading widths.

Use responsive typography with sensible scaling.

Do not make every heading oversized.

Avoid excessively tight line heights and long text lines.

Use a clear difference between headings, paragraphs, metadata and supporting information.

Keep typography consistent across all pages while allowing documentation and legal pages to use appropriate reading layouts.

7. LAYOUT AND SPACING SYSTEM

Create a consistent layout system.

Define:

- Wide content container.
- Standard content container.
- Reading width.
- Documentation width.
- Desktop gutters.
- Tablet gutters.
- Mobile gutters.
- Section spacing.
- Component spacing.
- Grid gaps.
- Navigation dimensions.
- Footer spacing.

Use a consistent spacing scale.

Do not apply identical section padding everywhere.

Create visual rhythm through deliberate spacing, content density and section composition.

Ensure headings and paragraphs align consistently.

Prevent sections from feeling either crowded or excessively empty.

8. COMPLETE PAGE-BY-PAGE REDESIGN

Redesign and improve every existing page.

Do not focus only on the homepage.

Home

Create a distinctive homepage that immediately communicates:

- What Avenor is.
- Its primary value.
- What makes it useful.
- How a visitor can get started.
- Where to explore the product.
- Where developers can find the source and documentation.

Improve hero composition, content hierarchy, visual storytelling, calls to action and section transitions.

Make the first screen compelling without unnecessary visual noise.

Do not turn the homepage into a repetitive collection of feature cards.

Features

Improve content organisation and readability.

Make capability descriptions easy to scan.

Use appropriate layouts for different information types.

Ensure descriptions and status statements remain accurate.

Hosted

Improve the explanation and presentation of the hosted offering.

Make onboarding information easy to understand.

Organise information in a clear hierarchy.

Keep important actions discoverable.

Self-hosted

Create a polished developer-facing page.

Improve installation and configuration readability.

Use clear code blocks, copy controls, tables, steps and technical explanations.

Make the page easy to follow on mobile.

Documentation

Treat documentation as a complete reading experience.

Improve:

- Documentation navigation.
- Sidebar.
- Active section state.
- Content width.
- Heading hierarchy.
- Code blocks.
- Copy interactions.
- Tables.
- Anchor navigation.
- Mobile navigation.
- Reading comfort.

Avoid a sidebar that consumes too much space on smaller screens.

FAQ

Improve question grouping, disclosure behaviour, spacing and readability.

Ensure keyboard and screen-reader interaction works correctly.

Contact

Make support routes easy to understand.

Improve information hierarchy and action links.

Do not create fake contact methods or forms.

Changelog

Improve chronological readability.

Keep entries based on actual repository history.

Do not invent releases, dates or announcements.

Privacy

Prioritise readability and clear information architecture.

Use appropriate section headings, tables and reading widths.

Ensure long content works on mobile.

Terms

Improve document structure, typography and table behaviour.

Do not alter legal meaning casually.

Keep legal content readable and consistent.

404

Create a complete recovery experience.

Provide useful navigation back into the website.

Make the page visually consistent with the rest of the site.

9. NAVIGATION AND FOOTER

Audit navigation across every page.

Implement consistent:

- Desktop navigation.
- Mobile navigation.
- Active-page indication.
- Brand link.
- Primary action.
- Keyboard operation.
- Focus visibility.
- Menu open and close behaviour.
- Escape-key handling.
- Appropriate ARIA attributes.

Ensure every navigation destination exists.

Improve the footer structure and hierarchy.

Verify every footer link and external destination.

Do not add decorative navigation items without a real destination.

10. COMPONENT SYSTEM

Create consistent reusable styles and patterns for:

- Buttons.
- Text links.
- Navigation.
- Breadcrumbs.
- Notices.
- Definition lists.
- Cards where genuinely useful.
- Tables.
- Code blocks.
- Copy controls.
- FAQ disclosures.
- Documentation navigation.
- Step layouts.
- Forms where present.
- Footer.
- Error and status messages.

Every component must follow the design-token system.

Do not create excessive component variants.

Do not introduce unnecessary JavaScript for static presentation.

Every visible interactive control must have a working action.

11. INTERACTION AND MOTION DESIGN

Implement refined and purposeful interaction states.

Cover:

- Hover.
- Focus.
- Active.
- Disabled.
- Loading.
- Success.
- Error.

Use consistent motion durations and easing.

Motion should improve feedback and comprehension.

Respect "prefers-reduced-motion".

Avoid scroll-jacking, excessive parallax, continuous decorative animation and unnecessary transitions.

Ensure JavaScript failures do not make core website content inaccessible.

12. RESPONSIVE DESIGN

Implement responsive layouts for:

- 320px mobile.
- 375px mobile.
- 390px mobile.
- 430px mobile.
- Tablet portrait.
- Tablet landscape.
- Laptop.
- Desktop.
- Wide desktop.

Verify every page at these sizes.

Fix:

- Horizontal overflow.
- Broken navigation.
- Text clipping.
- Overlapping sections.
- Unbalanced grids.
- Unreadable tables.
- Oversized headings.
- Tiny touch targets.
- Incorrect image proportions.
- Unusable code blocks.
- Excessive mobile whitespace.
- Content that becomes too narrow.

Do not simply scale desktop layouts down.

Design mobile layouts deliberately.

13. ACCESSIBILITY

Target WCAG 2.2 AA.

Review:

- Semantic HTML.
- Heading order.
- Landmarks.
- Skip navigation.
- Keyboard access.
- Visible focus.
- Contrast.
- Text scaling.
- Zoom.
- Screen-reader labels.
- Accessible names.
- Form labels.
- Error feedback.
- Tables.
- Disclosures.
- Navigation.
- Touch targets.
- Reduced motion.
- Responsive reflow.

Test manually as well as with automated tools.

Do not claim accessibility conformance based only on automated scans.

14. WEBSITE SEO AND METADATA

Audit every page.

Implement accurate:

- Page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social preview metadata.
- Image descriptions.
- Heading hierarchy.
- Internal linking.
- Structured data.
- Sitemap entries.
- Robots directives.

Ensure each page has unique metadata.

Validate structured data against the actual website content.

Do not invent ratings, pricing, reviews, customer statistics or unsupported software attributes.

Ensure social preview assets render correctly.

Check that canonical URLs, sitemap URLs, redirects and internal navigation use one verified domain consistently.

Domain verification

The current repository contains "https://avenor.netlify.app".

The previously supplied website URL was "https://avenorai.netlify.app".

The repository README describes the current domain as a placeholder.

Do not guess which domain is the intended production domain.

Inspect available Netlify configuration and repository evidence. If the production domain cannot be independently verified, leave the canonical-domain change pending and request explicit owner confirmation.

Do not publish inconsistent URLs.

15. PERFORMANCE

Optimise the website without adding unnecessary dependencies.

Review:

- Font loading.
- Image formats.
- Image dimensions.
- Image compression.
- CSS delivery.
- JavaScript execution.
- Render-blocking resources.
- Caching.
- Compression.
- Layout shifts.
- Unused assets.
- Network requests.

Evaluate Core Web Vitals:

- LCP at or below 2.5 seconds.
- INP at or below 200 milliseconds.
- CLS at or below 0.1.

Measure the site before and after changes where a deployed environment is available.

Do not fabricate performance scores.

16. HTML, CSS AND JAVASCRIPT QUALITY

Maintain the existing lightweight architecture unless a clear technical reason requires a change.

Review and fix:

- Invalid HTML.
- Duplicate attributes.
- Incorrect class names.
- Missing alt attributes.
- Incorrect IDs.
- Duplicate IDs.
- Broken anchors.
- Incorrect ARIA attributes.
- Unused CSS.
- Conflicting selectors.
- Unnecessary specificity.
- JavaScript errors.
- Event-handler issues.
- Unnecessary event listeners.
- Unsafe DOM operations.
- Missing error handling.
- Dead code.

Check for multiple "class" attributes on the same element. Correct them by combining intended class names into one valid attribute.

Check whether CSS and JavaScript selectors actually match the final HTML.

Do not add inline styles if the current Content Security Policy disallows them.

Review the interaction between CSP and all required scripts, styles, fonts, images and structured data.

Do not weaken security headers merely to make a broken implementation work.

17. ASSETS AND VISUAL QUALITY

Inspect all existing visual assets.

Check:

- Flame mark consistency.
- Favicon.
- App icons.
- Social preview image.
- Image dimensions.
- Aspect ratios.
- Compression.
- Transparency.
- Sharpness.
- Dark-surface compatibility.
- Mobile rendering.

Create or improve website-specific visual assets only when they materially improve the design.

Do not use unrelated stock images or generic AI imagery.

Do not invent product screenshots or present fictional interfaces as real.

Use accurate visual assets and preserve brand consistency.

18. SECURITY AND NETLIFY CONFIGURATION

Review the website's Netlify configuration.

Check:

- Content Security Policy.
- MIME sniffing protection.
- Frame restrictions.
- Referrer policy.
- Permissions policy.
- Cache headers.
- Redirects.
- Clean URLs.
- Asset caching.
- Error-page behaviour.

Ensure all required website assets work under the configured CSP.

Keep security headers restrictive without breaking legitimate website functionality.

Do not introduce external scripts, tracking or analytics without a clear need and appropriate disclosure.

19. WEBSITE CONTENT QUALITY

Review every paragraph.

Improve:

- Clarity.
- Grammar.
- Sentence structure.
- Tone.
- Consistency.
- Readability.
- Repetition.
- Information hierarchy.
- CTA wording.
- Navigation labels.
- Technical explanations.

Use precise, direct language.

Avoid generic marketing phrases, exaggerated promises, keyword stuffing, repetitive claims and filler content.

Keep the website's actual product identity intact.

Do not add unsupported capabilities or promises.

Ensure terminology remains consistent across every page.

20. DESIGN DOCUMENTATION

Update "DESIGN.md" to describe the final implemented design system.

Document:

- Brand direction.
- Colour ramps.
- Semantic tokens.
- Exact HEX values.
- Typography.
- Spacing.
- Layout widths.
- Breakpoints.
- Component rules.
- Radii.
- Motion.
- Accessibility requirements.
- Asset usage.
- Visual restrictions.

Update "README.md" to accurately describe the website structure, deployment and development workflow.

Update "CHANGELOG.md" only with changes that actually happened.

Do not document planned work as completed work.

21. IMPLEMENTATION PROCESS

Execute in this order:

Phase 1: Audit

Inspect all pages, assets, styles, scripts and deployment configuration.

Establish a baseline and record the issues.

Phase 2: Art direction

Finalise the visual direction, colour grading, typography and design-token architecture.

Evaluate the design against actual brand assets.

Phase 3: Design system

Implement shared tokens, layout rules, components and responsive behaviour.

Phase 4: Homepage

Complete the homepage design and verify it at all target sizes.

Phase 5: Remaining pages

Redesign and verify every other page.

Keep navigation, footer and shared components consistent.

Phase 6: Content and metadata

Correct page content, titles, descriptions, canonical URLs and structured data.

Phase 7: Technical quality

Fix markup, CSS, JavaScript, CSP, responsive and performance issues.

Phase 8: Accessibility

Run automated and manual checks.

Phase 9: Full regression testing

Verify every page and interaction after the final changes.

Phase 10: Documentation and delivery

Update website documentation and prepare the final report.

Do not stop after the design proposal.

Do not stop after the homepage.

Do not stop when the site merely looks good in one screenshot.

22. ACCEPTANCE CRITERIA

The website transformation is complete only when:

- Every existing page has been reviewed and improved where needed.
- The visual identity is consistent.
- Colour grading is coherent and documented.
- Typography is consistent.
- Layout and spacing are consistent.
- Navigation works across all pages.
- Footer links work.
- All internal links resolve.
- External links are intentional.
- No duplicate HTML attributes remain.
- No broken images remain.
- No JavaScript errors remain.
- No horizontal overflow exists at 320px.
- All interactive controls work.
- Mobile and desktop layouts are verified.
- Keyboard navigation works.
- Focus indicators are visible.
- Contrast meets WCAG 2.2 AA.
- Reduced motion is supported.
- SEO metadata is complete.
- Structured data is valid.
- Canonical URLs are consistent with the verified domain.
- Netlify configuration works with the final frontend.
- Performance has been measured where possible.
- Documentation matches the final implementation.
- No placeholder content or fake claims remain.

23. FINAL VERIFICATION REPORT

After implementation, provide:

1. Overall website status.
2. Pages redesigned.
3. Design system changes.
4. Final colour palette with HEX values.
5. Typography and layout changes.
6. Responsive improvements.
7. Accessibility results.
8. SEO improvements.
9. Performance measurements.
10. HTML, CSS and JavaScript fixes.
11. Netlify configuration changes.
12. Files changed.
13. Exact test commands and results.
14. Screenshots of completed pages at desktop and mobile sizes.
15. Remaining blockers and unresolved decisions.
16. Commit references.

Use these completion states:

- Verified complete.
- Implemented but not fully verified.
- Blocked.
- Not implemented.

Never claim that a page, test, visual state or deployment was verified without actually checking it.

24. EXECUTION BOUNDARIES

You may inspect, edit, test and document the website repository.

Do not modify the separate backend repository.

Do not change production deployment settings, production domains, external account settings or DNS without explicit approval.

Do not force-push or rewrite Git history.

Do not overwrite existing user work.

Use a separate feature branch for implementation.

Do not deploy to production without explicit approval.

If the production domain cannot be verified, request owner confirmation rather than guessing.

FINAL DIRECTIVE

Deliver a complete Avenor website transformation.

Treat the entire website as one coherent visual and technical system.

Prioritise art direction, colour grading, typography, layout, page quality, responsive behaviour, accessibility, content accuracy and frontend correctness.

Every page matters.

Every viewport matters.

Every visible interaction must work.

Do not provide a superficial redesign.

Do not leave unfinished pages.

Do not invent content.

Do not rush.

Inspect carefully, design deliberately, implement completely, test thoroughly and report only verified results.
