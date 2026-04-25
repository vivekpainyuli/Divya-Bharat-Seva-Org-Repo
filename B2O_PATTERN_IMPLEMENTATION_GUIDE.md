# B2O Pattern Implementation Guide for DivY
## Quick Reference for Adapting B2O Architecture to Astro

**Purpose:** This guide shows exactly how to implement each B2O pattern in the Astro + Sanity CMS context.

---

## Pattern 1: Centralized Configuration

### B2O Approach (Next.js)
```typescript
// lib/site.ts
export const siteConfig = {
  name: "business2online",
  displayName: "Business2Online",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  contactEmail: "robin@business2online.com",
  whatsappNumber: "916398363628",
  callNumberDisplay: "+91-6398363628",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};
```

### DivY Implementation (Astro)
```typescript
// lib/site.ts
export const siteConfig = {
  name: "divya-bharat-seva-org",
  displayName: "Divya Bharat Seva Org",
  siteUrl: import.meta.env.PUBLIC_SITE_URL || "https://divyabharat.org",
  
  // Organization contacts
  mainEmail: import.meta.env.CONTACT_EMAIL,
  mainPhone: import.meta.env.WHATSAPP_NUMBER,
  
  // Wing-specific contacts
  school: {
    phone: import.meta.env.SCHOOL_PHONE,
    email: import.meta.env.SCHOOL_EMAIL,
  },
  distanceLearning: {
    email: import.meta.env.DL_EMAIL,
  },
  
  // Navigation structure
  navigation: [
    { href: "/", label: "Home" },
    {
      href: "/trust",
      label: "Trust",
      children: [
        { href: "/trust", label: "Overview" },
        { href: "/trust/management", label: "Management" },
        { href: "/trust/activities", label: "Activities" },
      ],
    },
    {
      href: "/school",
      label: "School",
      children: [
        { href: "/school", label: "Overview" },
        { href: "/school/about", label: "About" },
        { href: "/school/academics", label: "Academics" },
        { href: "/school/facilities", label: "Facilities" },
        { href: "/school/gallery", label: "Gallery" },
        { href: "/school/admission", label: "Admission" },
      ],
    },
    {
      href: "/distance-learning",
      label: "Distance Learning",
      children: [
        { href: "/distance-learning", label: "Overview" },
        { href: "/distance-learning/courses", label: "Courses" },
      ],
    },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ],
  
  // Social and marketing
  socialLinks: [
    { label: "Facebook", href: "https://facebook.com/..." },
    { label: "WhatsApp", href: "https://wa.me/..." },
  ],
} as const;
```

### Usage in Components
```astro
---
// components/common/Header.astro
import { siteConfig } from "@/lib/site";

const currentPath = Astro.url.pathname;
const isActive = (href: string) => {
  if (href === "/") return currentPath === "/";
  return currentPath.startsWith(href);
};
---

<nav>
  <ul>
    {siteConfig.navigation.map(item => (
      <li>
        <a 
          href={item.href}
          class:list={[isActive(item.href) && "active"]}
        >
          {item.label}
        </a>
      </li>
    ))}
  </ul>
</nav>
```

✅ **Benefits:**
- Single source of truth for all config
- Easy environment-aware setup
- Type-safe configuration
- All contact details in one place

---

## Pattern 2: SEO Metadata Builder

### B2O Approach (Next.js)
```typescript
// lib/seo.ts
import type { Metadata } from "next";

export function buildMetadata({ 
  title, 
  description, 
  path = "/" 
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
    },
  };
}

// Usage in page.tsx
export const metadata = buildMetadata({
  title: "About Business2Online",
  description: "Learn about our marketplace support services",
  path: "/about",
});
```

