import type { PortfolioProject } from "@/components/site/project-card"

export const SUFFICE_REPO = "https://github.com/thisistayyab/Suffice"
export const SUFFICE_PRIVACY_POLICY_URL =
  "https://taylancetech.com/suffice/privacy"

export const sufficeSeoKeywords = [
  "Suffice",
  "Suffice expense tracker",
  "offline expense tracker",
  "React Native expense tracker",
  "Expo SDK 58 app",
  "SQLite mobile app",
  "local-first mobile app",
  "private personal finance app",
  "biometric expense tracker",
  "Tayyab Suffice",
  "Taylance Tech Suffice",
] as const

export type SufficeScreenshot = {
  src: string
  label: string
  caption: string
  alt: string
  width: number
  height: number
}

export const sufficeScreenshots: readonly SufficeScreenshot[] = [
  {
    src: "/images/projects/suffice/01-safe-to-spend.webp",
    label: "Safe to spend",
    caption: "Daily allowance calculated from remaining budget and upcoming bills",
    alt: "Suffice Overview screen showing the daily Safe to Spend number, remaining days, and category breakdown",
    width: 540,
    height: 960,
  },
  {
    src: "/images/projects/suffice/02-quick-entry.webp",
    label: "Fast entry",
    caption: "Amount-first sheet with optional fees, categories, and quick place tags",
    alt: "Suffice Add Expense sheet showing amount-first input, optional fee field, and category chips",
    width: 540,
    height: 960,
  },
  {
    src: "/images/projects/suffice/03-calm-budgets.webp",
    label: "Calm budgets",
    caption: "One monthly cap alongside color-coded category limits and utilization rings",
    alt: "Suffice Budgets screen showing an overall monthly cap and category progress bars",
    width: 540,
    height: 960,
  },
  {
    src: "/images/projects/suffice/04-clear-insights.webp",
    label: "Clear insights",
    caption: "Six-month spending vs. income trends, fee totals, and on-device CSV export",
    alt: "Suffice Insights screen displaying category spending breakdown, fee totals, and 6-month trend chart",
    width: 540,
    height: 960,
  },
  {
    src: "/images/projects/suffice/05-reports-privacy.webp",
    label: "Private reports",
    caption: "On-device monthly PDF statements, biometric app lock, and JSON backup",
    alt: "Suffice Reports and Privacy screen featuring on-device PDF statement export, Biometric App Lock, and local SQLite backup",
    width: 540,
    height: 960,
  },
] as const

export const sufficeProject: PortfolioProject = {
  id: 9,
  slug: "suffice",
  name: "Suffice",
  roleLabel: "Mobile app · Play Store testing",
  image: "/images/projects/suffice.webp",
  imageAlt:
    "Suffice offline-first expense tracker mobile app banner showing safe-to-spend daily balance, built by Tayyab with React Native and Expo",
  imageTitle: "Suffice: Offline-First Expense Tracker",
  link: "",
  hideCardLiveLink: true,
  githubUrl: SUFFICE_REPO,
  detailPath: "/projects/suffice",
  alternateName: ["Suffice Expense Tracker", "Suffice Mobile App"],
  applicationCategory: "FinanceApplication",
  operatingSystem: "Android, iOS, Web",
  publisher: {
    name: "Taylance Tech",
    url: "https://taylancetech.com",
  },
  seoKeywords: sufficeSeoKeywords,
  description:
    "Suffice (v1.0.1, com.taylancetech.suffice) is a private, offline-first expense tracker for Android, iOS, and web currently in Google Play internal/closed testing. Built with Expo SDK 58, React Native 0.88, React 19, TypeScript 6, and local expo-sqlite with zero accounts, zero bank connections, zero ads or analytics SDKs, biometric app lock, and on-device PDF, CSV, and JSON export.",
  tags: [
    { label: "React Native", variant: "tech" },
    { label: "Expo SDK 58", variant: "tech" },
    { label: "SQLite", variant: "tech" },
    { label: "TypeScript", variant: "tech" },
    { label: "Offline-first", variant: "feature" },
    { label: "Play Store Testing", variant: "feature" },
  ],
  ctaLabel: "Case Study",
}

export const sufficePageTitle =
  "Suffice: Offline Expense Tracker App (React Native) | Tayyab"

export const sufficePageDescription =
  "Case study of Suffice: an offline-first React Native & Expo expense tracker using local SQLite, integer money math, and biometric app lock."
