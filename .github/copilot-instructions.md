# Copilot Local Instruction File

This file is the project-specific instruction reference for the `Divya Bharat Seva Org` repository. Treat it as the local source of truth when working in this project.

Also consult the project documentation in `docs/` and the planning documents (`PLAN*.md`) at the repo root before making major changes.

---

## Project Context

- **Tech Stack:** Astro, TypeScript, React (selective islands), Tailwind CSS 4
- **Package Manager:** `npm` (`package-lock.json` is present)
- **Main Branch:** `main`
- **Default Remote:** `origin`
- **Local Environment File:** `.env.local`
- **CMS:** Sanity (headless)
- **Email Service:** Resend
- **Deployment:** Cloudflare Pages (static export)
- **Target Port:** `3000` (default Astro dev server)

---

## Recommended Commands

### Installation & Setup
```bash
npm install
npm run dev            # Start dev server (default port 3000)
npm run dev -- --port 8100  # Alt port if needed
npm run build          # Build production bundle
npm run preview        # Preview production build locally
```

### Code Quality
```bash
npm run lint           # Run ESLint
npm run format         # Format with Prettier
npm run type-check     # TypeScript type checking
```

### CMS & Deployment
```bash
npm run sitemap        # Generate sitemap.xml
npm run studio         # Start Sanity Studio (if set up)
npm run deploy         # Deploy to Cloudflare Pages
```

---

## Windows PowerShell Note

On Windows with PowerShell script execution restrictions:

**If you see execution policy errors:**
```powershell
npm.cmd run dev -- --port 8100
npm.cmd run build
npm.cmd run lint
```

---

## Project Shorthand Phrases

When you hear these phrases in this project context, interpret them as follows:

| Phrase | Means |
|--------|-------|
| `run` | Start local dev server: `npm run dev` (port 3000 or nearest available) |
| `build` | Build for production: `npm run build` |
| `lint` | Run linter: `npm run lint` |
| `status` | Show git status: `git status --short --branch` |
| `commit` | Stage all changes and create commit: `git add -A && git commit -m "message"` |
| `push` | Push current branch: `git push origin [branch-name]` |
| `pull` | Pull and rebase: `git pull --rebase origin main` |
| `update this branch` | Sync with remote: `git pull --rebase origin main` |
| `fetch` | Fetch all remotes: `git fetch --all --prune` |
| `log` | Show recent commits: `git log --oneline --decorate -n 10` |

---

## Key Development Rules

### Architecture & Code Quality
- ✅ **Always use TypeScript strict mode** — no implicit `any` types
- ✅ **Centralize configuration** in `lib/site.ts` and `lib/constants.ts`
- ✅ **Use Sanity CMS** for all editable content (not hardcoded)
- ✅ **Create reusable components** in `components/` following established patterns
- ✅ **Strong typing for data** — define TypeScript interfaces for all structures
- ✅ **Validate forms** — use `lib/validation/` for all form logic
- ✅ **SEO-first mindset** — use `lib/seo.ts` builders for metadata

### Performance & Bundling
- ✅ **No unnecessary dependencies** — prefer native Astro and Tailwind
- ✅ **Use Astro components** by default (not React islands unless interactive)
- ✅ **Lazy load images** — use Astro's Image component with responsive sizes
- ✅ **Tree-shake aggressively** before commits:
  - Remove unused imports
  - Delete unused components/files
  - Remove unused CSS/Tailwind utilities
  - Remove console.logs and debug code
- ✅ **Minimize JavaScript** — ship static HTML where possible

### SEO & Accessibility
- ✅ **Semantic HTML** — use proper heading hierarchy, `<section>`, `<article>`, etc.
- ✅ **Accessibility (WCAG 2.1 AA):**
  - Keyboard navigation throughout
  - Sufficient color contrast
  - Alt text on all images
  - Form labels and error messages
  - ARIA attributes where needed
