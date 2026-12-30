import { imageSeoUrl } from "@/lib/image"
import { personId } from "@/lib/json-ld-ids"
import {
  PROFILE_AVATAR,
  PROFILE_AVATAR_DIMENSIONS,
  profileEmail,
  profileSameAs,
} from "@/lib/site"

export const DEFAULT_PERSON_DESCRIPTION =
  "Tayyab Aslam (Tayyab) is a Full Stack & Mobile App Developer and Founder of Taylance Tech, specializing in production React, Next.js, React Native, Expo, TypeScript, Node.js, FastAPI, PostgreSQL, SQLite, and Supabase applications for global startups and businesses."

/** Canonical Person entity emitted on / and /about with consistent @id and jobTitle. */
export function buildPersonJsonLd(siteUrl: string, description: string = DEFAULT_PERSON_DESCRIPTION) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(siteUrl),
    name: "Tayyab Aslam",
    alternateName: ["Tayyab", "thisistayyab", "Tayyab Full Stack Developer"],
    jobTitle: "Full Stack & Mobile App Developer",
    worksFor: {
      "@type": "Organization",
      name: "Taylance Tech",
      url: "https://taylancetech.com",
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack & Mobile App Developer",
      occupationalCategory: "15-1252.00",
      skills:
        "React, Next.js, React Native, Expo, TypeScript, Node.js, FastAPI, PostgreSQL, SQLite, Supabase, SaaS Architecture, AI Integration",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Riphah International University",
    },
    description,
    url: `${siteUrl}/`,
    mainEntityOfPage: `${siteUrl}/about`,
    image: {
      "@type": "ImageObject",
      url: imageSeoUrl(PROFILE_AVATAR, siteUrl),
      width: PROFILE_AVATAR_DIMENSIONS.width,
      height: PROFILE_AVATAR_DIMENSIONS.height,
      caption: "Tayyab Aslam | Full Stack & Mobile App Developer",
    },
    email: profileEmail,
    sameAs: [...profileSameAs],
    knowsAbout: [
      "Full Stack Web Development",
      "Mobile App Development",
      "React Native",
      "Expo",
      "Offline-First SQLite Architecture",
      "SaaS Architecture",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "REST API Design",
      "AI Application Development",
      "WebRTC & Real-Time Communication",
      "Socket.IO",
      "Web Accessibility (WCAG 2.2)",
      "Playwright Browser Automation",
      "Retail POS & Billing Systems",
      "CRM & Enterprise Dashboards",
      "Tillqorin POS",
      "AuditBloc",
      "Suffice",
      "KhabarDo",
      "Taylance CRM",
      "Relay",
    ],
  }
}
