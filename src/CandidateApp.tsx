import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import jobPhoto from "./assets/discover/job-photo-1.png";
import iconPlay from "./assets/discover/play.svg";
import iconUndo from "./assets/discover/undo.svg";
import iconPass from "./assets/discover/pass.svg";
import iconThisIsMe from "./assets/discover/this-is-me.svg";
import iconApplyCheck from "./assets/discover/apply-check.svg";
import iconInfo from "./assets/discover/info.svg";
import iconBell from "./assets/discover/bell.svg";
import iconLogoM from "./assets/brand/logo.svg";
import iconFilter from "./assets/discover/filter.svg";
import iconSortChevron from "./assets/discover/sort-chevron.svg";
import iconPin from "./assets/discover/pin.svg";
import iconClock from "./assets/discover/clock.svg";
import iconMatchStar from "./assets/discover/match-star.svg";
import logoAddress from "./assets/messages/logo-address.png";
import logoMarriott from "./assets/messages/logo-marriott.png";
import logoHilton from "./assets/messages/logo-hilton.png";
import logoFourSeasons from "./assets/messages/logo-fourseasons.png";
import logoRitzCarlton from "./assets/messages/logo-ritzcarlton.png";
import saraAvatar from "./assets/profile/sara-avatar.png";
import iconCameraEdit from "./assets/profile/camera-edit.svg";

/* ------------------------------------------------------------------ *
 * MATCHD — candidate app (job discovery + applications + profile)
 * ------------------------------------------------------------------ */

const ACCENT = "#c8ff46";
const PURPLE = "#a875ff";

function dragScroll(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const startX = e.pageX;
  const startScroll = el.scrollLeft;
  function onMove(ev: MouseEvent) {
    el.scrollLeft = startScroll - (ev.pageX - startX);
  }
  function onUp() {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
  }
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}

/* ------------------------------ chrome ------------------------------ */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-1 select-none">
      <span className="text-[15px] font-bold text-[#f8f8f8]">9:41</span>
      <div className="flex items-center gap-[6px] text-[#f8f8f8]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M1 4.2a11 11 0 0 1 15 0M3.6 6.9a7 7 0 0 1 9.8 0M6.2 9.5a3 3 0 0 1 4.6 0" />
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="18" height="8" rx="1.5" fill="currentColor" />
          <path d="M24 4v4a2 2 0 0 0 0-4z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="flex justify-center py-2">
      <div className="h-[5px] w-[134px] rounded-full bg-[#f8f8f8]/90" />
    </div>
  );
}

/* ------------------------------ icons ------------------------------- */

