import type { AppVideo, ContactTopic, FaqItem, Module, NavItem } from "@/types/content";

export const site = {
  name: "MRI Plan",
  url: "https://www.mriplanapp.com",
  email: "contact@mriplanapp.com",
  description:
    "An interactive MRI slice-planning simulator built to help students and new technologists practice with confidence before scanning real patients.",
  shortDescription: "Interactive MRI slice-planning simulator for MRI students and technologists.",
  copyrightYear: 2026,
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Features",
    href: "/features",
    description: "Slice planning, anatomy references, instant feedback, and education-first modules.",
  },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const modules: Module[] = [
  {
    slug: "brain-planning",
    title: "Neuro MRI",
    eyebrow: "Core module",
    status: "In development",
    summary: "",
    description:
      " ",
    focus: ["Axial, sagittal, and coronal planning views", "Angle and center-position judgment", "Coverage and field-of-view decisions"],
    includes: ["Interactive prescription controls", "Anatomy-based reference views", "Immediate feedback on planning choices"],
  },
  {
    slug: "spine-planning",
    title: "Chest/Abd/Pelvis MRI",
    eyebrow: "Core module",
    status: "In development",
    summary: " ",
    description:
      " ",
    focus: ["Plane alignment", "Coverage consistency", "Low-pressure repetition"],
    includes: ["Guided planning scenarios", "Slice positioning practice", "Clear adjustment feedback"],
  },
  {
    slug: "msk-planning",
    title: "MSK Planning",
    eyebrow: "Core module",
    status: "In development",
    summary: " ",
    description:
      " ",
    focus: ["Musculoskeletal positioning", "Field-of-view decisions", "Repeatable learning sessions"],
    includes: ["Education-first anatomy references", "Touch-friendly slice controls", "Feedback for planning refinement"],
  },
];

export const features = [
  {
    title: "Interactive slice planning",
    text: "Review clear planning guidance in Teaching Notes before you begin, then apply what you’ve learned by positioning and angling slices across axial, sagittal, and coronal views.",
  },
  {
    title: "Realistic anatomy references",
    text: "Practice with anatomy-based views created for education rather than real patient imaging.",
  },
  {
    title: "Instant feedback",
    text: "Interactive planning hints and notes. Review angle, coverage, center position, and field-of-view guidance immediately after planning.",
  },
  {
    title: "Built for learning",
    text: "Designed for MRI students, new technologists, and training programs as a supplement to formal instruction.",
  },
  {
    title: "Unlimited repetition",
    text: "Repeat planning decisions without scan-room pressure, patient time, or the stress of getting it perfect on the first try.",
  },
  {
    title: "Privacy-first by design",
    text: "MRI Plan is not designed or intended to collect patient information or Protected Health Information. Practice never requires patient data.",
  },
];

export const processSteps = [
  {
    title: "Choose an exam",
    text: "Open: How to Use a Planner(?) and follow the step-by-step planning instructions provided throughout the exam/protocol.",
  },
  {
    title: "Use Teaching Notes",
    text: "Learn correct slice positioning, angulation, coverage, and field-of-view sizing with Teaching Notes.",
  },
  {
    title: "Plan the slices",
    text: "Set position, angle, center, and coverage using touch-friendly planning controls.",
  },
  {
    title: "Repeat with confidence",
    text: "Repeat the scenario until you can confidently plan slices in all planes.",
  },
];

export const trustMetrics = [
  { value: "17", label: "Core planning modules in development" },
  { value: "3", label: "Imaging planes: axial, sagittal, and coronal" },
  { value: "2", label: "Platforms available: iOS/iPadOS and Android" },
  { value: "7", label: "Languages supported" },
];

// uploadDate and duration are taken from each video's YouTube watch page metadata.
export const appVideos: AppVideo[] = [
  {
    id: "3JsMxezxqoc",
    title: "About MRI Plan",
    description: "A quick introduction to MRI Plan and its interactive learning experience.",
    uploadDate: "2026-10-01T00:08:32-07:00",
    duration: "PT2M39S",
  },
  {
    id: "UQW3hSjgOkU",
    title: "MRI Plan User Guide",
    description: "Learn how to navigate the app and get started with MRI planning practice.",
    uploadDate: "2026-09-28T00:00:21-07:00",
    duration: "PT2M25S",
  },
  {
    id: "0My0UGBr2eI",
    title: "MRI Plan in Practice",
    description: "See more of MRI Plan in this short app demonstration.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Who is MRI Plan for?",
    answer:
      "MRI Plan is designed for MRI students, new technologists, and training programs who want to practice slice-planning fundamentals outside the scan room.",
  },
  {
    question: "Does MRI Plan replace clinical training?",
    answer:
      "No. MRI Plan is an educational supplement. It does not replace formal coursework, clinical supervision, institutional protocols, manufacturer guidelines, or professional clinical judgment.",
  },
  {
    question: "Is any real patient data used in the app?",
    answer:
      "No. MRI Plan is an educational simulator and is not designed or intended to collect patient information or Protected Health Information. Please do not enter patient information in the app, in support reports, or in messages to us. The simulator is intended for education, not clinical use.",
  },
  {
    question: "What planning modules are included?",
    answer:
      "MRI Plan includes brain planning, spine planning, and MSK planning. Additional modules may be added based on feedback from students and instructors.",
  },
  {
    question: "When will MRI Plan be available?",
    answer:
      "MRI Plan is available now on the Apple App Store for iPhone and iPad, and on Google Play for Android.",
  },
  {
    question: "Which platforms will MRI Plan support?",
    answer:
      "MRI Plan is available for iPhone and iPad on the App Store and for Android on Google Play.",
  },
  {
    question: "Is MRI Plan free?",
    answer:
      "MRI Plan is free to download, and the Brain Routine protocol is available for free after you create an account. Full access requires an MRI Plan Pro subscription, available as monthly and annual plans through the App Store or Google Play. Current prices are shown in the app and may vary by country and platform.",
  },
  {
    question: "Who built MRI Plan?",
    answer:
      "MRI Plan is created by a practicing MRI technologist to give students and new technologists a realistic way to practice planning decisions before working with real patients.",
  },
  {
    question: "How do I get support or report a problem?",
    answer: "Reach out any time at contact@mriplanapp.com or through the contact page.",
  },
  {
    question: "How do I delete my MRI Plan account?",
    answer:
      "You can delete your MRI Plan account from the app by going to Profile → Account Settings → Delete Account and following the confirmation steps. This deletes your account and profile, saved learning progress, app preferences, registered devices, and support screenshots stored with your account. Some limited information may remain, such as subscription records kept by Apple or Google, support reports with your account details removed, support emails, records that protect your subscription ownership, and copies in service providers' backups and logs until they expire. Deleting your account does not automatically cancel an active Apple App Store or Google Play subscription. For details, or if you cannot access the app, visit our Account Deletion page or email contact@mriplanapp.com from the email address associated with your account.",
    links: [
      { label: "Account Deletion page", href: "/delete-account" },
      { label: "contact@mriplanapp.com", href: "mailto:contact@mriplanapp.com" },
    ],
  },
];

export const contactTopics: ContactTopic[] = [
  { value: "general-question", label: "General question" },
  { value: "feedback", label: "Feedback or suggestion" },
  { value: "press", label: "Press or partnership" },
  { value: "support", label: "Support or bug report" },
  { value: "international-student-discount-inquiry", label: "International Student Discount Inquiry" },
];
