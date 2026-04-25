# Divya Bharat Seva Org — Website Repository

## 📋 Project Overview

**Divya Bharat Seva Org** is a comprehensive, value-driven educational organization dedicated to empowering individuals and communities through education, legal awareness, and social service. This repository houses the complete website project built with modern web technologies.

### Organization at a Glance

- **Founded by:** Advocate Arun Bhardwaj
- **Three Core Wings:**
  1. **Trust** — Social welfare initiatives and community development
  2. **School** — Adarsh Junior High School providing quality education
  3. **Distance Learning** — Flexible education for working professionals and remote learners

- **Mission:** To empower individuals through education, legal awareness, and social service, creating a strong and self-reliant society.

- **Vision:** To build an inclusive and progressive nation where education, justice, and opportunities are accessible to all.

---

## 🎯 Website Purpose

This website serves as the digital presence for Divya Bharat Seva Org, providing:
- Organization information and trust initiatives
- School details, admissions, and facilities information
- Distance learning program overview and course listings
- Seamless contact and enquiry handling
- CMS-based content management for easy updates

---

## 🛠️ Tech Stack

### Frontend
- **Astro** — Modern static site generation with partial hydration
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **React** — Client-side components (selective use for interactive features)

### Backend & Services
- **Sanity CMS** — Headless content management
- **Resend** — Email service for form submissions
- **Cloudflare Pages** — Edge-deployed static hosting

### Development
- **ESLint** — Code quality and linting
- **Prettier** — Code formatting

---

## 📁 Project Structure

```
divya-bharat-seva-org/
├── public/                      # Static assets
│   ├── favicon/
│   ├── images/
│   └── icons/
├── src/
│   ├── components/              # Reusable components
│   │   ├── common/              # Header, Footer, Nav
│   │   ├── layout/              # Layout wrappers
│   │   ├── sections/            # Page sections
│   │   ├── cards/               # Card components
│   │   ├── forms/               # Form components
│   │   ├── gallery/             # Gallery components
│   │   └── ui/                  # UI utilities
│   ├── layouts/
│   │   └── MainLayout.astro     # Primary layout
│   ├── pages/                   # Route pages
│   │   ├── index.astro          # Homepage
│   │   ├── trust/               # Trust section
│   │   ├── school/              # School section
│   │   ├── distance-learning/   # Distance learning
│   │   ├── gallery.astro        # Gallery page
│   │   ├── contact.astro        # Contact page
│   │   └── api/                 # API endpoints
│   ├── lib/
│   │   ├── sanity/              # Sanity CMS integration
│   │   ├── email/               # Email utilities
│   │   └── utils/               # Helper functions
│   └── styles/
│       └── global.css           # Global styles
├── sanity/                      # CMS configuration
│   ├── schemaTypes/
│   │   ├── documents/
│   │   └── objects/
│   ├── sanity.config.ts
│   └── structure.ts
├── .env.example                 # Environment template
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- Sanity account (for CMS)
- Resend account (for email service)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/vivekpainyuli/Divya-Bharat-Seva-Org-Repo.git
   cd Divya-Bharat-Seva-Org-Repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Sanity project ID, Resend API key, and other required values.

4. **Start development server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`

---

## 📖 Website Structure & Navigation

### Main Pages
| Page | Purpose | Route |
|------|---------|-------|
| **Home** | Landing page with org overview | `/` |
| **Trust** | Trust initiatives & activities | `/trust` |
| **School** | School info & admissions | `/school` |
| **Distance Learning** | DL programs & courses | `/distance-learning` |
| **Gallery** | Image gallery | `/gallery` |
| **Contact** | Contact form & details | `/contact` |

### Trust Section
- `/trust` — Trust overview, mission, vision
- `/trust/management` — Trustees and leadership
- `/trust/activities` — Social initiatives and events

### School Section
- `/school` — School overview and intro
- `/school/about` — School history and philosophy
- `/school/academics` — Classes and curriculum
- `/school/facilities` — Infrastructure and amenities
- `/school/gallery` — School events and campus photos
- `/school/admission` — Admission process and form

### Distance Learning Section
- `/distance-learning` — Program overview
- `/distance-learning/courses` — Available courses
- `/distance-learning/enquiry` — Enquiry form

---

## 🔧 Development Commands

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Linting and code quality
npm run lint

# Format code
npm run format

