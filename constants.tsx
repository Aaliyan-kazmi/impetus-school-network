import React from "react"

export const BRAND_COLORS = {
  primary: "#002147",
  secondary: "#FFFFFF",
  accent: "#F3F4F6",
  gold: "#D4AF37",
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#/about" },
  { label: "Programs", href: "#/programs" },
  { label: "Faculty", href: "#/faculty" },
  { label: "Admissions", href: "#/admissions" },
  { label: "Contact", href: "#/contact" },
]

export const PROGRAMS = [
  {
    id: "primary",
    title: "Primary Foundation",
    level: "Pre-Primary / Primary",
    description:
      "A holistic inquiry-based curriculum focusing on early cognitive development and character building.",
    icon: "🎓",
  },
  {
    id: "o-levels",
    title: "Cambridge O-Levels",
    level: "Secondary",
    description:
      "Rigorous academic preparation with a wide variety of subject choices aligned with international standards.",
    icon: "📘",
  },
  {
    id: "a-levels",
    title: "Cambridge A-Levels",
    level: "Higher Secondary",
    description:
      "Specialized deep-dives into subjects designed for competitive university entrance globally.",
    icon: "🔬",
  },
  {
    id: "oxbridge",
    title: "University Admissions",
    level: "Mentorship",
    description:
      "Direct mentorship for Ivy League and Oxbridge applications, including interview prep and portfolio building.",
    icon: "🏛️",
  },
]

export const FACULTY = [
  {
    id: "1",
    name: "Dr. Sarah Ahmed",
    role: "Principal & Academic Lead",
    qualification: "Ph.D. in Educational Leadership (Oxford)",
    experience: "15+ Years in International Curricula",
    image: "https://picsum.photos/seed/sarah/400/400",
  },
  {
    id: "2",
    name: "Mr. James Wilson",
    role: "Senior Math Mentor",
    qualification: "M.Sc. Mathematics (Cambridge)",
    experience: "10+ Years Oxbridge Admissions Specialist",
    image: "https://picsum.photos/seed/james/400/400",
  },
  {
    id: "3",
    name: "Ms. Fatima Khan",
    role: "Head of Sciences",
    qualification: "M.Phil. Physics",
    experience: "12 Years Experience in O/A Level Physics",
    image: "https://picsum.photos/seed/fatima/400/400",
  },
]
