# Bithul Krishna — Engineering Portfolio

A dark, backend-first personal portfolio built with Next.js App Router, React and Tailwind CSS. It features three professional projects, a dedicated AI Tutor case study and a downloadable one-page résumé. The interface is responsive, keyboard accessible and respects reduced-motion preferences. Local development requires no environment variables or third-party runtime services.

## Candidate positioning

- **Primary role:** Software Engineer, specialising in backend engineering and applied AI.
- **Seniority:** Junior professional software engineer with experience across several production-oriented systems. The breadth of work is relevant to early mid-level opportunities, but the resume documents just over one year of professional software experience; prior chemical engineering experience is separate.
- **Key strengths:** Python APIs, asynchronous processing, LLM integration, real-time voice, payment workflows, secure financial integrations and cross-platform delivery.
- **Reasoning:** The strongest evidence is building and integrating application systems rather than training ML models or conducting data-science research. The portfolio therefore leads with architecture, application capabilities and integration decisions rather than model benchmarks or unsupported scale claims.

## Local setup

Requirements: Node.js 20.9 or later (a supported LTS version is recommended), npm, and an internet connection for dependency installation.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a local production-mode check:

```bash
npm run build
npm run start
```

Keep `package-lock.json` in the repository for reproducible installations.

## Deployment URL

Set `NEXT_PUBLIC_SITE_URL` to the public origin of the site, such as `https://portfolio.example.com`, when building for production. The site uses it for canonical URLs and absolute social preview image URLs. On Vercel, it falls back to `VERCEL_PROJECT_PRODUCTION_URL` when available.

## Project structure

```text
bithul-krishna-portfolio/
├── app/
│   ├── globals.css       # Design tokens, shared styles and reduced-motion rules
│   ├── icon.svg          # Personal monogram favicon
│   ├── opengraph-image.js # Branded social preview image
│   ├── layout.jsx        # Metadata, document and viewport configuration
│   ├── page.jsx          # Portfolio page composition
│   ├── site-metadata.js  # Shared page metadata and deployment URL
│   └── work/ai-tutor/    # Shareable AI Tutor case study
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Icon.jsx
│   ├── ProjectArchitecture.jsx
│   ├── Projects.jsx
│   ├── Section.jsx
│   └── Skills.jsx
├── data/
│   └── portfolio.js      # Profile, projects, career, skills and milestones
├── public/
│   └── bithul-krishna-resume.pdf
├── .gitignore
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## Customisation

Update `data/portfolio.js` for contact details, case-study contributions, career dates, skills and achievements. Replace `public/bithul-krishna-resume.pdf` when publishing a revised résumé. The hero and individual section headings are in their components. Adjust colours in `tailwind.config.js` and shared effects in `app/globals.css`.

## Content sources and editorial decisions

- Resume: `Bithul_Krishna_Resume_30-10.pdf`, both pages, supplied with the project.
- LinkedIn: [Bithul Krishna M B](https://www.linkedin.com/in/bithulmb/), indexed [public profile](https://in.linkedin.com/in/bithulmb) retrieved on 4 December 2026. The separate LinkedIn PDF was not attached, and the canonical URL was not directly accessible. The indexed profile supplied the self-reported LeetCode milestones; these are historical milestones, not live counts.
- The three resume projects are the featured work. System sketches illustrate documented components and are not verified production topology. No confidential infrastructure, client source code, invented project links, or speculative business outcomes are included.
- Counts of three client platforms, two inference paths and two API providers come from documented project scope. No unsupported percentages, latency, user counts or revenue metrics were invented. Add measured results only when verified and cleared for public disclosure.
- Public contact uses the résumé email and professional profile links. The downloadable résumé was prepared from the portfolio content and excludes the private phone number. Verify the details before publishing.
- The portfolio is intentionally dark by default, with no theme switcher, and uses a static, server-rendered layout instead of adding unnecessary runtime dependencies. The contact CTA opens the visitor’s email application; it does not submit a server-side form.

## Local verification

Run the production-mode checks above before publishing. In environments where Turbopack is unable to bind its local worker port, `npm run build -- --webpack` is an alternative build command.
