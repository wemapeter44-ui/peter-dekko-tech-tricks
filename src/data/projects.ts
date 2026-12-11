import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "smart-mwalimu",
    name: "Smart Mwalimu",
    summary:
      "A CBE-ready teacher portal for Kenyan secondary schools, bringing timetable, register, marks, reports and AI assistance into one dashboard.",
    problem:
      "Kenyan secondary schools moving to the Competency-Based Curriculum (CBC) often rely on paper registers, handwritten mark sheets and WhatsApp for coordination. This takes teachers hours every week.",
    solution:
      "A mobile-friendly web app that brings the teacher's daily workflow together: a personal timetable, an attendance register, CBC marks entry (EE, ME, AE, BE), printable competency-based report cards, staff announcements, and a Gemini-powered teaching assistant.",
    features: [
      "Personal timetable with current class status",
      "Student roster with per-student profiles",
      "Class register with printable A4 output",
      "CBC marks entry with suggested teacher comments",
      "Competency-based report cards (print-ready A4)",
      "Staff announcements and resource library",
      "Notifications for staff updates",
      "AI teaching assistant (Gemini) for lesson plans, exam questions and class insights",
    ],
    tech: [
      "React (Vite)",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Gemini",
      "Vercel",
    ],
    cover: "/projects/smart-mwalimu/cover.jpeg",
    screenshots: [
      "/products/smartmwalimu/screenshot-1.jpeg",
      "/products/smartmwalimu/screenshot-2.jpeg",
      "/products/smartmwalimu/screenshot-3.jpeg",
    ],
    liveUrl: "https://smart-mwalimu-two.vercel.app",
    repoUrl: "",
    featured: true,
  },
];