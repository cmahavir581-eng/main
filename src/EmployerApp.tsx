import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import imgLayla from "./assets/candidates/layla.png";
import imgOmar from "./assets/candidates/omar.png";
import imgNoor from "./assets/candidates/noor.png";
import imgYousef from "./assets/candidates/yousef.png";
import imgHuda from "./assets/candidates/huda.png";
import imgRami from "./assets/candidates/rami.png";
import imgFatima from "./assets/candidates/fatima.png";
import imgKhalid from "./assets/candidates/khalid.png";
import logoMark from "./assets/brand/logo.svg";

/* ------------------------------------------------------------------ *
 * MATCHD — employer discovery (Tinder-style deck + shortlist)
 * ------------------------------------------------------------------ */

const ACCENT = "#c8ff46";

type PlanId = "free" | "starter" | "growth" | "scale";
const PLAN_RANK: Record<PlanId, number> = { free: 0, starter: 1, growth: 2, scale: 3 };
const PLAN_LABEL: Record<PlanId, string> = { free: "Free", starter: "Starter", growth: "Growth", scale: "Scale" };
const PLAN_ROLE_LIMIT: Record<PlanId, number> = { free: 1, starter: 3, growth: 10, scale: Infinity };
const PLAN_SEAT_LIMIT: Record<PlanId, number> = { free: 1, starter: 1, growth: 3, scale: Infinity };
const PLAN_PRICE: Record<PlanId, string> = { free: "SAR 0", starter: "SAR 299/mo", growth: "SAR 899/mo", scale: "SAR 2,499/mo" };
function aiChatUnlocked(plan: PlanId) {
  return plan !== "free";
}
function teamAnalyticsUnlocked(plan: PlanId) {
  return plan === "growth" || plan === "scale";
}
function apiSsoUnlocked(plan: PlanId) {
  return plan === "scale";
}

type Bucket = "liked" | "top" | "archived";

type WhyMatch = { time: string; label: string; quote: string };

type Candidate = {
  id: string;
  name: string;
  role: string;
  location: string;
  exp: string;
  photo: string;
  blurb: string;
  tags: string[];
  summary: string;
  why: WhyMatch[];
  skills: string[];
  transcript: string;
  cv: { name: string; size: string };
  status?: string;
  availability: string;
  languages: string;
  salary: string;
  matchPct: string;
  ev: { cv: string; video: string; combined: string };
};

const RECRUIT_STAGES = ["New", "Contacted", "Interview", "Offer", "Hired", "Rejected"];

const CANDIDATES: Candidate[] = [
  {
    id: "layla",
    name: "Layla Hassan",
    role: "Floor & Guest Service",
    location: "Jeddah",
    exp: "3 years",
    photo: imgLayla,
    blurb: "Guests remember how you made them feel.",
    tags: ["Jeddah", "3 years", "Guest service"],
    summary:
      "Layla has 3 years of front-of-house experience across two cafés in Jeddah, most recently as a shift lead handling guest complaints and peak-hour service. Her intro video shows confident, structured storytelling — she answers with a clear situation → action → result pattern rather than vague claims, and volunteers a concrete example without being asked twice.",
    why: [
      {
        time: "0:18",
        label: "Concrete example",
        quote:
          "“Last summer a guest's order came out wrong during our busiest hour — I remade it myself, comped their coffee, and checked back before they left.”",
      },
      {
        time: "0:05",
        label: "Experience",
        quote: "“I've been doing this for three years now, most recently leading the morning shift.”",
      },
    ],
    skills: ["Guest service", "AR/EN bilingual", "POS systems", "Upselling", "Conflict de-escalation"],
    transcript: "“…I learned that speed matters, but listening matters more. That's what I'd bring to your team from day one.”",
    cv: { name: "Layla_Hassan_CV.pdf", size: "240 KB" },
    status: "Interview",
    availability: "Immediate",
    languages: "Arabic, English",
    salary: "SAR 3,200/mo",
    matchPct: "96%",
    ev: {
      cv: "3 years in floor & guest service with Guest service and AR/EN bilingual skills.",
      video: "Confident, structured storytelling with a concrete recovery example.",
      combined: "Overall evidence supports the 96% role-fit signal; the final hiring decision remains human.",
    },
  },
  {
    id: "omar",
    name: "Omar Al-Zahrani",
    role: "Sales Associate",
    location: "Jeddah",
    exp: "2 years",
    photo: imgOmar,
    blurb: "Numbers are just conversations that closed.",
    tags: ["Jeddah", "2 years", "Retail"],
    summary:
      "Omar brings 2 years of retail sales with a consistent record of hitting monthly targets. His video is energetic and outcome-focused — he leads with metrics but backs them with the behaviour behind the result, which reads as coachable rather than boastful.",
    why: [
      { time: "0:12", label: "Ownership", quote: "“I treat every walk-in like they already said yes — my job is just to remove the reasons to say no.”" },
      { time: "0:31", label: "Result", quote: "“I was top of my store for upsell attach-rate two quarters running.”" },
    ],
    skills: ["Retail sales", "CRM", "Upselling", "Inventory", "AR/EN bilingual"],
    transcript: "“…the best salespeople listen twice as much as they pitch. I'd bring that discipline here.”",
    cv: { name: "Omar_AlZahrani_CV.pdf", size: "198 KB" },
    status: "Contacted",
    availability: "2 weeks",
    languages: "Arabic, English",
    salary: "SAR 3,500/mo",
    matchPct: "91%",
    ev: {
      cv: "2 years retail sales with consistent monthly target attainment.",
      video: "Energetic, metrics-led delivery backed by the behaviour behind results.",
      combined: "Overall evidence supports the 91% role-fit signal; the final hiring decision remains human.",
    },
  },
  {
    id: "noor",
    name: "Noor Khalid",
    role: "Barista · Early Career",
    location: "Jeddah",
    exp: "Entry",
    photo: imgNoor,
    blurb: "New to the craft, serious about the details.",
    tags: ["Jeddah", "Entry", "Barista"],
    summary:
      "Noor is early-career but exceptionally prepared. Though light on formal experience, her video shows genuine curiosity about specialty coffee and a service instinct that's hard to teach — she describes remembering regulars' orders unprompted.",
    why: [
      { time: "0:09", label: "Attitude", quote: "“I'd rather ask a question than guess and get someone's drink wrong.”" },
      { time: "0:22", label: "Initiative", quote: "“I already learned latte art at home on weekends before I even applied.”" },
    ],
    skills: ["Specialty coffee", "Latte art", "Cash handling", "AR/EN bilingual"],
    transcript: "“…I know I'm just starting out, but nobody will outwork me on learning the menu.”",
    cv: { name: "Noor_Khalid_CV.pdf", size: "156 KB" },
    status: "New",
    availability: "Immediate",
    languages: "Arabic, English",
    salary: "SAR 2,600/mo",
    matchPct: "78%",
    ev: {
      cv: "Early-career barista with latte-art practice and cash handling.",
      video: "Genuine curiosity about specialty coffee and a strong service instinct.",
      combined: "Overall evidence supports the 78% role-fit signal; the final hiring decision remains human.",
    },
  },
  {
    id: "yousef",
    name: "Yousef Mansour",
    role: "Shift Supervisor",
    location: "Riyadh",
    exp: "5 years",
    photo: imgYousef,
    blurb: "A calm shift is a well-run shift.",
    tags: ["Riyadh", "5 years", "Leadership"],
    summary:
      "Yousef has 5 years in hospitality with 2 in a supervisory role, managing rotas and closing procedures for a 12-person team. His video is measured and process-oriented — strong on operations, slightly less on the guest-facing warmth some roles need.",
    why: [
      { time: "0:15", label: "Leadership", quote: "“I cover the station nobody wants first — the team follows what they see, not what they're told.”" },
      { time: "0:40", label: "Operations", quote: "“I rebuilt our closing checklist and cut wrap-up time by fifteen minutes a night.”" },
    ],
    skills: ["Team leadership", "Scheduling", "Food safety", "Inventory", "Conflict de-escalation"],
    transcript: "“…leadership is mostly showing up steady when everything else isn't.”",
    cv: { name: "Yousef_Mansour_CV.pdf", size: "312 KB" },
    status: "Rejected",
    availability: "1 month",
    languages: "Arabic, English",
    salary: "SAR 4,200/mo",
    matchPct: "88%",
    ev: {
      cv: "5 years hospitality, 2 supervising rotas and closing for a 12-person team.",
      video: "Measured, process-oriented delivery; strong on operations.",
      combined: "Overall evidence supports the 88% role-fit signal; the final hiring decision remains human.",
    },
  },
  {
    id: "sara",
    name: "Sara Otaibi",
    role: "Guest Relations Officer",
    location: "Dammam",
    exp: "4 years",
    photo: imgNoor,
    blurb: "Turning a complaint into a comeback.",
    tags: ["Dammam", "4 years", "Guest relations"],
    summary:
      "Sara specialises in guest recovery, with 4 years turning escalations into retained customers. Her video is warm and precise — she frames problems as opportunities and quantifies the loyalty impact of good recovery.",
    why: [
      { time: "0:20", label: "Recovery", quote: "“An upset guest handled well tips better than a happy one — that's not luck, it's a system.”" },
      { time: "0:33", label: "Result", quote: "“My recovery follow-ups brought back roughly a third of one-star reviewers.”" },
    ],
    skills: ["Guest recovery", "CRM", "AR/EN bilingual", "Complaints", "Loyalty programs"],
    transcript: "“…people don't remember the mistake, they remember how fast you owned it.”",
    cv: { name: "Sara_Otaibi_CV.pdf", size: "221 KB" },
    status: "New",
    availability: "2 weeks",
    languages: "Arabic, English",
    salary: "SAR 3,400/mo",
    matchPct: "90%",
    ev: {
      cv: "4 years guest recovery turning escalations into retained customers.",
      video: "Warm, precise framing of problems as loyalty opportunities.",
      combined: "Overall evidence supports the 90% role-fit signal; the final hiring decision remains human.",
    },
  },
];