### DivY Implementation (Astro)
```typescript
// lib/seo.ts
import { siteConfig } from "@/lib/site";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
};

function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).href;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  ogImage = "/default-og.png",
}: MetadataInput) {
  return {
    title,
    description,
    canonical: absoluteUrl(path),
    openGraph: {
      basic: {
        title,
        type: "website",
        image: absoluteUrl(ogImage),
        url: absoluteUrl(path),
      },
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      image: absoluteUrl(ogImage),
    },
  };
}

export function buildEducationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.displayName,
    url: siteConfig.siteUrl,
    email: siteConfig.mainEmail,
    telephone: siteConfig.mainPhone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      // Add actual address
    },
  };
}
```

### Usage in Astro Page
```astro
---
// src/pages/school/about.astro
import { buildMetadata, buildEducationJsonLd } from "@/lib/seo";
import MainLayout from "@/layouts/MainLayout.astro";

const metadata = buildMetadata({
  title: "About School | Adarsh Junior High School",
  description: "School history, mission, vision, and teaching philosophy",
  path: "/school/about",
});

const jsonLd = buildEducationJsonLd();
---

<MainLayout {metadata}>
  <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />
  
  <h1>About School</h1>
  <!-- Page content -->
</MainLayout>
```

### Layout Implementation
```astro
---
// layouts/MainLayout.astro
interface Props {
  metadata?: any;
}

const { metadata } = Astro.props;
---

<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{metadata?.title}</title>
    <meta name="description" content={metadata?.description} />
    <link rel="canonical" href={metadata?.canonical} />
    
    <meta property="og:title" content={metadata?.openGraph?.basic?.title} />
    <meta property="og:description" content={metadata?.description} />
    <meta property="og:image" content={metadata?.openGraph?.basic?.image} />
    <meta property="og:url" content={metadata?.openGraph?.basic?.url} />
    
    <meta name="twitter:card" content={metadata?.twitter?.card} />
    <meta name="twitter:title" content={metadata?.twitter?.title} />
  </head>
  <body>
    <slot />
  </body>
</html>
```

✅ **Benefits:**
- DRY metadata across all pages
- Proper SEO optimization
- JSON-LD structured data
- Consistent social sharing

---

## Pattern 3: Form Validation & Handling

### B2O Approach (Next.js)
```typescript
// lib/contact.ts
export type LeadFormValues = {
  name: string;
  phone: string;
  email: string;
  marketplace: string;
  message: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

export function validateLeadFormData(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};
  
  if (!values.name?.trim()) errors.name = "Name is required";
  if (!values.email?.trim()) errors.email = "Email is required";
  else if (!isValidEmail(values.email)) errors.email = "Invalid email";
  if (!values.phone?.trim()) errors.phone = "Phone is required";
  
  return errors;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
```

### DivY Implementation (Astro)

