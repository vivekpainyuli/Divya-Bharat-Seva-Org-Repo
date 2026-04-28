import { mediaAssets, schoolGallery, trustGallery } from "@/lib/assets";
import { siteConfig } from "@/lib/site";

export const portalCards = [
  {
    title: "Divya Bharat Seva Trust",
    description: "Community service, legal awareness, education support, and social initiatives led with purpose.",
    href: "/trust/",
    accent: "Justice",
  },
  {
    title: "Adarsh Junior High School",
    description: "A school environment focused on learning, discipline, values, and a stronger future for children.",
    href: "/school/",
    accent: "Education",
  },
  {
    title: "Distance Learning",
    description: "Flexible education guidance for students, working professionals, and learners who need support.",
    href: "/distance-learning/",
    accent: "Empowerment",
  },
];

export const marqueeHighlights = [
  "Education Guidance",
  "Legal Awareness",
  "Social Service",
  "Open Schooling",
  "Teacher Training",
  "Career Counselling",
  "Admission Support",
  "Community Empowerment",
];

export const organizationValues = [
  {
    title: "Justice",
    description: "Awareness, guidance, and support that help people understand their rights and responsibilities.",
  },
  {
    title: "Education",
    description: "School education and learning guidance that keep children and learners moving forward.",
  },
  {
    title: "Empowerment",
    description: "Practical support for students, families, and communities to become more self-reliant.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Understand the need",
    description: "We listen to the student, parent, or community member and understand the exact support needed.",
  },
  {
    step: "02",
    title: "Guide clearly",
    description: "The right school, course, service, or contact path is explained in simple language.",
  },
  {
    step: "03",
    title: "Support documents",
    description: "Eligibility, basic documents, admission steps, and next actions are shared clearly.",
  },
  {
    step: "04",
    title: "Stay connected",
    description: "Students and families can continue through phone, WhatsApp, email, or the office location.",
  },
];

export const communitySignals = [
  {
    label: "Parents",
    title: "Clear school guidance",
    description: "Admission questions, school priorities, and contact steps are presented in a parent-friendly way.",
  },
  {
    label: "Learners",
    title: "Flexible education support",
    description: "Distance learning enquiries focus on eligibility, course choice, documents, and next steps.",
  },
  {
    label: "Community",
    title: "Service-led trust",
    description: "Trust initiatives stay connected to education, legal awareness, and practical social support.",
  },
];

export const trustPillars = [
  {
    title: "Mission",
    description:
      "To empower individuals through education, legal awareness, and social service, creating a strong and self-reliant society.",
  },
  {
    title: "Vision",
    description:
      "To build an inclusive and progressive nation where education, justice, and opportunities are accessible to all.",
  },
  {
    title: "Purpose",
    description:
      "To connect people with guidance, education, and support through practical community-focused initiatives.",
  },
];

export const trustActivities = [
  {
    title: "Education Support",
    description: "Guidance for learners and families who need clearer pathways for school and future education.",
    image: trustGallery[0],
  },
  {
    title: "Legal Awareness",
    description: "Community-facing awareness rooted in Advocate Arun Bhardwaj's legal and social background.",
    image: trustGallery[1],
  },
  {
    title: "Community Service",
    description: "Social support initiatives that help people move toward confidence and self-reliance.",
    image: trustGallery[2],
  },
];

export const schoolTagline = "एक सफल कदम शिक्षा से आदर्श भविष्य की ओर";

export const distanceLearningHindiLine = "हम आपके बच्चों को आदर्श, संस्कारवान भविष्य देने के लिए संकल्पबद्ध हैं";

export const schoolManagementAreas = [
  "Curriculum Management",
  "Co-curricular Activities",
  "School Discipline",
  "Health Services",
  "Student & Staff Welfare",
  "School Policies",
  "Resource Provision",
  "Parent & Community Relations",
];