type IP = { className?: string; stroke?: string; strokeWidth?: number; fill?: string };
const Svg = ({ children, className = "size-[22px]", stroke = "#f8f8f8", strokeWidth = 1.7, fill = "none" }: IP & { children: React.ReactNode }) => (
  <svg className={className} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const IcUndo = (p: IP) => (<Svg {...p}><path d="M4 8h9a6 6 0 0 1 0 12H7" /><path d="M4 8l4-4M4 8l4 4" /></Svg>);
const IcCross = (p: IP) => (<Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>);
const IcStar = (p: IP) => (<Svg {...p}><path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 17l-5.3 2.6 1.1-6L3.4 9.4l6-.8z" /></Svg>);
const IcArchive = (p: IP) => (<Svg {...p}><path d="M12 4v11M8 11l4 4 4-4" /><path d="M5 20h14" /></Svg>);
const IcInfo = (p: IP) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.5" /></Svg>);
const IcPlay = (p: IP) => (<Svg {...p} fill={p.fill ?? "#fff"} stroke="none"><path d="M8 5v14l11-7z" /></Svg>);
const IcSliders = (p: IP) => (<Svg {...p}><path d="M4 7h11M18 7h2M4 17h2M9 17h11" /><circle cx="16" cy="7" r="2" /><circle cx="7" cy="17" r="2" /></Svg>);
const IcChat = (p: IP) => (<Svg {...p}><path d="M4 5h16v11H8l-4 4z" /></Svg>);
const IcBell = (p: IP) => (<Svg {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0" /></Svg>);
const IcLock = (p: IP) => (<Svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>);
const IcCheck = (p: IP) => (<Svg {...p} strokeWidth={p.strokeWidth ?? 2.4}><path d="M4 12.5l5 5L20 6" /></Svg>);
const IcDoc = (p: IP) => (<Svg {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></Svg>);
const IcGrid = ({ className = "size-[22px]", stroke = "#f8f8f8", strokeWidth = 1.25 }: IP) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="2.5" width="5.83" height="5.83" rx="1.08" />
    <rect x="11.67" y="2.5" width="5.83" height="5.83" rx="1.08" />
    <rect x="2.5" y="11.67" width="5.83" height="5.83" rx="1.08" />
    <rect x="11.67" y="11.67" width="5.83" height="5.83" rx="1.08" />
  </svg>
);
const IcChart = ({ className = "size-[22px]", stroke = "#f8f8f8" }: IP) => (
  <svg className={className} viewBox="0 0 20 20" fill={stroke}>
    <path d="M11.3677 2C13.4007 2.19863 15.1315 3.01086 16.5601 4.43667C17.9889 5.86233 18.8022 7.59516 19 9.63516H12.9134C12.7789 9.26847 12.579 8.94901 12.3139 8.67677C12.0488 8.40468 11.7334 8.20448 11.3677 8.07615V2ZM12.7134 3.68831V7.2655C12.9124 7.40612 13.0981 7.5615 13.2707 7.73165C13.4432 7.90165 13.5968 8.08642 13.7313 8.28595H17.3161C16.9803 7.1847 16.4039 6.22436 15.5868 5.40495C14.7695 4.58568 13.8117 4.01347 12.7134 3.68831ZM9.67714 2V8.07188C9.1619 8.25732 8.74842 8.57371 8.43668 9.02104C8.12493 9.46838 7.96906 9.96189 7.96906 10.5016C7.96906 11.0414 8.12635 11.527 8.44094 11.9583C8.75552 12.3894 9.16759 12.6977 9.67714 12.8831V19C7.48956 18.7808 5.66315 17.8615 4.19789 16.242C2.73263 14.6224 2 12.708 2 10.4989C2 8.28993 2.73263 6.37308 4.19789 4.74833C5.66315 3.12374 7.48956 2.20763 9.67714 2ZM8.33149 3.68831C6.8444 4.1322 5.64162 4.98437 4.72314 6.24483C3.80481 7.50529 3.34565 8.92368 3.34565 10.5C3.34565 12.0763 3.80481 13.4947 4.72314 14.7552C5.64162 16.0156 6.8444 16.877 8.33149 17.3394V13.7001C7.80938 13.3172 7.39417 12.8493 7.08587 12.2962C6.77772 11.7434 6.62364 11.1432 6.62364 10.4957C6.62364 9.84826 6.7763 9.24659 7.08161 8.69071C7.38692 8.13484 7.80355 7.66547 8.33149 7.28259V3.68831ZM12.9134 11.3475H19C18.801 13.3853 17.9873 15.1203 16.559 16.5525C15.1305 17.9846 13.4001 18.8005 11.3677 19V12.8818C11.7375 12.7533 12.0539 12.5572 12.3171 12.2933C12.5801 12.0295 12.7789 11.7142 12.9134 11.3475ZM13.7313 12.6967C13.5944 12.8904 13.4402 13.0723 13.2689 13.2425C13.0975 13.4126 12.9124 13.5652 12.7134 13.7001V17.3117C13.8175 16.9808 14.7768 16.4057 15.591 15.5863C16.4053 14.767 16.9803 13.8038 17.3161 12.6967H13.7313Z" />
  </svg>
);
const IcList = ({ className = "size-[22px]", stroke = "#f8f8f8", strokeWidth = 1.25 }: IP) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="3.33" width="3.33" height="13.33" rx="0.83" />
    <path d="M8.33 5.42H17.5M8.33 10H17.5M8.33 14.58H17.5" />
  </svg>
);
const IcCircle = (p: IP) => (<Svg {...p}><circle cx="12" cy="12" r="8" /></Svg>);
const IcPerson = (p: IP) => (<Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" /></Svg>);
const IcChevL = (p: IP) => (<Svg {...p}><path d="M15 5l-7 7 7 7" /></Svg>);
const IcChevR = (p: IP) => (<Svg {...p}><path d="M9 5l7 7-7 7" /></Svg>);
const IcChevD = (p: IP) => (<Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>);
const IcSearch = (p: IP) => (<Svg {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></Svg>);
const IcFlag = (p: IP) => (<Svg {...p}><path d="M6 21V4h11l-2 4 2 4H6" /></Svg>);
const IcBlockCircle = (p: IP) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M6 6l12 12" /></Svg>);
const IcSend = (p: IP) => (<Svg {...p} fill={p.fill ?? "none"}><path d="M4 12l16-8-6 16-3-6-7-2z" /></Svg>);
const IcSparkle = (p: IP) => (<Svg {...p} fill={p.fill ?? p.stroke} stroke="none"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></Svg>);
const IcCalendar = (p: IP) => (<Svg {...p}><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 9h16M8 3v4M16 3v4" /></Svg>);
const IcVideo = (p: IP) => (<Svg {...p}><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3z" /></Svg>);
const IcPlus = (p: IP) => (<Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M12 5v14M5 12h14" /></Svg>);
const IcEdit = (p: IP) => (<Svg {...p}><path d="M4 20h4l10-10-4-4L4 16z" /><path d="M14 6l4 4" /></Svg>);
const IcTrash = (p: IP) => (<Svg {...p}><path d="M5 7h14M10 7V5h4v2M6 7l1 13h10l1-13" /></Svg>);
const IcUpload = (p: IP) => (<Svg {...p}><path d="M12 16V4M7 9l5-5 5 5M4 20h16" /></Svg>);
const IcBuilding = (p: IP) => (<Svg {...p}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M9 21v-4h6v4M8 7.5h1M8 11.5h1M8 15.5h1M15 7.5h1M15 11.5h1" /></Svg>);
const IcX = (p: IP) => (<Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M6 6l12 12M18 6L6 18" /></Svg>);

/* ------------------------------- data -------------------------------- */

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  level: string;
  employment: string;
  openings: number;
  postedAgo: string;
  matchPct: string;
  salary: string;
  department: string;
  workplace: string;
  shift: string;
  experience: string;
  fn: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  roleQuestion: string;
  recommendedClip: string;
};

const JOBS: Job[] = [
  {
    id: "fds-adh",
    title: "Front Desk Supervisor",
    company: "Address Downtown Hotel",
    location: "Jeddah, SA",
    industry: "Hospitality",
    level: "Entry level",
    employment: "Full-time",
    openings: 2,
    postedAgo: "2d ago",
    matchPct: "78%",
    salary: "SAR 6,500–8,000 /mo",
    department: "Front Office",
    workplace: "On-site",
    shift: "Rotating AM/PM",
    experience: "2+ years",
    fn: "Guest Services",
    about:
      "Lead front desk operations across morning and evening shifts, coordinate with housekeeping and guest services, and mentor a team of 4 associates to deliver a five-star arrival and departure experience.",
    responsibilities: [
      "Lead check-in/check-out for morning and evening shifts",
      "Resolve escalated guest complaints on the spot",
      "Coach and schedule a team of 4 front-desk associates",
      "Coordinate with housekeeping on room readiness",
    ],
    requirements: [
      "2+ years in a similar hospitality role",
      "Fluent in Arabic and English",
      "Available for rotating shifts including weekends",
      "Strong guest-facing communication skills",
    ],
    benefits: ["Housing allowance", "Medical insurance", "Annual flight ticket", "Transport"],
    roleQuestion: "Tell us about a time you turned an unhappy guest around.",
    recommendedClip: "Intro",
  },
  {
    id: "gro-mr",
    title: "Guest Relations Officer",
    company: "Marriott Riyadh",
    location: "Riyadh, SA",
    industry: "Hospitality",
    level: "Mid level",
    employment: "Full-time",
    openings: 1,
    postedAgo: "1d ago",
    matchPct: "91%",
    salary: "SAR 7,200–9,000 /mo",
    department: "Guest Relations",
    workplace: "On-site",
    shift: "Fixed daytime",
    experience: "3+ years",
    fn: "Guest Services",
    about:
      "Own the guest relations desk for VIP and loyalty-programme arrivals, resolving service-recovery cases and coordinating personalised touches with housekeeping and F&B.",
    responsibilities: [
      "Greet and personally check in VIP and loyalty-tier guests",
      "Own service-recovery cases end to end",
      "Coordinate personalised amenities with F&B and housekeeping",
      "Track guest preferences in the CRM for repeat stays",
    ],
    requirements: [
      "3+ years in guest relations or front office",
      "Fluent in Arabic and English",
      "Comfortable with CRM / guest-profile systems",
      "Warm, composed communication style",
    ],
    benefits: ["Housing allowance", "Medical insurance", "Annual flight ticket", "Meals on duty"],
    roleQuestion: "Describe how you'd personalise a stay for a returning guest.",
    recommendedClip: "Guest Service Story",
  },
  {
    id: "hks-hj",
    title: "Housekeeping Supervisor",
    company: "Hilton Jeddah",
    location: "Jeddah, SA",
    industry: "Hospitality",
    level: "Mid level",
    employment: "Full-time",
    openings: 3,
    postedAgo: "4d ago",
    matchPct: "84%",
    salary: "SAR 5,800–7,200 /mo",
    department: "Housekeeping",
    workplace: "On-site",
    shift: "Rotating AM/PM",
    experience: "2+ years",
    fn: "Operations",
    about:
      "Supervise a housekeeping team of 12 across guest floors and public areas, manage daily room-readiness targets, and run quality checks ahead of VIP arrivals.",
    responsibilities: [
      "Assign and inspect daily room-cleaning targets",
      "Run quality checks ahead of VIP and loyalty arrivals",
      "Manage linen, amenity and supply inventory",
      "Coach a team of 12 housekeeping associates",
    ],
    requirements: [
      "2+ years supervising a housekeeping or operations team",
      "Comfortable with PMS / room-status systems",
      "Fluent in Arabic and English",
      "Available for rotating shifts",
    ],
    benefits: ["Housing allowance", "Medical insurance", "Transport", "Meals on duty"],
    roleQuestion: "Tell us about a time you caught a quality issue before a guest did.",
    recommendedClip: "Sales Introduction",
  },
  {
    id: "con-fs",
    title: "Concierge",
    company: "Four Seasons",
    location: "Jeddah, SA",
    industry: "Hospitality",
    level: "Entry level",
    employment: "Part-time",
    openings: 1,
    postedAgo: "1w ago",
    matchPct: "72%",
    salary: "SAR 4,500–5,500 /mo",
    department: "Concierge",
    workplace: "On-site",
    shift: "Evenings & weekends",
    experience: "1+ years",
    fn: "Guest Services",
    about:
      "Be the go-to concierge for guest recommendations, reservations and local experiences, working closely with the front desk and F&B teams.",
    responsibilities: [
      "Curate restaurant, tour and transport recommendations for guests",
      "Manage reservations and third-party bookings",
      "Coordinate special requests with front desk and F&B",
      "Keep a live directory of trusted local partners",
    ],
    requirements: [
      "1+ years in a guest-facing hospitality role",
      "Fluent in Arabic and English",
      "Deep local knowledge of Jeddah",
      "Comfortable working evenings and weekends",
    ],
    benefits: ["Transport", "Meals on duty", "Staff discounts", "Flexible scheduling"],
    roleQuestion: "Tell us about a time you found a creative fix for a guest's request.",
    recommendedClip: "Intro",
  },
  {
    id: "fnb-rc",
    title: "F&B Team Lead",
    company: "Ritz-Carlton",
    location: "Riyadh, SA",
    industry: "Hospitality",
    level: "Mid level",
    employment: "Full-time",
    openings: 2,
    postedAgo: "3d ago",
    matchPct: "88%",
    salary: "SAR 6,800–8,500 /mo",
    department: "Food & Beverage",
    workplace: "On-site",
    shift: "Rotating AM/PM",
    experience: "3+ years",
    fn: "Food & Beverage",
    about:
      "Lead a floor team across breakfast and dinner service, own daily briefings, and keep service pace and presentation at Ritz-Carlton standard during peak hours.",
    responsibilities: [
      "Run daily pre-shift briefings for the floor team",
      "Own table-turn and service pace during peak hours",
      "Train new servers on service standards",
      "Handle VIP table requests and special occasions",
    ],
    requirements: [
      "3+ years in F&B service, 1+ in a lead role",
      "Fluent in Arabic and English",
      "Food safety certification",
      "Calm, hands-on leadership style",
    ],
    benefits: ["Housing allowance", "Medical insurance", "Annual flight ticket", "Meals on duty"],
    roleQuestion: "Tell us about a time you kept service smooth during a fully-booked shift.",
    recommendedClip: "Guest Service Story",
  },
  {
    id: "fcs-nk",
    title: "Floor & Counter Staff",
    company: "Nara Kitchen",
    location: "Jeddah, SA",
    industry: "Food Service",
    level: "Entry level",
    employment: "Full-time",
    openings: 15,
    postedAgo: "6d ago",
    matchPct: "85%",
    salary: "SAR 3,800–4,400 /mo",
    department: "Front of House",
    workplace: "On-site",
    shift: "Rotating AM/PM",
    experience: "Open to entry level",
    fn: "Guest Services",
    about:
      "Join Nara Kitchen's front-of-house team taking orders, running the counter and keeping service fast and friendly during peak hours across our Jeddah cafés.",
    responsibilities: [
      "Take orders and run the counter during peak hours",
      "Keep the floor and seating area guest-ready",
      "Upsell seasonal items and loyalty sign-ups",
      "Support opening and closing checklists",
    ],
    requirements: [
      "Comfortable in a fast-paced, high-volume environment",
      "Arabic and basic English",
      "Available for rotating shifts including weekends",
      "Friendly, guest-first attitude",
    ],
    benefits: ["Meals on duty", "Transport", "Staff discounts", "Flexible scheduling"],
    roleQuestion: "Tell us about a time you kept your cool during a rush.",
    recommendedClip: "Intro",
  },
  {
    id: "na-adh",
    title: "Night Auditor",
    company: "Address Downtown Hotel",
    location: "Jeddah, SA",
    industry: "Hospitality",
    level: "Entry level",
    employment: "Full-time",
    openings: 1,
    postedAgo: "5d ago",
    matchPct: "74%",
    salary: "SAR 5,200–6,200 /mo",
    department: "Front Office",
    workplace: "On-site",
    shift: "Overnight",
    experience: "1+ years",
    fn: "Guest Services",
    about:
      "Run the overnight front desk — late check-ins, the daily audit, and a calm, reassuring presence for guests arriving after hours.",
    responsibilities: [
      "Handle late check-ins and early check-outs overnight",
      "Run the nightly financial audit and shift reports",
      "Respond to overnight guest requests and emergencies",
      "Prep the front desk for the morning handover",
    ],
    requirements: [
      "1+ years in a hotel front-office role",
      "Comfortable working overnight shifts",
      "Basic accounting / audit comfort",
      "Fluent in Arabic and English",
    ],
    benefits: ["Housing allowance", "Medical insurance", "Night-shift allowance", "Transport"],
    roleQuestion: "Tell us about a time you handled something alone, without backup.",
    recommendedClip: "Intro",
  },
  {
    id: "bw-rc2",
    title: "Barista · Weekend",
    company: "Ritual Coffee",
    location: "Jeddah, SA",
    industry: "Food Service",
    level: "Entry level",
    employment: "Part-time",
    openings: 2,
    postedAgo: "1w ago",
    matchPct: "69%",
    salary: "SAR 2,800–3,400 /mo",
    department: "Front of House",
    workplace: "On-site",
    shift: "Weekends",
    experience: "Open to entry level",
    fn: "Guest Services",
    about: "Weekend barista shifts pulling espresso and keeping the counter moving during our busiest mornings.",
    responsibilities: [
      "Prepare espresso-based drinks to spec",
      "Keep the counter and machine clean between rushes",
      "Handle cash and card payments",
      "Restock milk, syrups and cups through the shift",
    ],
    requirements: ["Comfortable on an espresso machine", "Available weekend mornings", "Friendly, fast-paced attitude"],
    benefits: ["Staff discounts", "Flexible scheduling"],
    roleQuestion: "Tell us about your favourite drink to make and why.",
    recommendedClip: "Sales Introduction",
  },
];

function jobById(id: string) {
  return JOBS.find((j) => j.id === id)!;
}

type AppStage = "Applied" | "Viewed" | "Interview" | "Offer" | "Hired" | "Rejected";
const STAGES: AppStage[] = ["Applied", "Viewed", "Interview", "Offer", "Hired"];

type Application = { jobId: string; status: AppStage; clip: string; appliedAgo: string };

type VideoClip = { name: string; duration: string; recordedAgo: string };

type Convo = {
  id: string;
  jobId: string;
  unread: boolean;
  interview: "none" | "requested" | "confirmed";
  proposedBy: "employer" | "candidate";
  day: string;
  time: string;
  lastFromMe: boolean;
  preview: string;
  timeAgo: string;
};

const CONVOS: Convo[] = [
  { id: "adh", jobId: "fds-adh", unread: true, interview: "requested", proposedBy: "employer", day: "Thursday", time: "3:00 PM", lastFromMe: false, preview: "Great — Thursday 3pm works well on our side.", timeAgo: "2m" },
  { id: "mr", jobId: "gro-mr", unread: true, interview: "none", proposedBy: "employer", day: "", time: "", lastFromMe: false, preview: "Looking forward to speaking with you Friday.", timeAgo: "1h" },
  { id: "hj", jobId: "hks-hj", unread: false, interview: "none", proposedBy: "employer", day: "", time: "", lastFromMe: false, preview: "Thanks for applying — we'll be in touch soon.", timeAgo: "5h" },
  { id: "fs", jobId: "con-fs", unread: false, interview: "none", proposedBy: "employer", day: "", time: "", lastFromMe: true, preview: "Thank you for considering my application.", timeAgo: "1d" },
  { id: "rc", jobId: "fnb-rc", unread: false, interview: "none", proposedBy: "employer", day: "", time: "", lastFromMe: false, preview: "Your application has moved to review.", timeAgo: "2d" },
];

const COMPANY_LOGO: Record<string, string> = {
  "Address Downtown Hotel": logoAddress,
  "Marriott Riyadh": logoMarriott,
  "Hilton Jeddah": logoHilton,
  "Four Seasons": logoFourSeasons,
  "Ritz-Carlton": logoRitzCarlton,
};

type NotifItem = { title: string; body: string; timeAgo: string; unread: boolean };
const NOTIFS_TODAY: NotifItem[] = [
  { title: "New match", body: "You matched with Address Downtown Hotel for Front Desk Supervisor.", timeAgo: "2m", unread: true },
  { title: "Interview proposed", body: "Marriott Riyadh proposed a new interview time for Guest Relations Officer.", timeAgo: "1h", unread: true },
  { title: "New message", body: "Hilton Jeddah sent you a message about Housekeeping Supervisor.", timeAgo: "3h", unread: false },
];
const NOTIFS_WEEK: NotifItem[] = [
  { title: "Profile tip", body: "Add a skills video to boost your match score — profiles with 3+ videos get 2x more views.", timeAgo: "1d", unread: false },
  { title: "Interview reminder", body: "Your interview with Marriott Riyadh is tomorrow at 11:00 AM.", timeAgo: "2d", unread: false },
  { title: "Application update", body: "Your application for Concierge at Four Seasons has moved to review.", timeAgo: "4d", unread: false },
];

const SUGGESTED_SLOTS: { day: string; time: string; dur: string }[] = [
  { day: "Thursday", time: "4:00 PM", dur: "30 min" },
  { day: "Friday", time: "11:00 AM", dur: "30 min" },
  { day: "Saturday", time: "2:30 PM", dur: "30 min" },
];

/* ---------------------------- shared bits ---------------------------- */

function Sheet({ children, onClose, tall }: { children: React.ReactNode; onClose: () => void; tall?: boolean }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end">
      <motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 38 }}
        className={`relative flex flex-col overflow-hidden rounded-t-[28px] border-t border-white/10 bg-[#0a0a0a] ${tall ? "max-h-[88%]" : ""}`}
      >
        <div className="flex shrink-0 justify-center pb-1 pt-3">
          <div className="h-[5px] w-[42px] rounded-full bg-white/25" />
        </div>
        <div className="overflow-y-auto px-5 pb-8 pt-2" style={{ scrollbarWidth: "none" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function StageTracker({ status }: { status: AppStage }) {
  const activeIdx = status === "Rejected" ? -1 : STAGES.indexOf(status);
  return (
    <div className="flex items-center gap-1">
      {STAGES.map((s, i) => (
        <div key={s} className="flex flex-1 flex-col items-center gap-1">
          <span className="h-[6px] w-full rounded-full" style={{ backgroundColor: i <= activeIdx ? ACCENT : "rgba(255,255,255,0.12)" }} />
          <span className="text-[8px] font-semibold" style={{ color: i <= activeIdx ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)" }}>
            {s}
          </span>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: AppStage }) {
  const rejected = status === "Rejected";
  return (
    <span
      className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.4px]"
      style={rejected ? { backgroundColor: "rgba(255,91,91,0.14)", color: "#ff5b5b" } : { backgroundColor: ACCENT, color: "#000" }}
    >
      {status}
    </span>
  );
}

/* ------------------------------ tab bar ------------------------------ */

type Tab = "discover" | "dashboard" | "messages" | "profile";
const TABS: { id: Tab; label: string; icon: (p: IP) => React.ReactNode }[] = [
  { id: "discover", label: "Discover", icon: IcGrid },
  { id: "dashboard", label: "Dashboard", icon: IcChart },
  { id: "messages", label: "Messages", icon: IcChat },
  { id: "profile", label: "Profile", icon: IcPerson },
];

function TabBar({ tab, onTab, badge }: { tab: Tab; onTab: (t: Tab) => void; badge: number }) {
  return (
    <div className="flex items-stretch justify-between border-t border-white/[0.08] bg-black px-3 pt-2.5">
      {TABS.map((t) => {
        const on = tab === t.id;
        const Icon = t.icon;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} className="relative flex flex-1 flex-col items-center gap-1 py-1">
            <Icon className="size-[22px]" stroke={on ? ACCENT : "rgba(255,255,255,0.4)"} strokeWidth={1.6} />
            {t.id === "messages" && badge > 0 && (
              <span className="absolute right-[22px] top-[-2px] flex size-[15px] items-center justify-center rounded-full text-[9px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
                {badge}
              </span>
            )}
            <span className="text-[10px] font-semibold" style={{ color: on ? ACCENT : "rgba(255,255,255,0.4)" }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------- Job swipe card -------------------------- */

type JobAction = "pass" | "thisIsMe" | "archive" | "apply";

function JobPhotoLayer({ dimmed }: { dimmed?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[24px]">
      <img src={jobPhoto} alt="" className="size-full object-cover" />
      <div className="absolute inset-0" style={{ backgroundColor: dimmed ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.4)" }} />
    </div>
  );
}

function JobCard({
  job,
  onDecision,
  onOpen,
}: {
  job: Job;
  onDecision: (a: JobAction) => void;
  onOpen: () => void;
}) {
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);
  const [fly, setFly] = useState<{ x: number; y: number; opacity: number } | null>(null);
  const [pending, setPending] = useState<JobAction | null>(null);
  const movedRef = useRef(false);

  function trigger(a: JobAction) {
    setPending(a);
    if (a === "thisIsMe") setFly({ x: 0, y: -700, opacity: 0 });
    else if (a === "archive") setFly({ x: 0, y: 700, opacity: 0 });
    else if (a === "apply") setFly({ x: 520, y: -40, opacity: 0 });
    else setFly({ x: -520, y: -40, opacity: 0 });
  }

  const rot = fly ? fly.x / 20 : dx / 22;
  const horiz = Math.abs(dx) > Math.abs(dy);
  const passOp = horiz ? Math.max(0, Math.min(1, -dx / 110)) : 0;
  const applyOp = horiz ? Math.max(0, Math.min(1, dx / 110)) : 0;
  const meOp = !horiz ? Math.max(0, Math.min(1, -dy / 130)) : 0;
  const archOp = !horiz ? Math.max(0, Math.min(1, dy / 130)) : 0;

  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      style={{ rotate: `${rot}deg` }}
      drag={!pending}
      dragElastic={0.5}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragStart={() => {
        movedRef.current = false;
      }}
      onDrag={(_, info) => {
        setDx(info.offset.x);
        setDy(info.offset.y);
        if (Math.abs(info.offset.x) > 6 || Math.abs(info.offset.y) > 6) movedRef.current = true;
      }}
      onDragEnd={(_, info) => {
        const { x, y } = info.offset;
        const vert = Math.abs(y) > Math.abs(x);
        if (vert && y < -110) trigger("thisIsMe");
        else if (vert && y > 130) trigger("archive");
        else if (!vert && x < -120) trigger("pass");
        else if (!vert && x > 120) trigger("apply");
        else {
          setDx(0);
          setDy(0);
        }
      }}
      animate={fly ?? { x: 0, y: 0, opacity: 1 }}
      transition={fly ? { duration: 0.32, ease: "easeIn" } : { type: "spring", stiffness: 500, damping: 34 }}
      onAnimationComplete={() => {
        if (pending) onDecision(pending);
      }}
    >
      <div
        onClick={() => {
          if (!pending && !movedRef.current) onOpen();
        }}
        className="relative flex size-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#0f0f0f] text-left"
      >
        <div className="relative h-[220px] w-full shrink-0 overflow-hidden">
          <img src={jobPhoto} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute left-1/2 top-1/2 flex size-[56px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.42)" }}>
            <img src={iconPlay} alt="" className="size-[18px]" />
          </div>
          <div className="absolute left-[14px] top-[14px] rounded-full px-3 py-2" style={{ backgroundColor: ACCENT }}>
            <p className="text-[12px] font-bold tracking-[0.5px] text-black">{job.salary}</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 px-5 py-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.72px] text-white/45">
            {job.industry} · {job.level}
          </p>
          <h2 className="font-display text-[20px] font-bold leading-tight text-[#f8f8f8]">{job.title}</h2>
          <p className="text-[11px] text-white/55">
            {job.company} · Posted {job.postedAgo}
          </p>
          <p className="line-clamp-2 text-[11px] leading-[1.45] text-white/45">{job.about}</p>

          <div className="flex items-center gap-3 pt-0.5">
            <div className="flex items-center gap-1">
              <img src={iconPin} alt="" className="size-[12px] opacity-70" />
              <p className="text-[11px] text-white/55">
                {job.company}, {job.location}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <img src={iconClock} alt="" className="size-[12px] opacity-70" />
              <p className="text-[11px] text-white/55">{job.employment}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 pt-1">
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-[10px] text-white/65">Arabic + English</span>
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-[10px] text-white/65">{job.experience}</span>
            <span className="rounded-full px-2 py-1 text-[10px]" style={{ backgroundColor: "rgba(200,255,70,0.15)", color: ACCENT }}>
              ● Role video
            </span>
          </div>

          <div className="flex items-center gap-1 pt-1">
            <img src={iconMatchStar} alt="" className="size-[13px]" />
            <p className="text-[11px] font-semibold" style={{ color: ACCENT }}>
              {job.matchPct} match to your profile
            </p>
          </div>
        </div>

        {/* swipe overlays */}
        <div className="pointer-events-none absolute right-4 top-4 rounded-lg border-2 px-3 py-1 text-[18px] font-bold" style={{ borderColor: "#ff5b5b", color: "#ff5b5b", opacity: passOp, transform: "rotate(12deg)" }}>
          PASS
        </div>
        <div className="pointer-events-none absolute left-4 top-16 rounded-lg border-2 px-3 py-1 text-[18px] font-bold" style={{ borderColor: ACCENT, color: ACCENT, opacity: applyOp, transform: "rotate(-12deg)" }}>
          APPLY
        </div>
        <div className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 rounded-lg border-2 px-3 py-1 text-[16px] font-bold" style={{ borderColor: PURPLE, color: PURPLE, opacity: meOp }}>
          THIS IS ME
        </div>
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-lg border-2 px-3 py-1 text-[16px] font-bold" style={{ borderColor: "#f8f8f8", color: "#f8f8f8", opacity: archOp }}>
          ARCHIVE
        </div>
      </div>
    </motion.div>
  );
}

function JobActionButton({
  children,
  ring,
  bg,
  size = 56,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  ring: string;
  bg?: string;
  size?: number;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center rounded-full border transition-all active:scale-90 disabled:opacity-30"
      style={{ width: size, height: size, borderColor: ring, backgroundColor: bg ?? "#0f0f0f" }}
    >
      {children}
    </button>
  );
}

/* --------------------------- Filter / sort sheets --------------------- */

const INDUSTRY_OPTS = ["All industries", "Hospitality", "Food Service", "Retail"];
const LOCATION_OPTS = ["Jeddah", "Riyadh", "Dammam"];
const DATE_OPTS = ["Any time", "Past 24h", "Past week", "Past month"];
const FUNCTION_OPTS = ["All functions", "Guest Services", "Operations", "Food & Beverage"];
const LEVEL_OPTS = ["All levels", "Entry level", "Mid level", "Senior"];

function Chip({ label, active }: { label: string; active?: boolean }) {
  return (
    <span
      className="rounded-full px-3 py-1.5 text-[12px] font-bold"
      style={active ? { backgroundColor: ACCENT, color: "#000" } : { backgroundColor: "#0f0f0f", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.1)" }}
    >
      {label}
    </span>
  );
}

function MiniSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex-1">
      <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">{label}</p>
      <button onClick={() => setOpen((o) => !o)} className="mt-1.5 flex w-full items-center justify-between rounded-xl border border-white/12 bg-[#0f0f0f] px-3 py-2.5">
        <span className="truncate text-[13px] font-bold text-[#f8f8f8]">{value}</span>
        <IcChevD className={`size-[13px] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} stroke="rgba(255,255,255,0.4)" strokeWidth={1.6} />
      </button>
      {open && (
        <div className="mt-1 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f0f]">
          {options.map((o) => (
            <button key={o} onClick={() => { onChange(o); setOpen(false); }} className="px-3 py-2.5 text-left text-[13px] text-white/80 transition-colors hover:bg-white/[0.05]">
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function JobFilterSheet({ onClose, count }: { onClose: () => void; count: number }) {
  const [title, setTitle] = useState("");
  const [industry, setIndustry] = useState("All industries");
  const [location, setLocation] = useState("Jeddah");
  const [datePosted, setDatePosted] = useState("Any time");
  const [fn, setFn] = useState("All functions");
  const [level, setLevel] = useState("All levels");

  return (
    <Sheet onClose={onClose} tall>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[22px] font-bold text-[#f8f8f8]">Filters</h2>
        <button
          onClick={() => {
            setTitle("");
            setIndustry("All industries");
            setLocation("Jeddah");
            setDatePosted("Any time");
            setFn("All functions");
            setLevel("All levels");
          }}
          className="text-[14px] font-semibold text-white/45 transition-colors hover:text-white/80"
        >
          Reset
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">Job Title</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Sales, Barista"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-white/35 focus:border-[#c8ff46]"
          />
        </div>
        <div className="flex gap-3">
          <MiniSelect label="Industry" value={industry} options={INDUSTRY_OPTS} onChange={setIndustry} />
          <MiniSelect label="Location" value={location} options={LOCATION_OPTS} onChange={setLocation} />
        </div>
        <div className="flex gap-3">
          <MiniSelect label="Date Posted" value={datePosted} options={DATE_OPTS} onChange={setDatePosted} />
          <MiniSelect label="Job Function" value={fn} options={FUNCTION_OPTS} onChange={setFn} />
        </div>
        <MiniSelect label="Experience Level" value={level} options={LEVEL_OPTS} onChange={setLevel} />
      </div>

      <button onClick={onClose} className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]" style={{ backgroundColor: ACCENT }}>
        Show matching jobs
      </button>
    </Sheet>
  );
}

const SORT_OPTIONS: [string, number][] = [
  ["Most relevant", 6],
  ["Most recent", 5],
  ["Top ranked", 4],
  ["All", 8],
];

function JobSortSheet({ onClose, sort, onSort }: { onClose: () => void; sort: string; onSort: (s: string) => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Filter by role</h2>
      <div className="mt-4 flex flex-col gap-2">
        {SORT_OPTIONS.map(([label, count]) => {
          const on = sort === label;
          return (
            <button
              key={label}
              onClick={() => {
                onSort(label);
                onClose();
              }}
              className="flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors"
              style={on ? { borderColor: "rgba(200,255,70,0.4)", backgroundColor: "rgba(200,255,70,0.1)" } : { borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#0f0f0f" }}
            >
              <span className="flex items-center gap-2.5 text-[14px] font-semibold text-[#f8f8f8]">
                <span className="size-[7px] shrink-0 rounded-full" style={{ backgroundColor: on ? ACCENT : "rgba(255,255,255,0.25)" }} />
                {label}
              </span>
              <span className="text-[12px] text-white/45">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-center text-[12px] text-white/35">Scroll or search for more roles</p>
    </Sheet>
  );
}

/* ------------------------------- Discover ----------------------------- */

function DiscoverScreen({
  deck,
  history,
  onDecide,
  onUndo,
  onOpen,
  onBell,
}: {
  deck: Job[];
  history: number;
  onDecide: (a: JobAction) => void;
  onUndo: () => void;
  onOpen: (id: string) => void;
  onBell: () => void;
}) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState("Most relevant");
  const [locationChip, setLocationChip] = useState<string | null>("Jeddah");
  const [filterCount, setFilterCount] = useState(2);
  const top = deck[0];
  const hasStack = deck.length > 1;

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center justify-between px-5 pb-1 pt-1">
        <img src={iconLogoM} alt="MATCHD" className="size-6" />
        <button onClick={onBell} className="relative flex size-[34px] items-center justify-center rounded-xl bg-white/[0.06]">
          <img src={iconBell} alt="" className="size-[15px]" />
          <span className="absolute right-[6px] top-[6px] size-[7px] rounded-[4px]" style={{ backgroundColor: ACCENT }} />
        </button>
      </div>

      <div className="flex flex-col gap-2 px-5 py-2">
        <div className="flex items-center justify-between gap-2">
          <button onClick={() => setFilterOpen(true)} className="flex h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-[#0f0f0f] px-3 transition-colors hover:bg-[#161616]">
            <img src={iconFilter} alt="" className="size-[14px]" />
            <span className="text-[12px] font-semibold text-[#f8f8f8]">Filters</span>
            {filterCount > 0 && (
              <span className="flex size-[18px] items-center justify-center rounded-full text-[9px] font-bold tracking-[0.72px] text-black" style={{ backgroundColor: ACCENT }}>
                {filterCount}
              </span>
            )}
          </button>
          <button onClick={() => setSortOpen(true)} className="flex h-[42px] flex-1 items-center justify-between rounded-xl border border-white/10 bg-[#0f0f0f] px-3 transition-colors hover:bg-[#161616]">
            <span className="text-[12px] font-semibold text-[#f8f8f8]">{sort === "Most relevant" ? "Most Relevent" : sort}</span>
            <img src={iconSortChevron} alt="" className="size-[12px]" />
          </button>
        </div>
        {locationChip && (
          <button
            onClick={() => {
              setLocationChip(null);
              setFilterCount((c) => Math.max(0, c - 1));
            }}
            className="flex w-fit items-center gap-1 self-start rounded-full border py-1 pl-3 pr-2"
            style={{ borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.14)" }}
          >
            <span className="text-[10px] font-semibold" style={{ color: ACCENT }}>
              {locationChip}
            </span>
            <span className="text-[12px] leading-none" style={{ color: ACCENT }}>
              ×
            </span>
          </button>
        )}
      </div>

      <div className="relative mx-5 mt-4 flex-1">
        {!top ? (
          <div className="flex size-full flex-col items-center justify-center gap-3 rounded-[24px] border border-dashed border-white/10 text-center">
            <IcCheck className="size-[34px]" stroke={ACCENT} strokeWidth={2} />
            <p className="font-display text-[18px] font-bold text-[#f8f8f8]">You're all caught up</p>
            <p className="max-w-[220px] text-[13px] text-white/45">Check your Dashboard for saved roles, or undo to see the last one again.</p>
            {history > 0 && (
              <button onClick={onUndo} className="mt-1 rounded-full border border-white/12 px-4 py-2 text-[13px] font-semibold text-[#f8f8f8]">
                Undo last swipe
              </button>
            )}
          </div>
        ) : (
          <>
            {hasStack && (
              <div className="absolute inset-x-[10px] top-[-17px] bottom-[13px]">
                <JobPhotoLayer />
              </div>
            )}
            {hasStack && (
              <div className="absolute inset-x-[5px] top-[-8px] bottom-[6px]">
                <JobPhotoLayer />
              </div>
            )}
            <AnimatePresence initial={false}>
              <JobCard key={top.id} job={top} onDecision={onDecide} onOpen={() => onOpen(top.id)} />
            </AnimatePresence>
          </>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 px-5 py-4">
        <JobActionButton ring="#262626" size={46} onClick={onUndo} disabled={history === 0}>
          <img src={iconUndo} alt="" className="size-[19px]" />
        </JobActionButton>
        <JobActionButton ring="rgba(255,91,91,0.4)" size={56} onClick={() => onDecide("pass")} disabled={!top}>
          <img src={iconPass} alt="" className="size-[23px]" />
        </JobActionButton>
        <JobActionButton ring="rgba(168,117,255,0.4)" size={56} onClick={() => onDecide("thisIsMe")} disabled={!top}>
          <img src={iconThisIsMe} alt="" className="size-[23px]" />
        </JobActionButton>
        <JobActionButton ring="transparent" bg={ACCENT} size={56} onClick={() => top && onOpen(top.id)} disabled={!top}>
          <img src={iconApplyCheck} alt="" className="size-[22px]" />
        </JobActionButton>
        <JobActionButton ring="#262626" size={46} onClick={() => top && onOpen(top.id)} disabled={!top}>
          <img src={iconInfo} alt="" className="size-[19px]" />
        </JobActionButton>
      </div>

      <AnimatePresence>
        {filterOpen && <JobFilterSheet key="filter" count={deck.length} onClose={() => setFilterOpen(false)} />}
        {sortOpen && <JobSortSheet key="sort" sort={sort} onSort={setSort} onClose={() => setSortOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------ Job detail ----------------------------- */

function ClipPickerSheet({ videos, selected, onClose, onSelect }: { videos: VideoClip[]; selected: string; onClose: () => void; onSelect: (name: string) => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Choose a clip</h2>
      <div className="mt-4 flex flex-col gap-2">
        {videos.map((v) => {
          const on = v.name === selected;
          return (
            <button
              key={v.name}
              onClick={() => {
                onSelect(v.name);
                onClose();
              }}
              className="flex items-center gap-3 rounded-xl border p-3 text-left"
              style={on ? { borderColor: "rgba(200,255,70,0.4)", backgroundColor: "rgba(200,255,70,0.08)" } : { borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#0f0f0f" }}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                <IcPlay className="size-[13px] ml-0.5" />
              </span>
              <span className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{v.name}</p>
                <p className="text-[11px] text-white/50">{v.duration}</p>
              </span>
              {on && <IcCheck className="size-[16px] shrink-0" stroke={ACCENT} strokeWidth={2.4} />}
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

function JobDetailScreen({
  job,
  flagged,
  videos,
  onBack,
  onApply,
  onToggleThisIsMe,
}: {
  job: Job;
  flagged: boolean;
  videos: VideoClip[];
  onBack: () => void;
  onApply: (clip: string) => void;
  onToggleThisIsMe: () => void;
}) {
  const [clip, setClip] = useState(videos.find((v) => v.name === job.recommendedClip)?.name ?? videos[0]?.name ?? job.recommendedClip);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const details: [string, string][] = [
    ["COMPANY", job.company],
    ["DEPARTMENT", job.department],
    ["WORKPLACE", job.workplace],
    ["SHIFT", job.shift],
    ["EXPERIENCE", job.experience],
    ["FUNCTION", job.fn],
  ];
  const selectedClip = videos.find((v) => v.name === clip);

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-2 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <p className="flex-1 text-[17px] font-bold text-[#f8f8f8]">Role profile</p>
        <button onClick={onToggleThisIsMe} className="flex size-9 shrink-0 items-center justify-center rounded-full transition-colors" style={{ backgroundColor: flagged ? "rgba(167,139,250,0.16)" : "rgba(255,255,255,0.06)" }}>
          <IcStar className="size-[16px]" stroke={flagged ? PURPLE : "rgba(255,255,255,0.7)"} strokeWidth={1.6} fill={flagged ? PURPLE : "none"} />
        </button>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-32 pt-2">
        {flagged && (
          <div className="rounded-2xl border p-3.5" style={{ borderColor: "rgba(167,139,250,0.3)", backgroundColor: "rgba(167,139,250,0.08)" }}>
            <p className="text-[11px] font-bold tracking-[1px]" style={{ color: PURPLE }}>
              ✦ THIS IS ME
            </p>
            <p className="mt-1 text-[12px] leading-[1.45] text-white/60">You marked this as a standout fit. Complete the application with your strongest evidence.</p>
          </div>
        )}

        <div className="rounded-[22px] border p-4" style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.06)" }}>
          <p className="text-[11px] font-bold uppercase tracking-[1.6px]" style={{ color: ACCENT }}>
            {job.industry.toUpperCase()} · {job.level.toUpperCase()}
          </p>
          <h1 className="mt-1 font-display text-[20px] font-bold text-[#f8f8f8]">{job.title}</h1>
          <p className="mt-1 text-[13px] text-white/60">
            {job.company} · {job.location} · Posted {job.postedAgo}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-md px-2 py-1 text-[11px] font-bold" style={{ backgroundColor: ACCENT, color: "#000" }}>
              {job.matchPct} relevant
            </span>
            <span className="rounded-md bg-white/[0.08] px-2 py-1 text-[11px] font-semibold text-white/70">{job.employment}</span>
            <span className="rounded-md bg-white/[0.08] px-2 py-1 text-[11px] font-semibold text-white/70">{job.openings} openings</span>
          </div>
        </div>

        <button onClick={() => setVideoOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] py-3.5 text-[13px] font-semibold text-[#f8f8f8] transition-colors active:bg-white/[0.05]">
          <IcPlay className="size-[13px]" /> Watch employer video
        </button>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">ABOUT THE ROLE</p>
          <p className="mt-2 text-[13px] leading-[1.55] text-white/70">{job.about}</p>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">ROLE DETAILS</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {details.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/[0.07] bg-[#0f0f0f] p-3">
                <p className="text-[9px] font-bold tracking-[0.6px] text-white/40">{k}</p>
                <p className="mt-0.5 text-[12px] font-bold text-[#f8f8f8]">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">WHAT YOU'LL DO</p>
          <div className="mt-2 flex flex-col gap-2">
            {job.responsibilities.map((r) => (
              <p key={r} className="flex items-start gap-2.5 text-[13px] leading-[1.4] text-white/70">
                <IcCheck className="mt-0.5 size-[14px] shrink-0" stroke={ACCENT} strokeWidth={2.4} /> {r}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">WHAT YOU NEED</p>
          <div className="mt-2 flex flex-col gap-2">
            {job.requirements.map((r) => (
              <p key={r} className="flex items-start gap-2.5 text-[13px] leading-[1.4] text-white/70">
                <IcCheck className="mt-0.5 size-[14px] shrink-0" stroke={ACCENT} strokeWidth={2.4} /> {r}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">BENEFITS</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {job.benefits.map((b) => (
              <span key={b} className="rounded-full px-3 py-1.5 text-[12px] font-semibold" style={{ backgroundColor: "rgba(200,255,70,0.12)", color: "#d6ff7a" }}>
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-[#141414] p-4">
          <p className="text-[11px] font-bold tracking-[1.4px]" style={{ color: ACCENT }}>
            ROLE-SPECIFIC VIDEO QUESTION
          </p>
          <p className="mt-2 text-[14px] leading-[1.45] text-white/80">"{job.roleQuestion}"</p>
          <p className="mt-1.5 text-[12px] leading-[1.4] text-white/50">Choose a saved clip that best answers this, or record a new one just for this role.</p>

          <button onClick={() => setPickerOpen(true)} className="mt-3 flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3 text-left">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
              <IcPlay className="size-[13px] ml-0.5" />
            </span>
            <span className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-[#f8f8f8]">
                {clip} · {selectedClip?.duration ?? ""} {clip === job.recommendedClip ? "(recommended)" : ""}
              </p>
              <p className="text-[11px] text-white/50">Tap to change clip</p>
            </span>
            <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
          </button>

          <button
            onClick={() => setRecorded(true)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-[13px] font-semibold text-[#f8f8f8]"
          >
            <IcVideo className="size-[14px]" /> {recorded ? "✓ Role-specific clip recorded" : "Record a new role-specific video"}
          </button>

          <p className="mt-3 flex items-center gap-2 text-[11px] text-white/40">
            <IcInfo className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
            AI summary uses both sources · CV on file · selected video for this role.
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-black px-5 pb-6 pt-3">
        <button
          onClick={() => onApply(clip)}
          className="flex w-full items-center justify-center gap-2 rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          Apply with selected video
        </button>
      </div>

      <AnimatePresence>
        {pickerOpen && <ClipPickerSheet key="clips" videos={videos} selected={clip} onClose={() => setPickerOpen(false)} onSelect={setClip} />}
        {videoOpen && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/85 px-8" onClick={() => setVideoOpen(false)}>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="flex w-full flex-col items-center gap-3 rounded-[24px] border border-white/10 bg-[#0f0f0f] p-6 text-center"
            >
              <div className="flex size-[56px] items-center justify-center rounded-full" style={{ backgroundColor: "rgba(200,255,70,0.14)" }}>
                <IcPlay className="size-[22px]" stroke={ACCENT} strokeWidth={1.8} />
              </div>
              <p className="font-display text-[16px] font-bold text-[#f8f8f8]">{job.company}'s role intro</p>
              <p className="text-[12px] leading-[1.5] text-white/50">A 60-second video from the hiring team about {job.title}. Playback isn't available in this prototype.</p>
              <button onClick={() => setVideoOpen(false)} className="mt-1 rounded-full border border-white/12 px-5 py-2.5 text-[13px] font-semibold text-[#f8f8f8]">
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------- Dashboard / Applications ------------------ */

function DashboardScreen({
  applications,
  thisIsMe,
  archived,
  onOpenJob,
  onApply,
  onRestore,
  onWithdraw,
  onMessage,
  onChat,
  onBell,
}: {
  applications: Application[];
  thisIsMe: string[];
  archived: string[];
  onOpenJob: (id: string) => void;
  onApply: (id: string) => void;
  onRestore: (id: string) => void;
  onWithdraw: (jobId: string) => void;
  onMessage: (jobId: string) => void;
  onChat: () => void;
  onBell: () => void;
}) {
  const total = applications.length;
  const active = applications.filter((a) => a.status !== "Rejected").length;
  const interviews = applications.filter((a) => a.status === "Interview").length;
  const offers = applications.filter((a) => a.status === "Offer").length;
  const funnel: [AppStage, number][] = [
    ["Applied", total],
    ["Viewed", applications.filter((a) => a.status !== "Applied").length],
    ["Interview", applications.filter((a) => a.status === "Interview" || a.status === "Offer" || a.status === "Hired").length],
    ["Offer", applications.filter((a) => a.status === "Offer" || a.status === "Hired").length],
    ["Hired", applications.filter((a) => a.status === "Hired").length],
  ];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-2 px-5 py-2">
        <p className="flex-1 font-display text-[20px] font-bold text-[#f8f8f8]">Dashboard</p>
        <button onClick={onChat} className="relative flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
          <IcChat className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
        </button>
        <button onClick={onBell} className="flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
          <IcBell className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: "none" }}>
        <p className="pt-2 text-[12px] font-medium tracking-[0.96px] text-[#8c8c8c]">YOUR JOB SEARCH</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <StatTile n={total} label="TOTAL" />
          <StatTile n={active} label="ACTIVE" />
          <StatTile n={interviews} label="INTERVIEWS" color={ACCENT} />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <StatTile n={offers} label="OFFERS" color={ACCENT} />
          <StatTile n={thisIsMe.length} label="THIS IS ME" color={PURPLE} />
          <StatTile n={archived.length} label="ARCHIVED" />
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
          <p className="font-display text-[16px] font-bold text-[#f8f8f8]">Application funnel</p>
          <div className="mt-3 flex flex-col gap-2">
            {funnel.map(([label, count]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="w-[64px] shrink-0 text-[11px] text-white/50">{label}</span>
                <div className="h-5 flex-1 overflow-hidden rounded-md bg-white/[0.06]">
                  <div className="h-full rounded-md" style={{ width: `${total ? (count / total) * 100 : 0}%`, backgroundColor: "rgba(200,255,70,0.32)" }} />
                </div>
                <span className="w-[18px] shrink-0 text-right text-[12px] font-bold text-[#f8f8f8]">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
            <div>
              <p className="text-[13px] font-bold text-[#f8f8f8]">75% positive progress</p>
              <p className="text-[11px] text-white/45">Applications that remain active or reached a next step.</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: PURPLE }} />
            <div>
              <p className="text-[13px] font-bold text-[#f8f8f8]">CV + video summary active</p>
              <p className="text-[11px] text-white/45">AI combines your CV and selected video for each role.</p>
            </div>
          </div>
        </div>

        {thisIsMe.length > 0 && (
          <div className="mt-4 rounded-2xl border p-3" style={{ borderColor: "rgba(167,139,250,0.25)", backgroundColor: "rgba(167,139,250,0.05)" }}>
            <p className="text-[11px] font-bold tracking-[1px]" style={{ color: PURPLE }}>
              ✦ THIS IS ME
            </p>
            <div className="mt-2 flex flex-col gap-2">
              {thisIsMe.map((id) => {
                const j = jobById(id);
                return (
                  <div key={id} className="flex items-center justify-between gap-2 rounded-xl bg-black/30 p-2.5">
                    <button onClick={() => onOpenJob(id)} className="min-w-0 flex-1 text-left">
                      <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{j.title}</p>
                      <p className="truncate text-[11px] text-white/50">{j.company}</p>
                    </button>
                    <button onClick={() => onApply(id)} className="shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
                      Apply
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {archived.length > 0 && (
          <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3">
            <p className="text-[11px] font-bold tracking-[1px] text-white/40">ARCHIVED JOBS</p>
            <div className="mt-2 flex flex-col gap-2">
              {archived.map((id) => {
                const j = jobById(id);
                return (
                  <div key={id} className="flex items-center justify-between gap-2 rounded-xl bg-black/30 p-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-white/70">{j.title}</p>
                      <p className="truncate text-[11px] text-white/40">{j.company}</p>
                    </div>
                    <button onClick={() => onRestore(id)} className="shrink-0 rounded-full border border-white/12 px-3.5 py-1.5 text-[11px] font-bold text-[#f8f8f8]">
                      Restore
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-5 text-[11px] font-bold tracking-[1px] text-white/40">APPLICATIONS · {total}</p>
        <div className="mt-2 flex flex-col gap-3">
          {applications.length === 0 ? (
            <div className="mt-8 flex flex-col items-center gap-2 text-center">
              <div className="flex size-[64px] items-center justify-center rounded-3xl bg-white/[0.05]">
                <IcDoc className="size-[26px]" stroke="rgba(255,255,255,0.35)" strokeWidth={1.4} />
              </div>
              <p className="font-display text-[16px] font-bold text-[#f8f8f8]">No applications yet</p>
              <p className="max-w-[220px] text-[13px] text-white/45">Swipe "This is me" on Discover, then apply from the role's page.</p>
            </div>
          ) : (
            applications.map((a) => {
              const j = jobById(a.jobId);
              return (
                <div key={a.jobId} className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <button onClick={() => onOpenJob(a.jobId)} className="min-w-0 flex-1 text-left">
                      <h3 className="font-display text-[16px] font-bold leading-tight text-[#f8f8f8]">{j.title}</h3>
                      <p className="mt-0.5 text-[12px] text-white/50">{j.company}</p>
                    </button>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/45">
                    <IcVideo className="size-[12px]" stroke="rgba(255,255,255,0.45)" strokeWidth={1.6} /> Submitted "{a.clip}"
                  </p>
                  <div className="mt-3">
                    <StageTracker status={a.status} />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => onOpenJob(a.jobId)} className="flex-1 rounded-full border border-white/12 py-2.5 text-[12px] font-bold text-[#f8f8f8]">
                      View role
                    </button>
                    <button onClick={() => onMessage(a.jobId)} className="flex-1 rounded-full py-2.5 text-[12px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
                      Message
                    </button>
                  </div>
                  {a.status !== "Rejected" && (
                    <button onClick={() => onWithdraw(a.jobId)} className="mt-2 w-full text-center text-[11px] font-semibold text-white/40 transition-colors hover:text-[#ff5b5b]">
                      Withdraw application
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function StatTile({ n, label, color }: { n: number; label: string; color?: string }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0f0f0f] py-3 text-center">
      <p className="font-display text-[19px] font-bold" style={{ color: color ?? "#f8f8f8" }}>
        {n}
      </p>
      <p className="mt-0.5 text-[8px] font-semibold tracking-[0.5px] text-white/45">{label}</p>
    </div>
  );
}

/* -------------------------------- Messages ----------------------------- */

const CHAT_FILTERS = ["Focused", "Applications", "Interviews", "Offers", "Unread", "Archived"];

function MessagesListScreen({ convos, onBack, onOpen }: { convos: Convo[]; onBack: () => void; onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState("Focused");
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">CONVERSATIONS</p>
          <h1 className="font-display text-[22px] font-bold text-[#f8f8f8]">Messages</h1>
        </div>
      </div>

      <div className="px-5 pt-2">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] px-3.5 py-3">
          <IcSearch className="size-[16px]" stroke="rgba(255,255,255,0.4)" strokeWidth={1.6} />
          <span className="text-[13px] text-white/40">Search companies or roles</span>
        </div>
      </div>

      <div onMouseDown={dragScroll} className="no-scrollbar flex cursor-grab gap-2 overflow-x-auto px-5 py-3 select-none active:cursor-grabbing">
        {CHAT_FILTERS.map((f) => {
          const on = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold tracking-[0.3px] transition-colors"
              style={{ backgroundColor: on ? ACCENT : "#0f0f0f", color: on ? "#000" : "rgba(255,255,255,0.6)", border: on ? "none" : "1px solid rgba(255,255,255,0.1)" }}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto px-5 pt-1" style={{ scrollbarWidth: "none" }}>
        {convos.map((c) => {
          const j = jobById(c.jobId);
          return (
            <button key={c.id} onClick={() => onOpen(c.id)} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors hover:bg-[#141414]">
              <div className="flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/[0.06]">
                {COMPANY_LOGO[j.company] ? (
                  <img src={COMPANY_LOGO[j.company]} alt="" className="size-full object-cover" />
                ) : (
                  <span className="text-[16px] font-bold text-white/70">{j.company[0]}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[15px] font-bold text-[#f8f8f8]">{j.company}</p>
                  {c.interview === "requested" && (
                    <span className="shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-[0.4px]" style={{ backgroundColor: ACCENT, color: "#000" }}>
                      INTERVIEW
                    </span>
                  )}
                </div>
                <p className="truncate text-[12px] text-white/50">{j.title}</p>
                <p className={`mt-0.5 truncate text-[12px] ${c.unread ? "font-semibold text-white/80" : "text-white/40"}`}>
                  {c.lastFromMe ? "You: " : ""}
                  {c.preview}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-[11px] text-white/35">{c.timeAgo}</span>
                {c.unread && <span className="size-[9px] rounded-full" style={{ backgroundColor: ACCENT }} />}
              </div>
            </button>
          );
        })}
      </div>
      <HomeIndicator />
    </div>
  );
}

/* --------------------------------- Chat --------------------------------- */

type ChatMsg = { id: number; from: "me" | "them" | "system"; text: string };
let MSG_SEQ = 0;
const nextMsgId = () => ++MSG_SEQ;

function ChatScreen({
  convo,
  msgs,
  onBack,
  onOptions,
  onSend,
  onAccept,
  onDecline,
  onNewTime,
}: {
  convo: Convo;
  msgs: ChatMsg[];
  onBack: () => void;
  onOptions: () => void;
  onSend: (t: string) => void;
  onAccept: () => void;
  onDecline: () => void;
  onNewTime: () => void;
}) {
  const [draft, setDraft] = useState("");
  const j = jobById(convo.jobId);

  function submit() {
    const t = draft.trim();
    if (!t) return;
    onSend(t);
    setDraft("");
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-2 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/[0.08]">
          {COMPANY_LOGO[j.company] ? (
            <img src={COMPANY_LOGO[j.company]} alt="" className="size-full object-cover" />
          ) : (
            <span className="text-[13px] font-bold text-white/70">{j.company[0]}</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold text-[#f8f8f8]">{j.company}</p>
          <p className="truncate text-[11px] text-white/50">{j.title}</p>
        </div>
        <button onClick={onOptions} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[18px] text-white/70">
          ⋯
        </button>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-3 overflow-y-auto px-4 pt-2">
        <p className="flex items-center justify-center gap-1.5 py-2 text-center text-[11px] font-bold" style={{ color: ACCENT }}>
          ✦ MATCHED <span className="font-normal text-white/40">· Chat + interview scheduling unlocked</span>
        </p>

        {convo.interview === "requested" && convo.proposedBy === "employer" && (
          <div className="rounded-2xl border p-3.5" style={{ borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.08)" }}>
            <p className="text-[13px] font-bold text-[#f8f8f8]">Interview requested</p>
            <p className="text-[13px] font-bold" style={{ color: ACCENT }}>
              {convo.day} · {convo.time}
            </p>
            <div className="mt-3 flex gap-2">
              <button onClick={onAccept} className="flex-1 rounded-full py-2.5 text-[12px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
                Accept
              </button>
              <button onClick={onNewTime} className="flex-1 rounded-full border border-white/15 py-2.5 text-[12px] font-bold text-[#f8f8f8]">
                New time
              </button>
              <button onClick={onDecline} className="flex-1 rounded-full border py-2.5 text-[12px] font-bold" style={{ borderColor: "rgba(255,91,91,0.4)", color: "#ff5b5b" }}>
                Decline
              </button>
            </div>
          </div>
        )}

        {convo.interview === "requested" && convo.proposedBy === "candidate" && (
          <div className="rounded-2xl border p-3.5" style={{ borderColor: "rgba(255,255,255,0.12)", backgroundColor: "#0f0f0f" }}>
            <p className="text-[13px] font-bold text-[#f8f8f8]">You proposed a time</p>
            <p className="text-[13px] font-bold" style={{ color: ACCENT }}>
              {convo.day} · {convo.time}
            </p>
            <p className="mt-1 text-[12px] text-white/45">Waiting for {j.company} to respond.</p>
            <button onClick={onDecline} className="mt-3 w-full rounded-full border border-white/15 py-2.5 text-[12px] font-bold text-[#f8f8f8]">
              Withdraw proposal
            </button>
          </div>
        )}

        {convo.interview === "confirmed" && (
          <div className="rounded-2xl border p-3.5" style={{ borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.08)" }}>
            <p className="text-[13px] font-bold text-[#f8f8f8]">Interview confirmed</p>
            <p className="text-[13px] font-bold" style={{ color: ACCENT }}>
              {convo.day} · {convo.time}
            </p>
          </div>
        )}

        {msgs.map((m) =>
          m.from === "system" ? (
            <div key={m.id} className="flex flex-col items-center gap-0.5 py-2">
              <p className="text-[13px] font-bold" style={{ color: ACCENT }}>
                ✓ {m.text}
              </p>
            </div>
          ) : (
            <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div
                className="max-w-[78%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[1.4]"
                style={m.from === "me" ? { backgroundColor: ACCENT, color: "#000" } : { backgroundColor: "#141414", color: "#f8f8f8", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {m.text}
              </div>
            </div>
          ),
        )}
      </div>

      <div className="flex items-center gap-2 px-4 py-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Write a message…"
          className="flex-1 rounded-full border border-white/10 bg-[#0f0f0f] px-4 py-3 text-[13px] text-white outline-none placeholder:text-white/35"
        />
        <button onClick={submit} className="flex size-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
          <IcSend className="size-[16px]" stroke="#000" strokeWidth={2} />
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}

const DAY_OPTS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIME_OPTS = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM"];

function SuggestNewTimeSheet({ onClose, onSend }: { onClose: () => void; onSend: (slot: { day: string; time: string }) => void }) {
  const [slots, setSlots] = useState(SUGGESTED_SLOTS);
  const [sel, setSel] = useState(0);
  const [customOpen, setCustomOpen] = useState(false);
  const [customDay, setCustomDay] = useState(DAY_OPTS[0]);
  const [customTime, setCustomTime] = useState(TIME_OPTS[0]);
  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 38 }}
        className="relative flex flex-col overflow-hidden rounded-t-[28px] border-t border-white/10 bg-[#0a0a0a]"
      >
        <div className="flex justify-center pb-1 pt-3">
          <div className="h-[5px] w-[42px] rounded-full bg-white/25" />
        </div>
        <div className="px-5 pb-8 pt-2">
          <p className="text-[11px] font-bold tracking-[1.6px]" style={{ color: ACCENT }}>
            SUGGEST A NEW TIME
          </p>
          <h2 className="mt-1 font-display text-[24px] font-bold text-[#f8f8f8]">Propose a new time</h2>
          <p className="mt-1.5 text-[13px] leading-[1.4] text-white/55">The employer will be notified and can accept your new time or suggest another.</p>

          <div className="mt-4 flex flex-col gap-2">
            {slots.map((s, i) => {
              const on = i === sel;
              return (
                <button
                  key={s.day + s.time}
                  onClick={() => setSel(i)}
                  className="flex items-center justify-between rounded-xl border p-3.5 text-left"
                  style={on ? { borderColor: "rgba(200,255,70,0.45)", backgroundColor: "rgba(200,255,70,0.08)" } : { borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#0f0f0f" }}
                >
                  <span>
                    <p className="text-[14px] font-bold text-[#f8f8f8]">{s.day}</p>
                    <p className="text-[12px] text-white/50">
                      {s.time} · {s.dur}
                    </p>
                  </span>
                  {on && <IcCheck className="size-[16px]" stroke={ACCENT} strokeWidth={2.4} />}
                </button>
              );
            })}

            {customOpen ? (
              <div className="mt-1 flex flex-col gap-2 rounded-xl border border-white/12 bg-[#0f0f0f] p-3.5">
                <div className="flex gap-2">
                  <select value={customDay} onChange={(e) => setCustomDay(e.target.value)} className="flex-1 rounded-lg border border-white/12 bg-black px-2.5 py-2 text-[13px] text-[#f8f8f8] outline-none">
                    {DAY_OPTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <select value={customTime} onChange={(e) => setCustomTime(e.target.value)} className="flex-1 rounded-lg border border-white/12 bg-black px-2.5 py-2 text-[13px] text-[#f8f8f8] outline-none">
                    {TIME_OPTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => {
                    setSlots((s) => {
                      const existingIdx = s.findIndex((x) => x.day === customDay && x.time === customTime);
                      if (existingIdx !== -1) {
                        setSel(existingIdx);
                        return s;
                      }
                      const next = [...s, { day: customDay, time: customTime, dur: "30 min" }];
                      setSel(next.length - 1);
                      return next;
                    });
                    setCustomOpen(false);
                  }}
                  className="rounded-lg py-2.5 text-[13px] font-bold text-black"
                  style={{ backgroundColor: ACCENT }}
                >
                  Add this time
                </button>
              </div>
            ) : (
              <button onClick={() => setCustomOpen(true)} className="mt-1 rounded-xl border border-dashed border-white/15 py-3 text-[13px] font-semibold text-white/60">＋ Add another time</button>
            )}
          </div>

          <div className="mt-4 rounded-xl bg-white/[0.04] p-3">
            <p className="text-[12px] font-bold text-[#f8f8f8]">The employer sees only your latest time</p>
            <p className="mt-0.5 text-[11px] leading-[1.4] text-white/45">If you already suggested a time, this replaces it — the employer only ever sees your most recent one.</p>
          </div>

          <button
            onClick={() => onSend(slots[sel])}
            className="mt-5 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
            style={{ backgroundColor: ACCENT }}
          >
            Send new time
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function ConversationOptionsSheet({ onClose, onBlock }: { onClose: () => void; onBlock: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Conversation options</h2>
      <div className="mt-4 flex flex-col gap-1.5">
        <button onClick={onClose} className="flex items-center gap-3.5 rounded-2xl p-2.5 text-left transition-colors active:bg-white/[0.05]">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
            <IcFlag className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.7} />
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#f8f8f8]">Report conversation</p>
            <p className="text-[12px] text-white/45">Flag for MATCHD's moderation team to review</p>
          </div>
        </button>
        <button onClick={onBlock} className="flex items-center gap-3.5 rounded-2xl p-2.5 text-left transition-colors active:bg-white/[0.05]">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
            <IcBlockCircle className="size-[18px]" stroke="#ff5b5b" strokeWidth={1.7} />
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#ff5b5b]">Block</p>
            <p className="text-[12px] text-white/45">They won't be able to message you again</p>
          </div>
        </button>
      </div>
      <button onClick={onClose} className="mt-4 w-full rounded-full border border-white/12 py-4 text-[15px] font-bold text-[#f8f8f8]">
        Cancel
      </button>
    </Sheet>
  );
}

/* -------------------------------- Profile -------------------------------- */

function AddVideoSheet({ onClose, onAdd }: { onClose: () => void; onAdd: (name: string) => void }) {
  const [name, setName] = useState("");
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Add a video</h2>
      <p className="mt-1 text-[13px] text-white/55">Record a new clip for your video library.</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name this clip · e.g. Team Leadership"
        className="mt-4 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[13px] text-white outline-none placeholder:text-white/35 focus:border-[#c8ff46]"
      />
      <button
        onClick={() => {
          if (name.trim()) onAdd(name.trim());
          onClose();
        }}
        disabled={!name.trim()}
        className="mt-4 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98] disabled:opacity-40"
        style={{ backgroundColor: ACCENT }}
      >
        Record &amp; save
      </button>
    </Sheet>
  );
}

function EditProfileSheet({
  name,
  headline,
  location,
  onClose,
  onSave,
}: {
  name: string;
  headline: string;
  location: string;
  onClose: () => void;
  onSave: (v: { name: string; headline: string; location: string }) => void;
}) {
  const [n, setN] = useState(name);
  const [h, setH] = useState(headline);
  const [l, setL] = useState(location);
  return (
    <Sheet onClose={onClose} tall>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Edit profile details</h2>
      <div className="mt-4 flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">Full name</p>
          <input value={n} onChange={(e) => setN(e.target.value)} className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none focus:border-[#c8ff46]" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">Headline</p>
          <input value={h} onChange={(e) => setH(e.target.value)} className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none focus:border-[#c8ff46]" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.4px] text-white/40">Location</p>
          <input value={l} onChange={(e) => setL(e.target.value)} className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none focus:border-[#c8ff46]" />
        </div>
      </div>
      <button
        onClick={() => {
          onSave({ name: n, headline: h, location: l });
          onClose();
        }}
        className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
        style={{ backgroundColor: ACCENT }}
      >
        Save changes
      </button>
    </Sheet>
  );
}

function ProfileScreen({
  name,
  headline,
  location,
  bio,
  skills,
  videos,
  onUpdateProfile,
  onUpdateBio,
  onAddSkill,
  onRemoveSkill,
  onAddVideo,
  onNotifications,
  onPrivacy,
  onHelp,
  onLogout,
  onSwitchRole,
}: {
  name: string;
  headline: string;
  location: string;
  bio: string;
  skills: string[];
  videos: VideoClip[];
  onUpdateProfile: (v: { name: string; headline: string; location: string }) => void;
  onUpdateBio: (v: string) => void;
  onAddSkill: (s: string) => void;
  onRemoveSkill: (s: string) => void;
  onAddVideo: (name: string) => void;
  onNotifications: () => void;
  onPrivacy: () => void;
  onHelp: () => void;
  onLogout: () => void;
  onSwitchRole: () => void;
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [addVideoOpen, setAddVideoOpen] = useState(false);
  const [bioDraft, setBioDraft] = useState(bio);
  const [skillDraft, setSkillDraft] = useState("");
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [cvReplaced, setCvReplaced] = useState(false);

  const experience: [string, string][] = [
    ["Front Desk Agent", "Hyatt Regency Jeddah · 2022–2025"],
    ["Guest Service Associate", "Novotel Riyadh · 2020–2022"],
  ];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <p className="px-5 pb-1 pt-1 font-display text-[20px] font-bold text-[#f8f8f8]">Profile</p>

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: "none" }}>
        <div className="flex items-center gap-3 pt-1">
          <div className="relative flex size-[64px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2" style={{ borderColor: ACCENT, backgroundColor: "#151515" }}>
            <img src={saraAvatar} alt="" className="size-full object-cover" />
            <div className="absolute bottom-0 right-0 flex size-[20px] items-center justify-center rounded-full" style={{ backgroundColor: "#0f0f0f" }}>
              <img src={iconCameraEdit} alt="" className="size-[20px]" />
            </div>
          </div>
          <div className="min-w-0">
            <p className="truncate text-[17px] font-bold text-[#f8f8f8]">{name}</p>
            <p className="truncate text-[12px] text-white/50">
              {headline} · {location}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
          <p className="text-[13px] font-bold text-[#f8f8f8]">Profile readiness</p>
          <div className="mt-2 flex flex-col gap-1.5">
            <p className="flex items-center justify-between text-[12px] text-white/60">
              CV <span style={{ color: ACCENT }}>✓ Added</span>
            </p>
            <p className="flex items-center justify-between text-[12px] text-white/60">
              Video library <span style={{ color: ACCENT }}>✓ {videos.length} clips</span>
            </p>
            <p className="flex items-center justify-between text-[12px] text-white/60">
              Skills &amp; about <span style={{ color: ACCENT }}>✓ Complete</span>
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">ABOUT YOU</p>
            <button onClick={() => onUpdateBio(bioDraft)} className="text-[12px] font-bold" style={{ color: ACCENT }}>
              Save
            </button>
          </div>
          <textarea
            value={bioDraft}
            onChange={(e) => setBioDraft(e.target.value)}
            rows={3}
            className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-[#0f0f0f] px-3.5 py-3 text-[13px] leading-[1.5] text-white/80 outline-none focus:border-[#c8ff46]"
          />
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">SKILLS</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold" style={{ backgroundColor: "rgba(200,255,70,0.12)", color: "#d6ff7a" }}>
                {s}
                <button onClick={() => onRemoveSkill(s)} className="text-white/40 transition-colors hover:text-white/80">
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <input
              value={skillDraft}
              onChange={(e) => setSkillDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && skillDraft.trim()) {
                  onAddSkill(skillDraft.trim());
                  setSkillDraft("");
                }
              }}
              placeholder="Add a skill"
              className="flex-1 rounded-full border border-white/10 bg-[#0f0f0f] px-4 py-2.5 text-[12px] text-white outline-none placeholder:text-white/35"
            />
            <button
              onClick={() => {
                if (skillDraft.trim()) {
                  onAddSkill(skillDraft.trim());
                  setSkillDraft("");
                }
              }}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.08]"
            >
              <IcPlus className="size-[14px]" stroke="#f8f8f8" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">CV</p>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06]">
              <IcDoc className="size-[18px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{cvReplaced ? "Sara_AlFahad_CV_v2.pdf" : "Sara_AlFahad_CV.pdf"}</p>
              <p className="text-[11px] text-white/50">180 KB · used with video for AI summary</p>
            </div>
            <button onClick={() => setCvReplaced(true)} className="shrink-0 rounded-full bg-white/[0.1] px-3 py-1.5 text-[12px] font-semibold text-[#f8f8f8]">
              Replace
            </button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-bold tracking-[1.4px]" style={{ color: ACCENT }}>
            ✦ AI SUMMARY · EVIDENCE SOURCES
          </p>
          <div className="mt-2 flex flex-col gap-2">
            <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
              <span className="shrink-0 rounded-md px-2 py-1 text-[10px] font-bold" style={{ color: "#c8ff46", backgroundColor: "rgba(200,255,70,0.16)" }}>
                CV
              </span>
              <p className="text-[13px] leading-[1.45] text-white/70">3 years in floor &amp; guest service with Guest service and AR/EN bilingual skills.</p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
              <span className="shrink-0 rounded-md px-2 py-1 text-[10px] font-bold" style={{ color: PURPLE, backgroundColor: "rgba(167,139,250,0.16)" }}>
                Video
              </span>
              <p className="text-[13px] leading-[1.45] text-white/70">Confident, structured storytelling with a concrete recovery example.</p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
              <span className="shrink-0 rounded-md px-2 py-1 text-[10px] font-bold" style={{ color: "#f0b429", backgroundColor: "rgba(240,180,41,0.16)" }}>
                CV + Video
              </span>
              <p className="text-[13px] leading-[1.45] text-white/70">Availability: Immediate · Location: {location}.</p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">VIDEO LIBRARY</p>
            <button onClick={() => setAddVideoOpen(true)} className="text-[12px] font-bold" style={{ color: ACCENT }}>
              + Add video
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-2">
            {videos.map((v) => (
              <div key={v.name} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                  <IcPlay className="size-[13px] ml-0.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{v.name}</p>
                  <p className="text-[11px] text-white/50">Recorded · {v.recordedAgo}</p>
                </div>
                <span className="shrink-0 text-[16px] text-white/40">⋯</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">EXPERIENCE</p>
            <button onClick={() => setEditOpen(true)} className="text-[12px] font-bold" style={{ color: ACCENT }}>
              Edit
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-2">
            {experience.map(([title, sub]) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                  <IcBuilding className="size-[16px]" stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{title}</p>
                  <p className="truncate text-[11px] text-white/50">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white/[0.04] p-4">
          <p className="text-[13px] font-bold text-[#f8f8f8]">You control what employers see.</p>
          <p className="mt-1 text-[12px] leading-[1.45] text-white/45">Only the CV and the single video selected for an application are shared. MATCHD keeps the hiring decision human.</p>
        </div>

        <p className="mt-5 text-[11px] font-bold tracking-[1.6px] text-white/40">ACCOUNT</p>
        <div className="mt-2 flex flex-col gap-2">
          <SettingsRow icon={<IcEdit className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Edit profile details" onClick={() => setEditOpen(true)} />
          <SettingsRow icon={<IcBell className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Notification preferences" onClick={onNotifications} />
          <SettingsRow icon={<IcLock className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Privacy & data" onClick={onPrivacy} />
          <SettingsRow icon={<IcInfo className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Help & support" onClick={onHelp} />
          <SettingsRow icon={<IcGrid className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Switch to Employer view" onClick={onSwitchRole} />
          <SettingsRow icon={<IcX className="size-[15px]" stroke="#ff5b5b" strokeWidth={1.6} />} title="Log out" onClick={() => setLogoutConfirm(true)} danger />
        </div>
      </div>

      <AnimatePresence>
        {editOpen && <EditProfileSheet key="edit" name={name} headline={headline} location={location} onClose={() => setEditOpen(false)} onSave={onUpdateProfile} />}
        {addVideoOpen && <AddVideoSheet key="addvideo" onClose={() => setAddVideoOpen(false)} onAdd={onAddVideo} />}
        {logoutConfirm && (
          <Sheet key="logout" onClose={() => setLogoutConfirm(false)}>
            <div className="flex size-[52px] items-center justify-center rounded-2xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
              <IcX className="size-[20px]" stroke="#ff5b5b" strokeWidth={1.8} />
            </div>
            <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Log out of MATCHD?</h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-white/55">You'll need to sign in again to see your applications and messages.</p>
            <button
              onClick={() => {
                setLogoutConfirm(false);
                onLogout();
              }}
              className="mt-5 w-full rounded-full py-3.5 text-[15px] font-bold text-white transition-transform active:scale-[0.98]"
              style={{ backgroundColor: "#ff5b5b" }}
            >
              Log out
            </button>
            <button onClick={() => setLogoutConfirm(false)} className="mt-3 w-full rounded-full border border-white/12 py-3.5 text-[15px] font-bold text-[#f8f8f8]">
              Cancel
            </button>
          </Sheet>
        )}
      </AnimatePresence>
    </div>
  );
}

function SettingsRow({ icon, title, onClick, danger }: { icon: React.ReactNode; title: string; onClick?: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3 text-left transition-colors active:bg-[#141414]">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">{icon}</span>
      <span className="min-w-0 flex-1 text-[13px] font-bold" style={{ color: danger ? "#ff5b5b" : "#f8f8f8" }}>
        {title}
      </span>
      {!danger && <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />}
    </button>
  );
}

/* ---------------------- Notifications / Privacy / Help ------------------ */

function NotificationsCenterScreen({ onBack, onClear }: { onBack: () => void; onClear: () => void }) {
  const [cleared, setCleared] = useState(false);
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <p className="flex-1 text-[16px] font-bold text-[#f8f8f8]">Notifications</p>
        <button
          onClick={() => {
            setCleared(true);
            onClear();
          }}
          className="text-[12px] font-bold text-white/45 transition-colors hover:text-white/80"
        >
          Clear all
        </button>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-3">
        {cleared ? (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <IcBell className="size-[30px]" stroke="rgba(255,255,255,0.25)" strokeWidth={1.4} />
            <p className="text-[14px] text-white/40">You're all caught up.</p>
          </div>
        ) : (
          <>
            <div>
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">TODAY</p>
              <div className="mt-2 flex flex-col gap-2">
                {NOTIFS_TODAY.map((n) => (
                  <div
                    key={n.title + n.timeAgo}
                    className="rounded-2xl border p-3.5"
                    style={n.unread ? { borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.05)" } : { borderColor: "rgba(255,255,255,0.07)", backgroundColor: "#0f0f0f" }}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-bold text-[#f8f8f8]">{n.title}</p>
                      <span className="text-[11px] text-white/35">{n.timeAgo}</span>
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.4] text-white/55">{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">THIS WEEK</p>
              <div className="mt-2 flex flex-col gap-2">
                {NOTIFS_WEEK.map((n) => (
                  <div key={n.title + n.timeAgo} className="rounded-2xl border border-white/[0.07] bg-[#0f0f0f] p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-bold text-[#f8f8f8]">{n.title}</p>
                      <span className="text-[11px] text-white/35">{n.timeAgo}</span>
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.4] text-white/55">{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      <HomeIndicator />
    </div>
  );
}

const NOTIF_PREF_ROWS: [string, string][] = [
  ["Applications", "Status updates on roles you've applied to"],
  ["Matches", "When an employer likes you back"],
  ["Messages", "New messages from employers"],
  ["Interviews", "Proposals, responses and reminders"],
  ["Recommended roles", "New roles that match your profile"],
  ["Product updates", "New features and tips"],
];

function ToggleSwitch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={on}
      className="relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors"
      style={{ backgroundColor: on ? ACCENT : "rgba(255,255,255,0.14)" }}
    >
      <span className="absolute top-[2px] size-[22px] rounded-full transition-all" style={{ left: on ? 20 : 2, backgroundColor: on ? "#000" : "#f8f8f8" }} />
    </button>
  );
}

function NotificationPreferencesScreen({ onBack }: { onBack: () => void }) {
  const [on, setOn] = useState<boolean[]>(() => NOTIF_PREF_ROWS.map((_, i) => i !== 5));
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>
      <h1 className="px-5 pt-2 font-display text-[28px] font-bold text-[#f8f8f8]">Notifications</h1>
      <div className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto px-5 pb-6 pt-4">
        {NOTIF_PREF_ROWS.map(([title, sub], i) => (
          <div key={title} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0f0f0f] p-3">
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-[#f8f8f8]">{title}</p>
              <p className="mt-0.5 text-[10px] leading-[1.4] text-white/50">{sub}</p>
            </div>
            <ToggleSwitch on={on[i]} onToggle={() => setOn((o) => o.map((v, idx) => (idx === i ? !v : v)))} />
          </div>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

function PrivacyDataScreen({ onBack }: { onBack: () => void }) {
  const [exported, setExported] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);

  const rows: [string, string][] = [
    ["Profile & application data", "Stored"],
    ["Video library (3 clips)", "Stored, licensed"],
    ["Conversation history", "12 threads"],
  ];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <p className="text-[16px] font-bold text-[#f8f8f8]">Privacy &amp; data</p>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-3">
        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">YOUR DATA</p>
          <div className="mt-2 flex flex-col gap-2">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0f0f0f] p-3">
                <span className="text-[12px] text-[#f8f8f8]">{k}</span>
                <span className="text-[11px] text-white/45">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">EXPORT</p>
          <div className="mt-2 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5">
            <p className="text-[13px] font-bold text-[#f8f8f8]">Download your data</p>
            <p className="mt-1 text-[12px] leading-[1.45] text-white/50">Get a copy of your profile, applications, videos and messages as a downloadable archive. Delivered to your email within 48 hours.</p>
            <button
              onClick={() => setExported(true)}
              disabled={exported}
              className="mt-3 w-full rounded-full border border-white/15 py-2.5 text-[12px] font-bold text-[#f8f8f8] disabled:opacity-50"
            >
              {exported ? "✓ Export requested" : "Request data export"}
            </button>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px]" style={{ color: "rgba(255,91,91,0.8)" }}>
            DELETE ACCOUNT
          </p>
          <div className="mt-2 rounded-2xl border p-3.5" style={{ borderColor: "rgba(255,91,91,0.25)", backgroundColor: "rgba(255,91,91,0.05)" }}>
            <p className="text-[13px] font-bold text-[#ff5b5b]">Delete my account</p>
            <p className="mt-1 text-[12px] leading-[1.45] text-white/50">
              This permanently deletes your profile, videos, applications and message history. Any active interviews will be cancelled and employers notified. This takes effect after a 14-day grace
              period — sign back in any time before then to cancel.
            </p>
            <button
              onClick={() => setDeleteConfirm(true)}
              disabled={deleteRequested}
              className="mt-3 w-full rounded-full py-2.5 text-[12px] font-bold text-white disabled:opacity-50"
              style={{ backgroundColor: "#ff5b5b" }}
            >
              {deleteRequested ? "Deletion requested" : "Request account deletion"}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {deleteConfirm && (
          <Sheet key="delete" onClose={() => setDeleteConfirm(false)}>
            <div className="flex size-[52px] items-center justify-center rounded-2xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
              <IcTrash className="size-[22px]" stroke="#ff5b5b" strokeWidth={1.6} />
            </div>
            <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Delete your account?</h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-white/55">This starts a 14-day grace period. You can cancel any time before then by signing back in.</p>
            <button
              onClick={() => {
                setDeleteConfirm(false);
                setDeleteRequested(true);
              }}
              className="mt-5 w-full rounded-full py-3.5 text-[15px] font-bold text-white transition-transform active:scale-[0.98]"
              style={{ backgroundColor: "#ff5b5b" }}
            >
              Delete my account
            </button>
            <button onClick={() => setDeleteConfirm(false)} className="mt-3 w-full rounded-full border border-white/12 py-3.5 text-[15px] font-bold text-[#f8f8f8]">
              Cancel
            </button>
          </Sheet>
        )}
      </AnimatePresence>
      <HomeIndicator />
    </div>
  );
}

const CANDIDATE_FAQS: { group: string; items: [string, string][] }[] = [
  {
    group: "GETTING STARTED",
    items: [
      ["How does matching work?", "AI reads job-related evidence from your CV and video intros only — no personality or culture-fit scoring. Employers always make the final call."],
      ["How many videos can I record?", "As many as you like. Add a new clip any time from Profile → Video library, or record a role-specific one from any job's page."],
      ["Why do I need a CV?", "Your CV and video are combined into one AI summary employers see — most roles ask for both."],
    ],
  },
  {
    group: "APPLICATIONS & INTERVIEWS",
    items: [
      ["How do I withdraw an application?", "Open the application on your Dashboard and tap Withdraw application at the bottom of the card."],
      ["How do I propose a different interview time?", "Open the chat with that employer, tap New time on the interview card, and pick a slot."],
      ["What does \"This is me\" do?", "Swiping up marks a role as a standout fit and saves it to your Dashboard so you can complete a stronger application later."],
    ],
  },
  {
    group: "ACCOUNT & PRIVACY",
    items: [
      ["Who can see my videos?", "Only the CV and the single video you select are shared with an employer, only after you apply to their role."],
      ["How do I delete my account?", "Go to Profile → Privacy & data → Request account deletion. You get a 14-day grace period to cancel."],
    ],
  },
];

function FaqRow({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0f0f0f]">
      <button onClick={onToggle} className="flex w-full items-start gap-3 p-3.5 text-left">
        <span className="flex-1 text-[12px] leading-[1.45] text-[#f8f8f8]">{q}</span>
        <IcChevD className={`mt-0.5 size-[13px] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} stroke="rgba(255,255,255,0.4)" strokeWidth={1.6} />
      </button>
      {open && <p className="px-3.5 pb-3.5 text-[12px] leading-[1.5] text-white/55">{a}</p>}
    </div>
  );
}

function HelpSupportScreen({ onBack, onChat }: { onBack: () => void; onChat: () => void }) {
  const [openQ, setOpenQ] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const filtered = CANDIDATE_FAQS.map((g) => ({ ...g, items: g.items.filter(([q]) => q.toLowerCase().includes(query.toLowerCase())) })).filter((g) => g.items.length > 0);

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <p className="text-[16px] font-bold text-[#f8f8f8]">Help &amp; support</p>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-3">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] px-3.5 py-3">
          <IcSearch className="size-[15px]" stroke="rgba(255,255,255,0.4)" strokeWidth={1.6} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles"
            className="w-full bg-transparent text-[12px] text-[#f8f8f8] outline-none placeholder:text-white/40"
          />
        </div>

        <button onClick={onChat} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors active:bg-white/[0.05]">
          <span className="flex size-10 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(200,255,70,0.12)" }}>
            <IcChat className="size-[17px]" stroke={ACCENT} strokeWidth={1.6} />
          </span>
          <span className="min-w-0 flex-1">
            <p className="text-[13px] font-bold text-[#f8f8f8]">Chat with support</p>
            <p className="mt-0.5 text-[10px] text-white/50">Typical reply time: under 2 hours</p>
          </span>
          <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
        </button>

        {filtered.map((g) => (
          <div key={g.group}>
            <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">{g.group}</p>
            <div className="mt-2 flex flex-col gap-2">
              {g.items.map(([q, a]) => (
                <FaqRow key={q} q={q} a={a} open={openQ === q} onToggle={() => setOpenQ((o) => (o === q ? null : q))} />
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-center text-[12px] text-white/40">No articles match "{query}".</p>}

        <p className="pb-2 text-center text-[10px] text-white/30">MATCHD for Candidates · v1.4.0</p>
      </div>
      <HomeIndicator />
    </div>
  );
}

function AppliedSuccessModal({ job, onDone }: { job: Job; onDone: () => void }) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-8">
      <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onDone} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className="relative w-full rounded-[24px] border border-white/10 bg-[#0f0f0f] p-6 text-center"
      >
        <div className="mx-auto flex size-[60px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
          <img src={iconApplyCheck} alt="" className="size-[26px]" />
        </div>
        <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Successfully applied!</h2>
        <p className="mt-2 text-[13px] leading-[1.5] text-white/55">
          Your application for <span className="font-bold text-[#f8f8f8]">{job.title}</span> at {job.company} is on its way.
        </p>
        <button onClick={onDone} className="mt-5 w-full rounded-full py-3.5 text-[15px] font-bold text-black transition-transform active:scale-[0.98]" style={{ backgroundColor: ACCENT }}>
          Start exploring
        </button>
      </motion.div>
    </div>
  );
}

/* -------------------------------- App ------------------------------- */

export default function CandidateApp({ onLogout, onSwitchRole, initialClipName }: { onLogout: () => void; onSwitchRole: () => void; initialClipName?: string }) {
  const [tab, setTab] = useState<Tab>("discover");

  const [deck, setDeck] = useState<Job[]>(JOBS);
  const [history, setHistory] = useState<{ job: Job; bucket: "thisIsMe" | "archived" | null }[]>([]);
  const [thisIsMe, setThisIsMe] = useState<string[]>(["na-adh"]);
  const [archived, setArchived] = useState<string[]>(["bw-rc2"]);
  const [applications, setApplications] = useState<Application[]>([
    { jobId: "fds-adh", status: "Interview", clip: "Intro", appliedAgo: "3d ago" },
    { jobId: "gro-mr", status: "Offer", clip: "Guest Service Story", appliedAgo: "6d ago" },
    { jobId: "hks-hj", status: "Viewed", clip: "Sales Introduction", appliedAgo: "1d ago" },
  ]);

  const [profileId, setProfileJobId] = useState<string | null>(null);
  const [appliedJobId, setAppliedJobId] = useState<string | null>(null);

  const [convos, setConvos] = useState<Convo[]>(CONVOS);
  const [chatId, setChatId] = useState<string | null>(null);
  const [msgsByConvo, setMsgsByConvo] = useState<Record<string, ChatMsg[]>>({});
  const [suggestTimeOpen, setSuggestTimeOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const [name, setName] = useState("Sara Al-Fahad");
  const [headline, setHeadline] = useState("Front Desk Supervisor");
  const [location, setLocation] = useState("Riyadh, SA");
  const [bio, setBio] = useState(
    "Guest-service focused front desk professional with 3 years across two hotel groups in Jeddah and Riyadh. Fluent in Arabic and English, calm under pressure during peak check-in hours.",
  );
  const [skills, setSkills] = useState(["Guest service", "Arabic", "English", "POS systems", "Weekend shifts"]);
  const [videos, setVideos] = useState<VideoClip[]>([
    { name: initialClipName || "Intro", duration: "0:42", recordedAgo: "just now" },
    { name: "Guest Service Story", duration: "1:10", recordedAgo: "4 days ago" },
    { name: "Sales Introduction", duration: "0:55", recordedAgo: "1 week ago" },
  ]);

  const [messagesReturnTab, setMessagesReturnTab] = useState<Tab>("discover");
  const [notifCenterOpen, setNotifCenterOpen] = useState(false);
  const [profileSub, setProfileSub] = useState<"notifications" | "privacy" | "help" | null>(null);

  const badge = convos.filter((c) => c.unread).length;

  function decide(a: JobAction) {
    const top = deck[0];
    if (!top) return;
    setDeck((d) => d.slice(1));
    if (a === "thisIsMe") {
      setHistory((h) => [...h, { job: top, bucket: "thisIsMe" }]);
      setThisIsMe((t) => [top.id, ...t.filter((id) => id !== top.id)]);
    } else if (a === "archive") {
      setHistory((h) => [...h, { job: top, bucket: "archived" }]);
      setArchived((t) => [top.id, ...t.filter((id) => id !== top.id)]);
    } else if (a === "apply") {
      setHistory((h) => [...h, { job: top, bucket: null }]);
      setProfileJobId(top.id);
    } else {
      setHistory((h) => [...h, { job: top, bucket: null }]);
    }
  }

  function undo() {
    setHistory((h) => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setDeck((d) => [last.job, ...d]);
      if (last.bucket === "thisIsMe") setThisIsMe((t) => t.filter((id) => id !== last.job.id));
      if (last.bucket === "archived") setArchived((t) => t.filter((id) => id !== last.job.id));
      return h.slice(0, -1);
    });
  }

  function openJob(id: string) {
    setProfileJobId(id);
  }

  function applyToJob(jobId: string, clip: string) {
    setApplications((apps) => {
      if (apps.some((a) => a.jobId === jobId)) return apps;
      return [{ jobId, status: "Applied", clip, appliedAgo: "just now" }, ...apps];
    });
    setThisIsMe((t) => t.filter((id) => id !== jobId));
    setProfileJobId(null);
    setAppliedJobId(jobId);
  }

  function dismissAppliedModal() {
    setAppliedJobId(null);
    setTab("discover");
  }

  function withdraw(jobId: string) {
    setApplications((apps) => apps.filter((a) => a.jobId !== jobId));
  }

  function openConvoForJob(jobId: string) {
    const convo = convos.find((c) => c.jobId === jobId);
    if (convo) {
      setChatId(convo.id);
      setMessagesReturnTab(tab);
      setConvos((cs) => cs.map((c) => (c.id === convo.id ? { ...c, unread: false } : c)));
    } else {
      setTab("messages");
    }
  }

  function sendMsg(text: string) {
    if (!chatId) return;
    setMsgsByConvo((m) => ({ ...m, [chatId]: [...(m[chatId] ?? []), { id: nextMsgId(), from: "me", text }] }));
    window.setTimeout(() => {
      setMsgsByConvo((m) => ({
        ...m,
        [chatId]: [...(m[chatId] ?? []), { id: nextMsgId(), from: "them", text: "Thanks for the update — I'll follow up shortly." }],
      }));
    }, 900);
  }

  function acceptInterview() {
    if (!chatId) return;
    setConvos((cs) => cs.map((c) => (c.id === chatId ? { ...c, interview: "confirmed" } : c)));
    setMsgsByConvo((m) => ({ ...m, [chatId]: [...(m[chatId] ?? []), { id: nextMsgId(), from: "system", text: "INTERVIEW CONFIRMED" }] }));
  }

  function declineInterview() {
    if (!chatId) return;
    setConvos((cs) => cs.map((c) => (c.id === chatId ? { ...c, interview: "none" } : c)));
  }

  function sendNewTime(slot: { day: string; time: string }) {
    if (!chatId) return;
    setConvos((cs) => cs.map((c) => (c.id === chatId ? { ...c, interview: "requested", proposedBy: "candidate", day: slot.day, time: slot.time } : c)));
    setMsgsByConvo((m) => ({ ...m, [chatId]: [...(m[chatId] ?? []), { id: nextMsgId(), from: "me", text: `Would ${slot.day} at ${slot.time} work instead?` }] }));
    setSuggestTimeOpen(false);
  }

  const activeConvo = chatId ? convos.find((c) => c.id === chatId) ?? null : null;
  const activeJob = profileId ? jobById(profileId) : null;

  return (
    <div className="flex size-full flex-col bg-black">
      <div className="relative flex-1 overflow-hidden">
        {tab === "discover" && (
          <DiscoverScreen deck={deck} history={history.length} onDecide={decide} onUndo={undo} onOpen={openJob} onBell={() => setNotifCenterOpen(true)} />
        )}
        {tab === "dashboard" && (
          <DashboardScreen
            applications={applications}
            thisIsMe={thisIsMe}
            archived={archived}
            onOpenJob={openJob}
            onApply={openJob}
            onRestore={(id) => setArchived((a) => a.filter((x) => x !== id))}
            onWithdraw={withdraw}
            onMessage={openConvoForJob}
            onChat={() => setTab("messages")}
            onBell={() => setNotifCenterOpen(true)}
          />
        )}
        {tab === "messages" && <MessagesListScreen convos={convos} onBack={() => setTab("discover")} onOpen={(id) => setChatId(id)} />}
        {tab === "profile" && (
          <ProfileScreen
            name={name}
            headline={headline}
            location={location}
            bio={bio}
            skills={skills}
            videos={videos}
            onUpdateProfile={(v) => {
              setName(v.name);
              setHeadline(v.headline);
              setLocation(v.location);
            }}
            onUpdateBio={setBio}
            onAddSkill={(s) => setSkills((sk) => [...sk, s])}
            onRemoveSkill={(s) => setSkills((sk) => sk.filter((x) => x !== s))}
            onAddVideo={(vname) => setVideos((vs) => [...vs, { name: vname, duration: "0:38", recordedAgo: "just now" }])}
            onNotifications={() => setProfileSub("notifications")}
            onPrivacy={() => setProfileSub("privacy")}
            onHelp={() => setProfileSub("help")}
            onLogout={onLogout}
            onSwitchRole={onSwitchRole}
          />
        )}

      </div>

      <AnimatePresence>{appliedJobId && <AppliedSuccessModal job={jobById(appliedJobId)} onDone={dismissAppliedModal} />}</AnimatePresence>

      <TabBar tab={tab} onTab={setTab} badge={badge} />
      <HomeIndicator />

      {/* job detail layer */}
      <AnimatePresence>
        {activeJob && (
          <motion.div key="jobdetail" className="absolute inset-0 z-40 bg-black" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 360, damping: 40 }}>
            <JobDetailScreen
              job={activeJob}
              flagged={thisIsMe.includes(activeJob.id)}
              videos={videos}
              onBack={() => setProfileJobId(null)}
              onApply={(clip) => applyToJob(activeJob.id, clip)}
              onToggleThisIsMe={() =>
                setThisIsMe((t) => (t.includes(activeJob.id) ? t.filter((id) => id !== activeJob.id) : [activeJob.id, ...t]))
              }
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* chat layer */}
      <AnimatePresence>
        {activeConvo && (
          <motion.div key="chatlayer" className="absolute inset-0 z-40 bg-black" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 360, damping: 40 }}>
            <ChatScreen
              convo={activeConvo}
              msgs={msgsByConvo[activeConvo.id] ?? []}
              onBack={() => setChatId(null)}
              onOptions={() => setOptionsOpen(true)}
              onSend={sendMsg}
              onAccept={acceptInterview}
              onDecline={declineInterview}
              onNewTime={() => setSuggestTimeOpen(true)}
            />
            <AnimatePresence>
              {suggestTimeOpen && <SuggestNewTimeSheet key="suggest" onClose={() => setSuggestTimeOpen(false)} onSend={sendNewTime} />}
              {optionsOpen && (
                <ConversationOptionsSheet
                  key="options"
                  onClose={() => setOptionsOpen(false)}
                  onBlock={() => {
                    setOptionsOpen(false);
                    setBlocked(true);
                    setChatId(null);
                    window.setTimeout(() => setBlocked(false), 2200);
                  }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* notifications center */}
      <AnimatePresence>
        {notifCenterOpen && (
          <motion.div key="notiflayer" className="absolute inset-0 z-40 bg-black" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 360, damping: 40 }}>
            <NotificationsCenterScreen onBack={() => setNotifCenterOpen(false)} onClear={() => {}} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* profile sub-screens */}
      <AnimatePresence>
        {profileSub && (
          <motion.div key="profilesublayer" className="absolute inset-0 z-40 bg-black" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 360, damping: 40 }}>
            {profileSub === "notifications" && <NotificationPreferencesScreen onBack={() => setProfileSub(null)} />}
            {profileSub === "privacy" && <PrivacyDataScreen onBack={() => setProfileSub(null)} />}
            {profileSub === "help" && (
              <HelpSupportScreen
                onBack={() => setProfileSub(null)}
                onChat={() => {
                  setProfileSub(null);
                  setTab("messages");
                }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {blocked && (
        <div className="pointer-events-none absolute inset-x-5 top-3 z-50 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] p-3">
          <IcCheck className="size-[16px] shrink-0" stroke={ACCENT} strokeWidth={2.4} />
          <p className="text-[13px] font-bold text-[#f8f8f8]">Conversation blocked.</p>
        </div>
      )}
    </div>
  );
}
