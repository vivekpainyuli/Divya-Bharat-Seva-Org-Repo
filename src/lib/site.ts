export const siteConfig = {
  name: "Divya Bharat Seva Org",
  shortName: "Divya Bharat Seva",
  tagline: "Justice • Education • Empowerment",
  description:
    "Divya Bharat Seva Org supports education, legal awareness, social service, school education, and distance learning guidance.",
  founder: "Advocate Arun Bhardwaj",
  phone: "9045485603",
  phoneDisplay: "+91 90454 85603",
  whatsappNumber: "919045485603",
  email: "arunbhardwaj612@gmail.com",
  address: "Divya Bharat Seva, Near Pathri Railway Station, Ambuwala, Distt. Haridwar, Uttarakhand 249404",
  mapHref: "https://maps.app.goo.gl/5B1SSCcst5qKwCZe6",
  mapEmbedUrl: import.meta.env.PUBLIC_GOOGLE_MAP_EMBED_URL || "",
  youtubeHref: "https://youtube.com/@divyabharatseva?si=kZx3kpJH2wL5lFY1",
  instagramHref: "https://www.instagram.com/adarsh.high.school_22?utm_source=qr&igsh=ZXhldzV5MG95NTV5",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Trust", href: "/trust/" },
  { label: "School", href: "/school/" },
  { label: "Distance Learning", href: "/distance-learning/" },
  { label: "Contact", href: "/contact/" },
];

export const sectionNavigation = {
  trust: [
    { label: "Overview", href: "/trust/" },
    { label: "Management", href: "/trust/management/" },
    { label: "Activities", href: "/trust/activities/" },
  ],
  school: [
    { label: "School Home", href: "/school/" },
    { label: "About", href: "/school/about/" },
    { label: "Academics", href: "/school/academics/" },
    { label: "Facilities", href: "/school/facilities/" },
    { label: "Gallery", href: "/school/gallery/" },
    { label: "Admission / Enquiry", href: "/school/admission/" },
  ],
  distanceLearning: [
    { label: "Overview", href: "/distance-learning/" },
    { label: "Courses", href: "/distance-learning/courses/" },
    { label: "Enquiry", href: "/distance-learning/enquiry/" },
  ],
  simple: [{ label: "Contact", href: "/contact/" }],
};

export function getWhatsAppHref(message = "Namaste, I want to enquire about Divya Bharat Seva.") {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getMailHref(subject = "Website enquiry", body = "Namaste, I want to enquire about Divya Bharat Seva.") {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