- ✅ **SEO best practices:**
  - Proper page titles (50-60 chars)
  - Meta descriptions (150-160 chars)
  - Open Graph tags for social sharing
  - JSON-LD structured data (Organization, LocalBusiness, EducationalOrganization)
  - Canonical URLs
  - Sitemap and robots.txt

### Git & Version Control
- ✅ **Before push:**
  - `git status --short --branch` — verify what you're committing
  - `npm run lint` — pass linting
  - `npm run build` — build succeeds
  - Remove generated files (`.next`, `.astro`, `dist`, `out`, etc.)
- ✅ **Commit messages** — be specific and descriptive
  - ✅ Good: `"Add school admission form with validation"`
  - ❌ Bad: `"fix"`, `"update"`, `"changes"`
- ✅ **Don't commit:**
  - `.env.local` (contains secrets)
  - `node_modules/`
  - `dist/` and other build outputs
  - IDE/OS files (handled by `.gitignore`)

### Content Management
- ✅ **All editable content** lives in Sanity CMS (not in code)
- ✅ **Use fallback content** in code for:
  - UI labels (form fields, button text)
  - Navigation structure
  - Error messages
  - Static copy for components
- ✅ **Document CMS schema changes** in `.github/docs/`

---

## File Structure & Organization

```
src/
├── components/
│   ├── common/          # Header, Footer, Navigation (Astro)
│   ├── layout/          # Layout wrappers and providers
│   ├── sections/        # Page sections (HeroSection, etc.)
│   ├── cards/           # Reusable card patterns
│   ├── forms/           # Form components with validation feedback
│   ├── gallery/         # Gallery grid, lightbox
│   └── ui/              # Basic UI elements (buttons, inputs)
├── layouts/
│   └── MainLayout.astro # Primary layout wrapper
├── pages/
│   ├── index.astro      # Homepage
│   ├── api/
│   │   └── enquiry.ts   # Form submission endpoint
│   ├── trust/           # Trust section pages
│   ├── school/          # School section pages
│   ├── distance-learning/ # Distance learning pages
│   ├── gallery.astro    # Aggregated gallery
│   ├── contact.astro    # Contact page
│   ├── sitemap.ts       # Sitemap generation
│   └── robots.ts        # Robots.txt generation
├── lib/
│   ├── site.ts          # Centralized site config
│   ├── seo.ts           # Metadata & JSON-LD builders
│   ├── constants.ts     # UI labels and static copy
│   ├── sanity/
│   │   ├── client.ts    # Sanity client config
│   │   ├── queries.ts   # GROQ queries
│   │   └── image.ts     # Image URL builder
│   ├── email/
│   │   └── enquiryHandler.ts # Form processing & Resend integration
│   ├── validation/
│   │   ├── common.ts    # Email, phone, name validation
│   │   ├── school.ts    # School admission form rules
│   │   ├── distance-learning.ts # DL enrollment rules
│   │   └── general.ts   # General contact form rules
│   └── utils/           # Helper functions
├── styles/
│   └── global.css       # Global styles and component classes
└── assets/              # Images, fonts, icons
```

---

## Important Files to Know

| File | Purpose |
|------|---------|
| `lib/site.ts` | All site-wide config (URLs, contact info, navigation) |
| `lib/seo.ts` | Metadata builder, JSON-LD schemas |
| `lib/constants.ts` | UI labels and static copy |
| `astro.config.mjs` | Astro configuration |
| `tailwind.config.mjs` | Tailwind CSS theme and utilities |
| `tsconfig.json` | TypeScript strict mode settings |
| `.env.example` | Template for environment variables |
| `.github/copilot-instructions.md` | This file (project guidelines) |

---

## Environment Variables