export const schoolFacilities = [
  {
    title: "Classroom Learning",
    description: "A focused classroom environment for students to learn with structure, discipline, and care.",
    image: schoolGallery[0],
  },
  {
    title: "Activities & Culture",
    description: "Cultural activities and events help children develop confidence beyond textbooks.",
    image: schoolGallery[4],
  },
  {
    title: "Results & Recognition",
    description: "Result-day and award moments celebrate student progress and family participation.",
    image: schoolGallery[5],
  },
  {
    title: "Parent Connection",
    description: "The school keeps parents and the local community connected with student growth.",
    image: schoolGallery[1],
  },
];

export const distanceTaglines = [
  "Study Anywhere, Succeed Everywhere",
  "Continue Your Education Without Boundaries",
  "Upgrade Your Career with Flexible Learning",
];

export const distanceOverview =
  "Divya Bharat Seva Trust has been providing distance learning and education guidance services since 2018 for students, working professionals, and learners who are unable to attend regular classes.";

export const distanceCourseCategories = [
  {
    title: "Open Schooling",
    courses: ["10th (Secondary)", "12th (Senior Secondary)"],
  },
  {
    title: "Undergraduate Programs",
    courses: ["B.A. (General)", "B.A. (Journalism)", "B.Com", "B.Sc", "BBA", "BCA", "B.Lib / BLIS"],
  },
  {
    title: "Postgraduate Programs",
    courses: ["M.A.", "M.Com", "M.Sc", "MBA", "MCA", "M.Lib / MLIS"],
  },
  {
    title: "M.A. Specializations",
    courses: [
      "English",
      "Hindi",
      "History",
      "Political Science",
      "Geography",
      "Sociology",
      "Economics",
      "Psychology",
      "Public Administration",
      "Education",
      "Mathematics",
      "Home Science",
    ],
  },
  {
    title: "MBA / Management Specializations",
    courses: [
      "HR Management",
      "Finance Management",
      "Marketing Management",
      "IT Management",
      "Project Management",
      "Supply Chain Management",
      "Operations Management",
      "Risk Management",
      "Digital Marketing",
      "Business Leadership",
      "Foreign Trade & Global Business",
      "Financial Planning & Analysis",
      "Investment Banking",
      "Branding & Advertising",
    ],
  },
  {
    title: "Teacher Training Programs",
    courses: ["NTT", "ECCE", "Yoga Teacher Training"],
  },
  {
    title: "Skill / Diploma Programs",
    courses: ["ITI Courses", "Diploma Engineering", "Hotel Management", "Fashion Designing", "Mass Communication"],
  },
  {
    title: "Career-Oriented Programs",
    courses: ["Information Technology", "Financial Management", "Marketing Management", "Human Resource Management"],
  },
];

export const supportServices = [
  "Course Selection Guidance",
  "Admission Assistance",
  "Documentation Support",
  "Eligibility Checking",
  "Study Process Guidance",
  "Exam & Admit Card Guidance",
  "Result & Status Support",
  "Career Counselling",
];

export const admissionProcess = [
  "Student shares qualification and requirement",
  "We suggest suitable courses",
  "Eligibility and documents are explained",
  "Admission guidance is provided",
  "Continuous support continues during the process",
];

export const complianceNotes = [
  "Guidance for recognized programs",
  "Admission support available",
  "Course availability depends on eligibility",
];

export const pageCtas = {
  general: {
    title: "Talk to Divya Bharat Seva",
    description: `Call, WhatsApp, email, or visit the office near Pathri Railway Station. ${siteConfig.shortName} will guide you to the right next step.`,
  },
  school: {
    title: "Start a school admission enquiry",
    description: "Share the class and basic details. The school team will guide you about the next admission steps.",
  },
  distance: {
    title: "Get course guidance today",
    description: "Tell us your last qualification and interest. We will suggest suitable learning options based on eligibility.",
  },
  trust: {
    title: "Connect for trust initiatives",
    description: "Reach out for social service, education guidance, legal awareness, or community support conversations.",
  },
};

export const homeGalleryPreview = [
  mediaAssets.kidsDance,
  mediaAssets.schoolAward,
  mediaAssets.schoolWelcome,
  mediaAssets.distanceAward,
];
