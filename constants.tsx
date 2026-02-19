import React from "react"
import Primary_Foundation from "./assets/Primary-Foundation.jpg"

import Secondary_Foundation from "./assets/Secondary_Foundation.jpg"
import Upper_Secondary from "./assets/Upper_Secondary.jpg"
import teacher002 from "./assets/teacher002.jpg"
import teacher003 from "./assets/teacher003.jpg"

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
    level: "Prep – Class 5",
    description:
      "A holistic, inquiry-based curriculum focusing on early cognitive development, creativity, and character building. Students learn by exploring, asking questions, and engaging in hands-on activities.",
    image: Primary_Foundation,
  },
  {
    id: "o-levels",
    title: "Secondary Foundation",
    level: "Class 6 – 8",
    description:
      "Structured learning for core subjects with focus on conceptual understanding, critical thinking, and problem-solving skills. Encouraging curiosity and independent learning at every step.",
    image: Secondary_Foundation,
  },
  {
    id: "a-levels",
    title: "Upper Secondary",
    level: "Class 9 – 10",
    description:
      "Advanced preparation in core subjects to build strong foundations for higher studies. Emphasis on projects, analytical thinking, and practical application of knowledge.",
    image: Upper_Secondary,
  },
  {
    id: "mentorship",
    title: "Student Support & Guidance",
    level: "Mentorship",
    description:
      "Personalized guidance for academic growth, goal setting, and skill development. Teachers and mentors track progress and provide support to help every child succeed.",
    image: Secondary_Foundation,
  },
]

export const FACULTY = [
  {
    id: "1",
    name: "Sarah Ahmed",
    role: "Principal & Academic Lead",
    qualification: "Educational Leadership (Oxford)",
    experience: "15+ Years in International Curricula",
    image: teacher002,
  },
  {
    id: "2",
    name: "Mr. James Wilson",
    role: "Senior Math Mentor",
    qualification: "M.Sc. Mathematics (Cambridge)",
    experience: "10+ Years Oxbridge Admissions Specialist",
    image: teacher003,
  },
  {
    id: "3",
    name: "Sarah Ahmed",
    role: "Principal & Academic Lead",
    qualification: "Educational Leadership (Oxford)",
    experience: "15+ Years in International Curricula",
    image: teacher002,
  },
]
