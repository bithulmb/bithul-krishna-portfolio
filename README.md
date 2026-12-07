# Bithul Krishna M B — Engineering Portfolio

Personal engineering portfolio built with Next.js (App Router), React, and Tailwind CSS. Designed as a light "process flow sheet": engineering-drawing layouts, a responsive grid, keyboard accessibility, and reduced-motion support—requiring no environment variables or external services for local development.

> **Live Site:** _Add your deployed URL here once published (e.g. `https://bithulmb.vercel.app`)_

## Highlights

- **Featured Work:** Architecture overviews and engineering breakdowns for three production-oriented systems (AI Tutor for PTE & IELTS, Local LLM Financial Assistant, and Wealth Management Platform).
- **Dedicated Case Study:** Shareable deep dive into the AI Tutor platform at `/work/ai-tutor`.
- **Experience, Skills & Résumé:** Career timeline, technical stack, and a downloadable PDF résumé (`/bithul-krishna-resume.pdf`).
- **Performance & Accessibility:** Static/server-rendered pages, semantic HTML, keyboard navigation, `prefers-reduced-motion` support, and dynamic Open Graph metadata.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 3
- **Language:** JavaScript (ES modules)

## Local Setup

Requires **Node.js 20.9+** and **npm**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check

```bash
npm run build
npm run start
```

> **Note:** If Turbopack cannot bind a local worker port in a restricted environment, run `npm run build -- --webpack`.

## Deployment

1. Deploy to [Vercel](https://vercel.com) or any Node.js hosting provider.
2. Set `NEXT_PUBLIC_SITE_URL` to your production origin (for example, `https://your-domain.com`) so canonical URLs and Open Graph image URLs resolve properly. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used as a fallback when available.

## Project Structure

```text
bithul-krishna-portfolio/
├── app/
│   ├── work/ai-tutor/
│   │   └── page.jsx       # Dedicated AI Tutor case study
│   ├── globals.css        # Design tokens, shared styles, reduced-motion rules
│   ├── icon.svg           # Flow-sheet favicon
│   ├── layout.jsx         # Root layout, metadata, and viewport config
│   ├── opengraph-image.js # Dynamic Open Graph social preview image
│   ├── page.jsx           # Main portfolio page
│   └── site-metadata.js   # Shared metadata and site URL helpers
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── FlowSheet.jsx      # Hero/case-study AI Tutor system diagram (SVG)
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Icon.jsx
│   ├── ProjectArchitecture.jsx
│   ├── Projects.jsx
│   ├── Section.jsx
│   └── Skills.jsx
├── data/
│   └── portfolio.js       # Profile, projects, career, skills, and links
├── public/
│   └── bithul-krishna-resume.pdf
├── .gitignore
├── AGENTS.md
├── jsconfig.json
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## Customization

- **Content:** Edit [`data/portfolio.js`](data/portfolio.js) to update profile info, projects, career timeline, skills, and links. Two exceptions live in components: the hero lead line in [`components/Hero.jsx`](components/Hero.jsx) (repeated in [`app/opengraph-image.js`](app/opengraph-image.js)), and the AI Tutor diagram's boxes and labels in [`components/FlowSheet.jsx`](components/FlowSheet.jsx).
- **Résumé:** Replace [`public/bithul-krishna-resume.pdf`](public/bithul-krishna-resume.pdf) when publishing an updated résumé.
- **Styling:** Adjust theme tokens in [`tailwind.config.js`](tailwind.config.js) and global styles in [`app/globals.css`](app/globals.css). The same hex values are repeated where Tailwind classes can't reach (SVG attributes in `FlowSheet.jsx`, the Open Graph image, and the selection/focus colours in `globals.css`), so update those too when changing the palette.

## Contact

- **Email:** [bithulmb07@gmail.com](mailto:bithulmb07@gmail.com)
- **GitHub:** [github.com/bithulmb](https://github.com/bithulmb)
- **LinkedIn:** [linkedin.com/in/bithulmb](https://www.linkedin.com/in/bithulmb/)