# Generate sitemap
npm run sitemap
```

---

## 📝 Content Management with Sanity CMS

### Setting Up Sanity Studio

1. **Install Sanity CLI**
   ```bash
   npm install -g @sanity/cli
   ```

2. **Initialize Sanity studio** (already configured in project)
   ```bash
   cd sanity
   ```

3. **Start Sanity studio**
   ```bash
   npm run dev
   # Sanity studio runs on http://localhost:3333
   ```

4. **Deploy Sanity studio**
   ```bash
   npm run deploy
   ```

### Content You Can Edit in Sanity

- Homepage hero and highlights
- Trust section content and images
- School information and gallery
- Distance learning courses and descriptions
- Contact details and settings
- Navigation and footer content

### Important: Non-Developer Editing

The CMS is designed so that clients can:
- Update text content without touching code
- Upload and manage images
- Add/remove course listings
- Update contact information
- Manage gallery images
- Publish changes instantly

**No coding knowledge required!**

---

## 📧 Form Submission & Email Handling

### How It Works
1. User submits enquiry form on website
2. Form validates client-side
3. Server-side API processes the submission
4. Email is sent via Resend to configured inbox
5. User sees success confirmation

### Required Environment Variables
```
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
RESEND_API_KEY=your_resend_api_key
ENQUIRY_EMAIL=admin@diviybharatsevaorg.com
WHATSAPP_NUMBER=+91XXXXXXXXXX (optional)
```

### Forms Included
- Homepage quick enquiry
- School admission form
- Distance learning inquiry
- General contact form

---

## 🌐 Deployment

### Deploy to Cloudflare Pages

1. **Connect your GitHub repository**
   - Go to [Cloudflare Pages](https://pages.cloudflare.com)
   - Select "Connect to Git"
   - Authorize and select this repository

2. **Configure build settings**
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Set environment variables**
   - Add all `.env.local` values to Cloudflare Pages settings

4. **Deploy**
   - Cloudflare automatically deploys on each git push to main

### Performance Optimization
- Automatic image optimization via Astro
- Edge caching with Cloudflare
- Lazy loading for gallery images
- Minified CSS and JavaScript

---

## ♿ Accessibility & SEO

### Accessibility Features
- Semantic HTML structure
- Keyboard-navigable interface
- WCAG 2.1 AA compliance
- Proper heading hierarchy
- Alt text for all images
- Sufficient color contrast

### SEO Optimization
- Dynamic meta tags and OG tags
- Sitemap generation
- Robots.txt configuration
- Schema markup for organization/local business
- Mobile-first responsive design

---

## 🔐 Security Considerations

- ✅ No secrets exposed in client-side code
- ✅ API endpoints handle sensitive data server-side
- ✅ Honeypot field for spam protection
- ✅ Input validation on all forms
- ✅ Rate limiting for form submissions
- ✅ Environment variables for all credentials

---

## 📊 Project Roadmap

### Phase 1 (Current)
- ✅ Website infrastructure setup
- ✅ Core pages and navigation
- ✅ Sanity CMS integration
- ✅ Form submission handling
- ⏳ Content population

### Phase 2
- Image optimization and CDN delivery
- Email notification templates
- Analytics integration (GA4)
- Search functionality

### Phase 3
- Student testimonials and reviews
- Blog/news section
- Advanced filtering for courses
- Mobile app consideration

### Phase 4+
- Payment gateway for admissions
- Online class integration
- Student portal
- API for third-party integrations

---

## 🤝 Contributing

### For Content Updates
1. Log into Sanity Studio
2. Update content as needed
3. Publish changes
4. Changes appear on website automatically (usually within 1-2 minutes)

### For Code Changes
1. Create a feature branch
2. Make changes following code style
3. Test locally
4. Submit pull request
5. Code review and merge

### Code Style
- Use TypeScript for type safety
- Follow Prettier formatting
- Comment complex logic
- Use semantic HTML
- Keep components focused and reusable

---

## 📞 Support & Contacts

For technical issues or questions:
- **GitHub Issues:** Use repository issues for bug reports
- **Email:** [To be configured]
- **WhatsApp:** [To be configured]

---

## 📄 License

This project is proprietary to Divya Bharat Seva Org. All rights reserved.

---

## 🎓 Additional Resources

- [Astro Documentation](https://docs.astro.build/)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Cloudflare Pages Guide](https://developers.cloudflare.com/pages/)
- [Resend Email API](https://resend.com/docs)

---

**Last Updated:** April 25, 2026  
**Maintained by:** Development Team