```typescript
// lib/validation/common.ts
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone: string): boolean {
  // Indian phone format
  return /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ""));
}

export function validateRequired(value: string, fieldName: string): string | undefined {
  if (!value?.trim()) return `${fieldName} is required`;
  return undefined;
}

// lib/validation/school.ts
export type SchoolEnquiryFormValues = {
  fullName: string;
  phone: string;
  email: string;
  classInterested: string;
  message: string;
};

export type SchoolEnquiryErrors = Partial<Record<keyof SchoolEnquiryFormValues, string>>;

export function validateSchoolEnquiry(
  values: SchoolEnquiryFormValues
): SchoolEnquiryErrors {
  const errors: SchoolEnquiryErrors = {};
  
  errors.fullName = validateRequired(values.fullName, "Full name");
  errors.phone = validateRequired(values.phone, "Phone");
  if (values.phone && !isValidPhone(values.phone)) {
    errors.phone = "Invalid phone number";
  }
  
  errors.email = validateRequired(values.email, "Email");
  if (values.email && !isValidEmail(values.email)) {
    errors.email = "Invalid email address";
  }
  
  errors.classInterested = validateRequired(values.classInterested, "Class");
  
  return Object.fromEntries(
    Object.entries(errors).filter(([, v]) => v !== undefined)
  );
}

// lib/validation/distance-learning.ts
export type DLEnquiryFormValues = {
  fullName: string;
  phone: string;
  email: string;
  courseInterested: string;
  currentEducation: string;
  message: string;
};

export type DLEnquiryErrors = Partial<Record<keyof DLEnquiryFormValues, string>>;

export function validateDLEnquiry(values: DLEnquiryFormValues): DLEnquiryErrors {
  const errors: DLEnquiryErrors = {};
  
  errors.fullName = validateRequired(values.fullName, "Full name");
  errors.phone = validateRequired(values.phone, "Phone");
  if (values.phone && !isValidPhone(values.phone)) {
    errors.phone = "Invalid phone number";
  }
  
  errors.email = validateRequired(values.email, "Email");
  if (values.email && !isValidEmail(values.email)) {
    errors.email = "Invalid email address";
  }
  
  errors.courseInterested = validateRequired(values.courseInterested, "Course");
  errors.currentEducation = validateRequired(
    values.currentEducation,
    "Current education"
  );
  
  return Object.fromEntries(
    Object.entries(errors).filter(([, v]) => v !== undefined)
  );
}

// lib/email/enquiryHandler.ts
export type EnquiryRequest = {
  fullName: string;
  phone: string;
  email: string;
  sourcePage: "homepage" | "school" | "distance-learning" | "contact";
  [key: string]: string;
};

export async function handleEnquiryRequest(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as EnquiryRequest;
    
    // Validate based on source
    let errors: Record<string, string> = {};
    
    if (body.sourcePage === "school") {
      const { validateSchoolEnquiry } = await import("@/lib/validation/school");
      errors = validateSchoolEnquiry(body as any);
    } else if (body.sourcePage === "distance-learning") {
      const { validateDLEnquiry } = await import("@/lib/validation/distance-learning");
      errors = validateDLEnquiry(body as any);
    }
    
    if (Object.keys(errors).length > 0) {
      return new Response(
        JSON.stringify({
          ok: false,
          message: "Please review the highlighted fields",
          errors,
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    
    // Send email via Resend
    await sendEnquiryEmail(body);
    
    return new Response(
      JSON.stringify({
        ok: true,
        message: "Thank you for your enquiry. We will contact you soon.",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("[enquiry]", error);
    return new Response(
      JSON.stringify({
        ok: false,
        message: "Something went wrong. Please try again.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

async function sendEnquiryEmail(data: EnquiryRequest): Promise<void> {
  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[enquiry] Resend API key not configured, skipping email");
    return;
  }
  
  // Route to correct inbox based on sourcePage
  let toEmail = import.meta.env.CONTACT_EMAIL;
  if (data.sourcePage === "school") {
    toEmail = import.meta.env.SCHOOL_EMAIL;
  } else if (data.sourcePage === "distance-learning") {
    toEmail = import.meta.env.DL_EMAIL;
  }
  
  const emailBody = formatEnquiryEmail(data);
  
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: "enquiry@divyabharat.org",
      to: toEmail,
      subject: `New Website Enquiry - ${data.sourcePage} (${new Date().toLocaleDateString()})`,
      html: emailBody,
    }),
  });
  
  if (!response.ok) {
    throw new Error(`Resend API error: ${response.statusText}`);
  }
}

function formatEnquiryEmail(data: EnquiryRequest): string {
  const timestamp = new Date().toLocaleString("en-IN");
  
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>New Enquiry from Website</h2>
      <p><strong>Submitted at:</strong> ${timestamp}</p>
      <p><strong>Source Page:</strong> ${data.sourcePage}</p>
      
      <hr />
      
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      
      ${data.classInterested ? `<p><strong>Class Interested:</strong> ${data.classInterested}</p>` : ""}
      ${data.courseInterested ? `<p><strong>Course Interested:</strong> ${data.courseInterested}</p>` : ""}
      
      <p><strong>Message:</strong></p>
      <p>${data.message?.replace(/\n/g, "<br />") || "No message"}</p>
    </div>
  `;
}
```

### Astro API Route
```typescript
// src/pages/api/enquiry.ts
import type { APIRoute } from "astro";
import { handleEnquiryRequest } from "@/lib/email/enquiryHandler";

