import { BookOpen, BriefcaseBusiness, Building2, CalendarDays, Compass, GraduationCap, Hand, Hash, Heart, HeartPulse, Home, Layers, Moon, Sparkles, Users } from "lucide-react";

export const services = [
  ["01", "Kundli & Birth Chart", "A considered reading of your birth chart to explore personality, strengths, life themes and upcoming cycles.", Sparkles],
  ["02", "Vastu for Home", "Make your home feel more supportive with guidance on layout, energy flow, entrances, rooms and remedies.", Home],
  ["03", "Vastu for Business", "Create a more harmonious workplace with practical advice for the direction, placement and rhythm of your space.", BriefcaseBusiness],
  ["04", "Career & Business", "Navigate job changes, entrepreneurship, partnerships and important decisions with a clearer sense of timing.", Compass],
  ["05", "Marriage & Relationships", "Understand compatibility, communication patterns and the right questions to ask before taking a step forward.", Heart],
  ["06", "Muhurat & Auspicious Timing", "Choose supportive dates for ceremonies, launches, registrations, travel and other meaningful beginnings.", CalendarDays],
  ["07", "Gemstones & Remedies", "Receive thoughtful, personalised suggestions for traditional remedies that fit your situation and beliefs.", Moon],
  ["08", "Family Guidance", "Bring perspective to family questions, life transitions and the patterns that connect generations.", Users],
  ["09", "Numerology & Name Analysis", "Explore the meaning of numbers connected to your name, birth date, brand or important life decisions.", Hash],
  ["10", "Tarot & Intuitive Guidance", "Use a focused tarot session to reflect on a question, reveal possibilities and identify your next step.", Layers],
  ["11", "Palmistry Reading", "Read the lines and features of the hand for perspective on character, strengths and changing life patterns.", Hand],
  ["12", "Health & Wellness Astrology", "Understand supportive routines and life rhythms through an astrology-led wellness conversation.", HeartPulse],
  ["13", "Education & Exam Timing", "Help students and families think through study direction, focus and important academic milestones.", GraduationCap],
  ["14", "Property & New Ventures", "Choose thoughtful timing for property, relocation, registration and the beginning of a new venture.", Building2],
  ["15", "Spiritual Study & Guidance", "Create a personal practice with grounded guidance around reflection, prayer, meditation and inner clarity.", BookOpen],
] as const;

import type { LucideIcon } from "lucide-react";

export type FeaturedTheme = "red" | "amber" | "indigo" | "green";

export const featured: readonly {
  number: string;
  tag: string;
  badge: string;
  title: string;
  accent: string;
  theme: FeaturedTheme;
  icon: LucideIcon;
  details: readonly [string, string][];
  cta: string;
}[] = [
  { number: "01", tag: "Vastu for Home", badge: "Space harmony", title: "Vastu for Home", accent: "Create good health, wealth & prosperity", theme: "red", icon: Home, details: [["Focus areas", "Entrance, kitchen, bedroom, bathroom"], ["Key benefits", "Family peace, health & wealth retention"], ["Methodology", "Five elements mapping & directional analysis"], ["Deliverables", "Layout guidance & a clear remedy list"]], cta: "Schedule home consultation" },
  { number: "02", tag: "Vastu for Business", badge: "Business growth", title: "Vastu for Office", accent: "Boost sales & profit", theme: "amber", icon: BriefcaseBusiness, details: [["Focus areas", "Owner cabin, staff seating, finance desk"], ["Key benefits", "Focused decisions, team synergy"], ["Methodology", "Owner's chart sync & zonal alignment"], ["Deliverables", "Workstation layout & colour guide"]], cta: "Consult for office" },
  { number: "03", tag: "Kundli & Birth Chart", badge: "Vedic insight", title: "Advanced Kundli", accent: "Timings & remedies for life", theme: "indigo", icon: Moon, details: [["Focus areas", "Career timing, relationships, wellbeing"], ["Key benefits", "Clarity on next steps and dashas"], ["Methodology", "Natal chart and transit computation"], ["Deliverables", "Chart summary, mantra & gemstone guidance"]], cta: "Schedule Vedic reading" },
  { number: "04", tag: "Numerology", badge: "Destiny alignment", title: "Numerology", accent: "Name & phone number analysis", theme: "green", icon: Hash, details: [["Focus areas", "Name spelling, mobile number, signature"], ["Key benefits", "Attract ideal partnerships, clear hurdles"], ["Methodology", "Loshu grid & Chaldean vibration study"], ["Deliverables", "Chart reading & corrected spelling"]], cta: "Get numerology chart" },
];
