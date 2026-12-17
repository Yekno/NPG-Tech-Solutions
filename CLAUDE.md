# NPG Tech Solutions Website

## What this project is
The company website for NPG Tech Solutions, a digital solutions company offering eight services in two practices: Technology and Development (web development, software and custom digital solutions, business automation, IT solutions and technical support) and Design and Creative (UI/UX design, graphic design, video editing, social media management). Copy follows the approved Website Production Requirement Document (PRD); claims must be accurate and evidenced. It presents the company as an established agency: potential clients can explore our work, services and team, then get in touch to request a project. People who want to work with us can see open roles and apply.

Voice: "we / our team / our specialists / the company". Never "community", "members" or "collective". Keep it confident and professional.

## Audiences
1. **Potential clients**: businesses and individuals looking to hire a digital agency for a project. The primary goal is turning them into project requests.
2. **Job seekers**: people looking for jobs at the company.

## Site structure (pages)
1. **Home**: who we are and what we offer, with clear paths to Services, Our Work, and Contact.
2. **Our Team** (`/team`): profiles of our people, including developers, designers, IT support and leadership. **Hidden for now** (see Decisions made).
3. **Services** (`/services`): all eight services with full descriptions, grouped by practice. Home shows compact cards (name + summary) for both practices.
4. **How We Work** (`/how-we-work`): our approach from problem to solution.
5. **Our Work** (`/our-work`): selected projects, with a case study per project at `/our-work/<slug>`. Built, but hidden until the first project exists (see Decisions made).
6. **About Us** (`/about`): mission and how the team works.
7. **Contact** (`/contact`): a form where clients describe what they need.
8. **Join Our Team** (`/join-our-team`): open roles (from the `roles` collection, with an empty state), an application form and a Business Opportunity Scout form.

Testimonials only appear once real, approved ones exist (the section hides when the collection is empty).

## Content model
Team members, projects, services, testimonials and roles are repeating content, so keep each one as structured data rather than hard-coding it into pages. That way new people, projects and roles can be added without touching layout code.
- **Team member**: name, photo (with optional photoPosition / photoZoom framing), role, optional position (`Founder` | `Co-Founder` | `Director`), optional practice (`technology` | `creative`), skills, links (GitHub, LinkedIn, portfolio), optional department, order. No bios (removed 2026-12-07). Photos live in `src/assets/images/team/`, named like the entry file. Stored in the `developers` collection, which keeps its name for now to avoid churn. /team groups people as Founders (Founder and Co-Founder), Directors, then "The team" (no position; hidden while empty).
- **Project** (approved project template): title; summary (required, under 20 words: one line stating the result, shown on the card and as the case study's meta description); client (optional) or clientConfidential (shows "Confidential Client"); practice (`technology` | `creative`); services (slugs from the services collection); challenge (optional, shown only when present); work (required: what NPG was engaged to do); tools (optional); outcome (optional, shown only when present; stated accurately); testimonial (optional: quote, name, role; the client's real, approved words only, never invented or paraphrased; shown as a pull quote after "The outcome"); liveUrl (optional); cover (required once any gallery images exist) plus up to 4 gallery images; videos (optional, up to 4: src, poster, title, description; files go in `public/videos/` and load only when the visitor presses play (`preload="none"`); each needs a poster image, a still the same shape as the video; shown as "The video(s)" after "What we did", and for video projects the cover is not repeated in the gallery); developers (kept, not rendered while the Team page is hidden); featured; order. Images go in `src/assets/images/projects/`.
- **Service**: name, practice (`technology` | `creative`), summary (one short line for compact cards), description, what's included, featured (kept, currently unused), order (within its practice)
- **Testimonial**: quote, client name, company, related project
- **Role**: title, type (full-time, part-time, contract, internship), location/remote, summary, responsibilities, requirements, open (boolean)