export const POST: APIRoute = async ({ request }) => {
  return handleEnquiryRequest(request);
};
```

### Component Usage
```astro
---
// components/forms/SchoolEnquiryForm.astro
import { 
  SchoolEnquiryFormValues,
  validateSchoolEnquiry,
} from "@/lib/validation/school";

export interface Props {
  initialValues?: Partial<SchoolEnquiryFormValues>;
}

const { initialValues = {} } = Astro.props;
---

<form class="enquiry-form" id="school-enquiry-form">
  <fieldset>
    <legend>School Admission Enquiry</legend>
    
    <div class="form-group">
      <label for="fullName">Full Name <span aria-label="required">*</span></label>
      <input
        type="text"
        id="fullName"
        name="fullName"
        required
        value={initialValues.fullName || ""}
      />
      <span class="error" id="fullName-error"></span>
    </div>
    
    <div class="form-group">
      <label for="email">Email <span aria-label="required">*</span></label>
      <input
        type="email"
        id="email"
        name="email"
        required
        value={initialValues.email || ""}
      />
      <span class="error" id="email-error"></span>
    </div>
    
    <div class="form-group">
      <label for="phone">Phone <span aria-label="required">*</span></label>
      <input
        type="tel"
        id="phone"
        name="phone"
        placeholder="10-digit phone"
        required
        value={initialValues.phone || ""}
      />
      <span class="error" id="phone-error"></span>
    </div>
    
    <div class="form-group">
      <label for="classInterested">Class Interested <span aria-label="required">*</span></label>
      <select id="classInterested" name="classInterested" required>
        <option value="">Select Class</option>
        <option value="primary">Primary (I-V)</option>
        <option value="middle">Middle (VI-VIII)</option>
        <option value="secondary">Secondary (IX-X)</option>
        <option value="senior-secondary">Senior Secondary (XI-XII)</option>
      </select>
      <span class="error" id="classInterested-error"></span>
    </div>
    
    <div class="form-group">
      <label for="message">Message</label>
      <textarea id="message" name="message">{initialValues.message}</textarea>
    </div>
    
    <button type="submit">Submit Enquiry</button>
    <div class="success-message" style="display: none;">
      Thank you! Your enquiry has been submitted successfully.
    </div>
  </fieldset>
</form>

<script>
  const form = document.getElementById("school-enquiry-form") as HTMLFormElement;
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate
    const { validateSchoolEnquiry } = await import("@/lib/validation/school");
    const errors = validateSchoolEnquiry(data as any);
    
    // Display errors
    Object.entries(errors).forEach(([field, error]) => {
      const errorEl = document.getElementById(`${field}-error`);
      if (errorEl) errorEl.textContent = error;
    });
    
    if (Object.keys(errors).length > 0) return;
    
    // Submit
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, sourcePage: "school" }),
      });
      
      if (response.ok) {
        form.reset();
        const successMsg = form.querySelector(".success-message") as HTMLElement;
        successMsg.style.display = "block";
      }
    } catch (error) {
      console.error("Form submission failed", error);
    }
  });
</script>
```

✅ **Benefits:**
- Separation of validation concerns
- Reusable validation logic
- Type-safe form handling
- Easy to add new form types
- Proper error handling and messaging

---

## Pattern 4: Component Organization

### Folder Structure
```
components/
├── common/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── Navigation.astro
│   ├── Breadcrumbs.astro
│   └── MobileNav.astro
├── layout/
│   └── PageWrapper.astro
├── sections/
│   ├── HeroSection.astro
│   ├── ThreeWingCards.astro
│   ├── HighlightList.astro
│   ├── GalleryPreview.astro
│   ├── CTASection.astro
│   ├── FAQSection.astro
│   └── TestimonialSection.astro
├── cards/
│   ├── FeatureCard.astro
│   ├── CourseCard.astro
│   ├── FacilityCard.astro
│   ├── TrusteeCard.astro
│   └── EventCard.astro
├── forms/
│   ├── SchoolEnquiryForm.astro
│   ├── DistanceLearningForm.astro
│   ├── GeneralContactForm.astro
│   ├── HomepageQuickForm.astro
│   └── FormInput.astro
├── gallery/
│   ├── GalleryGrid.astro
│   ├── GalleryLightbox.tsx (React island)
│   └── ImageCard.astro
└── ui/
    ├── Button.astro
    ├── Input.astro
    ├── Select.astro
    ├── Textarea.astro
    ├── Badge.astro
    └── Alert.astro
