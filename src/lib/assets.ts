export type GalleryCategory = "trust" | "school" | "distance" | "events" | "activities" | "recognition";

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  category: GalleryCategory;
};

export const logoAssets = {
  header: "/images/logo/logo-header-96.png",
  footer: "/images/logo/logo-footer-192.png",
  social: "/images/logo/logo-social-512.png",
  favicon32: "/images/logo/favicon-32.png",
  favicon48: "/images/logo/favicon-48.png",
  appleTouch: "/images/logo/apple-touch-icon-180.png",
  orgLockup: "/images/logo/logo-lockup-org-1200x300.png",
  trustLockup: "/images/logo/logo-lockup-trust-1200x300.png",
};

export const mediaAssets = {
  founder: {
    src: "/images/home/founder-landing-900x1200.jpg",
    alt: "Advocate Arun Bhardwaj, founder of Divya Bharat Seva Trust",
    width: 900,
    height: 1200,
  },
  trustFeature: {
    src: "/images/trust/feature/trust-inside-feature-640x960.jpg",
    alt: "Divya Bharat Seva Trust activity with Advocate Arun Bhardwaj",
    width: 640,
    height: 960,
  },
  distanceAward: {
    src: "/images/distance-learning/recognition/distance-learning-award-720x486.jpg",
    alt: "Award of appreciation received by Advocate Arun Bhardwaj",
    width: 720,
    height: 486,
  },
  schoolAward: {
    src: "/images/school/highlights/school-award-720x540.jpg",
    alt: "Students and teachers celebrating school achievements",
    width: 720,
    height: 540,
  },
  kidsDance: {
    src: "/images/school/highlights/kids-dance-gallery-1200x900.jpg",
    alt: "Students participating in a school cultural program",
    width: 1200,
    height: 900,
  },
  schoolWelcome: {
    src: "/images/school/highlights/school-welcome-720x960.jpg",
    alt: "Adarsh Junior High School welcome moment",
    width: 720,
    height: 960,
  },
  resultVideo: {
    src: "/images/school/video/school-result-day.mp4",
    poster: "/images/school/highlights/school-award-720x540.jpg",
    title: "School Result Day",
    width: 478,
    height: 850,
  },
};

export const schoolGallery: ImageAsset[] = [
  {
    src: "/images/school/gallery/school-gallery-01-1200x900.jpg",
    alt: "School students and event gathering",
    width: 1200,
    height: 900,
    title: "School Activity",
    category: "school",
  },
  {
    src: "/images/school/gallery/school-gallery-02-1152x864.jpg",
    alt: "School program and student participation",
    width: 1152,
    height: 864,
    title: "Student Participation",
    category: "school",
  },
  {
    src: "/images/school/gallery/school-gallery-03-900x1200.jpg",
    alt: "School gallery portrait moment",
    width: 900,
    height: 1200,
    title: "Campus Moment",
    category: "events",
  },
  {
    src: "/images/school/gallery/school-gallery-04-705x1200.jpg",
    alt: "School welcome gallery image",
    width: 705,
    height: 1200,
    title: "School Welcome",
    category: "school",
  },
  {
    src: mediaAssets.kidsDance.src,
    alt: mediaAssets.kidsDance.alt,
    width: mediaAssets.kidsDance.width,
    height: mediaAssets.kidsDance.height,
    title: "Cultural Activity",
    category: "events",
  },
  {
    src: mediaAssets.schoolAward.src,
    alt: mediaAssets.schoolAward.alt,
    width: mediaAssets.schoolAward.width,
    height: mediaAssets.schoolAward.height,
    title: "Award Ceremony",
    category: "recognition",
  },
];

const trustGalleryNames = [
  ["trust-gallery-01.jpg", 735, 960],
  ["trust-gallery-02.jpg", 675, 1200],
  ["trust-gallery-04.jpg", 623, 735],
  ["trust-gallery-05.jpg", 900, 1200],
  ["trust-gallery-06.jpg", 960, 960],
  ["trust-gallery-07.jpg", 1156, 520],
  ["trust-gallery-08.jpg", 1200, 903],
  ["trust-gallery-10.jpg", 1080, 930],
  ["trust-gallery-11.jpg", 900, 1200],
  ["trust-gallery-13.jpg", 900, 1200],
  ["trust-gallery-14.jpg", 1156, 520],
  ["trust-gallery-15.jpg", 1200, 900],
] as const;

export const trustGallery: ImageAsset[] = trustGalleryNames.map(([file, width, height], index) => ({
  src: `/images/trust/gallery/${file}`,
  alt: `Divya Bharat Seva Trust community activity ${index + 1}`,
  width,
  height,
  title: `Trust Activity ${index + 1}`,
  category: index % 2 === 0 ? "trust" : "activities",
}));

export const distanceGallery: ImageAsset[] = [
  {
    src: "/images/distance-learning/gallery/distance-gallery-01-900x1200.jpg",
    alt: "Distance learning guidance and recognition moment",
    width: 900,
    height: 1200,
    title: "Distance Learning Moment",
    category: "distance",
  },
  {
    src: "/images/distance-learning/gallery/distance-gallery-award-720x486.jpg",
    alt: mediaAssets.distanceAward.alt,
    width: 720,
    height: 486,
    title: "Award of Appreciation",
    category: "recognition",
  },
];