## Decisions made
- **Team page hidden (2026-12-09)**: the Team page and the home team section are hidden. `/team` now returns the branded 404 (no redirect). To restore: rename `src/pages/_team.astro` back to `team.astro`, set `SHOW_TEAM_SECTION = true` in `src/pages/index.astro`, and re-add "Our Team" to `mainNav` and "Our team" to the footer Company column in `src/data/site.ts`. The team content, photos, `TeamCard`/`TeamJoinTile` and schema are unchanged.
- **Our Work switches on with the first project (2026-12-09)**: the home Our Work section, the hero "See our work" tag and the "Our Work" nav/footer links appear automatically once `src/content/projects/` has an entry (nav links marked `requiresProjects` in `src/data/site.ts`, filtered by `src/lib/nav.ts`). The `/our-work` page and case studies are built (2026-12-09): while there are no projects, `/our-work` is unlinked, shows a short empty state, carries noindex and is left out of the sitemap (filter in `astro.config.mjs`), and no case study pages are built. Adding the first project file switches all of that on. Grid order: featured first, then `order` (`src/lib/projects.ts`).
- **Our Work layout (2026-12-17)**: /our-work has two sections. "Technology & Development" shows case study cards; each opens a full case study at /our-work/<slug> with an "At a glance" panel (client, practice, services, tools, live link) before the story. "Design & Creative" is a visual gallery (`src/components/CreativeGallery.astro`): large tiles that open the piece full screen in a `<dialog>` viewer on the same page (swipe or arrows through images, videos play there, "What we did" beside it). Viewer content sits in `<template>`s, so full-size images only load when a piece is opened; opening one sets `/our-work#<slug>`, and that link opens it directly. `hasCaseStudy()` / `projectHref()` in `src/lib/projects.ts` decide which: technology = case study, creative = gallery. Creative projects still get a /our-work/<slug> page as a no-JavaScript fallback; it is noindex and left out of the sitemap. Cards (case studies and the home carousel) show practice, title, client, the summary and service tags. The practice filters and /our-work/practice/ pages were removed (the two sections replace them).
- **PRD alignment (2026-11-09)**: the site follows the approved requirements document. Careers was renamed Join Our Team (`/join-our-team`, footer label "Join us"), Portfolio became Our Work (`/our-work`), Request a Project became Contact (`/contact`). Unevidenced stats were removed and placeholder testimonials deleted.
- **Positioning (2026-11-07)**: NPG Tech Solutions presents itself as an organisation (a digital agency / tech company), not a community of developers. "Join the Community" became Careers (`/careers`, CTA "Join our team"), "Our Developers" became Our Team (`/team`), and "About the Community" became About Us.
- **Stack (2026-10-09)**: Astro + TypeScript, plain CSS with custom properties (no Tailwind/UI framework). No logins planned, so no Next.js.
- **Hosting**: Vercel free tier, via the `@astrojs/vercel` adapter. Pages are static; only the form handlers run on demand.
- **Form submissions (2026-11-16, extended 2026-11-25)**: three forms (contact on `/contact`; application and Scout on `/join-our-team`) share one approach: plain POST, progressively enhanced. Their pages render on demand and handle their own POST so the forms work without JavaScript (errors re-render with values kept; success redirects to `?sent=`). With JS, `src/scripts/forms.ts` validates inline and submits to `/api/<form>` (JSON). Fields, limits, messages and honeypot names are defined per form in `src/lib/form-rules.ts` (runs in the browser and on the server); `src/lib/forms.ts` is the server side. Markup lives in `EnquiryForm.astro` and `FormField.astro`, styles in `src/styles/forms.css`. Cloudflare Turnstile switches on only when both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set (with it on, no-JS submissions can't pass the check). Sent via Resend to `CONTACT_TO_EMAIL` with the submitter as reply-to; subjects start `[Contact]`, `[Application]` or `[Scout]`. Phone numbers have a country code dropdown (Nigeria default): the browser runs a light digit-count check, the server validates properly with `libphonenumber-js` (server only, in `src/lib/phone.ts`; the one dependency added for forms) and emails the number in international format with a wa.me link. Nothing is stored and there is no CV upload. Env vars are declared with `astro:env` in `astro.config.mjs`; see `.env.example`.
- **Content management**: files in the repo, edited by developers. One file per entry in Astro content collections, laid out so Keystatic can be added later without moving content. No CMS for now.
- **Design reference**: https://www.snaperdigital.com/ (modern agency style with lots of motion and imagery).
- **Motion**: CSS plus a small vanilla script (`src/scripts/motion.ts`) driven by `data-*` attributes (reveal, split, count, parallax, magnetic, tilt, spotlight). No animation library. Content must stay visible without JS, and all motion must respect `prefers-reduced-motion`.
- **Images**: optional on every content entry. `src/components/Media.astro` shows a branded placeholder until a real image is added. Home page images go in `src/assets/images/home/` (`hero-1`, `hero-2`, `hero-3`, `about`).
- **Build order**: page by page, starting with Home.
- **Brand**: name "NPG Tech Solutions". Logo files live in `brand/` (originals) and `src/assets/brand/` (used by the site). Colors from the logo: navy `#021854`, blue `#0655E1`. Neutral system fonts for now.

## Decisions still open
- Domain (none chosen yet). Until a domain is verified in Resend, mail is sent from `onboarding@resend.dev`, which Resend only delivers to the Resend account owner's own address, so the Resend account must be registered with npgsolutions2026@outlook.com. Change `CONTACT_FROM_EMAIL` once the domain is verified.
- Official social media accounts (footer has a commented placeholder; don't show inactive or unofficial ones).
- Final typography.

Update these sections as decisions are made.

## Working conventions
- Mobile-first, responsive layouts.
- Accessible markup: semantic HTML, alt text, labelled form fields, keyboard navigation.
- Keep forms validated on both the client and the server, with spam protection on public forms.
- Ask before adding new dependencies or changing the stack.
