# Manthan Bhadaliya — Portfolio Website

A production-ready React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide React portfolio website crafted with a **Precision Cloud Blueprint** dark-mode aesthetic.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Easy Customization

All editable personal details, links, projects, architecture flow diagrams, skills, research info, certifications, achievements, and education live in a single file:

- **`src/data/portfolio.ts`**

Quick checklist:
1. Update `profile.email` and set `profile.isEmailPlaceholder: false`.
2. Add your resume PDF to `public/Manthan_Bhadaliya_Resume.pdf` and set `profile.resumeAvailable: true`.
3. Optionally replace `public/images/avatar-placeholder.png` with your own photo at `public/profile.jpg` and update `profile.avatar`.
4. Add individual `githubUrl` / `demoUrl` URLs to any project inside `PORTFOLIO.projects`.
5. Add the official Springer URL to `research.featured.publicationUrl` once SmartCom 2026 publishes.
6. Optionally connect `profile.contactFormEndpoint` (e.g. Formspree) or keep the built-in client-side `mailto:` draft composer.