/* ------------------------------ chrome ------------------------------ */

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
const IcPerson = (p: IP) => (<Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" /></Svg>);
const IcTeam = (p: IP) => (<Svg {...p}><circle cx="8.5" cy="8" r="3.2" /><circle cx="16.5" cy="9.4" r="2.6" /><path d="M3 20c0-3.4 2.6-5.2 5.5-5.2S14 16.6 14 20" /><path d="M14.8 20c0-2.6 1.8-4.4 4.2-4.8" /></Svg>);
const IcBuilding = (p: IP) => (<Svg {...p}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M9 21v-4h6v4M8 7.5h1M8 11.5h1M8 15.5h1M15 7.5h1M15 11.5h1" /></Svg>);
const IcPlug = (p: IP) => (<Svg {...p}><path d="M9 2v6M15 2v6M6.5 8h11v3a5.5 5.5 0 0 1-11 0z" /><path d="M12 16.5V21" /></Svg>);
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
const IcShortlist = ({ className = "size-[22px]", stroke = "#f8f8f8" }: IP) => (
  <svg className={className} viewBox="0 0 20 20" fill={stroke}>
    <path d="M16.47 15.1801L14.4088 17.2413L13.4256 16.2588C13.368 16.1991 13.299 16.1515 13.2228 16.1187C13.1465 16.086 13.0645 16.0688 12.9815 16.068C12.8985 16.0673 12.8162 16.0831 12.7394 16.1145C12.6626 16.146 12.5928 16.1924 12.5341 16.2511C12.4755 16.3097 12.429 16.3795 12.3976 16.4563C12.3662 16.5332 12.3504 16.6155 12.3511 16.6984C12.3518 16.7814 12.3691 16.8634 12.4018 16.9397C12.4346 17.0159 12.4822 17.0849 12.5419 17.1426L13.9669 18.5669C14.0248 18.6252 14.0936 18.6714 14.1695 18.7029C14.2453 18.7345 14.3266 18.7507 14.4088 18.7507C14.4909 18.7507 14.5722 18.7345 14.648 18.7029C14.7239 18.6714 14.7927 18.6252 14.8506 18.5669L17.3538 16.0638C17.4134 16.0062 17.4611 15.9372 17.4938 15.8609C17.5266 15.7847 17.5438 15.7027 17.5445 15.6197C17.5453 15.5367 17.5294 15.4544 17.498 15.3776C17.4666 15.3008 17.4202 15.231 17.3615 15.1723C17.3028 15.1136 17.233 15.0672 17.1562 15.0358C17.0794 15.0044 16.9971 14.9886 16.9141 14.9893C16.8311 14.99 16.7491 15.0072 16.6729 15.04C16.5966 15.0728 16.5277 15.1204 16.47 15.1801Z" />
    <path d="M3.45928 18.3419H10.5687C10.7344 18.3419 10.8934 18.276 11.0106 18.1588C11.1278 18.0416 11.1937 17.8826 11.1937 17.7169C11.1937 17.5511 11.1278 17.3921 11.0106 17.2749C10.8934 17.1577 10.7344 17.0919 10.5687 17.0919H3.45928C3.34808 17.0925 3.23826 17.0672 3.1385 17.0181C3.03873 16.969 2.95175 16.8974 2.88441 16.8089C2.81707 16.7204 2.77122 16.6175 2.75048 16.5082C2.72974 16.399 2.73468 16.2864 2.7649 16.1794L3.4649 13.7169C3.66916 13.0022 4.10036 12.3734 4.6934 11.9254C5.28644 11.4773 6.00913 11.2343 6.7524 11.2331H10.3793C10.3972 11.234 10.4151 11.2348 10.433 11.2356C10.4599 11.2369 10.4693 11.2331 10.4874 11.2331H14.1168C14.8073 11.2316 15.4819 11.44 16.0513 11.8307C16.6207 12.2214 17.0578 12.7758 17.3049 13.4206C17.3651 13.5751 17.4841 13.6994 17.6359 13.7661C17.7877 13.8328 17.9598 13.8364 18.1143 13.7762C18.2688 13.7161 18.393 13.597 18.4597 13.4452C18.5264 13.2934 18.5301 13.1214 18.4699 12.9669C17.7637 11.1544 16.0549 9.98312 14.1168 9.98312H13.7293C14.2621 9.51637 14.6891 8.9412 14.9818 8.29611C15.2744 7.65102 15.4259 6.95087 15.4262 6.2425C15.4262 3.48937 13.1862 1.25 10.433 1.25C7.6799 1.25 5.44053 3.48937 5.44053 6.2425C5.44076 6.95087 5.59226 7.65102 5.8849 8.29611C6.17753 8.9412 6.60456 9.51637 7.1374 9.98312H6.7524C4.67303 9.98312 2.82553 11.3788 2.2624 13.3763L1.5624 15.84C1.39365 16.44 1.5124 17.0675 1.8874 17.5619C2.07064 17.8054 2.30824 18.0027 2.58125 18.1381C2.85427 18.2736 3.15452 18.3433 3.45928 18.3419ZM6.69115 6.2425C6.69053 4.17937 8.3699 2.5 10.433 2.5C12.4962 2.5 14.1762 4.17937 14.1762 6.2425C14.175 7.22526 13.7876 8.16818 13.0975 8.86793C12.4075 9.56768 11.47 9.9682 10.4874 9.98312H10.3793C9.39663 9.9682 8.45921 9.56768 7.76916 8.86793C7.07912 8.16818 6.69172 7.22526 6.69053 6.2425" />
  </svg>
);

const IcCalendar = (p: IP) => (<Svg {...p}><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 9h16M8 3v4M16 3v4" /></Svg>);
const IcSend = (p: IP) => (<Svg {...p} fill={p.fill ?? "none"}><path d="M4 12l16-8-6 16-3-6-7-2z" /></Svg>);
const IcSparkle = (p: IP) => (<Svg {...p} fill={p.fill ?? p.stroke} stroke="none"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></Svg>);
const IcChevL = (p: IP) => (<Svg {...p}><path d="M15 5l-7 7 7 7" /></Svg>);
const IcChevR = (p: IP) => (<Svg {...p}><path d="M9 5l7 7-7 7" /></Svg>);
const IcChevD = (p: IP) => (<Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>);
const IcSearch = (p: IP) => (<Svg {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></Svg>);
const IcFlag = (p: IP) => (<Svg {...p}><path d="M6 21V4h11l-2 4 2 4H6" /></Svg>);
const IcBlockCircle = (p: IP) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M6 6l12 12" /></Svg>);
const IcMug = (p: IP) => (<Svg {...p}><path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" /><path d="M16 9h2a2 2 0 0 1 0 6h-2" /><path d="M8 3v2M11 3v2" /></Svg>);
const IcHeart = (p: IP) => (<Svg {...p}><path d="M12 20s-7-4.5-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.5 12 20 12 20z" /></Svg>);
const IcTrash = (p: IP) => (<Svg {...p}><path d="M5 7h14M10 7V5h4v2M6 7l1 13h10l1-13" /></Svg>);
const IcVideo = (p: IP) => (<Svg {...p}><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3z" /></Svg>);
const IcPlus = (p: IP) => (<Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M12 5v14M5 12h14" /></Svg>);
const IcEdit = (p: IP) => (<Svg {...p}><path d="M4 20h4l10-10-4-4L4 16z" /><path d="M14 6l4 4" /></Svg>);
const IcCopy = (p: IP) => (<Svg {...p}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></Svg>);
const IcPause = (p: IP) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M9 8v8M15 8v8" /></Svg>);

/* ------------------------------ deck -------------------------------- */

type Action = "pass" | "like" | "super" | "archive";

function SwipeCard({
  cand,
  onDecision,
  onInfo,
  onAiRank,
  unlocked,
  priority,
}: {
  cand: Candidate;
  onDecision: (a: Action) => void;
  onInfo: () => void;
  onAiRank: () => void;
  unlocked: boolean;
  priority: boolean;
}) {
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);
  const [fly, setFly] = useState<{ x: number; y: number; opacity: number } | null>(null);
  const [pending, setPending] = useState<Action | null>(null);

  function trigger(a: Action) {
    setPending(a);
    if (a === "like") setFly({ x: 520, y: -40, opacity: 0 });
    else if (a === "pass") setFly({ x: -520, y: -40, opacity: 0 });
    else if (a === "super") setFly({ x: 0, y: -700, opacity: 0 });
    else setFly({ x: 0, y: 700, opacity: 0 });
  }

  const rot = fly ? (fly.x / 20) : dx / 22;
  const horiz = Math.abs(dx) > Math.abs(dy);
  const likeOp = horiz ? Math.max(0, Math.min(1, dx / 110)) : 0;
  const passOp = horiz ? Math.max(0, Math.min(1, -dx / 110)) : 0;
  const superOp = !horiz ? Math.max(0, Math.min(1, -dy / 130)) : 0;
  const archiveOp = !horiz ? Math.max(0, Math.min(1, dy / 130)) : 0;

  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      style={{ rotate: `${rot}deg` }}
      drag={!pending}
      dragElastic={0.5}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDrag={(_, info) => {
        setDx(info.offset.x);
        setDy(info.offset.y);
      }}
      onDragEnd={(_, info) => {
        const { x, y } = info.offset;
        const vert = Math.abs(y) > Math.abs(x);
        if (vert && y < -110) trigger("super");
        else if (vert && y > 130) trigger("archive");
        else if (x > 120) trigger("like");
        else if (x < -120) trigger("pass");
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
      <div className="relative flex size-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#0f0f0f]">
        {/* video / portrait */}
        <div className="relative flex-1 overflow-hidden">
          <img src={cand.photo} alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.15) 55%, rgba(15,15,15,0.98) 100%)" }} />

          {priority && (
            <div className="absolute left-3 top-3 rounded-full px-2.5 py-1.5 text-[11px] font-bold text-black" style={{ backgroundColor: "rgba(159,143,255,0.92)" }}>
              ⚡ PRIORITY
            </div>
          )}

          {unlocked ? (
            <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur-sm">
              <span className="text-[11px] font-bold" style={{ color: ACCENT }}>
                {cand.matchPct} match
              </span>
            </div>
          ) : (
            <button
              onPointerDownCapture={(e) => e.stopPropagation()}
              onClick={onAiRank}
              className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur-sm transition-colors active:bg-black/75"
            >
              <IcLock className="size-[12px]" stroke={ACCENT} strokeWidth={2} />
              <span className="text-[11px] font-bold text-[#f8f8f8]">AI ranking</span>
            </button>
          )}

          <div className="absolute left-1/2 top-1/2 flex size-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 backdrop-blur-sm">
            <IcPlay className="size-[26px] ml-0.5" />
          </div>

          {/* swipe overlays */}
          <div className="pointer-events-none absolute left-4 top-4 rounded-lg border-2 px-3 py-1 text-[18px] font-bold" style={{ borderColor: ACCENT, color: ACCENT, opacity: likeOp, transform: "rotate(-12deg)" }}>
            SHORTLIST
          </div>
          <div className="pointer-events-none absolute right-4 top-4 rounded-lg border-2 px-3 py-1 text-[18px] font-bold" style={{ borderColor: "#ff5b5b", color: "#ff5b5b", opacity: passOp, transform: "rotate(12deg)" }}>
            PASS
          </div>
          <div className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 rounded-lg border-2 px-3 py-1 text-[16px] font-bold" style={{ borderColor: "#a78bfa", color: "#a78bfa", opacity: superOp }}>
            TOP PICK
          </div>
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-lg border-2 px-3 py-1 text-[16px] font-bold" style={{ borderColor: "#f8f8f8", color: "#f8f8f8", opacity: archiveOp }}>
            ARCHIVE
          </div>
        </div>

        {/* info block */}
        <div className="relative flex flex-col gap-2 px-4 pb-4 pt-3">
          <p className="text-[11px] font-bold uppercase tracking-[1.6px]" style={{ color: ACCENT }}>
            {cand.role}
          </p>
          <h2 className="font-display text-[24px] font-bold leading-none text-[#f8f8f8]">{cand.name}</h2>
          <p className="text-[13px] text-white/55">{cand.blurb}</p>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {cand.tags.map((t, i) => (
              <span
                key={t}
                className="rounded-md px-2 py-1 text-[11px] font-semibold"
                style={
                  i < 2
                    ? { backgroundColor: "rgba(200,255,70,0.14)", color: "#d6ff7a" }
                    : { backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }
                }
              >
                {t}
              </span>
            ))}
          </div>

          <button
            onPointerDownCapture={(e) => e.stopPropagation()}
            onClick={onInfo}
            className="mt-1 flex w-full items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3 text-left transition-colors hover:bg-[#191919]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
                AI summary
              </p>
              <p className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-white/55">{cand.summary}</p>
            </div>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
              <IcInfo className="size-[18px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.6} />
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ActionButton({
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

/* ---------------------------- Filter sheet -------------------------- */

const FILTERS = {
  ROLE: ["All live roles", "Front Desk Supervisor", "Guest Relations Officer", "Night Auditor"],
  LOCATION: ["All locations", "Jeddah", "Riyadh", "Dammam"],
  EXPERIENCE: ["All levels", "Entry", "1-3 years", "3+ years"],
  "MATCH SCORE": ["Any", "80%", "90%+"],
};

function FilterSheet({ onClose, count }: { onClose: () => void; count: number }) {
  const [sel, setSel] = useState<Record<string, string>>({
    ROLE: "All live roles",
    LOCATION: "Jeddah",
    EXPERIENCE: "1-3 years",
    "MATCH SCORE": "Any",
  });
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[22px] font-bold text-[#f8f8f8]">Filters</h2>
        <button
          onClick={() =>
            setSel({ ROLE: "All live roles", LOCATION: "All locations", EXPERIENCE: "All levels", "MATCH SCORE": "Any" })
          }
          className="text-[14px] font-semibold text-white/45 transition-colors hover:text-white/80"
        >
          Reset
        </button>
      </div>
      <div className="mt-5 flex flex-col gap-5">
        {Object.entries(FILTERS).map(([group, opts]) => (
          <div key={group} className="flex flex-col gap-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[1.6px] text-white/40">{group}</p>
            <div className="flex flex-wrap gap-2">
              {opts.map((o) => {
                const on = sel[group] === o;
                return (
                  <button
                    key={o}
                    onClick={() => setSel((s) => ({ ...s, [group]: o }))}
                    className="rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors"
                    style={{
                      backgroundColor: on ? ACCENT : "#0f0f0f",
                      color: on ? "#000" : "rgba(255,255,255,0.7)",
                      border: on ? "none" : "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={onClose}
        className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
        style={{ backgroundColor: ACCENT }}
      >
        Show {count} candidates
      </button>
    </Sheet>
  );
}

/* --------------------------- AI role-fit signals --------------------- */

function skillScores(cand: Candidate) {
  const base = parseInt(cand.matchPct, 10);
  return cand.skills.slice(0, 4).map((skill, i) => ({ skill, score: Math.max(45, base - i * 6) }));
}

function RoleFitSignals({ cand, unlocked, onLock }: { cand: Candidate; unlocked: boolean; onLock: () => void }) {
  if (!unlocked) {
    return (
      <button
        onClick={onLock}
        className="mt-2 flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left"
        style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.05)" }}
      >
        <div className="flex size-10 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(200,255,70,0.12)" }}>
          <IcLock className="size-[18px]" stroke={ACCENT} strokeWidth={1.7} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-bold text-[#f8f8f8]">AI ranking</p>
          <p className="text-[12px] text-white/50">Score breakdown per skill requires Starter.</p>
        </div>
        <span className="rounded-full bg-white/[0.1] px-2.5 py-1.5 text-[10px] font-bold tracking-[0.5px] text-white/70">STARTER</span>
      </button>
    );
  }
  return (
    <div className="mt-2 rounded-2xl border border-white/[0.07] bg-[#141414] p-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-[#f8f8f8]">Overall match</p>
        <p className="font-display text-[18px] font-bold" style={{ color: ACCENT }}>
          {cand.matchPct}
        </p>
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        {skillScores(cand).map(({ skill, score }) => (
          <div key={skill}>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-white/60">{skill}</span>
              <span className="font-bold text-white/80">{score}%</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: ACCENT }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-[1.4] text-white/40">Based on job-related evidence in the CV and video intro only.</p>
    </div>
  );
}

/* --------------------------- AI Summary sheet ----------------------- */

function AiSummarySheet({
  cand,
  onClose,
  onShortlist,
  unlocked,
  onLock,
}: {
  cand: Candidate;
  onClose: () => void;
  onShortlist: () => void;
  unlocked: boolean;
  onLock: () => void;
}) {
  return (
    <Sheet onClose={onClose} tall>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img src={cand.photo} alt="" className="size-[42px] shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold text-[#f8f8f8]">{cand.name}</p>
            <p className="truncate text-[12px] text-white/50">
              {cand.role} · {cand.location}
            </p>
          </div>
        </div>
        {unlocked ? (
          <div className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5" style={{ backgroundColor: "rgba(200,255,70,0.14)" }}>
            <span className="text-[11px] font-bold" style={{ color: ACCENT }}>
              {cand.matchPct} match
            </span>
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.08] px-2.5 py-1.5">
            <IcLock className="size-[12px]" stroke={ACCENT} strokeWidth={2} />
            <span className="text-[11px] font-bold text-[#f8f8f8]">AI ranking</span>
          </div>
        )}
      </div>

      <div className="my-4 h-px w-full bg-white/10" />

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
          ⚡ AI Summary
        </p>
        <p className="text-[14px] leading-[1.55] text-white/70">{cand.summary}</p>
      </div>

      <p className="mt-6 text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
        Why this match
      </p>
      <div className="mt-2 flex flex-col gap-2">
        {cand.why.map((w) => (
          <div key={w.time} className="rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
            <span className="inline-block rounded-md bg-white/[0.08] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.8px] text-white/60">
              {w.time} · {w.label}
            </span>
            <p className="mt-2 text-[13px] leading-[1.45] text-white/65">{w.quote}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
        Extracted skills
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {cand.skills.map((s) => (
          <span key={s} className="rounded-full px-3 py-2 text-[12px] font-semibold" style={{ backgroundColor: "rgba(200,255,70,0.12)", color: "#d6ff7a" }}>
            {s}
          </span>
        ))}
      </div>

      <p className="mt-6 text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
        Role-fit signals
      </p>
      {unlocked ? (
        <RoleFitSignals cand={cand} unlocked onLock={onLock} />
      ) : (
        <button
          onClick={onLock}
          className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3 text-left"
        >
          <div className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcLock className="size-[16px]" stroke="rgba(255,255,255,0.6)" strokeWidth={1.6} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold text-[#f8f8f8]">AI ranking</p>
            <p className="text-[12px] text-white/50">Unlock numeric scores and role-fit signals with Starter.</p>
          </div>
          <span className="rounded-full bg-white/[0.08] px-2.5 py-1.5 text-[10px] font-bold tracking-[0.5px] text-white/70">STARTER</span>
        </button>
      )}

      <p className="mt-6 text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
        Transcript · AR ⇄ EN
      </p>
      <p className="mt-2 text-[13px] leading-[1.5] text-white/60">{cand.transcript}</p>

      <p className="mt-6 text-[11px] font-bold uppercase tracking-[1.4px]" style={{ color: ACCENT }}>
        Resume
      </p>
      <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06]">
          <IcDoc className="size-[18px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{cand.cv.name}</p>
          <p className="text-[12px] text-white/50">Uploaded at signup · {cand.cv.size}</p>
        </div>
        <span className="rounded-full bg-white/[0.1] px-3 py-1.5 text-[12px] font-semibold text-[#f8f8f8]">View CV</span>
      </div>

      <p className="mt-5 flex items-center gap-2 text-[11px] text-white/40">
        <IcInfo className="size-[13px]" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
        AI summary and resume view are included in your Free plan.
      </p>

      <button
        onClick={onShortlist}
        className="mt-5 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
        style={{ backgroundColor: ACCENT }}
      >
        Shortlist this candidate
      </button>
    </Sheet>
  );
}

function Sheet({ children, onClose, tall }: { children: React.ReactNode; onClose: () => void; tall?: boolean }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end">
      <motion.div
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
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

/* ------------------------------ Shortlist --------------------------- */

const SL_TABS = ["All", "Top Picks", "Likes", "Archived"] as const;
type SlTab = (typeof SL_TABS)[number];

function badgeFor(bucket: Bucket) {
  if (bucket === "top") return { label: "★ TOP PICK", color: "#a78bfa", bg: "rgba(167,139,250,0.15)" };
  if (bucket === "archived") return { label: "↓ ARCHIVED", color: "rgba(255,255,255,0.6)", bg: "rgba(255,255,255,0.08)" };
  return { label: "♥ LIKED", color: "#d6ff7a", bg: "rgba(200,255,70,0.14)" };
}

function ShortlistScreen({
  entries,
  selected,
  onToggle,
  onOpenProfile,
  onActions,
  onClearSel,
  onCompare,
  onLock,
  onChat,
  onBell,
  unlocked,
  planLabel,
}: {
  entries: { cand: Candidate; bucket: Bucket }[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onClearSel: () => void;
  onOpenProfile: (id: string) => void;
  onActions: (id: string) => void;
  onCompare: () => void;
  onLock: () => void;
  onChat: () => void;
  onBell: () => void;
  unlocked: boolean;
  planLabel: string;
}) {
  const [tab, setTab] = useState<SlTab>("All");
  const counts = {
    All: entries.length,
    "Top Picks": entries.filter((e) => e.bucket === "top").length,
    Likes: entries.filter((e) => e.bucket === "liked").length,
    Archived: entries.filter((e) => e.bucket === "archived").length,
  };
  const list = entries.filter((e) =>
    tab === "All" ? true : tab === "Top Picks" ? e.bucket === "top" : tab === "Likes" ? e.bucket === "liked" : e.bucket === "archived",
  );
  const selCount = list.filter((e) => selected.has(e.cand.id)).length;

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center justify-between px-5 pt-2">
        <h1 className="font-display text-[26px] font-bold text-[#f8f8f8]">Shortlist</h1>
        <div className="flex items-center gap-2">
          {selCount > 0 && (
            <button
              onClick={onClearSel}
              className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors active:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)" }}
            >
              Clear
            </button>
          )}
          <button
            onClick={onLock}
            className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors active:bg-white/10"
            style={{ borderColor: "rgba(200,255,70,0.4)", color: ACCENT }}
          >
            {planLabel}
          </button>
          <button onClick={onChat} className="relative flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcChat className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            <span className="absolute -right-0.5 -top-0.5 flex size-[15px] items-center justify-center rounded-full text-[9px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
              3
            </span>
          </button>
          <button onClick={onBell} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcBell className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <p className="px-5 pt-3 text-[15px] font-bold" style={{ color: ACCENT }}>
        {entries.length} candidate{entries.length === 1 ? "" : "s"}
      </p>

      <div className="flex gap-2 px-5 pt-3">
        {SL_TABS.map((t) => {
          const on = tab === t;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors"
              style={{
                backgroundColor: on ? "#f8f8f8" : "#0f0f0f",
                color: on ? "#000" : "rgba(255,255,255,0.6)",
                border: on ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {t}
              {counts[t] > 0 && t !== "All" ? ` ${counts[t]}` : t === "All" ? ` ${counts.All}` : ""}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-3" style={{ scrollbarWidth: "none" }}>
        {list.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 pb-20 text-center">
            <IcPerson className="size-[34px]" stroke="rgba(255,255,255,0.2)" strokeWidth={1.4} />
            <p className="text-[14px] text-white/40">Nothing here yet.</p>
            <p className="max-w-[220px] text-[12px] text-white/30">Swipe right or tap the green button on Discover to shortlist candidates.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {list.map(({ cand, bucket }) => {
              const b = badgeFor(bucket);
              const on = selected.has(cand.id);
              return (
                <div
                  key={cand.id}
                  className="flex items-center gap-3 rounded-2xl border p-3"
                  style={{ borderColor: bucket === "top" ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.08)", backgroundColor: "#0f0f0f" }}
                >
                  <button
                    onClick={() => onToggle(cand.id)}
                    aria-label="Select candidate"
                    className="flex size-[26px] shrink-0 items-center justify-center rounded-full transition-colors"
                    style={{ backgroundColor: on ? ACCENT : "transparent", border: on ? "none" : "1.5px solid rgba(255,255,255,0.25)" }}
                  >
                    {on && <IcCheck className="size-[14px]" stroke="#000" />}
                  </button>
                  <button onClick={() => onOpenProfile(cand.id)} className="min-w-0 flex-1 text-left">
                    <div className="flex items-center gap-3">
                      <img src={cand.photo} alt="" className="size-[46px] shrink-0 rounded-full object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-bold text-[#f8f8f8]">{cand.name}</p>
                        <p className="truncate text-[12px] text-white/50">
                          {cand.role} · {cand.location}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span className="rounded-md px-1.5 py-0.5 text-[10px] font-bold" style={{ color: b.color, backgroundColor: b.bg }}>
                            {b.label}
                          </span>
                          {cand.status && (
                            <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-white/50">{cand.status}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                  {unlocked ? (
                    <span className="shrink-0 text-[12px] font-bold" style={{ color: ACCENT }}>
                      {cand.matchPct}
                    </span>
                  ) : (
                    <button onClick={onLock} className="shrink-0 p-1">
                      <IcLock className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />
                    </button>
                  )}
                  <button onClick={() => onActions(cand.id)} className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-white/60">⋯</button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selCount >= 2 && (
        <div className="mx-5 mb-2 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3">
          <div>
            <p className="text-[13px] font-bold text-[#f8f8f8]">{selCount} selected</p>
            <p className="text-[11px] text-white/45">Ready to compare</p>
          </div>
          <button onClick={onCompare} className="rounded-full px-5 py-2.5 text-[13px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
            Compare
          </button>
        </div>
      )}
      {selCount === 1 && (
        <p className="px-5 pb-3 text-center text-[12px] text-white/40">Select one more candidate to compare.</p>
      )}
    </div>
  );
}

/* --------------------------- Candidate profile ---------------------- */

const PROFILE_TABS = ["Overview", "Evidence & CV", "Notes"] as const;
type ProfileTab = (typeof PROFILE_TABS)[number];

function ProfileTabs({ tab, onTab }: { tab: ProfileTab; onTab: (t: ProfileTab) => void }) {
  return (
    <div className="flex gap-2">
      {PROFILE_TABS.map((t) => {
        const on = tab === t;
        return (
          <button
            key={t}
            onClick={() => onTab(t)}
            className="flex-1 rounded-full py-2.5 text-[13px] font-bold transition-colors"
            style={{
              backgroundColor: on ? ACCENT : "#141414",
              color: on ? "#000" : "rgba(255,255,255,0.6)",
            }}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}

function IdentityRow({ cand, onLock, unlocked }: { cand: Candidate; onLock: () => void; unlocked: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <img src={cand.photo} alt="" className="size-[42px] shrink-0 rounded-full object-cover" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-bold text-[#f8f8f8]">{cand.name}</p>
        <p className="truncate text-[12px] text-white/50">{cand.role}</p>
      </div>
      {unlocked ? (
        <div className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5" style={{ backgroundColor: "rgba(200,255,70,0.14)" }}>
          <span className="text-[11px] font-bold" style={{ color: ACCENT }}>
            {cand.matchPct} match
          </span>
        </div>
      ) : (
        <button onClick={onLock} className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.08] px-2.5 py-1.5">
          <IcLock className="size-[12px]" stroke={ACCENT} strokeWidth={2} />
          <span className="text-[11px] font-bold text-[#f8f8f8]">AI ranking</span>
        </button>
      )}
    </div>
  );
}

function CandidateProfile({
  cand,
  onBack,
  onMessage,
  onCompare,
  onActions,
  onLock,
  onTopPick,
  isTopPick,
  unlocked,
}: {
  cand: Candidate;
  onBack: () => void;
  onMessage: () => void;
  onCompare: () => void;
  onActions: () => void;
  onLock: () => void;
  onTopPick: () => void;
  isTopPick: boolean;
  unlocked: boolean;
}) {
  const [tab, setTab] = useState<ProfileTab>("Overview");
  const [notes, setNotes] = useState<string[]>(["Great energy on the call, follow up about weekend availability before offer."]);
  const [draft, setDraft] = useState("");
  const first = cand.name.split(" ")[0];

  const details: [string, string][] = [
    ["Experience", cand.exp],
    ["Availability", cand.availability],
    ["Location", `${cand.location}, SA`],
    ["Languages", cand.languages],
    ["Expected salary", cand.salary],
    ["Current stage", cand.status ?? "New"],
  ];

  const evCards: [string, string, string, string][] = [
    ["CV", cand.ev.cv, "#c8ff46", "rgba(200,255,70,0.16)"],
    ["Video", cand.ev.video, "#a78bfa", "rgba(167,139,250,0.16)"],
    ["CV + Video", cand.ev.combined, "#f0b429", "rgba(240,180,41,0.16)"],
  ];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-2 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <p className="flex-1 text-[17px] font-bold text-[#f8f8f8]">Candidate profile</p>
        <button onClick={onActions} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[18px] text-white/70">
          ⋯
        </button>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-6 pt-2">
        {tab === "Overview" ? (
          <>
            <div className="relative overflow-hidden rounded-[22px] border border-white/10">
              <img src={cand.photo} alt="" className="aspect-[16/11] w-full object-cover object-top" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)" }} />
              {unlocked ? (
                <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur-sm">
                  <span className="text-[11px] font-bold" style={{ color: ACCENT }}>
                    {cand.matchPct} match
                  </span>
                </div>
              ) : (
                <button onClick={onLock} className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur-sm">
                  <IcLock className="size-[12px]" stroke={ACCENT} strokeWidth={2} />
                  <span className="text-[11px] font-bold text-[#f8f8f8]">AI ranking</span>
                </button>
              )}
              <div className="absolute left-1/2 top-1/2 flex size-[54px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 backdrop-blur-sm">
                <IcPlay className="ml-0.5 size-[22px]" />
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <h1 className="font-display text-[24px] font-bold leading-none text-[#f8f8f8]">{cand.name}</h1>
                <p className="mt-1.5 text-[13px] text-white/70">
                  {cand.role} · {cand.location}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onTopPick}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border py-3.5 text-[14px] font-bold transition-colors"
                style={isTopPick ? { borderColor: "rgba(167,139,250,0.5)", backgroundColor: "rgba(167,139,250,0.14)", color: "#a78bfa" } : { borderColor: "rgba(255,255,255,0.08)", backgroundColor: "#141414", color: "#f8f8f8" }}
              >
                <IcStar className="size-[16px]" stroke={isTopPick ? "#a78bfa" : "#f8f8f8"} strokeWidth={1.7} fill={isTopPick ? "#a78bfa" : "none"} /> {isTopPick ? "Top Pick ✓" : "Top Pick"}
              </button>
              <button onClick={onCompare} className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#141414] py-3.5 text-[14px] font-bold text-[#f8f8f8]">
                <IcGrid className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.7} /> Compare
              </button>
            </div>

            <button onClick={onMessage} className="flex w-full items-center justify-center gap-2 rounded-full py-4 text-[16px] font-bold text-black transition-transform active:scale-[0.98]" style={{ backgroundColor: ACCENT }}>
              <IcChat className="size-[19px]" stroke="#000" strokeWidth={1.8} /> Message
            </button>

            <ProfileTabs tab={tab} onTab={setTab} />

            <div>
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">RECRUITMENT STAGE</p>
              <div onMouseDown={dragScroll} className="no-scrollbar mt-3 flex cursor-grab gap-2 overflow-x-auto select-none active:cursor-grabbing">
                {RECRUIT_STAGES.map((s) => {
                  const on = s === (cand.status ?? "New");
                  return (
                    <span
                      key={s}
                      className="shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold"
                      style={{ backgroundColor: on ? ACCENT : "#141414", color: on ? "#000" : "rgba(255,255,255,0.55)" }}
                    >
                      {s}
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">CANDIDATE DETAILS</p>
              <div className="mt-2 flex flex-col">
                {details.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-b border-white/[0.06] py-3.5">
                    <span className="text-[13px] text-white/50">{k}</span>
                    <span className="text-[14px] font-bold text-[#f8f8f8]">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <IdentityRow cand={cand} onLock={onLock} unlocked={unlocked} />
            <ProfileTabs tab={tab} onTab={setTab} />

            {tab === "Evidence & CV" ? (
              <>
                <div>
                  <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">RESUME</p>
                  <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06]">
                      <IcDoc className="size-[18px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{cand.cv.name}</p>
                      <p className="text-[12px] text-white/50">Uploaded at signup · {cand.cv.size}</p>
                    </div>
                    <span className="rounded-full bg-white/[0.1] px-3 py-1.5 text-[12px] font-semibold text-[#f8f8f8]">View CV</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">AI SUMMARY</p>
                    <span className="rounded-full bg-white/[0.1] px-2.5 py-1 text-[10px] font-bold tracking-[0.5px] text-white/70">FREE</span>
                  </div>
                  <div className="mt-2 flex flex-col gap-2.5">
                    {evCards.map(([tag, text, color, bg]) => (
                      <div key={tag} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141414] p-3">
                        <span className="shrink-0 rounded-md px-2 py-1 text-[10px] font-bold" style={{ color, backgroundColor: bg }}>
                          {tag}
                        </span>
                        <p className="text-[13px] leading-[1.45] text-white/70">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">ROLE-FIT SIGNALS</p>
                  <RoleFitSignals cand={cand} unlocked={unlocked} onLock={onLock} />
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">EXTRACTED SKILLS</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cand.skills.map((s) => (
                      <span key={s} className="rounded-full px-3 py-2 text-[12px] font-semibold" style={{ backgroundColor: "rgba(200,255,70,0.12)", color: "#d6ff7a" }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.04] p-4">
                  <p className="text-[13px] font-bold text-[#f8f8f8]">AI boundary</p>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/45">
                    Summaries and scores use job-related evidence only. No personality, emotion, charisma or culture-fit scoring.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">PRIVATE NOTES</p>
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && draft.trim()) {
                          setNotes((n) => [draft.trim(), ...n]);
                          setDraft("");
                        }
                      }}
                      placeholder="Add an interview reminder or evidence-based note…"
                      className="flex-1 rounded-2xl border border-white/10 bg-[#141414] px-3.5 py-3.5 text-[13px] text-[#f8f8f8] outline-none placeholder:text-white/40"
                    />
                    <button
                      onClick={() => {
                        if (draft.trim()) {
                          setNotes((n) => [draft.trim(), ...n]);
                          setDraft("");
                        }
                      }}
                      className="flex size-[46px] shrink-0 items-center justify-center rounded-full text-[24px] font-bold text-black"
                      style={{ backgroundColor: ACCENT }}
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-3 flex flex-col gap-2.5">
                    {notes.map((n, i) => (
                      <div key={i} className="rounded-2xl border border-white/[0.07] bg-[#141414] p-3.5">
                        <p className="text-[13px] leading-[1.45] text-white/80">{n}</p>
                        <p className="mt-2 text-[11px] text-white/40">SA · {i === 0 ? "just now" : "2d ago"}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">ACTIVITY</p>
                  <div className="mt-3 flex flex-col gap-3.5">
                    {[
                      [`Moved to ${cand.status ?? "New"} stage`, "2d ago"],
                      ["Note added", "2d ago"],
                      ["Marked as Top Pick", "4d ago"],
                    ].map(([label, time]) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <span className="size-[7px] shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                        <span className="flex-1 text-[13px] text-white/75">{label}</span>
                        <span className="text-[12px] text-white/40">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ----------------------------- Compare screen ----------------------- */

function CompareRow({
  label,
  gridCols,
  children,
  tint,
}: {
  label: string;
  gridCols: React.CSSProperties;
  children: React.ReactNode;
  tint?: boolean;
}) {
  return (
    <div className="grid items-center" style={{ ...gridCols, backgroundColor: tint ? "rgba(255,255,255,0.03)" : undefined }}>
      <span className="px-4 py-3.5 text-[10px] font-bold tracking-[1px] text-white/40">{label}</span>
      {children}
    </div>
  );
}

function CompareScreen({
  cands,
  onBack,
  onLock,
  unlocked,
}: {
  cands: Candidate[];
  onBack: () => void;
  onLock: () => void;
  unlocked: boolean;
}) {
  const cols = cands.length;
  const gridCols: React.CSSProperties = { gridTemplateColumns: `84px repeat(${cols}, minmax(0, 1fr))` };

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pt-3">
        <h1 className="font-display text-[28px] font-bold text-[#f8f8f8]">Compare candidates</h1>
        <p className="mt-1.5 text-[13px] font-bold tracking-[0.4px]" style={{ color: ACCENT }}>
          {cols} CANDIDATES · FLOOR &amp; COUNTER STAFF
        </p>
        <p className="mt-1 text-[13px] text-white/45">All {cols} candidates based in Jeddah</p>

        <div className="mt-5 overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0f0f0f]">
          <div className="grid" style={gridCols}>
            <span />
            {cands.map((c) => (
              <div key={c.id} className="flex flex-col items-center gap-1.5 px-1 py-4">
                <img src={c.photo} alt="" className="size-[42px] rounded-full object-cover" />
                <p className="text-center text-[13px] font-bold leading-tight text-[#f8f8f8]">{c.name.split(" ")[0]} {c.name.split(" ")[1]?.[0]}.</p>
                <p className="text-center text-[11px] leading-tight text-white/45">{c.role.split(" ").slice(0, 2).join(" ")}</p>
              </div>
            ))}
          </div>

          <CompareRow label="MATCH" gridCols={gridCols} tint>
            {cands.map((c) =>
              unlocked ? (
                <span key={c.id} className="py-3.5 text-center font-display text-[15px] font-bold" style={{ color: ACCENT }}>
                  {c.matchPct}
                </span>
              ) : (
                <button key={c.id} onClick={onLock} className="flex flex-col items-center gap-1 py-3.5">
                  <IcLock className="size-[16px]" stroke={ACCENT} strokeWidth={1.8} />
                  <span className="text-[11px] font-semibold text-white/45">Starter</span>
                </button>
              ),
            )}
          </CompareRow>
          <CompareRow label="STAGE" gridCols={gridCols}>
            {cands.map((c) => {
              const interview = c.status === "Interview";
              return (
                <div key={c.id} className="flex justify-center py-3">
                  <span
                    className="rounded-full px-2.5 py-1.5 text-[11px] font-bold"
                    style={{ backgroundColor: interview ? ACCENT : "#1c1c1c", color: interview ? "#000" : "rgba(255,255,255,0.7)" }}
                  >
                    {c.status ?? "New"}
                  </span>
                </div>
              );
            })}
          </CompareRow>
          <CompareRow label="EXPERIENCE" gridCols={gridCols} tint>
            {cands.map((c) => {
              const strong = /year/.test(c.exp) && parseInt(c.exp) >= 3;
              return (
                <span key={c.id} className="py-3.5 text-center text-[13px] font-bold" style={{ color: strong ? ACCENT : "#f8f8f8" }}>
                  {strong ? "✓ " : ""}
                  {c.exp}
                </span>
              );
            })}
          </CompareRow>
          <CompareRow label="AVAILABILITY" gridCols={gridCols}>
            {cands.map((c) => {
              const immediate = c.availability === "Immediate";
              return (
                <span key={c.id} className="py-3.5 text-center text-[13px] font-bold" style={{ color: immediate ? ACCENT : "#f8f8f8" }}>
                  {immediate ? "✓ " : ""}
                  {c.availability}
                </span>
              );
            })}
          </CompareRow>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-white/[0.04] p-4">
          <IcInfo className="mt-0.5 size-[15px] shrink-0" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
          <p className="text-[12px] leading-[1.45] text-white/45">
            Human decision aid: compares role evidence, availability and experience only. MATCHD does not score personality, emotion or charisma.
          </p>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ----------------------------- Actions sheet ------------------------ */

type ShortAction = "top" | "liked" | "archived" | "restore" | "message" | "remove";

function ActionsSheet({
  cand,
  onClose,
  onAction,
}: {
  cand: Candidate;
  onClose: () => void;
  onAction: (a: ShortAction) => void;
}) {
  const first = cand.name.split(" ")[0];
  const items: { a: ShortAction; icon: React.ReactNode; title: string; sub: string; danger?: boolean }[] = [
    { a: "top", icon: <IcStar className="size-[20px]" stroke={ACCENT} strokeWidth={1.7} />, title: "Move to Top Pick", sub: "Highest-priority signal to your team" },
    { a: "liked", icon: <IcHeart className="size-[20px]" stroke="#f8f8f8" strokeWidth={1.7} />, title: "Move to Liked", sub: "Keep interested, not a top priority" },
    { a: "archived", icon: <IcArchive className="size-[20px]" stroke="#f8f8f8" strokeWidth={1.7} />, title: "Archive", sub: "Remove from active view, keep the record" },
    { a: "restore", icon: <IcUndo className="size-[20px]" stroke="#f8f8f8" strokeWidth={1.7} />, title: "Restore from archive", sub: "Bring back to active shortlist" },
    { a: "message", icon: <IcChat className="size-[20px]" stroke="#f8f8f8" strokeWidth={1.7} />, title: `Message ${first}`, sub: "Open conversation" },
  ];
  return (
    <Sheet onClose={onClose}>
      <div className="flex items-center gap-3">
        <img src={cand.photo} alt="" className="size-[48px] shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="truncate text-[16px] font-bold text-[#f8f8f8]">{cand.name}</p>
          <p className="truncate text-[12px] text-white/50">
            {cand.role} · {cand.location}
          </p>
        </div>
      </div>

      <div className="my-4 h-px w-full bg-white/10" />

      <div className="flex flex-col gap-1.5">
        {items.map((it) => (
          <button key={it.a} onClick={() => onAction(it.a)} className="flex items-center gap-3.5 rounded-2xl p-2.5 text-left transition-colors active:bg-white/[0.05]">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">{it.icon}</div>
            <div>
              <p className="text-[15px] font-bold text-[#f8f8f8]">{it.title}</p>
              <p className="text-[12px] text-white/45">{it.sub}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="my-3 h-px w-full bg-white/10" />

      <button onClick={() => onAction("remove")} className="flex items-center gap-3.5 rounded-2xl p-2.5 text-left transition-colors active:bg-white/[0.05]">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
          <IcTrash className="size-[20px]" stroke="#ff5b5b" strokeWidth={1.7} />
        </div>
        <div>
          <p className="text-[15px] font-bold text-[#ff5b5b]">Remove from shortlist</p>
          <p className="text-[12px] text-white/45">This candidate keeps their own application record</p>
        </div>
      </button>

      <button onClick={onClose} className="mt-4 w-full rounded-full border border-white/12 py-4 text-[15px] font-bold text-[#f8f8f8]">
        Cancel
      </button>
    </Sheet>
  );
}

/* ------------------------------ Dashboard --------------------------- */

type PipeRow = { name: string; role: string; match: string; img: string };
type PipeStage = { name: string; count: number; rows: PipeRow[]; note?: string; rejected?: boolean };

const PIPELINE: PipeStage[] = [
  {
    name: "New",
    count: 3,
    rows: [
      { name: "Sami Nasser", role: "Barista", match: "79%", img: imgYousef },
      { name: "Huda Fares", role: "Sales Associate", match: "76%", img: imgHuda },
      { name: "Rami Odeh", role: "Floor Staff", match: "71%", img: imgRami },
    ],
  },
  {
    name: "Contacted",
    count: 4,
    rows: [{ name: "Omar Al-Zahrani", role: "Sales Associate", match: "91%", img: imgOmar }],
  },
  {
    name: "Interview",
    count: 2,
    rows: [
      { name: "Layla Hassan", role: "Floor & Guest Service", match: "96%", img: imgLayla },
      { name: "Noor Khalid", role: "Barista", match: "88%", img: imgNoor },
    ],
  },
  {
    name: "Offer",
    count: 1,
    rows: [{ name: "Fatima Zaid", role: "Shift Supervisor", match: "90%", img: imgFatima }],
  },
  {
    name: "Hired",
    count: 1,
    rows: [{ name: "Khalid Rami", role: "Floor Staff", match: "85%", img: imgKhalid }],
  },
  {
    name: "Withdrawn",
    count: 0,
    rows: [],
    note: "Candidate-initiated withdrawals appear here.",
  },
  {
    name: "Rejected",
    count: 1,
    rejected: true,
    rows: [{ name: "Yousef Mansour", role: "Shift Supervisor", match: "84%", img: imgYousef }],
  },
];

const DASHBOARD_KPIS: [string, string, string][] = [
  ["TOTAL CANDIDATES", "26", "18 active now"],
  ["AVERAGE MATCH", "89%", "job-related evidence"],
  ["INTERVIEW RATE", "34%", "9 reached interview+"],
  ["OFFER RATE", "12%", "3 offer or hired"],
  ["HIRE RATE", "8%", "2 hired"],
  ["TIME TO HIRE", "12d", "pilot median"],
];

const FUNNEL_STAGES: [string, number][] = [
  ["Candidates", 26],
  ["Contacted+", 18],
  ["Interview+", 9],
  ["Offer+", 3],
  ["Hired", 2],
];

const PIPELINE_HEALTH: [string, string][] = [
  ["2 candidates need review", "New stage is clear — take a look before they go stale."],
  ["4 awaiting interview decision", "Move them forward or pass to keep the pipeline healthy."],
  ["3 closed applications", "Rejected or withdrawn in the last 7 days."],
];

const ROLE_PERFORMANCE: [string, string, string][] = [
  ["Floor & Counter Staff ×15", "15 candidates · 5 interview+ · 88% avg match", "33%"],
  ["Retail Sales Associate", "6 candidates · 2 interview+ · 90% avg match", "33%"],
  ["Barista — Weekend", "3 candidates · 1 interview+ · 85% avg match", "33%"],
  ["Shift Supervisor — Riyadh Park", "2 candidates · 1 interview+ · 84% avg match", "50%"],
];

function DashboardScreen({
  onLock,
  onManagePlans,
  onChat,
  onBell,
  planLabel,
  analyticsUnlocked,
}: {
  onLock: () => void;
  onManagePlans: () => void;
  onChat: () => void;
  onBell: () => void;
  planLabel: string;
  analyticsUnlocked: boolean;
}) {
  const [roleFilter, setRoleFilter] = useState("All live roles");
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [pipeline, setPipeline] = useState<PipeStage[]>(PIPELINE);
  const [moveRow, setMoveRow] = useState<{ stage: string; row: PipeRow } | null>(null);

  function moveToStage(target: string) {
    if (!moveRow) return;
    setPipeline((stages) => {
      const withoutRow = stages.map((s) => (s.name === moveRow.stage ? { ...s, rows: s.rows.filter((r) => r.name !== moveRow.row.name), count: Math.max(0, s.count - 1) } : s));
      return withoutRow.map((s) => (s.name === target ? { ...s, rows: [moveRow.row, ...s.rows], count: s.count + 1 } : s));
    });
    setMoveRow(null);
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {/* header */}
      <div className="flex items-center gap-2 px-5 py-2">
        <p className="flex-1 font-display text-[20px] font-bold text-[#f8f8f8]">Dashboard</p>
        <button
          onClick={onManagePlans}
          className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[2.2px] text-black"
          style={{ backgroundColor: ACCENT }}
        >
          {planLabel}
        </button>
        <button onClick={onChat} className="relative flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
          <IcChat className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-lg border-2 border-black text-[8px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
            3
          </span>
        </button>
        <button onClick={onBell} className="flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
          <IcBell className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: "none" }}>
        {/* dashboard role */}
        <p className="pt-2 text-[12px] font-medium tracking-[0.96px] text-[#8c8c8c]">DASHBOARD ROLE</p>
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen((o) => !o)}
            className="mt-1 flex h-10 w-full items-center justify-between rounded-xl border border-[#262626] bg-[#0f0f0f] pl-3 pr-2"
          >
            <span className="text-[12px] font-bold text-[#f8f8f8]">{roleFilter}</span>
            <IcChevD className={`size-[13px] transition-transform ${roleMenuOpen ? "rotate-180" : ""}`} stroke="#8c8c8c" strokeWidth={1.4} />
          </button>
          {roleMenuOpen && (
            <div className="absolute inset-x-0 top-[calc(100%+4px)] z-10 flex flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#0f0f0f]">
              {FILTERS.ROLE.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRoleFilter(r);
                    setRoleMenuOpen(false);
                  }}
                  className="px-3 py-2.5 text-left text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/[0.05]"
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="pt-3 text-[11px] text-[#8c8c8c]">26 candidates across 4 live roles</p>

        {analyticsUnlocked ? (
          <>
            {/* KPI strip */}
            <div onMouseDown={dragScroll} className="no-scrollbar mt-4 flex cursor-grab gap-2 overflow-x-auto select-none active:cursor-grabbing">
              {DASHBOARD_KPIS.map(([label, value, caption]) => (
                <div key={label} className="w-[128px] shrink-0 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3">
                  <p className="text-[9px] font-bold tracking-[0.6px] text-white/40">{label}</p>
                  <p className="mt-1 font-display text-[20px] font-bold" style={{ color: ACCENT }}>
                    {value}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-[1.3] text-white/45">{caption}</p>
                </div>
              ))}
            </div>

            {/* hiring funnel */}
            <div className="mt-5">
              <p className="font-display text-[16px] font-bold text-[#f8f8f8]">Hiring funnel</p>
              <div className="mt-3 flex flex-col gap-2">
                {FUNNEL_STAGES.map(([label, count]) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="w-[72px] shrink-0 text-[11px] text-white/50">{label}</span>
                    <div className="h-6 flex-1 overflow-hidden rounded-md bg-white/[0.06]">
                      <div
                        className="flex h-full items-center rounded-md pl-2"
                        style={{ width: `${(count / FUNNEL_STAGES[0][1]) * 100}%`, backgroundColor: "rgba(200,255,70,0.28)" }}
                      />
                    </div>
                    <span className="w-[24px] shrink-0 text-right text-[12px] font-bold text-[#f8f8f8]">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* pipeline health */}
            <div className="mt-5">
              <p className="font-display text-[16px] font-bold text-[#f8f8f8]">Pipeline health</p>
              <div className="mt-3 flex flex-col gap-2">
                {PIPELINE_HEALTH.map(([title, sub]) => (
                  <div key={title} className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#f8f8f8]">{title}</p>
                      <p className="mt-0.5 text-[11px] leading-[1.4] text-white/45">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* role performance */}
            <div className="mt-5">
              <p className="font-display text-[16px] font-bold text-[#f8f8f8]">Role performance</p>
              <div className="mt-3 flex flex-col gap-2">
                {ROLE_PERFORMANCE.map(([title, sub, pct]) => (
                  <div key={title} className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{title}</p>
                      <p className="mt-0.5 truncate text-[11px] text-white/45">{sub}</p>
                    </div>
                    <span className="shrink-0 font-display text-[15px] font-bold" style={{ color: ACCENT }}>
                      {pct}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <button onClick={onLock} className="mt-4 w-full rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4 text-left">
            <p className="text-[11px] font-bold" style={{ color: ACCENT }}>🔒 RECRUITER ANALYTICS</p>
            <p className="mt-2 text-[16px] font-bold text-white">See funnel, conversion &amp; time-to-hire</p>
            <p className="mt-1 text-[12px] text-white/60">Available from Growth · SAR 899/mo. Track hiring funnel, interview/offer rates and role performance.</p>
            <span className="mt-3 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-[13px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
              Try Growth
            </span>
          </button>
        )}

        {/* hiring stages */}
        <div className="pt-5">
          <p className="font-display text-[16px] font-bold text-[#f8f8f8]">Hiring stages</p>
          <p className="mt-0.5 text-[12px] text-[#8c8c8c]">Tap a card to move it between stages</p>
        </div>

        <div className="mt-3 rounded-xl px-3 py-2" style={{ backgroundColor: "rgba(200,255,70,0.1)" }}>
          <p className="text-[11px] leading-[1.45]" style={{ color: ACCENT }}>↕ Tap any candidate card to move it into a different stage.</p>
        </div>

        {/* pipeline board */}
        <div className="mt-4 flex flex-col gap-2">
          {pipeline.map((stage) => (
            <div key={stage.name} className="rounded-xl border border-[#262626] bg-[#0f0f0f] p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-display text-[13px] font-bold text-[#f8f8f8]">{stage.name}</span>
                  {stage.count > 0 && (
                    <span className="flex size-[22px] items-center justify-center rounded-[11px] bg-[#151515] text-[11px] font-bold text-[#f8f8f8]">
                      {stage.count}
                    </span>
                  )}
                </div>
              </div>

              {stage.note && <p className="mt-2 text-[11px] leading-[1.45] text-[#8c8c8c]">{stage.note}</p>}

              {stage.rows.map((r) => (
                <button
                  key={r.name}
                  onClick={() => (stage.rejected ? null : setMoveRow({ stage: stage.name, row: r }))}
                  disabled={stage.rejected}
                  className="mt-2 flex w-full items-center gap-2 rounded-lg p-2 text-left transition-colors disabled:cursor-default"
                  style={
                    stage.rejected
                      ? { backgroundColor: "rgba(255,91,91,0.1)", border: "1px solid rgba(255,91,91,0.1)" }
                      : { backgroundColor: "#151515" }
                  }
                >
                  <img src={r.img} alt="" className="size-[34px] shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold text-[#f8f8f8]">{r.name}</p>
                    <p className="truncate text-[10px] text-[#8c8c8c]">
                      {r.role} · {r.match} match
                    </p>
                  </div>
                  {stage.rejected ? (
                    <span className="shrink-0 text-[11px] text-[#8c8c8c]">Closed</span>
                  ) : (
                    <IcChevD className="size-[12px] shrink-0 -rotate-90" stroke="#8c8c8c" strokeWidth={1.6} />
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {moveRow && (
          <Sheet onClose={() => setMoveRow(null)}>
            <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Move {moveRow.row.name}</h2>
            <p className="mt-1 text-[12px] text-white/45">Currently in {moveRow.stage}</p>
            <div className="mt-4 flex flex-col gap-2">
              {pipeline
                .filter((s) => s.name !== moveRow.stage)
                .map((s) => (
                  <button
                    key={s.name}
                    onClick={() => moveToStage(s.name)}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors active:bg-white/[0.05]"
                  >
                    <span className="text-[13px] font-semibold text-[#f8f8f8]">{s.name}</span>
                    <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
                  </button>
                ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------- Roles ----------------------------- */

type Role = {
  id: string;
  title: string;
  openings: string;
  location: string;
  employment: string;
  applications: number;
  ranked: number;
  daysLeft: number;
};

function allowanceCopy(used: number, limit: number, planLabel: string) {
  const s = limit === 1 ? "" : "s";
  if (limit === Infinity) return `Unlimited roles published · No cap on ${planLabel}.`;
  const remaining = Math.max(0, limit - used);
  if (remaining > 0) return `${used} of ${limit} new role${s} published · ${remaining} more available on ${planLabel}.`;
  return `${used} of ${limit} new role${s} published · Upgrade to publish another role.`;
}

function RolesScreen({
  roles,
  onPost,
  onManage,
  onChat,
  onBell,
  onOpen,
  onActions,
  planLabel,
  roleLimit,
  priorityMatching,
}: {
  roles: Role[];
  onPost: () => void;
  onManage: () => void;
  onChat: () => void;
  onBell: () => void;
  onOpen: (id: string) => void;
  onActions: (id: string) => void;
  planLabel: string;
  roleLimit: number;
  priorityMatching: boolean;
}) {
  const used = roles.length;
  const pct = roleLimit === Infinity ? 100 : Math.min(100, (used / roleLimit) * 100);

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {/* header */}
      <div className="flex items-center justify-between px-5 pt-2">
        <h1 className="font-display text-[26px] font-bold text-[#f8f8f8]">Your roles</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={onManage}
            className="rounded-full border px-3 py-1.5 text-[11px] font-bold"
            style={{ borderColor: "rgba(200,255,70,0.4)", color: ACCENT }}
          >
            {planLabel.toUpperCase()}
          </button>
          <button onClick={onChat} className="relative flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcChat className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            <span className="absolute -right-0.5 -top-0.5 flex size-[15px] items-center justify-center rounded-full text-[9px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
              3
            </span>
          </button>
          <button onClick={onBell} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcBell className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-4" style={{ scrollbarWidth: "none" }}>
        {/* allowance card */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold text-[#f8f8f8]">{planLabel} plan · Publishing allowance</p>
            <button onClick={onManage} className="text-[13px] font-bold" style={{ color: ACCENT }}>
              Manage plan
            </button>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: ACCENT }} />
          </div>
          <p className="mt-2.5 text-[12px] text-[#8c8c8c]">{allowanceCopy(used, roleLimit, planLabel)}</p>
        </div>

        {priorityMatching && (
          <div
            className="mt-3 rounded-2xl px-4 py-3 text-center text-[12px] font-bold"
            style={{ backgroundColor: "rgba(159,143,255,0.16)", border: "1px solid rgba(159,143,255,0.4)", color: "#a78bfa" }}
          >
            ⚡ Priority matching active — your roles surface first
          </div>
        )}

        {/* post a role */}
        <button
          onClick={onPost}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[16px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          <IcPlus className="size-[20px]" stroke="#000" /> Post a role
        </button>

        {/* role cards */}
        {roles.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <div className="flex size-[64px] items-center justify-center rounded-3xl bg-white/[0.05]">
              <IcList className="size-[28px]" stroke="rgba(255,255,255,0.35)" strokeWidth={1.4} />
            </div>
            <p className="font-display text-[18px] font-bold text-[#f8f8f8]">No roles yet</p>
            <p className="max-w-[240px] text-[13px] text-white/45">Post your first role to start receiving matched candidates.</p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {roles.map((r) => (
              <div key={r.id} className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
                <div className="flex items-start justify-between gap-2">
                  <button onClick={() => onOpen(r.id)} className="min-w-0 flex-1 text-left">
                    <h3 className="font-display text-[17px] font-bold leading-tight text-[#f8f8f8]">
                      {r.title} {r.openings && <span className="text-white/55">×{r.openings}</span>}
                    </h3>
                  </button>
                  <button
                    onClick={() => onActions(r.id)}
                    aria-label="Role actions"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[16px] text-white/60 transition-colors active:bg-white/15"
                  >
                    ⋯
                  </button>
                </div>
                <button onClick={() => onOpen(r.id)} className="mt-1.5 block w-full text-left">
                  <p className="text-[13px] text-[#8c8c8c]">Nara Kitchen · {r.location}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-[12px] text-white/55">
                      {r.applications} application{r.applications === 1 ? "" : "s"} · {r.ranked} ranked · {r.daysLeft}d left
                    </p>
                    <span className="rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[1px]" style={{ backgroundColor: "rgba(200,255,70,0.15)", color: ACCENT }}>
                      LIVE
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------- Post a role -------------------------- */

const EMPLOYMENT_OPTS = ["Full-time", "Part-time", "Contract", "Seasonal"];
const OPENING_OPTS = ["1", "2", "3", "5", "10", "15", "20"];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-[11px] font-bold tracking-[1.6px] text-white/45">{label}</p>
      {children}
    </div>
  );
}

function PostRoleScreen({ onBack, onPublish }: { onBack: () => void; onPublish: (r: Omit<Role, "id" | "applications" | "ranked" | "daysLeft">) => void }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [location, setLocation] = useState("");
  const [employment, setEmployment] = useState(EMPLOYMENT_OPTS[0]);
  const [openings, setOpenings] = useState(OPENING_OPTS[0]);
  const [salary, setSalary] = useState("");
  const [hasVideo, setHasVideo] = useState(false);

  const valid = title.trim().length > 0;
  const inputCls =
    "w-full rounded-2xl border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-[14px] text-[#f8f8f8] outline-none transition-colors placeholder:text-white/35 focus:border-white/25";

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-2" style={{ scrollbarWidth: "none" }}>
        <h1 className="font-display text-[30px] font-bold text-[#f8f8f8]">Post a role</h1>

        <div className="mt-6 flex flex-col gap-6">
          <Field label="ROLE TITLE">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Waitstaff — new Jeddah branch" className={inputCls} />
          </Field>

          <Field label="DESCRIBE IT IN YOUR OWN WORDS">
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={3}
              placeholder="Need 4 people who can hold a conversation with guests in Arabic and English, weekend shifts…"
              className={`${inputCls} resize-none leading-[1.5]`}
            />
          </Field>

          <Field label="ATTACH A VIDEO">
            <button
              onClick={() => setHasVideo((v) => !v)}
              className="flex w-full flex-col items-center gap-2 rounded-2xl border border-dashed py-8 transition-colors"
              style={{ borderColor: hasVideo ? ACCENT : "rgba(255,255,255,0.15)", backgroundColor: hasVideo ? "rgba(200,255,70,0.05)" : "#0f0f0f" }}
            >
              <span className="flex size-12 items-center justify-center rounded-full" style={{ backgroundColor: "rgba(200,255,70,0.12)" }}>
                {hasVideo ? <IcCheck className="size-[22px]" stroke={ACCENT} strokeWidth={2.2} /> : <IcVideo className="size-[22px]" stroke={ACCENT} strokeWidth={1.7} />}
              </span>
              <span className="text-[15px] font-bold text-[#f8f8f8]">{hasVideo ? "Video attached" : "Tap to upload a video"}</span>
              <span className="text-[12px] text-white/45">Show the role, team or workplace · up to 60s</span>
            </button>
            <p className="mt-2 text-[12px] leading-[1.5] text-white/45">
              Roles with a short video get more qualified applicants. Candidates without a video can still apply.
            </p>
          </Field>

          <div className="rounded-2xl border p-4" style={{ borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.05)" }}>
            <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[1px]" style={{ color: ACCENT }}>
              <IcSparkle className="size-[13px]" fill={ACCENT} /> AI IDEAL-CANDIDATE PROFILE
            </p>
            <p className="mt-2 text-[13px] leading-[1.5] text-white/70">
              Ideal candidate: customer-facing, AR/EN conversational. Video prompt: “Tell us about a time you handled a difficult
              guest.” No personality scoring — humans decide.
            </p>
          </div>

          <Field label="LOCATION">
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Jeddah" className={inputCls} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="EMPLOYMENT">
              <div className="relative">
                <select
                  value={employment}
                  onChange={(e) => setEmployment(e.target.value)}
                  className={`${inputCls} appearance-none pr-10`}
                >
                  {EMPLOYMENT_OPTS.map((o) => (
                    <option key={o} className="bg-[#0f0f0f]">
                      {o}
                    </option>
                  ))}
                </select>
                <IcChevD className="pointer-events-none absolute right-3.5 top-1/2 size-[14px] -translate-y-1/2" stroke="#8c8c8c" strokeWidth={1.6} />
              </div>
            </Field>
            <Field label="OPENINGS">
              <div className="relative">
                <select
                  value={openings}
                  onChange={(e) => setOpenings(e.target.value)}
                  className={`${inputCls} appearance-none pr-10`}
                >
                  {OPENING_OPTS.map((o) => (
                    <option key={o} className="bg-[#0f0f0f]">
                      {o}
                    </option>
                  ))}
                </select>
                <IcChevD className="pointer-events-none absolute right-3.5 top-1/2 size-[14px] -translate-y-1/2" stroke="#8c8c8c" strokeWidth={1.6} />
              </div>
            </Field>
          </div>

          <Field label="SALARY RANGE">
            <input value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. SAR 4,500–5,500" className={inputCls} />
          </Field>

          <div className="rounded-2xl bg-white/[0.04] p-4">
            <p className="text-[13px] font-bold text-[#f8f8f8]">Human decision only</p>
            <p className="mt-1 text-[12px] leading-[1.45] text-white/45">
              MATCHD structures job-related evidence. It never scores personality, emotion or culture fit.
            </p>
          </div>

          <button
            onClick={() => valid && onPublish({ title: title.trim(), openings, location: location.trim() || "Jeddah", employment })}
            disabled={!valid}
            className="w-full rounded-full py-4 text-[16px] font-bold text-black transition-transform active:scale-[0.98] disabled:opacity-40"
            style={{ backgroundColor: ACCENT }}
          >
            Publish role
          </button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------------ Role quick actions ------------------------ */

function RoleQuickActionsSheet({
  role,
  onClose,
  onViewApplicants,
}: {
  role: Role;
  onClose: () => void;
  onViewApplicants: () => void;
}) {
  const items: { icon: React.ReactNode; title: string; sub: string; accent?: boolean; onClick: () => void }[] = [
    {
      icon: <IcShortlist className="size-[16px]" stroke="#f8f8f8" />,
      title: "View applicants",
      sub: `${role.applications} ${role.applications === 1 ? "person has" : "people have"} applied`,
      onClick: onViewApplicants,
    },
    { icon: <IcEdit className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />, title: "Edit role", sub: "Update description, salary, requirements", onClick: onClose },
    { icon: <IcCopy className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />, title: "Duplicate role", sub: "Reuse this listing for another location", onClick: onClose },
    { icon: <IcStar className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />, title: "Boost this role", sub: "Get 3x more views for 48 hours · Premium", accent: true, onClick: onClose },
    { icon: <IcPause className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />, title: "Pause role", sub: "Hide from candidates without deleting it", onClick: onClose },
  ];

  return (
    <Sheet onClose={onClose}>
      <p className="text-[14px] font-bold text-[#f8f8f8]">
        {role.title} {role.openings && <span>×{role.openings}</span>}
      </p>
      <p className="mt-0.5 text-[11px] text-white/45">Nara Kitchen · {role.location} · Live · {role.daysLeft}d left</p>

      <div className="my-4 h-px w-full bg-white/[0.08]" />

      <div className="flex flex-col gap-1">
        {items.map((it) => (
          <button key={it.title} onClick={it.onClick} className="flex items-center gap-3 rounded-xl p-3 text-left transition-colors active:bg-white/[0.05]">
            <div
              className="flex size-9 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: it.accent ? "rgba(200,255,70,0.15)" : "rgba(255,255,255,0.07)" }}
            >
              {it.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#f8f8f8]">{it.title}</p>
              <p className="text-[10px] text-white/45">{it.sub}</p>
            </div>
          </button>
        ))}

        <div className="my-1 h-px w-full bg-white/[0.08]" />

        <button onClick={onClose} className="flex items-center gap-3 rounded-xl p-3 text-left transition-colors active:bg-white/[0.05]">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#ff5b5b" }}>
            <IcTrash className="size-[16px]" stroke="#fff" strokeWidth={1.6} />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#ff5b5b]">Delete role</p>
            <p className="text-[10px] text-white/45">Permanently removes the listing and its data</p>
          </div>
        </button>
      </div>

      <button onClick={onClose} className="mt-3 w-full rounded-full bg-white/[0.06] py-4 text-[13px] font-semibold text-[#f8f8f8]">
        Cancel
      </button>
    </Sheet>
  );
}

/* ------------------------------ Applicants -------------------------- */

type Applicant = {
  candId: string;
  name: string;
  role: string;
  applied: string;
  status: "NEW" | "CONTACTED" | "INTERVIEW";
  match: string;
  img: string;
};

const APPLICANTS: Applicant[] = [
  { candId: "noor", name: "Sami Nasser", role: "Floor & Counter Staff", applied: "Applied 2h ago", status: "NEW", match: "79%", img: imgNoor },
  { candId: "sara", name: "Hana Aziz", role: "Floor & Counter Staff", applied: "Applied 5h ago", status: "NEW", match: "72%", img: imgYousef },
  { candId: "omar", name: "Rami Saad", role: "Retail Sales Associate", applied: "Applied 1d ago", status: "NEW", match: "70%", img: imgOmar },
  { candId: "omar", name: "Omar Al-Zahrani", role: "Retail Sales Associate", applied: "Applied 1d ago", status: "CONTACTED", match: "91%", img: imgLayla },
  { candId: "noor", name: "Dina Kassab", role: "Barista — Weekend", applied: "Applied 2d ago", status: "CONTACTED", match: "83%", img: imgYousef },
  { candId: "layla", name: "Layla Hassan", role: "Floor & Counter Staff", applied: "Applied 3d ago", status: "INTERVIEW", match: "96%", img: imgLayla },
  { candId: "yousef", name: "Tarek Idris", role: "Shift Supervisor", applied: "Applied 3d ago", status: "INTERVIEW", match: "88%", img: imgOmar },
];

function ApplicantsScreen({ onBack, onOpen }: { onBack: () => void; onOpen: (candId: string) => void }) {
  const [sort, setSort] = useState<"latest" | "match">("latest");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const list =
    sort === "match" ? [...APPLICANTS].sort((a, b) => parseInt(b.match) - parseInt(a.match)) : APPLICANTS;

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {/* header */}
      <div className="flex items-center gap-3 px-4 py-2">
        <button onClick={onBack} className="flex size-[34px] shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
          <IcChevL className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[16px] font-bold leading-tight text-[#f8f8f8]">Applicants</h1>
          <p className="text-[10px] text-white/45">All roles · {APPLICANTS.length} applicants</p>
        </div>
      </div>

      {/* role filter + sort */}
      <div className="relative flex flex-col gap-2 px-4 pb-1">
        <button onClick={() => setRoleMenuOpen((o) => !o)} className="flex w-full items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0f0f0f] p-3">
          <IcSliders className="size-[14px]" stroke="#f8f8f8" strokeWidth={1.5} />
          <span className="flex-1 text-left text-[12px] font-bold text-[#f8f8f8]">{roleFilter}</span>
          <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-bold tracking-[2.2px] text-white/60">{APPLICANTS.length}</span>
          <IcChevD className={`size-[12px] transition-transform ${roleMenuOpen ? "rotate-180" : ""}`} stroke="rgba(255,255,255,0.5)" strokeWidth={1.6} />
        </button>
        {roleMenuOpen && (
          <div className="absolute inset-x-4 top-[52px] z-10 flex flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-[#0f0f0f]">
            {["All roles", "Front Desk Supervisor", "Guest Relations Officer", "Night Auditor"].map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRoleFilter(r);
                  setRoleMenuOpen(false);
                }}
                className="px-3 py-2.5 text-left text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/[0.05]"
              >
                {r}
              </button>
            ))}
          </div>
        )}
        <div className="h-px w-full bg-white/[0.08]" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-white/40">Sort:</span>
          <button
            onClick={() => setSort("latest")}
            className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors"
            style={sort === "latest" ? { backgroundColor: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.25)", color: "#f8f8f8" } : { backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.55)" }}
          >
            Latest
          </button>
          <button
            onClick={() => setSort("match")}
            className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors"
            style={sort === "match" ? { backgroundColor: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.25)", color: "#f8f8f8" } : { backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.55)" }}
          >
            Highest match
          </button>
        </div>
      </div>

      {/* list */}
      <div className="flex-1 overflow-y-auto px-4 pt-2 pb-4" style={{ scrollbarWidth: "none" }}>
        <div className="flex flex-col gap-2">
          {list.map((a, i) => {
            const contacted = a.status !== "NEW";
            return (
              <button
                key={`${a.name}-${i}`}
                onClick={() => onOpen(a.candId)}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3 text-left transition-colors active:bg-[#141414]"
              >
                <img src={a.img} alt="" className="size-[42px] shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{a.name}</p>
                    <p className="shrink-0 font-display text-[13px] font-bold" style={{ color: ACCENT }}>{a.match}</p>
                  </div>
                  <p className="truncate text-[10px] text-white/40">{a.role}</p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="text-[10px] text-white/45">{a.applied}</span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[8px] font-bold"
                      style={contacted ? { backgroundColor: "rgba(200,255,70,0.18)", color: ACCENT } : { backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)" }}
                    >
                      {a.status}
                    </span>
                  </div>
                </div>
                <IcChevR className="size-[14px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
              </button>
            );
          })}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------------------ Tab bar ----------------------------- */

type Tab = "discover" | "shortlist" | "dashboard" | "roles" | "profile";
const TABS: { id: Tab; label: string; icon: (p: IP) => React.ReactNode }[] = [
  { id: "discover", label: "Discover", icon: IcGrid },
  { id: "shortlist", label: "Shortlist", icon: IcShortlist },
  { id: "dashboard", label: "Dashboard", icon: IcChart },
  { id: "roles", label: "Roles", icon: IcList },
  { id: "profile", label: "Profile", icon: IcCircle },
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
            {t.id === "shortlist" && badge > 0 && (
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

/* ------------------------------ messaging --------------------------- */

type Msg = { id: number; from: "me" | "them" | "system"; text: string; sub?: string };
type Slot = { day: string; time: string; dur: string };
type Interview = { day: string; time: string; status: "scheduled" | "confirmed" } | null;

const CONVOS = [
  { id: "layla", sub: "Floor & Guest Service · Interview", top: true, dot: true, locked: false },
  { id: "omar", sub: "Sales Associate · Contacted", top: false, dot: false, locked: true },
  { id: "noor", sub: "Barista · New", top: false, dot: true, locked: true },
];

const CHAT_FILTERS = ["Focused", "Top Picks", "Interviews", "Unread", "Archived"];

const CANNED_REPLIES = [
  "Thank you for the interest! I'm available for an interview any afternoon this week.",
  "That works perfectly for me — looking forward to it.",
  "Sounds good. I'll make sure to prepare a few examples from my last role.",
];

const SUGGESTED = "Hi Ahmed, thanks for your interest in the Barista role. We'd love to learn more about your experience.";

function candById(id: string) {
  return CANDIDATES.find((c) => c.id === id)!;
}

let MSG_SEQ = 0;
const nextMsgId = () => ++MSG_SEQ;

/* --- Messages list --- */

function MessagesList({ onBack, onOpen }: { onBack: () => void; onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState("Focused");
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="grid grid-cols-[40px_1fr_40px] items-center px-4 pb-2 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <img src={logoMark} alt="MATCHD" className="mx-auto size-[26px]" />
        <span />
      </div>

      <div className="px-4 pt-1">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] px-3.5 py-3">
          <IcSearch className="size-[16px]" stroke="rgba(255,255,255,0.4)" strokeWidth={1.6} />
          <span className="text-[13px] text-white/40">Search people, roles or messages</span>
        </div>
      </div>

      <div onMouseDown={dragScroll} className="no-scrollbar flex cursor-grab gap-2 overflow-x-auto px-4 py-3 select-none active:cursor-grabbing">
        {CHAT_FILTERS.map((f) => {
          const on = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold tracking-[0.3px] transition-colors"
              style={{
                backgroundColor: on ? ACCENT : "#0f0f0f",
                color: on ? "#000" : "rgba(255,255,255,0.6)",
                border: on ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 px-4 pt-1">
        {CONVOS.map((c) => {
          const cand = candById(c.id);
          return (
            <button
              key={c.id}
              onClick={() => onOpen(c.id)}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors hover:bg-[#141414]"
            >
              <img src={cand.photo} alt="" className="size-[46px] shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[15px] font-bold text-[#f8f8f8]">{cand.name}</p>
                  {c.top && (
                    <span className="shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-[0.5px]" style={{ color: "#a78bfa", backgroundColor: "rgba(167,139,250,0.15)" }}>
                      TOP PICK
                    </span>
                  )}
                </div>
                <p className="truncate text-[12px] text-white/50">{c.sub}</p>
              </div>
              {c.dot && <span className="size-[9px] shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />}
              <IcChevR className="size-[16px] shrink-0" stroke="rgba(255,255,255,0.35)" strokeWidth={1.6} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* --- Conversation --- */

function Conversation({
  cand,
  msgs,
  interview,
  onBack,
  onSend,
  onInterview,
  onOptions,
  onProfile,
}: {
  cand: Candidate;
  msgs: Msg[];
  interview: Interview;
  onBack: () => void;
  onSend: (text: string) => void;
  onInterview: () => void;
  onOptions: () => void;
  onProfile: () => void;
}) {
  const [draft, setDraft] = useState("");
  const empty = msgs.length === 0;

  function submit(text: string) {
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setDraft("");
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {/* header */}
      <div className="flex items-center gap-3 px-4 pb-3 pt-1">
        <button onClick={onBack} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
        <button onClick={onProfile} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <img src={cand.photo} alt="" className="size-[38px] shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-bold text-[#f8f8f8]">{cand.name}</p>
            <p className="truncate text-[12px] text-white/50">{cand.role}</p>
          </div>
        </button>
        <button
          onClick={onInterview}
          className="flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2"
          style={{ backgroundColor: ACCENT }}
        >
          <IcCalendar className="size-[15px]" stroke="#000" strokeWidth={1.9} />
          <span className="text-[13px] font-bold text-black">Interview</span>
        </button>
        <button onClick={onOptions} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[18px] text-white/70">
          ⋯
        </button>
      </div>

      {/* interview banner */}
      {interview && (
        <div className="flex items-center gap-3 border-y border-[rgba(200,255,70,0.2)] px-4 py-3" style={{ backgroundColor: "rgba(200,255,70,0.07)" }}>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: ACCENT }}>
            <IcCalendar className="size-[18px]" stroke="#000" strokeWidth={1.9} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-[#f8f8f8]">Interview scheduled</p>
            <p className="text-[12px] font-semibold" style={{ color: ACCENT }}>
              {interview.day} · {interview.time}
            </p>
          </div>
          <button
            onClick={onInterview}
            className="shrink-0 rounded-full border border-white/15 bg-black px-4 py-2 text-[12px] font-bold text-[#f8f8f8]"
          >
            {interview.status === "confirmed" ? "Join" : "Reschedule"}
          </button>
        </div>
      )}

      {/* body */}
      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-4 pb-3 pt-4">
        <div className="flex flex-col items-center gap-0.5">
          <p className="flex items-center gap-1.5 text-[13px] font-bold" style={{ color: ACCENT }}>
            <IcSparkle className="size-[15px]" fill={ACCENT} /> MATCHED
          </p>
          <p className="text-[12px] text-white/45">Chat + interview scheduling unlocked</p>
        </div>

        {empty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <div className="flex size-[76px] items-center justify-center rounded-full border" style={{ borderColor: "rgba(200,255,70,0.35)" }}>
              <IcMug className="size-[34px]" stroke={ACCENT} strokeWidth={1.6} />
            </div>
            <p className="font-display text-[19px] font-bold text-[#f8f8f8]">Start the conversation</p>
            <p className="max-w-[280px] text-[13px] leading-[1.5] text-white/50">
              {cand.name.split(" ")[0]} is open to scheduling an interview. Use AI suggestions to write a quick response.
            </p>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-3">
            {msgs.map((m) =>
              m.from === "system" ? (
                <div key={m.id} className="flex flex-col items-center gap-0.5 py-2 text-center">
                  <p className="flex items-center gap-1.5 text-[13px] font-bold" style={{ color: ACCENT }}>
                    <IcCheck className="size-[14px]" stroke={ACCENT} strokeWidth={2.4} /> {m.text}
                  </p>
                  {m.sub && <p className="text-[12px] text-white/45">{m.sub}</p>}
                </div>
              ) : (
                <div
                  key={m.id}
                  className={`max-w-[78%] rounded-2xl px-4 py-3 text-[14px] leading-[1.4] ${
                    m.from === "me" ? "self-end font-bold text-black" : "self-start text-white/85"
                  }`}
                  style={m.from === "me" ? { backgroundColor: ACCENT } : { backgroundColor: "#141414" }}
                >
                  {m.text}
                </div>
              ),
            )}
          </div>
        )}
      </div>

      {/* composer */}
      <div className="px-4 pb-2 pt-1">
        {empty && (
          <div className="mb-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.6px]" style={{ color: ACCENT }}>
                <IcSparkle className="size-[13px]" fill={ACCENT} /> SUGGESTED RESPONSE
              </span>
              <button onClick={() => submit(SUGGESTED)} className="text-[11px] font-bold tracking-[0.4px]" style={{ color: ACCENT }}>
                TAP TO USE
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-[1.45] text-white/70">{SUGGESTED}</p>
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit(draft)}
            placeholder="Write a message…"
            className="flex-1 rounded-full border border-white/10 bg-[#0f0f0f] px-4 py-3.5 text-[14px] text-[#f8f8f8] outline-none placeholder:text-white/40"
          />
          <button
            onClick={() => submit(draft)}
            className="flex size-[46px] shrink-0 items-center justify-center rounded-full transition-transform active:scale-90"
            style={{ backgroundColor: ACCENT }}
          >
            <IcSend className="size-[20px]" stroke="#000" strokeWidth={1.9} />
          </button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* --- Conversation options sheet --- */

function OptionsSheet({ onClose, onBlock }: { onClose: () => void; onBlock: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[22px] font-bold text-[#f8f8f8]">Conversation options</h2>
      <div className="mt-5 flex flex-col gap-3">
        <button onClick={onClose} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4 text-left transition-colors active:bg-white/[0.05]">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
            <IcFlag className="size-[20px]" stroke="#f8f8f8" strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#f8f8f8]">Report conversation</p>
            <p className="text-[12px] text-white/50">Flag for MATCHD's moderation team to review</p>
          </div>
        </button>
        <button onClick={onBlock} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4 text-left transition-colors active:bg-white/[0.05]">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
            <IcBlockCircle className="size-[20px]" stroke="#ff5b5b" strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#f8f8f8]">Block</p>
            <p className="text-[12px] text-white/50">They won't be able to message you again</p>
          </div>
        </button>
      </div>
      <button onClick={onClose} className="mt-4 w-full rounded-full border border-white/12 py-4 text-[15px] font-bold text-[#f8f8f8]">
        Cancel
      </button>
    </Sheet>
  );
}

/* --- Schedule interview screen --- */

const DEFAULT_SLOTS: Slot[] = [
  { day: "Thursday", time: "4:00 PM", dur: "30 min" },
  { day: "Friday", time: "11:00 AM", dur: "30 min" },
  { day: "Saturday", time: "2:30 PM", dur: "30 min" },
];

function ScheduleScreen({
  cand,
  onBack,
  onSend,
}: {
  cand: Candidate;
  onBack: () => void;
  onSend: (slot: Slot) => void;
}) {
  const [slots, setSlots] = useState<Slot[]>(DEFAULT_SLOTS);
  const [sel, setSel] = useState(0);
  const [calOpen, setCalOpen] = useState(false);
  const first = cand.name.split(" ")[0];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-2 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-4" style={{ scrollbarWidth: "none" }}>
        <p className="text-[11px] font-bold tracking-[1.8px]" style={{ color: ACCENT }}>
          PROPOSE A TIME
        </p>
        <h1 className="mt-1 font-display text-[28px] font-bold leading-tight text-[#f8f8f8]">Schedule interview</h1>
        <p className="mt-1 text-[13px] text-white/50">{first} can accept, decline, or suggest a different time.</p>

        <div className="mt-6 flex flex-col gap-3">
          {slots.map((s, i) => {
            const on = sel === i;
            return (
              <button
                key={`${s.day}-${s.time}-${i}`}
                onClick={() => setSel(i)}
                className="flex items-center justify-between rounded-2xl border p-4 text-left transition-colors"
                style={{
                  borderColor: on ? ACCENT : "rgba(255,255,255,0.08)",
                  backgroundColor: on ? "rgba(200,255,70,0.06)" : "#0f0f0f",
                }}
              >
                <div>
                  <p className="text-[15px] font-bold text-[#f8f8f8]">{s.day}</p>
                  <p className="text-[12px] text-white/50">
                    {s.time} · {s.dur}
                  </p>
                </div>
                {on && <IcCheck className="size-[20px]" stroke={ACCENT} strokeWidth={2.4} />}
              </button>
            );
          })}

          <button
            onClick={() => setCalOpen(true)}
            className="rounded-2xl border border-white/10 bg-black py-4 text-center text-[14px] font-bold text-[#f8f8f8]"
          >
            + Add another time
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-white/[0.04] p-4">
          <p className="text-[13px] font-bold text-[#f8f8f8]">Only one active proposal at a time</p>
          <p className="mt-1 text-[12px] leading-[1.45] text-white/45">
            If you reschedule, the previous version can no longer be accepted — both sides see the new proposal.
          </p>
        </div>

        <button
          onClick={() => onSend(slots[sel])}
          className="mt-6 w-full rounded-full py-4 text-[16px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          Send proposal
        </button>
      </div>

      <AnimatePresence>
        {calOpen && (
          <CalendarSheet
            key="cal"
            onClose={() => setCalOpen(false)}
            onPick={(day, time) => {
              setSlots((s) => [...s, { day, time, dur: "30 min" }]);
              setSel(slots.length);
              setCalOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- Calendar picker --- */

const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function CalendarSheet({ onClose, onPick }: { onClose: () => void; onPick: (day: string, time: string) => void }) {
  const [month, setMonth] = useState("Mar");
  const [day, setDay] = useState(6);
  // March 2026 starts on a Sunday; offset so day 1 sits under Sun col (index 6)
  const offset = 6;
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];

  return (
    <Sheet onClose={onClose} tall>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[22px] font-bold text-[#f8f8f8]">
          {month} {day}
        </h2>
        <button onClick={onClose} className="flex size-8 items-center justify-center rounded-lg" style={{ backgroundColor: ACCENT }}>
          <IcChevD className="size-[16px]" stroke="#000" strokeWidth={2} />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1 text-center">
        {WD.map((w) => (
          <span key={w} className="py-1 text-[12px] font-semibold text-white/40">
            {w}
          </span>
        ))}
        {cells.map((c, i) =>
          c === null ? (
            <span key={`e${i}`} />
          ) : (
            <button
              key={c}
              onClick={() => setDay(c)}
              className="flex aspect-square items-center justify-center rounded-full text-[14px] font-semibold transition-colors"
              style={{
                backgroundColor: day === c ? ACCENT : "transparent",
                color: day === c ? "#000" : "rgba(255,255,255,0.85)",
              }}
            >
              {c}
            </button>
          ),
        )}
      </div>

      <div onMouseDown={dragScroll} className="no-scrollbar mt-5 flex cursor-grab gap-2 overflow-x-auto select-none active:cursor-grabbing">
        {MONTHS.map((m) => {
          const on = month === m;
          return (
            <button
              key={m}
              onClick={() => setMonth(m)}
              className="shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-colors"
              style={{
                backgroundColor: on ? ACCENT : "#0f0f0f",
                color: on ? "#000" : "rgba(255,255,255,0.7)",
                border: on ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {m}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => onPick(`${month} ${day}`, "3:00 PM")}
        className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
        style={{ backgroundColor: ACCENT }}
      >
        Add {month} {day} · 3:00 PM
      </button>
    </Sheet>
  );
}

/* --- Success popup --- */

function SchedulePopup({ cand, slot, onClose }: { cand: Candidate; slot: Slot; onClose: () => void }) {
  const first = cand.name.split(" ")[0];
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center px-8">
      <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className="relative w-full rounded-[24px] border border-white/10 bg-[#0f0f0f] p-6 text-center"
      >
        <div className="mx-auto flex size-[60px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
          <IcCheck className="size-[30px]" stroke="#000" strokeWidth={2.6} />
        </div>
        <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Proposal sent</h2>
        <p className="mt-2 text-[13px] leading-[1.5] text-white/55">
          {first} has been invited for <span className="font-bold text-[#f8f8f8]">{slot.day} · {slot.time}</span>. You'll be notified once they accept, decline or suggest a new time.
        </p>
        <button
          onClick={onClose}
          className="mt-5 w-full rounded-full py-3.5 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          Back to conversation
        </button>
      </motion.div>
    </div>
  );
}

function PaymentSuccessModal({ plan, onClose }: { plan: PlanId; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-8">
      <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className="relative w-full rounded-[24px] border border-white/10 bg-[#0f0f0f] p-6 text-center"
      >
        <div className="mx-auto flex size-[60px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
          <IcCheck className="size-[30px]" stroke="#000" strokeWidth={2.6} />
        </div>
        <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Payment successful</h2>
        <p className="mt-2 text-[13px] leading-[1.5] text-white/55">
          You're now on the <span className="font-bold text-[#f8f8f8]">{PLAN_LABEL[plan]}</span> plan · {PLAN_PRICE[plan]}. New features are unlocked across the app.
        </p>
        <button
          onClick={onClose}
          className="mt-5 w-full rounded-full py-3.5 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          Continue
        </button>
      </motion.div>
    </div>
  );
}

/* --- Plan upgrade sheet --- */

function FeatureGateSheet({
  icon,
  title,
  desc,
  features,
  onClose,
  onUpgrade,
  availableFrom = "Starter · SAR 299/mo",
  ctaLabel = "Try Starter",
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  features: string[];
  onClose: () => void;
  onUpgrade: () => void;
  availableFrom?: string;
  ctaLabel?: string;
}) {
  return (
    <Sheet onClose={onClose}>
      <div className="flex size-[52px] items-center justify-center rounded-2xl" style={{ backgroundColor: "rgba(200,255,70,0.1)", border: "1px solid rgba(200,255,70,0.3)" }}>
        {icon}
      </div>
      <p className="mt-4 text-[11px] font-bold tracking-[1.6px]" style={{ color: ACCENT }}>
        PLAN FEATURE
      </p>
      <h2 className="mt-1 font-display text-[26px] font-bold text-[#f8f8f8]">{title}</h2>
      <p className="mt-2 text-[14px] leading-[1.5] text-white/55">{desc}</p>

      <div className="mt-5 rounded-2xl border p-4" style={{ borderColor: "rgba(200,255,70,0.3)", backgroundColor: "rgba(200,255,70,0.05)" }}>
        <p className="text-[10px] font-bold tracking-[1.4px] text-white/45">AVAILABLE FROM</p>
        <p className="mt-1 text-[18px] font-bold text-[#f8f8f8]">{availableFrom}</p>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {features.map((f) => (
          <p key={f} className="flex items-center gap-2.5 text-[13px] text-white/70">
            <IcCheck className="size-[15px] shrink-0" stroke={ACCENT} strokeWidth={2.4} /> {f}
          </p>
        ))}
      </div>

      <button
        onClick={onUpgrade}
        className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
        style={{ backgroundColor: ACCENT }}
      >
        {ctaLabel}
      </button>
      <button onClick={onUpgrade} className="mt-3 w-full rounded-full border border-white/12 py-4 text-[15px] font-bold text-[#f8f8f8]">
        Compare all plans
      </button>
    </Sheet>
  );
}

function UpgradeSheet({ onClose, onUpgrade }: { onClose: () => void; onUpgrade: () => void }) {
  return (
    <FeatureGateSheet
      onClose={onClose}
      onUpgrade={onUpgrade}
      icon={<IcChat className="size-[24px]" stroke={ACCENT} strokeWidth={1.6} />}
      title="Chat + interview"
      desc="Message matched candidates and propose interview slots. Your current Free plan does not include this feature."
      features={["Direct messaging with matched candidates", "Propose and manage interview slots", "Sticky interview status in every chat"]}
    />
  );
}

function AiRankingSheet({ onClose, onUpgrade }: { onClose: () => void; onUpgrade: () => void }) {
  return (
    <FeatureGateSheet
      onClose={onClose}
      onUpgrade={onUpgrade}
      icon={<IcChart className="size-[24px]" stroke={ACCENT} />}
      title="AI ranking"
      desc="Match scores and role-fit signals rank candidates by job-related evidence, so you can prioritize who to contact first. Your current Free plan does not include this feature."
      features={["Numeric match scores on every candidate", "Role-fit signal breakdown per skill", "Up to 3 live roles at once"]}
    />
  );
}

function TeamSeatsGate({ onClose, onUpgrade, planLabel }: { onClose: () => void; onUpgrade: () => void; planLabel: string }) {
  return (
    <FeatureGateSheet
      onClose={onClose}
      onUpgrade={onUpgrade}
      availableFrom="Growth · SAR 899/mo"
      ctaLabel="Try Growth"
      icon={<IcTeam className="size-[24px]" stroke={ACCENT} strokeWidth={1.6} />}
      title="Team & seats"
      desc={`Invite up to three hiring team members to post roles, review candidates and see billing together. Your current ${planLabel} plan does not include this feature.`}
      features={["Invite up to 3 teammates as Recruiter or Viewer", "Role-based permissions for posting & billing", "Shared visibility across your hiring pipeline"]}
    />
  );
}

function RecruiterAnalyticsGate({ onClose, onUpgrade, planLabel }: { onClose: () => void; onUpgrade: () => void; planLabel: string }) {
  return (
    <FeatureGateSheet
      onClose={onClose}
      onUpgrade={onUpgrade}
      availableFrom="Growth · SAR 899/mo"
      ctaLabel="Try Growth"
      icon={<IcChart className="size-[24px]" stroke={ACCENT} />}
      title="Recruiter analytics"
      desc={`Track role performance, conversion and time-to-hire signals across every open role. Your current ${planLabel} plan does not include this feature.`}
      features={["Hiring funnel, interview & offer rates", "Role performance and time-to-hire tracking", "Pipeline health alerts for stale candidates"]}
    />
  );
}

function IntegrationsGate({ onClose, onUpgrade, planLabel }: { onClose: () => void; onUpgrade: () => void; planLabel: string }) {
  return (
    <FeatureGateSheet
      onClose={onClose}
      onUpgrade={onUpgrade}
      availableFrom="Scale · SAR 2,499/mo"
      ctaLabel="Try Scale"
      icon={<IcPlug className="size-[24px]" stroke={ACCENT} strokeWidth={1.6} />}
      title="Integrations · API & SSO"
      desc={`Connect enterprise SSO and sync your ATS via API and webhooks. Your current ${planLabel} plan does not include this feature.`}
      features={["Single sign-on for your whole team", "API access with regenerable keys", "Webhooks that keep your ATS in sync"]}
    />
  );
}

/* --- Plans & features screen --- */

type Plan = {
  id: PlanId;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  popular?: boolean;
};

const PLANS: Plan[] = [
  { id: "free", name: "Free", price: "SAR 0", tagline: "Acquisition hook", features: ["1 live role", "AI summaries", "Swipe shortlist"] },
  { id: "starter", name: "Starter", price: "SAR 299/mo", tagline: "Small teams", features: ["3 live roles", "AI ranking", "Chat + interview"] },
  { id: "growth", name: "Growth", price: "SAR 899/mo", tagline: "Scaling SMEs", features: ["10 live roles", "Analytics", "3 team seats"], popular: true },
  { id: "scale", name: "Scale", price: "SAR 2,499/mo", tagline: "High-volume", features: ["Unlimited roles", "Priority matching", "API · SSO"] },
];

function PlansScreen({
  onBack,
  currentPlan,
  onSelectPlan,
}: {
  onBack: () => void;
  currentPlan: PlanId;
  onSelectPlan: (id: PlanId) => void;
}) {
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>
      <h1 className="px-5 pt-2 font-display text-[28px] font-bold text-[#f8f8f8]">Plans &amp; features</h1>

      <div className="no-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto px-5 pb-6 pt-4">
        {PLANS.map((p) => {
          const isCurrent = p.id === currentPlan;
          const isDowngrade = !isCurrent && PLAN_RANK[p.id] < PLAN_RANK[currentPlan];
          return (
            <div
              key={p.id}
              className="rounded-[20px] border p-5"
              style={{
                borderColor: p.popular ? ACCENT : "rgba(255,255,255,0.08)",
                backgroundColor: "#0f0f0f",
                backgroundImage: isCurrent ? "linear-gradient(135deg, rgba(200,255,70,0.14), rgba(200,255,70,0) 65%)" : undefined,
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display text-[19px] font-bold text-[#f8f8f8]">
                    {p.name} · {p.price}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/45">{p.tagline}</p>
                </div>
                {isCurrent && (
                  <span className="rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.5px]" style={{ borderColor: "rgba(200,255,70,0.5)", color: ACCENT }}>
                    CURRENT
                  </span>
                )}
                {!isCurrent && p.popular && (
                  <span className="rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.5px]" style={{ borderColor: "rgba(200,255,70,0.5)", color: ACCENT }}>
                    POPULAR
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-col gap-2">
                {p.features.map((f) => (
                  <p key={f} className="flex items-center gap-2.5 text-[13px] text-white/80">
                    <IcCheck className="size-[15px] shrink-0" stroke={ACCENT} strokeWidth={2.4} /> {f}
                  </p>
                ))}
              </div>

              <button
                onClick={() => onSelectPlan(p.id)}
                disabled={isCurrent}
                className="mt-4 w-full rounded-full py-3.5 text-[14px] font-bold transition-transform active:scale-[0.98]"
                style={
                  isCurrent
                    ? { backgroundColor: ACCENT, color: "#000" }
                    : { border: "1px solid rgba(255,255,255,0.14)", color: "#f8f8f8" }
                }
              >
                {isCurrent ? "✓ Current plan" : isDowngrade ? `Downgrade to ${p.name}` : `Upgrade to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------------------- Profile ------------------------------ */

function SettingsRow({
  icon,
  title,
  subtitle,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3 text-left transition-colors active:bg-[#141414]"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">{icon}</span>
      <span className="min-w-0 flex-1">
        <p className="text-[13px] font-bold" style={{ color: danger ? "#ff5b5b" : "#f8f8f8" }}>
          {title}
        </p>
        {subtitle && <p className="mt-0.5 text-[10px] leading-[1.4] text-white/50">{subtitle}</p>}
      </span>
      {!danger && <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />}
    </button>
  );
}

function ProfileScreen({
  onManagePlans,
  onCompanyInfo,
  onTeamSeats,
  onNotifications,
  onPrivacy,
  onHelp,
  onIntegrations,
  onChat,
  onBell,
  onLogout,
  onSwitchRole,
  planLabel,
}: {
  onManagePlans: () => void;
  onCompanyInfo: () => void;
  onTeamSeats: () => void;
  onNotifications: () => void;
  onPrivacy: () => void;
  onHelp: () => void;
  onIntegrations: () => void;
  onChat: () => void;
  onBell: () => void;
  onLogout: () => void;
  onSwitchRole: () => void;
  planLabel: string;
}) {
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center justify-between px-5 pb-2 pt-1">
        <h1 className="text-[16px] font-bold text-[#f8f8f8]">Company profile</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={onManagePlans}
            className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[2.2px] text-black"
            style={{ backgroundColor: ACCENT }}
          >
            {planLabel.toUpperCase()}
          </button>
          <button onClick={onChat} className="relative flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
            <IcChat className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-lg border-2 border-black text-[8px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
              3
            </span>
          </button>
          <button className="flex size-9 items-center justify-center rounded-xl bg-white/[0.07]">
            <IcBell className="size-[16px]" stroke="#f8f8f8" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: "none" }}>
        <div
          className="rounded-[20px] border border-white/10 p-4"
          style={{ backgroundImage: "linear-gradient(160deg, rgba(200,255,70,0.1) 4%, #0f0f0f 80%)" }}
        >
          <p className="text-[10px] font-bold tracking-[2.2px]" style={{ color: ACCENT }}>
            EMPLOYER PROFILE
          </p>
          <p className="mt-1 font-display text-[20px] font-bold text-[#f8f8f8]">Nara Kitchen</p>
          <p className="mt-1 text-[12px] leading-[1.45] text-white/55">Hospitality &amp; Food Service · Jeddah, Saudi Arabia</p>
        </div>

        <div className="mt-3 flex gap-2">
          {([["4", "LIVE ROLES"], ["57", "APPLICATIONS"], ["12", "CONVERSATIONS"]] as const).map(([n, l]) => (
            <div key={l} className="flex-1 rounded-xl border border-white/10 bg-[#0f0f0f] py-3 text-center">
              <p className="font-display text-[20px] font-bold" style={{ color: ACCENT }}>
                {n}
              </p>
              <p className="mt-1 text-[8px] font-semibold tracking-[0.5px] text-white/50">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <SettingsRow icon={<IcBuilding className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />} title="Company information" subtitle="Name, industry, location, website" onClick={onCompanyInfo} />
          <SettingsRow icon={<IcChart className="size-[16px]" stroke={ACCENT} />} title="Plans & features" subtitle={`${planLabel} plan · Manage or upgrade`} onClick={onManagePlans} />
          <SettingsRow icon={<IcTeam className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />} title="Team & seats" subtitle="Owner, Recruiter and Viewer roles" onClick={onTeamSeats} />
          <SettingsRow icon={<IcPlug className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />} title="Integrations" subtitle="API access, SSO and ATS webhooks" onClick={onIntegrations} />
          <SettingsRow icon={<IcBell className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />} title="Notification preferences" subtitle="Applications, matches, interviews" onClick={onNotifications} />
        </div>

        <div className="mt-2 flex flex-col gap-2">
          <SettingsRow icon={<IcLock className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Privacy & data" subtitle="Export company data, manage account deletion" onClick={onPrivacy} />
          <SettingsRow icon={<IcInfo className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Help & support" subtitle="FAQs, contact support, report an issue" onClick={onHelp} />
          <SettingsRow icon={<IcPerson className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />} title="Switch to job seeker view" subtitle="Use MATCHD to find work with this account" onClick={onSwitchRole} />
          <SettingsRow icon={<IcCross className="size-[15px]" stroke="#ff5b5b" strokeWidth={1.6} />} title="Log out" onClick={() => setLogoutConfirm(true)} danger />
        </div>

        <div className="mt-2 rounded-xl border p-3" style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.08)" }}>
          <p className="text-[12px] font-bold text-[#f8f8f8]">🔒 Company visibility</p>
          <p className="mt-1 text-[11px] leading-[1.45] text-white/55">Candidates see verified company info only after opening a role. Private notes and internal stages stay private.</p>
        </div>
      </div>

      <AnimatePresence>
        {logoutConfirm && (
          <Sheet key="logout" onClose={() => setLogoutConfirm(false)}>
            <div className="flex size-[52px] items-center justify-center rounded-2xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
              <IcCross className="size-[20px]" stroke="#ff5b5b" strokeWidth={1.8} />
            </div>
            <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Log out of MATCHD?</h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-white/55">You'll need to sign in again to access Nara Kitchen's roles and candidates.</p>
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

function LabeledField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] font-bold uppercase tracking-[2.2px] text-white/40">{label}</p>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] font-bold text-[#f8f8f8] outline-none transition-colors placeholder:font-normal placeholder:text-white/30 focus:border-[#c8ff46]"
      />
    </div>
  );
}

function CompanyInformationScreen({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState("Nara Kitchen");
  const [industry, setIndustry] = useState("Hospitality & Food Service");
  const [location, setLocation] = useState("Jeddah, Saudi Arabia");
  const [website, setWebsite] = useState("narakitchen.sa");
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    window.setTimeout(() => {
      setSaved(false);
      onBack();
    }, 900);
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>
      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-2">
        <div>
          <h1 className="font-display text-[28px] font-bold text-[#f8f8f8]">Company information</h1>
          <p className="mt-1 text-[14px] text-white/35">Nara Kitchen</p>
        </div>

        <LabeledField label="Company name" value={name} onChange={setName} />
        <LabeledField label="Industry" value={industry} onChange={setIndustry} />
        <LabeledField label="Location" value={location} onChange={setLocation} />
        <div className="flex flex-col gap-2">
          <LabeledField label="Website (optional)" value={website} onChange={setWebsite} placeholder="yourcompany.com" />
          <p className="text-[10px] leading-[1.4] text-white/50">Candidates see this information only after opening one of your roles.</p>
        </div>
      </div>
      <div className="px-5 pb-6">
        <button
          onClick={save}
          disabled={saved}
          className="w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98]"
          style={{ backgroundColor: ACCENT }}
        >
          {saved ? "✓ Saved" : "Save changes"}
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}

const NOTIF_ROWS: [string, string][] = [
  ["Applications", "New applicants and status updates"],
  ["Matches", "Mutual interest and Top Pick moments"],
  ["Messages", "New messages from candidates"],
  ["Interviews", "Proposals, responses and reminders"],
  ["Billing", "Payment and invoice alerts"],
  ["Product updates", "New features and tips"],
];

type NotifItem = { title: string; body: string; timeAgo: string; unread: boolean };
const EMPLOYER_NOTIFS_TODAY: NotifItem[] = [
  { title: "New match", body: "Layla Hassan also liked Floor & Guest Service — chat is unlocked.", timeAgo: "2m", unread: true },
  { title: "New applicant", body: "Sara Otaibi applied to Guest Relations Officer.", timeAgo: "40m", unread: true },
  { title: "Interview confirmed", body: "Layla Hassan confirmed Thursday at 3:00 PM.", timeAgo: "1h", unread: false },
];
const EMPLOYER_NOTIFS_WEEK: NotifItem[] = [
  { title: "Role performance", body: "Front Desk Supervisor is getting 3× the average applicant rate this week.", timeAgo: "1d", unread: false },
  { title: "New message", body: "Omar Al-Zahrani replied about the Sales Associate role.", timeAgo: "2d", unread: false },
  { title: "Billing receipt", body: "Your MATCHD subscription receipt is ready.", timeAgo: "4d", unread: false },
];

function EmployerNotificationsCenterScreen({ onBack, onClear }: { onBack: () => void; onClear: () => void }) {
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
                {EMPLOYER_NOTIFS_TODAY.map((n) => (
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
                {EMPLOYER_NOTIFS_WEEK.map((n) => (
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

function MatchOverlay({ cand, onOpenChat, onKeepSwiping }: { cand: Candidate; onOpenChat: () => void; onKeepSwiping: () => void }) {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-[22px] bg-black/92 px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative h-[84px] w-[140px]"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="absolute left-0 top-0 flex size-[84px] items-center justify-center overflow-hidden rounded-full border-2" style={{ borderColor: ACCENT, backgroundColor: "#0f0f0f" }}>
          <img src={logoMark} alt="" className="size-[46px]" />
        </div>
        <div className="absolute left-[56px] top-0 size-[84px] overflow-hidden rounded-full border-2" style={{ borderColor: ACCENT }}>
          <img src={cand.photo} alt="" className="size-full object-cover" />
        </div>
      </motion.div>
      <p className="font-display text-[24px] font-bold" style={{ color: ACCENT }}>
        IT'S A MATCH
      </p>
      <p className="max-w-[280px] text-center text-[13px] leading-[1.4] text-white/60">
        {cand.name} also liked this role. Chat and interview scheduling are now unlocked.
      </p>
      <div className="flex w-full max-w-[240px] flex-col items-center gap-3 pt-2">
        <button onClick={onOpenChat} className="flex h-[54px] w-full items-center justify-center rounded-full text-[14px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
          Open chat
        </button>
        <button onClick={onKeepSwiping} className="py-1 text-[12px] text-white/50 transition-colors hover:text-white/80">
          Keep swiping
        </button>
      </div>
    </motion.div>
  );
}

function ToggleSwitch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={on}
      className="relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors"
      style={{ backgroundColor: on ? ACCENT : "rgba(255,255,255,0.14)" }}
    >
      <span
        className="absolute top-[2px] size-[22px] rounded-full transition-all"
        style={{ left: on ? 20 : 2, backgroundColor: on ? "#000" : "#f8f8f8" }}
      />
    </button>
  );
}

function NotificationPreferencesScreen({ onBack }: { onBack: () => void }) {
  const [on, setOn] = useState<boolean[]>(() => NOTIF_ROWS.map(() => true));

  function toggle(i: number) {
    setOn((o) => o.map((v, idx) => (idx === i ? !v : v)));
  }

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
        {NOTIF_ROWS.map(([title, sub], i) => (
          <div key={title} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0f0f0f] p-3">
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-[#f8f8f8]">{title}</p>
              <p className="mt-0.5 text-[10px] leading-[1.4] text-white/50">{sub}</p>
            </div>
            <ToggleSwitch on={on[i]} onToggle={() => toggle(i)} />
          </div>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

const PRIVACY_DATA_ROWS: [string, string][] = [
  ["Company profile & roles", "Stored"],
  ["Candidate pipeline records", "26 candidates"],
  ["Team member accounts", "2 of 3 seats"],
  ["Billing & invoice history", "8 invoices"],
];

function PrivacyDataScreen({ onBack }: { onBack: () => void }) {
  const [exported, setExported] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);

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
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">COMPANY DATA</p>
          <div className="mt-2 flex flex-col gap-2">
            {PRIVACY_DATA_ROWS.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0f0f0f] p-3">
                <span className="text-[12px] text-[#f8f8f8]">{k}</span>
                <span className="text-[11px] text-white/45">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">EXPORT</p>
          <button
            onClick={() => setExported(true)}
            disabled={exported}
            className="mt-2 flex w-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06]">
              {exported ? (
                <IcCheck className="size-[16px]" stroke={ACCENT} strokeWidth={2.2} />
              ) : (
                <IcDoc className="size-[16px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
              )}
            </span>
            <span className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-[#f8f8f8]">{exported ? "Export requested" : "Request data export"}</p>
              <p className="mt-0.5 text-[10px] text-white/50">
                {exported ? "We'll email a download link within 24 hours." : "Download your company data"}
              </p>
            </span>
          </button>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">COMPLIANCE</p>
          <div className="mt-2 flex flex-col gap-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5">
              <p className="text-[12px] font-semibold text-[#f8f8f8]">Data processing agreement</p>
              <p className="mt-0.5 text-[10px] text-white/45">PDPL-compliant terms with MATCHD</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-3.5">
              <p className="text-[12px] font-semibold text-[#f8f8f8]">Candidate data handling policy</p>
              <p className="mt-0.5 text-[10px] text-white/45">How pipeline and video data is used</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px]" style={{ color: "rgba(255,91,91,0.8)" }}>
            DELETE ACCOUNT
          </p>
          <button
            onClick={() => setDeleteConfirm(true)}
            disabled={deleteRequested}
            className="mt-2 flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left"
            style={{ borderColor: "rgba(255,91,91,0.25)", backgroundColor: "rgba(255,91,91,0.05)" }}
          >
            <span className="flex size-10 items-center justify-center rounded-xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
              <IcTrash className="size-[16px]" stroke="#ff5b5b" strokeWidth={1.6} />
            </span>
            <span className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-[#ff5b5b]">{deleteRequested ? "Deletion requested" : "Delete company account"}</p>
              <p className="mt-0.5 text-[10px] text-white/45">{deleteRequested ? "We'll process this within 30 days." : "Request account deletion"}</p>
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {deleteConfirm && (
          <Sheet key="delete" onClose={() => setDeleteConfirm(false)}>
            <div className="flex size-[52px] items-center justify-center rounded-2xl" style={{ backgroundColor: "rgba(255,91,91,0.12)" }}>
              <IcTrash className="size-[22px]" stroke="#ff5b5b" strokeWidth={1.6} />
            </div>
            <h2 className="mt-4 font-display text-[22px] font-bold text-[#f8f8f8]">Delete company account?</h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-white/55">
              This permanently removes your roles, candidate pipeline and billing history. This can't be undone.
            </p>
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

const FAQ_GROUPS: { group: string; items: [string, string][] }[] = [
  {
    group: "GETTING STARTED",
    items: [
      ["How do I verify my business (CR number)?", "Go to Profile → Company information, then submit your CR number and certificate for review. Verification usually takes up to 48 hours."],
      ["Why can't I publish more than 1 role?", "The Free plan includes 1 live role. Upgrade to Starter for 3, Growth for 10, or Scale for unlimited live roles."],
      ["How does AI matching work?", "AI reads job-related evidence from CVs and video intros only — no personality or culture-fit scoring. You always make the final call."],
    ],
  },
  {
    group: "HIRING & CANDIDATES",
    items: [
      ["What's the difference between Top Pick and Liked?", "Top Pick is your strongest signal — swipe up on a candidate to flag them as a priority. Liked candidates go to your general shortlist."],
      ["How do I withdraw an interview proposal?", "Open the conversation, tap the interview card, then Withdraw. The candidate is notified automatically."],
      ["Why can't I drag a candidate into Withdrawn?", "Withdrawn is set automatically when a candidate declines or you close a role — it can't be set manually, to keep pipeline history accurate."],
    ],
  },
  {
    group: "BILLING & PLANS",
    items: [
      ["How do I upgrade or downgrade my plan?", "Go to Profile → Plans & features and choose a new plan. Changes apply immediately and billing is prorated."],
      ["Where can I find my VAT invoices?", "Go to Profile → Privacy & data → Billing & invoice history to view and download every invoice."],
      ["What happens to my roles if I downgrade?", "Roles above your new plan's limit are paused, not deleted — reactivate any of them the moment you upgrade again."],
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
  const [legalOpen, setLegalOpen] = useState(false);

  const filtered = FAQ_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter(([q]) => q.toLowerCase().includes(query.toLowerCase())),
  })).filter((g) => g.items.length > 0);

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

        <button onClick={() => setLegalOpen(true)} className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors active:bg-white/[0.05]">
          <span className="text-[12px] text-[#f8f8f8]">Terms, privacy policy &amp; legal docs</span>
          <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
        </button>

        <p className="pb-2 text-center text-[10px] text-white/30">MATCHD for Employers · v1.4.0</p>
      </div>
      <HomeIndicator />
      <AnimatePresence>{legalOpen && <LegalDocsSheet key="legal" onClose={() => setLegalOpen(false)} />}</AnimatePresence>
    </div>
  );
}

function LegalDocsSheet({ onClose }: { onClose: () => void }) {
  const docs = ["Terms of Service", "Privacy Policy", "Employer Content Policy", "Data Processing Agreement"];
  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[20px] font-bold text-[#f8f8f8]">Legal documents</h2>
      <div className="mt-4 flex flex-col gap-2">
        {docs.map((d) => (
          <button key={d} className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3.5 text-left transition-colors active:bg-white/[0.05]">
            <span className="text-[13px] font-semibold text-[#f8f8f8]">{d}</span>
            <IcChevR className="size-[13px] shrink-0" stroke="rgba(255,255,255,0.3)" strokeWidth={1.6} />
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------------------------- Team & seats --------------------------- */

type TeamRole = "OWNER" | "RECRUITER" | "VIEWER";
type TeamMember = { name: string; email: string; role: TeamRole; you?: boolean; invited?: boolean };

const PERMISSIONS_MATRIX: [string, boolean, boolean, boolean][] = [
  ["Post / edit roles", true, true, false],
  ["Swipe & decide", true, true, false],
  ["View billing", true, false, false],
  ["Manage seats", true, false, false],
];

function InviteTeammateSheet({
  seatsLeft,
  onClose,
  onInvite,
}: {
  seatsLeft: number;
  onClose: () => void;
  onInvite: (m: { name: string; email: string; role: TeamRole }) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamRole>("RECRUITER");
  const ready = name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <Sheet onClose={onClose}>
      <h2 className="font-display text-[22px] font-bold text-[#f8f8f8]">Invite teammate</h2>
      <p className="mt-1 text-[13px] text-white/50">{seatsLeft} seat{seatsLeft === 1 ? "" : "s"} available on your plan.</p>

      <div className="mt-5 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[2.2px] text-white/40">Name</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sara Al-Otaibi"
            className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] font-bold text-[#f8f8f8] outline-none placeholder:font-normal placeholder:text-white/30 focus:border-[#c8ff46]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[2.2px] text-white/40">Email</p>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@narakitchen.sa"
            className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] font-bold text-[#f8f8f8] outline-none placeholder:font-normal placeholder:text-white/30 focus:border-[#c8ff46]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[2.2px] text-white/40">Role</p>
          <div className="flex gap-2">
            {(["RECRUITER", "VIEWER"] as TeamRole[]).map((r) => {
              const on = role === r;
              return (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className="flex-1 rounded-xl py-3 text-[12px] font-bold transition-colors"
                  style={{ backgroundColor: on ? ACCENT : "#0f0f0f", color: on ? "#000" : "rgba(255,255,255,0.7)", border: on ? "none" : "1px solid rgba(255,255,255,0.12)" }}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          onInvite({ name: name.trim(), email: email.trim(), role });
          onClose();
        }}
        disabled={!ready}
        className="mt-6 w-full rounded-full py-4 text-[15px] font-bold text-black transition-transform active:scale-[0.98] disabled:opacity-40"
        style={{ backgroundColor: ACCENT }}
      >
        Send invite
      </button>
    </Sheet>
  );
}

function TeamSeatsScreen({ onBack, onManagePlans, planLabel, seatLimit }: { onBack: () => void; onManagePlans: () => void; planLabel: string; seatLimit: number }) {
  const [members, setMembers] = useState<TeamMember[]>([
    { name: "Ahmed Al-Rashid", email: "ahmed@narakitchen.sa", role: "OWNER", you: true },
    { name: "Fatima Al-Zahrani", email: "fatima@narakitchen.sa", role: "RECRUITER" },
  ]);
  const [inviteOpen, setInviteOpen] = useState(false);
  const used = members.length;
  const seatsLeft = Math.max(0, seatLimit - used);

  function removeMember(email: string) {
    setMembers((m) => m.filter((x) => x.email !== email));
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>
      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-2">
        <div>
          <h1 className="font-display text-[28px] font-bold text-[#f8f8f8]">Team & seats</h1>
          <p className="mt-1 text-[14px] text-white/55">Manage who can post roles, review candidates and see billing.</p>
        </div>

        <div className="rounded-2xl border p-4" style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.08)" }}>
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[1px]" style={{ color: ACCENT }}>
              {planLabel.toUpperCase()} PLAN · {seatLimit === Infinity ? "UNLIMITED SEATS" : `${used} OF ${seatLimit} SEATS USED`}
            </p>
            <button onClick={onManagePlans} className="text-[12px] font-bold" style={{ color: ACCENT }}>
              Manage plan
            </button>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: seatLimit === Infinity ? "22%" : `${Math.min(100, (used / seatLimit) * 100)}%`, backgroundColor: ACCENT }}
            />
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">TEAM MEMBERS</p>
          <div className="mt-2 flex flex-col gap-2">
            {members.map((m) => (
              <div key={m.email} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0f0f0f] p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: "rgba(200,255,70,0.4)", backgroundColor: "#151515" }}>
                  <IcPerson className="size-[16px]" stroke={ACCENT} strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{m.name}</p>
                  <p className="truncate text-[11px] text-white/50">
                    {m.you ? "You · " : m.invited ? "Invited · " : ""}
                    {m.email}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.5px]"
                  style={m.role === "OWNER" ? { backgroundColor: ACCENT, color: "#000" } : { backgroundColor: "rgba(255,255,255,0.1)", color: "#f8f8f8" }}
                >
                  {m.role}
                </span>
                {!m.you && (
                  <button onClick={() => removeMember(m.email)} className="shrink-0 text-[11px] font-semibold text-white/40 transition-colors hover:text-[#ff5b5b]">
                    Remove
                  </button>
                )}
              </div>
            ))}

            {seatsLeft > 0 && (
              <button
                onClick={() => setInviteOpen(true)}
                className="flex items-center gap-3 rounded-xl border border-dashed p-3 text-left"
                style={{ borderColor: "rgba(200,255,70,0.4)" }}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dashed" style={{ borderColor: "rgba(200,255,70,0.4)" }}>
                  <IcPlus className="size-[16px]" stroke={ACCENT} strokeWidth={2} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold" style={{ color: ACCENT }}>
                    Invite teammate
                  </p>
                  <p className="text-[11px] text-white/50">
                    {seatLimit === Infinity ? `Unlimited seats available on ${planLabel}` : `${seatsLeft} seat${seatsLeft === 1 ? "" : "s"} available on ${planLabel}`}
                  </p>
                </div>
              </button>
            )}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">PERMISSIONS BY ROLE</p>
          <div className="mt-2 overflow-hidden rounded-2xl border border-white/[0.08]">
            <div className="grid grid-cols-[1fr_56px_70px_56px] items-center bg-[#141414] px-3 py-2.5">
              <span />
              <span className="text-center text-[9px] font-bold tracking-[0.4px] text-white/40">OWNER</span>
              <span className="text-center text-[9px] font-bold tracking-[0.4px] text-white/40">RECRUITER</span>
              <span className="text-center text-[9px] font-bold tracking-[0.4px] text-white/40">VIEWER</span>
            </div>
            {PERMISSIONS_MATRIX.map(([label, owner, recruiter, viewer], i) => (
              <div
                key={label}
                className="grid grid-cols-[1fr_56px_70px_56px] items-center bg-[#0f0f0f] px-3 py-3"
                style={i > 0 ? { borderTop: "1px solid rgba(255,255,255,0.06)" } : undefined}
              >
                <span className="text-[12px] text-white/70">{label}</span>
                {[owner, recruiter, viewer].map((v, idx) => (
                  <span key={idx} className="text-center text-[13px] font-bold" style={{ color: v ? ACCENT : "rgba(255,255,255,0.25)" }}>
                    {v ? "✓" : "—"}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="text-[11px] leading-[1.4] text-white/45">
          {seatLimit === Infinity
            ? `${planLabel} includes unlimited team seats. Invite your whole hiring team.`
            : `${planLabel} includes ${seatLimit} team seat${seatLimit === 1 ? "" : "s"}. Add seats or upgrade to Scale for more.`}
        </p>
      </div>

      <AnimatePresence>
        {inviteOpen && (
          <InviteTeammateSheet
            key="invite"
            seatsLeft={seatsLeft}
            onClose={() => setInviteOpen(false)}
            onInvite={(m) => setMembers((ms) => [...ms, { ...m, invited: true }])}
          />
        )}
      </AnimatePresence>

      <HomeIndicator />
    </div>
  );
}

/* ------------------------- Integrations · API & SSO ------------------ */

type SsoProvider = { name: string; domain?: string; connected: boolean };

function IntegrationsScreen({ onBack, onManagePlans, planLabel }: { onBack: () => void; onManagePlans: () => void; planLabel: string }) {
  const [providers, setProviders] = useState<SsoProvider[]>([
    { name: "Okta", domain: "acme-corp.okta.com", connected: true },
    { name: "Google Workspace", connected: false },
    { name: "Microsoft Entra ID", connected: false },
  ]);
  const [apiKey, setApiKey] = useState("mtd_live_sk_••••••••••••4f2a");
  const [copied, setCopied] = useState(false);

  function toggleProvider(name: string) {
    setProviders((ps) => ps.map((p) => (p.name === name ? { ...p, connected: !p.connected, domain: p.connected ? undefined : p.domain ?? "yourcompany.okta.com" } : p)));
  }

  function copyKey() {
    navigator.clipboard?.writeText(apiKey).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  function regenerateKey() {
    const suffix = Math.random().toString(16).slice(2, 6);
    setApiKey(`mtd_live_sk_••••••••••••${suffix}`);
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="px-5 pb-1 pt-1">
        <button onClick={onBack} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
          <IcChevL className="size-[18px]" stroke="#f8f8f8" strokeWidth={1.8} />
        </button>
      </div>
      <div className="no-scrollbar flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-2">
        <div>
          <h1 className="font-display text-[28px] font-bold text-[#f8f8f8]">Integrations</h1>
          <p className="mt-1 text-[14px] text-white/55">Connect MATCHD to your enterprise identity and recruiting systems.</p>
        </div>

        <div className="flex items-center justify-between rounded-2xl border p-4" style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.08)" }}>
          <p className="text-[11px] font-bold tracking-[1px]" style={{ color: ACCENT }}>
            {planLabel.toUpperCase()} PLAN · API &amp; SSO ENABLED
          </p>
          <button onClick={onManagePlans} className="text-[12px] font-bold" style={{ color: ACCENT }}>
            Manage
          </button>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">SINGLE SIGN-ON (SSO)</p>
          <div className="mt-2 overflow-hidden rounded-2xl border border-white/[0.08]">
            {providers.map((p, i) => (
              <button
                key={p.name}
                onClick={() => toggleProvider(p.name)}
                className="flex w-full items-center gap-3 bg-[#0f0f0f] p-3 text-left"
                style={i > 0 ? { borderTop: "1px solid rgba(255,255,255,0.06)" } : undefined}
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: "rgba(200,255,70,0.4)", backgroundColor: "#151515" }}>
                  <IcPlug className="size-[15px]" stroke={ACCENT} strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[#f8f8f8]">{p.name}</p>
                  <p className="truncate text-[11px] text-white/50">{p.connected ? `Connected · ${p.domain}` : "Not connected"}</p>
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.5px]"
                  style={p.connected ? { backgroundColor: ACCENT, color: "#000" } : { backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
                >
                  {p.connected ? "CONNECTED" : "CONNECT"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">API ACCESS</p>
          <div className="mt-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="font-mono text-[13px] font-bold text-[#f8f8f8]">{apiKey}</p>
            <p className="mt-2 text-[12px] leading-[1.45] text-white/50">Use this key to authenticate MATCHD API requests from your ATS or internal tools.</p>
            <div className="mt-3 flex gap-2">
              <button onClick={copyKey} className="flex-1 rounded-full bg-white/[0.06] py-2.5 text-[12px] font-bold text-[#f8f8f8]">
                {copied ? "✓ Copied" : "Copy key"}
              </button>
              <button onClick={regenerateKey} className="flex-1 rounded-full bg-white/[0.06] py-2.5 text-[12px] font-bold text-[#f8f8f8]">
                Regenerate
              </button>
            </div>
            <p className="mt-3 text-[12px] font-bold" style={{ color: ACCENT }}>
              View API documentation →
            </p>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[1.6px] text-white/40">WEBHOOKS &amp; ATS SYNC</p>
          <div className="mt-2 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[1.6px] text-white/40">Endpoint URL</p>
            <p className="mt-1 truncate font-mono text-[13px] font-bold" style={{ color: ACCENT }}>
              https://api.yourats.com/webhooks/matchd
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-white/50">Fires on: new applicant, stage change, offer, hire. Used to keep your ATS in sync automatically.</p>
          </div>
        </div>

        <p className="text-[11px] leading-[1.4] text-white/45">API &amp; SSO are available on Scale only. Contact your account manager to set up enterprise identity and ATS integrations.</p>
      </div>
      <HomeIndicator />
    </div>
  );
}

function moreRolesGateCopy(plan: PlanId, roleLimit: number) {
  if (plan === "starter") {
    return {
      desc: `Publish up to 10 live roles on Growth, or unlimited roles on Scale. Your current Starter plan allows only ${roleLimit} live roles.`,
      availableFrom: "Growth · SAR 899/mo",
      ctaLabel: "Try Growth",
      features: ["Publish up to 10 live roles at once", "Keep your Starter-plan roles too", "Upgrade again anytime as you scale"],
    };
  }
  if (plan === "growth") {
    return {
      desc: `Publish unlimited live roles on Scale. Your current Growth plan allows up to ${roleLimit} live roles.`,
      availableFrom: "Scale · SAR 2,499/mo",
      ctaLabel: "Try Scale",
      features: ["Publish unlimited live roles", "Keep your Growth-plan roles too", "Priority matching at Scale"],
    };
  }
  return {
    desc: `Publish up to 3 live roles on Starter, 10 on Growth, or unlimited roles on Scale. Your current Free plan allows only ${roleLimit} live role.`,
    availableFrom: "Starter · SAR 299/mo",
    ctaLabel: "Try Starter",
    features: ["Publish up to 3 live roles at once", "Keep your Free-plan sample roles too", "Upgrade again anytime as you scale"],
  };
}

/* -------------------------------- App ------------------------------- */

export default function EmployerApp({ onLogout, onSwitchRole }: { onLogout: () => void; onSwitchRole: () => void }) {
  const [plan, setPlan] = useState<PlanId>("free");
  const [paymentPlan, setPaymentPlan] = useState<PlanId | null>(null);
  const [analyticsGate, setAnalyticsGate] = useState(false);
  const planLabel = PLAN_LABEL[plan];
  const unlocked = aiChatUnlocked(plan);
  const growthPlus = teamAnalyticsUnlocked(plan);
  const scalePlus = apiSsoUnlocked(plan);
  const seatLimit = PLAN_SEAT_LIMIT[plan];
  const roleLimit = PLAN_ROLE_LIMIT[plan];

  const [tab, setTab] = useState<Tab>("discover");
  const [deck, setDeck] = useState<Candidate[]>(CANDIDATES);
  const [history, setHistory] = useState<{ cand: Candidate; bucket: Bucket | null }[]>([]);
  const [entries, setEntries] = useState<{ cand: Candidate; bucket: Bucket }[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [summaryFor, setSummaryFor] = useState<Candidate | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // messaging
  const [chat, setChat] = useState<"none" | "list" | "convo">("none");
  const [convoId, setConvoId] = useState("layla");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [interview, setInterview] = useState<Interview>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [popup, setPopup] = useState<Slot | null>(null);
  const [upgrade, setUpgrade] = useState(false);
  const [aiGate, setAiGate] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [profileSub, setProfileSub] = useState<"company" | "notifications" | "privacy" | "help" | "team" | "integrations" | null>(null);
  const [teamGate, setTeamGate] = useState(false);
  const [integrationsGate, setIntegrationsGate] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [actionsFor, setActionsFor] = useState<string | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [matchFor, setMatchFor] = useState<Candidate | null>(null);
  const [blocked, setBlocked] = useState(false);
  const onBell = () => setNotifOpen(true);

  // roles
  const [roles, setRoles] = useState<Role[]>([]);
  const [postRoleOpen, setPostRoleOpen] = useState(false);
  const [moreRolesGate, setMoreRolesGate] = useState(false);
  const [roleActionsFor, setRoleActionsFor] = useState<string | null>(null);
  const [applicantsOpen, setApplicantsOpen] = useState(false);

  function attemptPostRole() {
    if (roles.length >= roleLimit) setMoreRolesGate(true);
    else setPostRoleOpen(true);
  }

  function publishRole(r: Omit<Role, "id" | "applications" | "ranked" | "daysLeft">) {
    setRoles((rs) => [{ ...r, id: `role-${Date.now()}`, applications: 0, ranked: 0, daysLeft: 30 }, ...rs]);
    setPostRoleOpen(false);
  }

  function openPlans() {
    setUpgrade(false);
    setAiGate(false);
    setTeamGate(false);
    setAnalyticsGate(false);
    setIntegrationsGate(false);
    setPlansOpen(true);
  }

  function selectPlan(id: PlanId) {
    const upgrading = PLAN_RANK[id] > PLAN_RANK[plan];
    setPlan(id);
    setPlansOpen(false);
    if (upgrading) setPaymentPlan(id);
  }

  function runAction(id: string, a: ShortAction) {
    setActionsFor(null);
    if (a === "message") {
      openConvo(id);
      return;
    }
    if (a === "remove") {
      setEntries((e) => e.filter((x) => x.cand.id !== id));
      setSelected((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
      return;
    }
    const bucket: Bucket = a === "top" ? "top" : a === "archived" ? "archived" : "liked";
    setEntries((e) => e.map((x) => (x.cand.id === id ? { ...x, bucket } : x)));
  }

  const top = deck[0];
  const next = deck[1];

  function setTopPick(id: string) {
    setEntries((e) => {
      const existing = e.find((x) => x.cand.id === id);
      if (existing?.bucket === "top") return e.map((x) => (x.cand.id === id ? { ...x, bucket: "liked" } : x));
      if (existing) return e.map((x) => (x.cand.id === id ? { ...x, bucket: "top" } : x));
      return [{ cand: candById(id), bucket: "top" }, ...e];
    });
  }

  function openConvo(id: string) {
    if (id !== "layla" && !unlocked) {
      setUpgrade(true);
      return;
    }
    setConvoId(id);
    setChat("convo");
  }

  function sendMsg(text: string) {
    setMsgs((m) => [...m, { id: nextMsgId(), from: "me", text }]);
    window.setTimeout(() => {
      setMsgs((cur) => {
        const replyIdx = cur.filter((x) => x.from === "them").length;
        const reply = CANNED_REPLIES[Math.min(replyIdx, CANNED_REPLIES.length - 1)];
        return [...cur, { id: nextMsgId(), from: "them", text: reply }];
      });
    }, 900);
  }

  function sendProposal(slot: Slot) {
    setScheduleOpen(false);
    setInterview({ day: slot.day, time: slot.time, status: "scheduled" });
    setPopup(slot);
    // candidate confirms shortly after
    window.setTimeout(() => {
      setInterview((iv) => (iv ? { ...iv, status: "confirmed" } : iv));
      setMsgs((m) => [
        ...m,
        {
          id: nextMsgId(),
          from: "system",
          text: `${candById("layla").name.split(" ")[0].toUpperCase()} CONFIRMED`,
          sub: `Interview set for ${slot.day} at ${slot.time}.`,
        },
      ]);
    }, 2600);
  }

  function decide(a: Action) {
    if (!top) return;
    const bucket: Bucket | null = a === "pass" ? null : a === "super" ? "top" : a === "archive" ? "archived" : "liked";
    setDeck((d) => d.slice(1));
    setHistory((h) => [...h, { cand: top, bucket }]);
    if (bucket) setEntries((e) => [{ cand: top, bucket }, ...e.filter((x) => x.cand.id !== top.id)]);
    if ((a === "like" || a === "super") && top.id === CANDIDATES[2].id) setMatchFor(top);
  }

  function undo() {
    setHistory((h) => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setDeck((d) => [last.cand, ...d]);
      if (last.bucket) setEntries((e) => e.filter((x) => x.cand.id !== last.cand.id));
      return h.slice(0, -1);
    });
  }

  function toggleSel(id: string) {
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }

  const badge = entries.length;
  const compareChosen = entries.filter((e) => selected.has(e.cand.id)).map((e) => e.cand);
  const compareCands = compareChosen.length >= 2 ? compareChosen : entries.map((e) => e.cand);

  const discover = (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {/* header */}
      <div className="flex items-center justify-between px-5 pb-1 pt-1">
        <img src={logoMark} alt="MATCHD" className="size-[26px]" />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlansOpen(true)}
            className="rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors active:bg-white/10"
            style={{ borderColor: "rgba(200,255,70,0.4)", color: ACCENT }}
          >
            {planLabel.toUpperCase()}
          </button>
          <button onClick={() => setChat("list")} className="relative flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcChat className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            <span className="absolute -right-0.5 -top-0.5 flex size-[15px] items-center justify-center rounded-full text-[9px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
              3
            </span>
          </button>
          <button onClick={onBell} className="flex size-9 items-center justify-center rounded-full bg-white/[0.06]">
            <IcBell className="size-[17px]" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* filter row */}
      <div className="flex items-center gap-3 px-5 py-2">
        <button
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0f0f0f] px-3.5 py-2 transition-colors hover:bg-[#161616]"
        >
          <IcSliders className="size-[15px]" stroke="#f8f8f8" strokeWidth={1.6} />
          <span className="text-[13px] font-bold text-[#f8f8f8]">Filters</span>
          <span className="flex size-[18px] items-center justify-center rounded-full text-[10px] font-bold text-black" style={{ backgroundColor: ACCENT }}>
            3
          </span>
        </button>
        <span className="truncate text-[12px] text-white/45">All live roles · Jeddah · 1–3 years</span>
      </div>

      {/* deck */}
      <div className="relative mx-5 mt-1 flex-1">
        {!top ? (
          <div className="flex size-full flex-col items-center justify-center gap-3 rounded-[24px] border border-dashed border-white/10 text-center">
            <IcCheck className="size-[34px]" stroke={ACCENT} strokeWidth={2} />
            <p className="font-display text-[18px] font-bold text-[#f8f8f8]">You're all caught up</p>
            <p className="max-w-[220px] text-[13px] text-white/45">Review your shortlist, or undo to see the last candidate again.</p>
            {history.length > 0 && (
              <button onClick={undo} className="mt-1 rounded-full border border-white/12 px-4 py-2 text-[13px] font-semibold text-[#f8f8f8]">
                Undo last swipe
              </button>
            )}
          </div>
        ) : (
          <>
            {next && (
              <div className="absolute inset-0 scale-[0.94] opacity-60">
                <div className="relative flex size-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#0f0f0f]">
                  <img src={next.photo} alt="" className="absolute inset-0 size-full object-cover" />
                  <div className="absolute inset-0 bg-black/40" />
                </div>
              </div>
            )}
            <AnimatePresence initial={false}>
              <SwipeCard key={top.id} cand={top} onDecision={decide} onInfo={() => setSummaryFor(top)} onAiRank={() => setAiGate(true)} unlocked={unlocked} priority={scalePlus} />
            </AnimatePresence>
          </>
        )}
      </div>

      {/* action buttons */}
      <div className="flex items-center justify-between px-6 py-4">
        <ActionButton ring="rgba(255,255,255,0.12)" size={48} onClick={undo} disabled={history.length === 0}>
          <IcUndo className="size-[20px]" stroke="rgba(255,255,255,0.8)" strokeWidth={1.8} />
        </ActionButton>
        <ActionButton ring="rgba(255,91,91,0.5)" size={58} onClick={() => decide("pass")} disabled={!top}>
          <IcCross className="size-[24px]" stroke="#ff5b5b" strokeWidth={2} />
        </ActionButton>
        <ActionButton ring="rgba(167,139,250,0.6)" size={62} onClick={() => decide("super")} disabled={!top}>
          <IcStar className="size-[26px]" stroke="#a78bfa" strokeWidth={1.7} />
        </ActionButton>
        <ActionButton ring={ACCENT} bg={ACCENT} size={62} onClick={() => decide("like")} disabled={!top}>
          <IcShortlist className="size-[26px]" stroke="#000" />
        </ActionButton>
        <ActionButton ring="rgba(255,255,255,0.12)" size={48} onClick={() => decide("archive")} disabled={!top}>
          <IcArchive className="size-[20px]" stroke="rgba(255,255,255,0.8)" strokeWidth={1.8} />
        </ActionButton>
      </div>
    </div>
  );

  return (
    <div className="flex size-full flex-col bg-black">
      <div className="relative flex-1 overflow-hidden">
        {tab === "discover" && discover}
        {tab === "shortlist" && (
          <ShortlistScreen
            entries={entries}
            selected={selected}
            onToggle={toggleSel}
            onClearSel={() => setSelected(new Set())}
            onOpenProfile={setProfileId}
            onActions={setActionsFor}
            onCompare={() => setCompareOpen(true)}
            onLock={openPlans}
            onChat={() => setChat("list")}
            onBell={onBell}
            unlocked={unlocked}
            planLabel={planLabel.toUpperCase()}
          />
        )}
        {tab === "dashboard" && (
          <DashboardScreen
            onLock={() => setAnalyticsGate(true)}
            onManagePlans={openPlans}
            onChat={() => setChat("list")}
            onBell={onBell}
            planLabel={planLabel.toUpperCase()}
            analyticsUnlocked={growthPlus}
          />
        )}
        {tab === "roles" && (
          <RolesScreen
            roles={roles}
            onPost={attemptPostRole}
            onManage={openPlans}
            onChat={() => setChat("list")}
            onBell={onBell}
            onOpen={() => setApplicantsOpen(true)}
            onActions={setRoleActionsFor}
            planLabel={planLabel}
            roleLimit={roleLimit}
            priorityMatching={scalePlus}
          />
        )}
        {tab === "profile" && (
          <ProfileScreen
            onManagePlans={openPlans}
            onCompanyInfo={() => setProfileSub("company")}
            onTeamSeats={() => (growthPlus ? setProfileSub("team") : setTeamGate(true))}
            onNotifications={() => setProfileSub("notifications")}
            onPrivacy={() => setProfileSub("privacy")}
            onHelp={() => setProfileSub("help")}
            onIntegrations={() => (scalePlus ? setProfileSub("integrations") : setIntegrationsGate(true))}
            onChat={() => setChat("list")}
            onBell={onBell}
            onLogout={onLogout}
            onSwitchRole={onSwitchRole}
            planLabel={planLabel}
          />
        )}

        <AnimatePresence>
          {aiGate && <AiRankingSheet key="aigate" onClose={() => setAiGate(false)} onUpgrade={openPlans} />}
          {filterOpen && <FilterSheet key="filter" count={deck.length} onClose={() => setFilterOpen(false)} />}
          {summaryFor && (
            <AiSummarySheet
              key="summary"
              cand={summaryFor}
              onClose={() => setSummaryFor(null)}
              onShortlist={() => {
                setEntries((e) => [{ cand: summaryFor, bucket: "liked" }, ...e.filter((x) => x.cand.id !== summaryFor.id)]);
                if (deck[0]?.id === summaryFor.id) {
                  setDeck((d) => d.slice(1));
                  setHistory((h) => [...h, { cand: summaryFor, bucket: "liked" }]);
                }
                setSummaryFor(null);
              }}
              unlocked={unlocked}
              onLock={() => {
                setSummaryFor(null);
                setAiGate(true);
              }}
            />
          )}
        </AnimatePresence>
      </div>
      <TabBar tab={tab} onTab={setTab} badge={badge} />
      <HomeIndicator />

      {/* messaging layer */}
      <AnimatePresence>
        {chat !== "none" && (
          <motion.div
            key="chatlayer"
            className="absolute inset-0 z-30 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            {chat === "list" && <MessagesList onBack={() => setChat("none")} onOpen={openConvo} />}
            {chat === "convo" && (
              <Conversation
                cand={candById(convoId)}
                msgs={msgs}
                interview={interview}
                onBack={() => setChat("list")}
                onSend={sendMsg}
                onInterview={() => setScheduleOpen(true)}
                onOptions={() => setOptionsOpen(true)}
                onProfile={() => setProfileId(convoId)}
              />
            )}

            <AnimatePresence>
              {scheduleOpen && (
                <motion.div
                  key="sched"
                  className="absolute inset-0 z-10 bg-black"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 360, damping: 40 }}
                >
                  <ScheduleScreen cand={candById(convoId)} onBack={() => setScheduleOpen(false)} onSend={sendProposal} />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {optionsOpen && (
                <OptionsSheet
                  key="opt"
                  onClose={() => setOptionsOpen(false)}
                  onBlock={() => {
                    setOptionsOpen(false);
                    setBlocked(true);
                    setChat("list");
                    window.setTimeout(() => setBlocked(false), 2200);
                  }}
                />
              )}
              {popup && <SchedulePopup key="pop" cand={candById(convoId)} slot={popup} onClose={() => setPopup(null)} />}
              {upgrade && <UpgradeSheet key="upg" onClose={() => setUpgrade(false)} onUpgrade={openPlans} />}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* plans & features layer */}
      <AnimatePresence>
        {plansOpen && (
          <motion.div
            key="planslayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <PlansScreen onBack={() => setPlansOpen(false)} currentPlan={plan} onSelectPlan={selectPlan} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* profile sub-screens layer */}
      <AnimatePresence>
        {profileSub && (
          <motion.div
            key="profilesublayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            {profileSub === "company" && <CompanyInformationScreen onBack={() => setProfileSub(null)} />}
            {profileSub === "notifications" && <NotificationPreferencesScreen onBack={() => setProfileSub(null)} />}
            {profileSub === "privacy" && <PrivacyDataScreen onBack={() => setProfileSub(null)} />}
            {profileSub === "help" && (
              <HelpSupportScreen
                onBack={() => setProfileSub(null)}
                onChat={() => {
                  setProfileSub(null);
                  setChat("list");
                }}
              />
            )}
            {profileSub === "team" && (
              <TeamSeatsScreen onBack={() => setProfileSub(null)} onManagePlans={openPlans} planLabel={planLabel} seatLimit={seatLimit} />
            )}
            {profileSub === "integrations" && (
              <IntegrationsScreen onBack={() => setProfileSub(null)} onManagePlans={openPlans} planLabel={planLabel} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* team & seats gate */}
      <AnimatePresence>
        {teamGate && (
          <TeamSeatsGate
            key="teamgate"
            onClose={() => setTeamGate(false)}
            onUpgrade={() => {
              setTeamGate(false);
              openPlans();
            }}
            planLabel={planLabel}
          />
        )}
      </AnimatePresence>

      {/* recruiter analytics gate */}
      <AnimatePresence>
        {analyticsGate && (
          <RecruiterAnalyticsGate
            key="analyticsgate"
            onClose={() => setAnalyticsGate(false)}
            onUpgrade={() => {
              setAnalyticsGate(false);
              openPlans();
            }}
            planLabel={planLabel}
          />
        )}
      </AnimatePresence>

      {/* integrations gate */}
      <AnimatePresence>
        {integrationsGate && (
          <IntegrationsGate
            key="integrationsgate"
            onClose={() => setIntegrationsGate(false)}
            onUpgrade={() => {
              setIntegrationsGate(false);
              openPlans();
            }}
            planLabel={planLabel}
          />
        )}
      </AnimatePresence>

      {/* payment success modal */}
      <AnimatePresence>
        {paymentPlan && <PaymentSuccessModal key="paymentsuccess" plan={paymentPlan} onClose={() => setPaymentPlan(null)} />}
      </AnimatePresence>

      {/* candidate profile layer */}
      <AnimatePresence>
        {profileId && (
          <motion.div
            key="profilelayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <CandidateProfile
              cand={candById(profileId)}
              onBack={() => setProfileId(null)}
              onMessage={() => {
                const id = profileId;
                setProfileId(null);
                openConvo(id);
              }}
              onCompare={() => setCompareOpen(true)}
              onActions={() => setActionsFor(profileId)}
              onLock={openPlans}
              onTopPick={() => setTopPick(profileId)}
              isTopPick={entries.some((e) => e.cand.id === profileId && e.bucket === "top")}
              unlocked={unlocked}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* compare layer */}
      <AnimatePresence>
        {compareOpen && (
          <motion.div
            key="comparelayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <CompareScreen cands={compareCands} onBack={() => setCompareOpen(false)} onLock={openPlans} unlocked={unlocked} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* post a role layer */}
      <AnimatePresence>
        {postRoleOpen && (
          <motion.div
            key="postrolelayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <PostRoleScreen onBack={() => setPostRoleOpen(false)} onPublish={publishRole} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* applicants layer */}
      <AnimatePresence>
        {applicantsOpen && (
          <motion.div
            key="applicantslayer"
            className="absolute inset-0 z-[38] bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <ApplicantsScreen onBack={() => setApplicantsOpen(false)} onOpen={setProfileId} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* role quick actions sheet */}
      <AnimatePresence>
        {roleActionsFor && (
          <RoleQuickActionsSheet
            key="roleactions"
            role={roles.find((r) => r.id === roleActionsFor)!}
            onClose={() => setRoleActionsFor(null)}
            onViewApplicants={() => {
              setRoleActionsFor(null);
              setApplicantsOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* more live roles gate */}
      <AnimatePresence>
        {moreRolesGate && (
          <FeatureGateSheet
            key="morerolesgate"
            onClose={() => setMoreRolesGate(false)}
            onUpgrade={() => {
              setMoreRolesGate(false);
              openPlans();
            }}
            icon={<IcList className="size-[24px]" stroke={ACCENT} strokeWidth={1.6} />}
            title="More live roles"
            {...moreRolesGateCopy(plan, roleLimit)}
          />
        )}
      </AnimatePresence>

      {/* actions sheet */}
      <div className="pointer-events-none absolute inset-0 z-50">
        <AnimatePresence>
          {actionsFor && (
            <div className="pointer-events-auto absolute inset-0">
              <ActionsSheet
                key="actions"
                cand={candById(actionsFor)}
                onClose={() => setActionsFor(null)}
                onAction={(a) => runAction(actionsFor, a)}
              />
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* notifications layer */}
      <AnimatePresence>
        {notifOpen && (
          <motion.div
            key="notiflayer"
            className="absolute inset-0 z-40 bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 40 }}
          >
            <EmployerNotificationsCenterScreen onBack={() => setNotifOpen(false)} onClear={() => {}} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* match overlay */}
      <AnimatePresence>
        {matchFor && (
          <MatchOverlay
            key="matchoverlay"
            cand={matchFor}
            onOpenChat={() => {
              const id = matchFor.id;
              setMatchFor(null);
              openConvo(id);
            }}
            onKeepSwiping={() => setMatchFor(null)}
          />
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