**Required variables** (see `.env.example`):
- `PUBLIC_SITE_URL` — Base URL (e.g., `https://divyabharat.org`)
- `PUBLIC_WHATSAPP_NUMBER` — WhatsApp contact number
- `SANITY_PROJECT_ID` — Sanity project ID
- `SANITY_DATASET` — Sanity dataset (usually `production`)
- `SANITY_API_VERSION` — Sanity API version (e.g., `2024-01-01`)
- `CONTACT_EMAIL` — Where form submissions go
- `RESEND_API_KEY` — Resend email service key
- `SCHOOL_EMAIL` — School department email
- `SCHOOL_PHONE` — School phone number
- `DL_EMAIL` — Distance learning email
- `WHATSAPP_BUSINESS_URL` — (Optional) WhatsApp business link

**Never commit `.env.local`** — it contains secrets!

---

## Deployment Considerations

### Cloudflare Pages
- Static export by default (Astro handles this)
- Build command: `npm run build`
- Build output: `dist/`
- API endpoint: Cloudflare Functions at `functions/api/enquiry.ts` (optional) or via Astro routes

### Before Deployment
```bash
npm run build          # Verify build succeeds
npm run lint           # No linting errors
npm run preview        # Test production build locally
git status            # Clean working directory
```

### SEO Before Launch
```bash
# Verify these are present after build:
# - dist/sitemap.xml
# - dist/robots.txt
# - Proper meta tags in dist/index.html
```

---

## When Making Changes

### Adding a New Page
1. Create file in `src/pages/`
2. Add route to `siteConfig.navigation` in `lib/site.ts` if needed
3. Use `buildMetadata()` from `lib/seo.ts` for SEO
4. Test locally: `npm run dev`
5. Build and test: `npm run build && npm run preview`

### Adding a New Component
1. Create in appropriate `components/` subfolder
2. Use TypeScript with proper interfaces
3. Use Tailwind CSS classes (no inline styles)
4. Document component props
5. Keep under 150 lines (split if larger)

### Updating Content from CMS
1. Verify Sanity query is correct in `lib/sanity/queries.ts`
2. Test query in Sanity Vision
3. Wire to component
4. Add fallback content if CMS unavailable
5. Test with missing/incomplete CMS data

### Adding a Form
1. Create validator in `lib/validation/`
2. Create form component in `components/forms/`
3. Add to enquiry handler in `lib/email/enquiryHandler.ts`
4. Route to `/api/enquiry` endpoint
5. Test locally with form submission
6. Verify email format in Resend

---

## Debugging Tips

### Common Issues

**"Module not found" error:**
- Check import paths (should be relative or use `@/`)
- Verify file exists in correct location

**Form submissions not working:**
- Check `.env.local` has `RESEND_API_KEY`
- Verify `/api/enquiry` endpoint is accessible: `curl -X POST http://localhost:3000/api/enquiry`
- Check browser console for validation errors

**Astro build fails:**
- Run `npm run lint` to find issues
- Run `npm run type-check` for TypeScript errors
- Check `astro.config.mjs` for syntax errors

**Images not loading:**
- Verify image paths are correct
- Check `public/` folder structure
- Use Astro's Image component for optimization

---

## Code Review Checklist

Before committing code, verify:

- [ ] TypeScript compiles without errors
- [ ] ESLint passes: `npm run lint`
- [ ] No hardcoded URLs or credentials
- [ ] All new components have JSDoc comments
- [ ] Accessibility: keyboard navigation, alt text, labels
- [ ] SEO: metadata builder used, proper heading hierarchy
- [ ] Form validation: client AND server-side
- [ ] No console.logs or debug code
- [ ] No unused imports or variables
- [ ] Build succeeds: `npm run build`
- [ ] Git status is clean (no unwanted files)

---

## Quick Links

- [Astro Documentation](https://docs.astro.build/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs/)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Resend Email API](https://resend.com/docs)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/)

---

## Contact & Questions

For project-specific questions:
- Check `.github/docs/PROJECT_OVERVIEW.md`
- Check `.github/docs/DEPLOYMENT_NOTES.md`
- Review `B2O_ANALYSIS_AND_RECOMMENDATIONS.md` for architecture patterns
- Check the main `README.md`

---

**Last Updated:** April 25, 2026  
**Reference Project:** B2O (Business2Online)