```

### Component Naming Conventions
- **Common components:** PascalCase, no suffix (Header.astro)
- **UI elements:** PascalCase (Button.astro)
- **Page-specific:** PascalCase, descriptive (SchoolGalleryGrid.astro)
- **Utility:** camelCase, prefixed with component type (buttonGroup.astro)

### Example: Reusable Component
```astro
---
// components/cards/CourseCard.astro
interface Props {
  title: string;
  duration: string;
  eligibility: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

const { title, duration, eligibility, description, imageSrc, imageAlt } = Astro.props;
---

<article class="course-card">
  {imageSrc && (
    <div class="course-card__image">
      <img src={imageSrc} alt={imageAlt || title} loading="lazy" />
    </div>
  )}
  
  <div class="course-card__content">
    <h3 class="course-card__title">{title}</h3>
    
    <dl class="course-card__meta">
      <dt>Duration:</dt>
      <dd>{duration}</dd>
      <dt>Eligibility:</dt>
      <dd>{eligibility}</dd>
    </dl>
    
    <p class="course-card__description">{description}</p>
    
    <a href="#enquiry-form" class="btn btn-primary">Enquire Now</a>
  </div>
</article>

<style>
  .course-card {
    display: grid;
    grid-template-rows: auto 1fr;
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
  }
  
  .course-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  .course-card__image {
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #f0f0f0;
  }
  
  .course-card__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .course-card__content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .course-card__title {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0;
  }
  
  .course-card__meta {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    font-size: 0.875rem;
  }
  
  .course-card__meta dt {
    font-weight: 600;
    color: #666;
  }
  
  .course-card__meta dd {
    margin: 0;
    color: #333;
  }
  
  .course-card__description {
    flex-grow: 1;
    margin: 0;
    line-height: 1.6;
  }
</style>
```

### Usage
```astro
---
// src/pages/distance-learning/courses.astro
import CourseCard from "@/components/cards/CourseCard.astro";

const courses = [
  {
    title: "English for Communication",
    duration: "3 months",
    eligibility: "Class 10 pass",
    description: "Improve spoken and written English skills.",
  },
  // ... more courses
];
---

<section class="courses-section">
  <h2>Available Courses</h2>
  
  <div class="courses-grid">
    {courses.map(course => (
      <CourseCard {...course} />
    ))}
  </div>
</section>

<style>
  .courses-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
</style>
```

✅ **Benefits:**
- Clear organization and scalability
- Reusable components reduce duplication
- Easy to locate and modify code
- Consistent patterns across project

---

## Summary Checklist

### To Implement B2O Patterns in DivY:

- [ ] **Create `lib/site.ts`** with centralized configuration
- [ ] **Create `lib/seo.ts`** with metadata and JSON-LD builders
- [ ] **Create `lib/constants.ts`** for UI labels
- [ ] **Create `lib/validation/`** directory with typed validators
- [ ] **Create `lib/email/enquiryHandler.ts`** for form processing
- [ ] **Create `src/pages/api/enquiry.ts`** Astro API route
- [ ] **Organize `components/`** following B2O folder structure
- [ ] **Build reusable components** (Header, Footer, Cards, Forms)
- [ ] **Implement SEO metadata** on all pages
- [ ] **Set up TypeScript strict mode** throughout
- [ ] **Configure `.env.example`** with all variables
- [ ] **Create `.github/copilot-instructions.md`** ✅ DONE
- [ ] **Document architecture patterns** ✅ DONE

---

**This guide provides the bridge between B2O (Next.js) and DivY (Astro) implementations.**

