# Divya Bharat Seva Org Website

Production website for Divya Bharat Seva Org, built as a static-first Astro application with TypeScript and Tailwind CSS.

## Overview

The website presents three public sections of the organization:

- Trust: community support, legal awareness, education, and empowerment initiatives
- School: Adarsh Junior High School information, academics, facilities, gallery, and admission enquiry
- Distance Learning: course guidance, admission support, and enquiry flow

The visual system uses a navy, white, and orange brand theme with responsive layouts, lightweight animations, accessible forms, optimized media, and floating call/WhatsApp actions.

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- Static assets in `public/images`

## Project Structure

```text
src/
  components/     Reusable UI, cards, forms, gallery, motion, and layout pieces
  layouts/        Shared page layout
  lib/            Site config, content, asset registry, SEO, and form helpers
  pages/          Astro routes
  scripts/        Client-side enhancement scripts
  styles/         Global theme and component CSS

public/images/    Optimized website images, logo variants, and video assets
```

## Routes

- `/`
- `/trust`
- `/trust/management`
- `/trust/activities`
- `/school`
- `/school/about`
- `/school/academics`
- `/school/facilities`
- `/school/gallery`
- `/school/admission`
- `/distance-learning`
- `/distance-learning/courses`
- `/distance-learning/enquiry`
- `/gallery`
- `/contact`
- `/privacy-policy`

## Local Development

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

The site runs at:

```text
http://127.0.0.1:3000
```

## Validation

Run Astro checks:

```bash
npm run lint
```

Build the production site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment

The website works without backend credentials. Forms validate client-side and route users to WhatsApp/email contact flows.

Optional map embed:

```env
PUBLIC_GOOGLE_MAP_EMBED_URL=
```

If this value is empty, the contact map section is hidden.

## Deployment

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

## Contact

- Phone: `9045485603`
- Email: `arunbhardwaj612@gmail.com`
- Address: Divya Bharat Seva, Near Pathri Railway Station, Ambuwala, Distt. Haridwar, Uttarakhand 249404

## License

Proprietary. All rights reserved.
