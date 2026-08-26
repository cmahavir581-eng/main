import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import welcomePaths from "./assets/brand/wordmark-paths";
import EmployerApp from "./EmployerApp";
import CandidateApp from "./CandidateApp";
import logoMark from "./assets/brand/logo.svg";

/* ------------------------------------------------------------------ *
 * MATCHD — functional prototype
 * A dark, lime-accented onboarding flow for a video-intro hiring app.
 * ------------------------------------------------------------------ */

const ACCENT = "#c8ff46";
const CORRECT_CODE = "482935";

type Screen =
  | "splash"
  | "welcome"
  | "signup"
  | "signupEmail"
  | "login"
  | "otp"
  | "otpLocked"
  | "permission"
  | "home"
  | "recording"
  | "consent"
  | "companyProfile"
  | "verifySubmit"
  | "verifyPending"
  | "verifyRejected"
  | "discover"
  | "sessionExpired"
  | "candidateBasics"
  | "candidateRecording"
  | "candidateHome";

type Role = "hiring" | "seeking";
type Channel = "phone" | "email";

const SCREEN_INDEX: { id: Screen; label: string }[] = [
  { id: "splash", label: "Splash" },
  { id: "welcome", label: "Welcome" },
  { id: "signup", label: "Sign up" },
  { id: "signupEmail", label: "Sign up · Email" },
  { id: "login", label: "Log in" },
  { id: "otp", label: "OTP" },
  { id: "otpLocked", label: "OTP · Locked" },
  { id: "permission", label: "Permission" },
  { id: "home", label: "Record" },
  { id: "recording", label: "Recording" },
  { id: "consent", label: "Consent" },
  { id: "companyProfile", label: "Company" },
  { id: "verifySubmit", label: "Verify" },
  { id: "verifyPending", label: "Pending" },
  { id: "verifyRejected", label: "Rejected" },
  { id: "discover", label: "Discover" },
  { id: "sessionExpired", label: "Session expired" },
  { id: "candidateBasics", label: "Candidate · Basics" },
  { id: "candidateRecording", label: "Candidate · Record" },
  { id: "candidateHome", label: "Candidate · Home" },
];

/* ------------------------------- icons ------------------------------ */

type IconProps = { className?: string; stroke?: string; strokeWidth?: number };
const I = ({
  children,
  className = "size-[22px]",
  stroke = ACCENT,
  strokeWidth = 1.6,
  viewBox = "0 0 24 24",
}: IconProps & { children: React.ReactNode; viewBox?: string }) => (
  <svg
    className={className}
    viewBox={viewBox}
    fill="none"
    stroke={stroke}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const IconBriefcase = (p: IconProps) => (
  <I {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
  </I>
);
const IconUser = (p: IconProps) => (
  <I {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
  </I>
);
const IconSparkle = (p: IconProps) => (
  <I {...p} strokeWidth={p.strokeWidth ?? 1.3}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    <path d="M6.5 6.5l3 3M14.5 14.5l3 3M17.5 6.5l-3 3M9.5 14.5l-3 3" />
  </I>
);
const IconVideo = (p: IconProps) => (
  <I {...p}>
    <rect x="2" y="6" width="13" height="12" rx="2" />
    <path d="M15 10l6-3v10l-6-3" />
  </I>
);
const IconShield = (p: IconProps) => (
  <I {...p}>
    <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />
  </I>
);
const IconChevronLeft = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#f8f8f8"}>
    <path d="M15 18l-6-6 6-6" />
  </I>
);
const IconChevronDown = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "rgba(255,255,255,0.5)"}>
    <path d="M6 9l6 6 6-6" />
  </I>
);
const IconMail = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "rgba(255,255,255,0.5)"}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </I>
);
const IconPhone = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#8c8c8c"}>
    <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </I>
);
const IconCamera = (p: IconProps) => (
  <I {...p}>
    <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <circle cx="12" cy="12.5" r="3.5" />
  </I>
);
const IconMic = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#f8f8f8"} strokeWidth={p.strokeWidth ?? 1}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </I>
);
const IconImages = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#f8f8f8"} strokeWidth={p.strokeWidth ?? 1}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </I>
);
const IconBell = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#f8f8f8"} strokeWidth={p.strokeWidth ?? 1}>
    <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0" />
  </I>
);
const IconAlert = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#ff5b5b"} strokeWidth={p.strokeWidth ?? 1.4}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v6M12 16.5v.5" />
  </I>
);
const IconRefresh = (p: IconProps) => (
  <I {...p}>
    <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.6 5.7L4 16M4 20v-4h4" />
  </I>
);
const IconLock = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#f8f8f8"}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </I>
);
const IconCheck = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "#000"} strokeWidth={p.strokeWidth ?? 2}>
    <path d="M4 12.5l5 5L20 6" />
  </I>
);
const IconClock = (p: IconProps) => (
  <I {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2.5" />
  </I>
);
const IconUpload = (p: IconProps) => (
  <I {...p} stroke={p.stroke ?? "rgba(255,255,255,0.5)"}>
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </I>
);
const IconStop = (p: IconProps) => (
  <I {...p} stroke="none">
    <rect x="6" y="6" width="12" height="12" rx="3" fill={p.stroke ?? "#000"} />
  </I>
);

const GoogleG = ({ className = "size-[18px]" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 18 18">
    <path
      fill="#4285F4"
      d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
    />
    <path
      fill="#FBBC05"
      d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.47.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
    />
  </svg>
);
const AppleLogo = ({ className = "size-[22px]" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#fff">
    <path d="M16.7 12.9c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8zM14.4 6c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.3z" />
  </svg>
);

/* --------------------------- shared chrome -------------------------- */

function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? "#f8f8f8" : "#f8f8f8";
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-1 select-none">
      <span className="text-[15px] font-bold" style={{ color: c }}>
        9:41
      </span>
      <div className="flex items-center gap-[6px]" style={{ color: c }}>
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M1 4.2a11 11 0 0 1 15 0M3.6 6.9a7 7 0 0 1 9.8 0M6.2 9.5a3 3 0 0 1 4.6 0" />
        </svg>
        {/* battery */}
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

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-xl bg-white/[0.06] transition-colors hover:bg-white/[0.12] active:scale-95"
      aria-label="Back"
    >
      <IconChevronLeft className="size-[17px]" stroke="#f8f8f8" strokeWidth={1.5} />
    </button>
  );
}

function Wordmark({ height = 30 }: { height?: number }) {
  const w = (height / 40) * 156.048;
  return (
    <svg width={w} height={height} viewBox="0 0 156.048 40" fill="none" aria-label="MATCHD">
      <path fillRule="evenodd" clipRule="evenodd" d={welcomePaths.p19c70100} fill="#F8F8F8" />
      <path d={welcomePaths.p1ebbd600} fill={ACCENT} />
    </svg>
  );
}

/* ------------------------- primitive: button ------------------------ */

function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-full py-4 text-[16px] font-bold text-black transition-all active:scale-[0.98] disabled:cursor-not-allowed"
      style={{
        backgroundColor: disabled ? "rgba(200,255,70,0.25)" : ACCENT,
        color: disabled ? "rgba(0,0,0,0.4)" : "#000",
      }}
    >
      {children}
    </button>
  );
}

function GhostButton({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0f0f0f] py-3 text-[13px] font-semibold text-[#f8f8f8] transition-colors hover:bg-[#161616] active:scale-[0.99]"
    >
      {icon}
      {children}
    </button>
  );
}

/* ------------------------------ Splash ------------------------------ */

function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <button
      onClick={onDone}
      className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-black text-left"
    >
      <motion.div
        className="pointer-events-none absolute -left-14 top-28 size-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,255,70,0.26) 0%, rgba(0,0,0,0) 70%)",
        }}
        initial={{ opacity: 0, scale: 0.9, x: 25, y: 25 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
      >
        <img src={logoMark} alt="MATCHD" className="size-[70px]" />
      </motion.div>
      <motion.p
        className="mt-8 text-[15px] font-bold text-[#f8f8f8]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        Opportunity. Discovered.
      </motion.p>
      <motion.div
        className="absolute bottom-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        <Wordmark height={22} />
      </motion.div>
      <HomeIndicatorAbsolute />
    </button>
  );
}

function HomeIndicatorAbsolute() {
  return (
    <div className="absolute bottom-0 left-0 flex w-full justify-center py-2">
      <div className="h-[5px] w-[134px] rounded-full bg-[#f8f8f8]/90" />
    </div>
  );
}

/* ------------------------------ Welcome ----------------------------- */

const FLOAT_TAGS = [
  { label: "60-sec video intros", icon: <IconVideo className="size-[13px]" stroke="#f8f8f8" strokeWidth={1} />, top: 110, left: 24, dx: 12, dy: -10, dur: 6 },
  { label: "AI assists · humans decide", icon: <IconSparkle className="size-[13px]" stroke="#f8f8f8" strokeWidth={1} />, top: 168, right: 20, dx: -10, dy: 8, dur: 7 },
  { label: "PDPL-native", top: 222, left: 70, dx: 8, dy: -7, dur: 5.5 },
];

function WelcomeScreen({ onPick }: { onPick: (r: Role) => void }) {
  return (
    <div className="relative flex size-full flex-col bg-black">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 45% 30%, rgba(200,255,70,0.12) 0%, rgba(100,128,35,0.05) 30%, rgba(0,0,0,0) 60%)",
        }}
      />
      <StatusBar />
      {/* floating tags */}
      <div className="relative flex-1">
        {FLOAT_TAGS.map((t, i) => (
          <motion.div
            key={i}
            className="absolute inline-flex items-center gap-1 rounded-full border border-[#262626] bg-[#151515] px-3 py-2 text-[12px] text-[#f8f8f8]"
            style={{ top: t.top, left: t.left, right: t.right }}
            animate={{ x: [0, t.dx, -t.dx * 0.6, 0], y: [0, t.dy, -t.dy * 0.6, 0] }}
            transition={{ duration: t.dur, repeat: Infinity, ease: "easeInOut" }}
          >
            {t.icon}
            {t.label}
          </motion.div>
        ))}
      </div>

      <div className="relative px-6 pb-10">
        <Wordmark height={36} />
        <p className="mt-3 text-[16px] text-[#8c8c8c]">
          See people, <span className="text-[#f8f8f8]">not keywords.</span>
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <RoleCard
            icon={<IconBriefcase />}
            title="I'm hiring"
            desc="Post a role, swipe ranked video intros, shortlist in seconds."
            onClick={() => onPick("hiring")}
          />
          <RoleCard
            icon={<IconUser />}
            title="I'm looking for work"
            desc="Build a video library. Get matched with real teams."
            onClick={() => onPick("seeking")}
          />
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function RoleCard({
  icon,
  title,
  desc,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-3xl border border-[#262626] bg-[#0f0f0f] p-4 text-left transition-all hover:border-[#3a3a3a] hover:bg-[#141414] active:scale-[0.99]"
    >
      <div className="flex size-[46px] shrink-0 items-center justify-center rounded-2xl bg-[#151515]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[16px] font-bold text-[#f8f8f8]">{title}</p>
        <p className="mt-0.5 text-[12px] leading-[1.45] text-[#8c8c8c]">{desc}</p>
      </div>
    </button>
  );
}

/* ---------------------------- form pieces --------------------------- */

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[2.2px] text-white/40">
      {children}
    </p>
  );
}

function Eyebrow({ children, color = ACCENT }: { children: React.ReactNode; color?: string }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[1.76px]" style={{ color }}>
      {children}
    </p>
  );
}

function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full items-center gap-2">
      <div className="h-px flex-1 bg-white/[0.12]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.5px] text-white/40">
        {children}
      </span>
      <div className="h-px flex-1 bg-white/[0.12]" />
    </div>
  );
}

/* --------------------------- Sign up (phone) ------------------------ */

function useHeaderBack(onBack: () => void) {
  return (
    <div className="flex items-center px-4 py-1">
      <BackButton onClick={onBack} />
    </div>
  );
}

function PhoneField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex w-full gap-2">
      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#0f0f0f] px-3 py-3">
        <span className="text-[13px]">🇸🇦</span>
        <span className="text-[13px] font-semibold text-[#f8f8f8]">+966</span>
        <IconChevronDown className="size-[10px]" />
      </div>
      <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#0f0f0f] px-3">
        <IconPhone className="size-[14px]" strokeWidth={1.05} />
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
          placeholder="5X XXX XXXX"
          className="w-full bg-transparent py-3 text-[13px] text-[#f8f8f8] outline-none placeholder:text-white/35"
        />
      </div>
    </div>
  );
}

function SignUpScreen({
  role,
  onContinue,
  onEmail,
  onLogin,
  onBack,
}: {
  role: Role;
  onContinue: () => void;
  onEmail: () => void;
  onLogin: () => void;
  onBack: () => void;
}) {
  const [phone, setPhone] = useState("");
  const digits = phone.replace(/\D/g, "").length;
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-5 pt-6">
        <div className="flex flex-col gap-5">
          <div className="animate-fade-up flex flex-col gap-2">
            <Eyebrow>{role === "hiring" ? "For employers" : "For candidates"}</Eyebrow>
            <h1 className="font-display text-[24px] font-bold text-[#f8f8f8]">
              Create your account
            </h1>
            <p className="text-[13px] leading-[1.4] text-white/55">
              One minute beats ten pages. Let's get you seen.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Mobile number</FieldLabel>
            <PhoneField value={phone} onChange={setPhone} />
          </div>

          <PrimaryButton disabled={digits < 9} onClick={onContinue}>
            Continue
          </PrimaryButton>

          <Divider>Or continue with</Divider>

          <div className="flex flex-col gap-2">
            <GhostButton icon={<GoogleG />} onClick={onContinue}>
              Continue with Google
            </GhostButton>
            <GhostButton icon={<AppleLogo />} onClick={onContinue}>
              Continue with Apple
            </GhostButton>
            <button
              onClick={onEmail}
              className="w-full rounded-full border border-white/10 bg-[#0f0f0f] py-3 text-[13px] font-semibold transition-colors hover:bg-[#161616]"
              style={{ color: "#9fcc1f" }}
            >
              Continue with email
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          <p className="flex justify-center gap-1 text-[12px]">
            <span className="text-white/50">Already have an account?</span>
            <button onClick={onLogin} className="font-bold" style={{ color: ACCENT }}>
              Log in
            </button>
          </p>
          <p className="text-center text-[10px] leading-[1.48] text-white/40">
            By continuing, you agree to our{" "}
            <span className="font-bold underline">Terms of Service</span> and{" "}
            <span className="font-bold underline">Privacy Policy</span>, and consent to
            video processing for role matching.
          </p>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* --------------------------- Sign up (email) ------------------------ */

function SignUpEmailScreen({
  onContinue,
  onPhone,
  onLogin,
  onBack,
}: {
  onContinue: () => void;
  onPhone: () => void;
  onLogin: () => void;
  onBack: () => void;
}) {
  const [email, setEmail] = useState("");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-5 pt-6">
        <div className="flex flex-col gap-5">
          <div className="animate-fade-up flex flex-col gap-2">
            <Eyebrow>For employers</Eyebrow>
            <h1 className="font-display text-[24px] font-bold text-[#f8f8f8]">
              Create your account
            </h1>
            <p className="text-[13px] leading-[1.4] text-white/55">
              We'll email you a one-time code to verify.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Email address</FieldLabel>
            <div className="flex items-center gap-2 rounded-xl border-[1.5px] border-white/15 bg-[#0f0f0f] px-3">
              <IconMail className="size-[15px]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-transparent py-3 text-[13px] text-[#f8f8f8] outline-none placeholder:text-white/35"
              />
            </div>
          </div>

          <PrimaryButton disabled={!valid} onClick={onContinue}>
            Continue
          </PrimaryButton>

          <button
            onClick={onPhone}
            className="w-full rounded-full border border-white/10 bg-[#0f0f0f] py-3 text-[13px] font-semibold transition-colors hover:bg-[#161616]"
            style={{ color: "#9fcc1f" }}
          >
            Sign up with phone
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          <p className="flex justify-center gap-1 text-[12px]">
            <span className="text-white/50">Already have an account?</span>
            <button onClick={onLogin} className="font-bold" style={{ color: ACCENT }}>
              Log in
            </button>
          </p>
          <p className="text-center text-[10px] leading-[1.48] text-white/40">
            By continuing, you agree to our{" "}
            <span className="font-bold underline">Terms of Service</span> and{" "}
            <span className="font-bold underline">Privacy Policy</span>, and consent to
            video processing for role matching.
          </p>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------------------- Log in ----------------------------- */

function LoginScreen({
  onContinue,
  onSignup,
  onBack,
}: {
  onContinue: () => void;
  onSignup: () => void;
  onBack: () => void;
}) {
  const [tab, setTab] = useState<Channel>("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const ready =
    tab === "phone"
      ? phone.replace(/\D/g, "").length >= 9
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="relative flex size-full flex-col bg-black">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 40% at 90% 90%, rgba(200,255,70,0.08) 0%, rgba(0,0,0,0) 60%)",
        }}
      />
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="relative flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-4 pt-5">
        <div className="flex flex-col gap-8">
          <div className="animate-fade-up flex flex-col gap-2">
            <Eyebrow>Welcome back</Eyebrow>
            <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.34px] text-[#f8f8f8]">
              Log in
            </h1>
            <p className="text-[14px] text-white/55">Continue where you left off.</p>
          </div>

          {/* segmented control */}
          <div className="flex gap-1 rounded-full bg-white/[0.06] p-1">
            {(["phone", "email"] as Channel[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="flex-1 rounded-full py-3 text-[13px] font-bold capitalize transition-colors"
                style={{
                  backgroundColor: tab === t ? "#f8f8f8" : "transparent",
                  color: tab === t ? "#000" : "rgba(255,255,255,0.5)",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>{tab === "phone" ? "Mobile number" : "Email address"}</FieldLabel>
            {tab === "phone" ? (
              <PhoneField value={phone} onChange={setPhone} />
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-[#0f0f0f] px-3">
                <IconMail className="size-[15px]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent py-3 text-[14px] text-[#f8f8f8] outline-none placeholder:text-white/35"
                />
              </div>
            )}
          </div>

          <PrimaryButton disabled={!ready} onClick={onContinue}>
            Continue
          </PrimaryButton>

          <Divider>Or continue with</Divider>

          <div className="flex flex-col gap-2">
            <GhostButton icon={<GoogleG />} onClick={onContinue}>
              Continue with Google
            </GhostButton>
            <GhostButton icon={<AppleLogo />} onClick={onContinue}>
              Continue with Apple
            </GhostButton>
          </div>
        </div>

        <p className="mt-6 flex justify-center gap-1 text-[13px]">
          <span className="text-white/50">New to MATCHD?</span>
          <button onClick={onSignup} className="font-bold" style={{ color: ACCENT }}>
            Sign up
          </button>
        </p>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* -------------------------------- OTP ------------------------------- */

function OtpScreen({
  channel,
  destination,
  onVerified,
  onLocked,
  onEdit,
  onBack,
}: {
  channel: Channel;
  destination: string;
  onVerified: () => void;
  onLocked: () => void;
  onEdit: () => void;
  onBack: () => void;
}) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState(false);
  const [seconds, setSeconds] = useState(38);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const code = digits.join("");
  const full = code.length === 6;

  function setAt(i: number, v: string) {
    const c = v.replace(/\D/g, "").slice(-1);
    setError(false);
    setDigits((d) => {
      const next = [...d];
      next[i] = c;
      return next;
    });
    if (c && i < 5) inputs.current[i + 1]?.focus();
  }

  function onKey(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  }

  function verify() {
    if (!full) return;
    if (code === CORRECT_CODE) {
      onVerified();
      return;
    }
    const n = attempts + 1;
    setAttempts(n);
    setError(true);
    setDigits(Array(6).fill(""));
    inputs.current[0]?.focus();
    if (n >= 3) onLocked();
  }

  return (
    <div className="relative flex size-full flex-col bg-black">
      <div
        className="pointer-events-none absolute bottom-0 right-0 size-[420px] translate-x-1/4 translate-y-1/4 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,255,70,0.08) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="relative flex flex-1 flex-col gap-8 px-5 pt-6">
        <div className="animate-fade-up flex flex-col gap-2">
          <Eyebrow>Verification</Eyebrow>
          <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.34px] text-[#f8f8f8]">
            Enter the code
          </h1>
          <p className="text-[14px] leading-[1.4] text-white/55">
            We sent a 6-digit code to {destination}.{" "}
            <button onClick={onEdit} className="font-bold text-white/90 underline">
              Edit
            </button>
          </p>
          <p className="mt-1 text-[12px] text-white/30">
            Demo code: <span className="font-bold text-white/50">{CORRECT_CODE}</span>
          </p>
        </div>

        <div className="flex justify-center gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={d}
              inputMode="numeric"
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => onKey(i, e)}
              className="h-[58px] w-[50px] rounded-xl bg-[#0f0f0f] text-center font-display text-[20px] font-bold text-[#f8f8f8] outline-none transition-all"
              style={{
                border: error
                  ? "1.5px solid #ff5b5b"
                  : d
                    ? `2px solid ${ACCENT}`
                    : "1px solid rgba(255,255,255,0.12)",
                backgroundColor: error ? "rgba(255,91,91,0.08)" : "#0f0f0f",
                color: error ? "#ff5b5b" : "#f8f8f8",
              }}
            />
          ))}
        </div>

        {error && (
          <p className="-mt-4 text-center text-[13px] font-semibold text-[#ff5b5b]">
            Incorrect code. {3 - attempts} attempt{3 - attempts === 1 ? "" : "s"} left.
          </p>
        )}

        <div className="flex justify-center gap-1 text-[13px]">
          <span className="text-white/50">Didn't get it?</span>
          {seconds > 0 ? (
            <span className="font-bold text-white/50">
              Resend in 0:{seconds.toString().padStart(2, "0")}
            </span>
          ) : (
            <button
              onClick={() => setSeconds(38)}
              className="font-bold"
              style={{ color: ACCENT }}
            >
              Resend code
            </button>
          )}
        </div>

        <PrimaryButton disabled={!full} onClick={verify}>
          Verify
        </PrimaryButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ---------------------------- OTP · Locked -------------------------- */

function OtpLockedScreen({ onExpire, onBack }: { onExpire: () => void; onBack: () => void }) {
  const [left, setLeft] = useState(892); // 14:52
  useEffect(() => {
    if (left <= 0) {
      onExpire();
      return;
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left, onExpire]);
  const mm = Math.floor(left / 60);
  const ss = (left % 60).toString().padStart(2, "0");
  const locked = ["4", "8", "2", "9", "1", "5"];

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col gap-8 px-5 pt-6">
        <div className="flex flex-col gap-2">
          <Eyebrow color="#ff5b5b">Verification</Eyebrow>
          <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.34px] text-[#f8f8f8]">
            Enter the code
          </h1>
          <p className="text-[14px] leading-[1.4] text-white/55">
            We sent a 6-digit code to +966 5X XXX XXXX.{" "}
            <span className="font-bold text-white/90 underline">Edit</span>
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#ff5b5b]/30 bg-[#ff5b5b]/10 p-3">
          <IconAlert className="size-[18px]" strokeWidth={1.3} />
          <div>
            <p className="text-[13px] font-bold text-[#ff5b5b]">Too many attempts</p>
            <p className="text-[12px] text-[#ff5b5b]/80">
              Try again in {mm}:{ss}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {locked.map((d, i) => (
            <div
              key={i}
              className="flex h-[58px] w-[50px] items-center justify-center rounded-xl border-[1.5px] border-[#ff5b5b] bg-[#ff5b5b]/10 font-display text-[20px] font-bold text-[#ff5b5b]"
            >
              {d}
            </div>
          ))}
        </div>

        <p className="text-center text-[13px] text-white/30">
          Resend code — available after lockout
        </p>

        <PrimaryButton disabled>Verify</PrimaryButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* -------------------------- Session expired ------------------------- */

function SessionExpiredScreen({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8">
        <div className="flex size-[72px] items-center justify-center rounded-3xl bg-white/[0.06]">
          <IconShield className="size-[30px]" strokeWidth={1.875} />
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="font-display text-[24px] font-bold text-[#f8f8f8]">
            Your session expired
          </h1>
          <p className="text-[14px] leading-[1.45] text-white/55">
            Please sign in again — your draft was saved and nothing was lost.
          </p>
        </div>
        <button
          onClick={onSignIn}
          className="rounded-full px-12 py-4 text-[15px] font-bold text-black transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
        >
          Sign in again
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------- Home / Record + Permission modal --------------- */

function HomeScreen({
  role,
  granted,
  onRecord,
  onSessionExpire,
}: {
  role: Role;
  granted: boolean;
  onRecord: () => void;
  onSessionExpire: () => void;
}) {
  return (
    <div className="relative flex size-full flex-col bg-black">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(122deg, rgba(20,20,20,1) 0%, rgba(0,0,0,1) 71%)",
        }}
      />
      <div className="relative">
        <StatusBar />
        <div className="flex items-center justify-between px-5 py-3">
          <Wordmark height={22} />
          <button
            onClick={onSessionExpire}
            className="flex size-9 items-center justify-center rounded-xl bg-white/[0.06] transition-colors hover:bg-white/10"
            aria-label="Lock session"
          >
            <IconLock className="size-[15px]" strokeWidth={1.4} />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className="flex size-[96px] items-center justify-center rounded-full border"
            style={{ borderColor: "rgba(200,255,70,0.25)", backgroundColor: "rgba(200,255,70,0.08)" }}
          >
            <IconCamera className="size-[38px]" strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-[24px] font-bold text-[#f8f8f8]">
            {granted ? "You're all set" : "Record your intro"}
          </h1>
          <p className="max-w-[260px] text-[14px] leading-[1.45] text-white/55">
            {role === "hiring"
              ? "Add a 60-second intro to your role so candidates see the human behind the hire."
              : "A 60-second video intro gets you 4× more views than a résumé. Let's record yours."}
          </p>
        </div>

        <div className="w-full max-w-[300px]">
          {granted ? (
            <div className="flex flex-col gap-3">
              <PrimaryButton onClick={onRecord}>Record my intro</PrimaryButton>
              <div className="flex items-center justify-center gap-2 text-[12px] font-semibold text-white/50">
                <span className="size-2 rounded-full" style={{ backgroundColor: ACCENT }} />
                Camera &amp; mic ready
              </div>
            </div>
          ) : (
            <PrimaryButton onClick={onRecord}>Enable camera to record</PrimaryButton>
          )}
        </div>
      </div>

      {/* contextual permission chips */}
      <div className="relative px-5 pb-6">
        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.72px] text-white/35">
          Same pattern, shown contextually for:
        </p>
        <div className="flex gap-2">
          <PermChip icon={<IconMic />} label="Microphone" />
          <PermChip icon={<IconImages />} label="Photo Library" />
          <PermChip icon={<IconBell />} label="Push Alerts" />
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function PermChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0f0f0f] px-1 py-3">
      <div className="flex size-[30px] items-center justify-center rounded-full bg-white/[0.08]">
        {icon}
      </div>
      <span className="text-[9px] text-white/50">{label}</span>
    </div>
  );
}

function PermissionModal({
  onAllow,
  onDeny,
}: {
  onAllow: () => void;
  onDeny: () => void;
}) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 px-8 backdrop-blur-[2px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-[288px] overflow-hidden rounded-[20px] border border-white/10 bg-[#0f0f0f]"
      >
        <div className="flex flex-col items-center gap-3 px-5 pt-6">
          <div
            className="flex size-[52px] items-center justify-center rounded-[26px] border"
            style={{ borderColor: "rgba(200,255,70,0.35)", backgroundColor: "rgba(200,255,70,0.12)" }}
          >
            <IconCamera className="size-[22px]" strokeWidth={1.65} />
          </div>
          <p className="text-center text-[15px] font-bold text-[#f8f8f8]">
            Allow camera access
          </p>
          <p className="text-center text-[12px] leading-[1.45] text-white/55">
            MATCHD uses your camera to record video intros and interview clips. You can
            change this anytime in Settings.
          </p>
        </div>
        <div className="mt-4 h-px w-full bg-white/10" />
        <div className="flex items-stretch">
          <button
            onClick={onDeny}
            className="flex-1 py-4 text-[14px] text-white/60 transition-colors hover:bg-white/[0.03]"
          >
            Not now
          </button>
          <div className="w-px bg-white/10" />
          <button
            onClick={onAllow}
            className="flex-1 py-4 text-[14px] font-bold transition-colors hover:bg-white/[0.03]"
            style={{ color: ACCENT }}
          >
            Allow
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------------------- Recording ----------------------------- */

function RecordingScreen({
  role,
  onDone,
  onBack,
}: {
  role: Role;
  onDone: () => void;
  onBack: () => void;
}) {
  const TOTAL = 60;
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!recording) return;
    if (elapsed >= TOTAL) {
      setRecording(false);
      setFinished(true);
      return;
    }
    const t = setTimeout(() => setElapsed((s) => s + 1), 1000);
    return () => clearTimeout(t);
  }, [recording, elapsed]);

  const pct = Math.min(elapsed / TOTAL, 1);
  const R = 34;
  const C = 2 * Math.PI * R;

  function stop() {
    setRecording(false);
    setFinished(true);
  }

  return (
    <div className="relative flex size-full flex-col bg-black">
      {/* viewfinder */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 25%, rgba(60,66,42,0.9) 0%, rgba(12,14,8,1) 55%, #000 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ background: "repeating-linear-gradient(0deg, transparent 0 2px, #fff 2px 3px)" }} />

      <div className="relative">
        <StatusBar />
        <div className="flex items-center justify-between px-4 py-1">
          <BackButton onClick={onBack} />
          <div className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: recording ? "#ff5b5b" : "rgba(255,255,255,0.4)" }}
            />
            <span className="font-display text-[13px] font-bold tabular-nums text-[#f8f8f8]">
              0:{elapsed.toString().padStart(2, "0")}
              <span className="text-white/40"> / 1:00</span>
            </span>
          </div>
          <div className="size-9" />
        </div>
      </div>

      {/* silhouette + prompt */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="flex size-[120px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
          <IconUser className="size-[64px]" stroke="rgba(255,255,255,0.25)" strokeWidth={1} />
        </div>
        <p className="mt-6 max-w-[260px] text-[14px] leading-[1.5] text-white/70">
          {finished
            ? "Nice take. Review it or continue when you're ready."
            : recording
              ? role === "hiring"
                ? "Tell candidates who you are and why they'd love this team."
                : "Introduce yourself — your name, what you do, and what you're after."
              : "Frame yourself in the center and tap record when you're ready."}
        </p>
      </div>

      {/* controls */}
      <div className="relative flex flex-col items-center gap-4 px-6 pb-10">
        {finished ? (
          <div className="w-full max-w-[300px]">
            <PrimaryButton onClick={onDone}>
              {role === "hiring" ? "Use this intro" : "Save intro"}
            </PrimaryButton>
            <button
              onClick={() => {
                setElapsed(0);
                setFinished(false);
              }}
              className="mt-3 w-full text-[13px] font-semibold text-white/50 transition-colors hover:text-white/80"
            >
              Retake
            </button>
          </div>
        ) : (
          <button
            onClick={() => (recording ? stop() : setRecording(true))}
            className="relative flex size-[84px] items-center justify-center"
            aria-label={recording ? "Stop recording" : "Start recording"}
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
              <circle
                cx="42"
                cy="42"
                r={R}
                fill="none"
                stroke={ACCENT}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - pct)}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            {recording ? (
              <span className="flex size-[68px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
                <IconStop className="size-[26px]" />
              </span>
            ) : (
              <span className="size-[64px] rounded-full bg-[#ff5b5b]" />
            )}
          </button>
        )}
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ----------------------------- Consent ------------------------------- */

function ConsentScreen({ role, onContinue, onBack }: { role: Role; onContinue: () => void; onBack: () => void }) {
  const [agree, setAgree] = useState(false);
  const candidate = role === "seeking";
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-6 pt-4">
        <div className="flex flex-col gap-6">
          <div className="animate-fade-up flex flex-col gap-2">
            <Eyebrow>{candidate ? "For candidates" : "For employers"}</Eyebrow>
            <h1 className="font-display text-[28px] font-bold leading-[1.06] tracking-[-0.42px] text-[#f8f8f8]">
              {candidate ? "Before you record" : "Before you post a role"}
            </h1>
          </div>

          {candidate ? (
            <>
              <ConsentCard
                title="Video licence terms"
                body="You grant an employer a limited, purpose-bound right to view your submitted clip — only for the role you apply to. Nothing more."
                link="Read video licence terms"
              />
              <ConsentCard
                title="How your evidence is used"
                body="AI transcribes and analyzes your video and CV to highlight relevant skills. A human always makes the hiring decision — never an algorithm."
                link="Read privacy policy"
              />
            </>
          ) : (
            <>
              <ConsentCard
                title="Employer content terms"
                body="You own your job posts. MATCHD may moderate content that violates our community guidelines."
                link="Read content terms"
              />
              <ConsentCard
                title="Video processing consent"
                body="Candidate videos are transcribed and analyzed by AI to extract skills and generate summaries. You will never see an automated hire or reject decision — that's always your call."
                link="Read privacy policy"
              />
            </>
          )}

          <button
            onClick={() => setAgree((a) => !a)}
            className="flex items-start gap-2 text-left"
          >
            <span
              className="mt-[1px] flex size-[22px] shrink-0 items-center justify-center rounded-lg transition-colors"
              style={{
                backgroundColor: agree ? ACCENT : "transparent",
                border: agree ? "none" : "1.5px solid rgba(255,255,255,0.25)",
              }}
            >
              {agree && <IconCheck className="size-[13px]" strokeWidth={2.2} />}
            </span>
            <span className="text-[12px] leading-[1.45] text-white/60">
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </button>
        </div>

        <div className="pt-6">
          <PrimaryButton disabled={!agree} onClick={onContinue}>
            Agree &amp; continue
          </PrimaryButton>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function ConsentCard({ title, body, link }: { title: string; body: string; link: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
      <p className="text-[14px] font-bold text-[#f8f8f8]">{title}</p>
      <p className="text-[12px] leading-[1.45] text-white/55">{body}</p>
      <button className="mt-0.5 self-start text-[12px] font-bold text-[#f8f8f8] underline">
        {link}
      </button>
    </div>
  );
}

/* ---------------------- Company Profile Setup ----------------------- */

const INDUSTRIES = ["Hospitality", "Retail", "Technology", "Healthcare", "Construction", "Logistics", "Education"];
const CITIES = ["Riyadh", "Jeddah", "Dammam", "Mecca", "Medina", "Khobar", "Abha"];

function CompanyProfileScreen({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) {
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState("");
  const ready = name.trim().length > 1 && industry !== "" && city !== "";

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-6 pt-4">
        <div className="flex flex-col gap-6">
          <div className="animate-fade-up flex flex-col gap-2">
            <h1 className="font-display text-[28px] font-bold leading-[1.06] tracking-[-0.42px] text-[#f8f8f8]">
              Tell us about your company
            </h1>
            <p className="text-[14px] text-white/55">This appears on every role you post.</p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Company name</FieldLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Nara Kitchen"
              className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
            />
          </div>

          <SelectField label="Industry" placeholder="Select industry" value={industry} options={INDUSTRIES} onChange={setIndustry} />
          <SelectField label="Location" placeholder="Select city" value={city} options={CITIES} onChange={setCity} />

          <div className="flex flex-col gap-2">
            <FieldLabel>Website (optional)</FieldLabel>
            <input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="yourcompany.com"
              className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
            />
          </div>
        </div>

        <div className="pt-6">
          <PrimaryButton disabled={!ready} onClick={onContinue}>
            Continue
          </PrimaryButton>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function SelectField({
  label,
  placeholder,
  value,
  options,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <FieldLabel>{label}</FieldLabel>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 transition-colors hover:border-white/25"
      >
        <span className={`text-[14px] font-bold ${value ? "text-[#f8f8f8]" : "text-white/40"}`}>
          {value || placeholder}
        </span>
        <IconChevronDown className={`size-[14px] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f0f]">
          {options.map((o) => (
            <button
              key={o}
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
              className="px-4 py-2.5 text-left text-[13px] text-white/80 transition-colors hover:bg-white/[0.05]"
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* --------------------- Candidate profile basics ---------------------- */

const CANDIDATE_LOCATIONS = [
  "Jeddah, Saudi Arabia",
  "Riyadh, Saudi Arabia",
  "Dammam, Saudi Arabia",
  "Mecca, Saudi Arabia",
  "Medina, Saudi Arabia",
  "Khobar, Saudi Arabia",
  "Abha, Saudi Arabia",
];
const AVAILABILITY_OPTIONS = ["Immediate", "2 weeks notice", "1 month notice", "Flexible / open"];

function CandidateProfileBasicsScreen({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState("");
  const ready = name.trim().length > 1 && bio.trim().length > 4 && location !== "" && availability !== "";

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      {useHeaderBack(onBack)}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-6 pt-4">
        <div className="flex flex-col gap-6">
          <div className="animate-fade-up flex flex-col gap-2">
            <h1 className="font-display text-[28px] font-bold leading-[1.06] tracking-[-0.42px] text-[#f8f8f8]">
              Tell us about you
            </h1>
            <p className="text-[14px] text-white/55">This helps employers find you for the right role.</p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Full name</FieldLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Yara Mohammed"
              className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Short bio</FieldLabel>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Guest-service professional who enjoys helping customers and working with fast-moving teams."
              rows={3}
              className="w-full resize-none rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] leading-[1.45] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
            />
          </div>

          <SelectField label="Location" placeholder="Select city" value={location} options={CANDIDATE_LOCATIONS} onChange={setLocation} />
          <SelectField label="Availability" placeholder="Select availability" value={availability} options={AVAILABILITY_OPTIONS} onChange={setAvailability} />
        </div>

        <div className="pt-6">
          <PrimaryButton disabled={!ready} onClick={onContinue}>
            Continue
          </PrimaryButton>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ----------------------- Candidate video intro ------------------------ */

function CandidateRecordingScreen({
  onDone,
  onBack,
  onSkip,
}: {
  onDone: (clipName: string) => void;
  onBack: () => void;
  onSkip: () => void;
}) {
  const TOTAL = 60;
  const [clipName, setClipName] = useState("");
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [uploaded, setUploaded] = useState<string | null>(null);

  useEffect(() => {
    if (!recording) return;
    if (elapsed >= TOTAL) {
      setRecording(false);
      setFinished(true);
      return;
    }
    const t = setTimeout(() => setElapsed((s) => s + 1), 1000);
    return () => clearTimeout(t);
  }, [recording, elapsed]);

  const done = finished || uploaded !== null;
  const pct = Math.min(elapsed / TOTAL, 1);
  const R = 26;
  const C = 2 * Math.PI * R;
  const step = done ? 1 : 0;

  function stop() {
    setRecording(false);
    setFinished(true);
  }

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center justify-between px-4 py-1">
        <BackButton onClick={onBack} />
        <button onClick={onSkip} className="px-2 text-[13px] font-semibold text-white/50 transition-colors hover:text-white/80">
          Skip
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-3 pb-4">
        <div className="animate-fade-up flex flex-col gap-1.5">
          <h1 className="font-display text-[24px] font-bold text-[#f8f8f8]">Record your intro</h1>
          <p className="text-[13px] leading-[1.4] text-white/55">One minute beats ten pages. Speak naturally — you can re-record.</p>
        </div>

        <div className="mt-4 flex items-center gap-4">
          {["Record", "Review", "Apply"].map((label, i) => (
            <div key={label} className="flex items-center gap-1.5">
              <span
                className="flex size-5 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ backgroundColor: i <= step ? ACCENT : "rgba(255,255,255,0.1)", color: i <= step ? "#000" : "rgba(255,255,255,0.5)" }}
              >
                {i + 1}
              </span>
              <span className="text-[12px] font-semibold" style={{ color: i <= step ? "#f8f8f8" : "rgba(255,255,255,0.4)" }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        <input
          value={clipName}
          onChange={(e) => setClipName(e.target.value)}
          placeholder="Name this clip · e.g. Guest Service Story"
          className="mt-4 w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[13px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
        />

        <div className="relative mt-4 flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-[#0c0c0c] px-6 py-8">
          <div className="relative flex size-[110px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
            <IconUser className="size-[48px]" stroke="rgba(255,255,255,0.25)" strokeWidth={1} />
            {!uploaded && (
              <span className="absolute right-0 top-0 rounded-md bg-black/60 px-2 py-1 text-[10px] font-bold tabular-nums text-[#f8f8f8]">
                0:{elapsed.toString().padStart(2, "0")}
              </span>
            )}
          </div>

          {uploaded ? (
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#f8f8f8]">
              <IconCheck className="size-[14px]" stroke={ACCENT} strokeWidth={2.4} /> {uploaded}
            </p>
          ) : finished ? (
            <div className="flex w-full gap-2">
              <GhostButton
                onClick={() => {
                  setElapsed(0);
                  setFinished(false);
                }}
                icon={<IconRefresh className="size-[14px]" />}
              >
                Re-record
              </GhostButton>
              <GhostButton icon={<IconVideo className="size-[14px]" />}>Preview intro</GhostButton>
            </div>
          ) : (
            <button
              onClick={() => (recording ? stop() : setRecording(true))}
              className="relative flex size-[64px] items-center justify-center"
              aria-label={recording ? "Stop recording" : "Start recording"}
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
                <circle
                  cx="32"
                  cy="32"
                  r={R}
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - pct)}
                  style={{ transition: "stroke-dashoffset 1s linear" }}
                />
              </svg>
              {recording ? (
                <span className="flex size-[52px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
                  <IconStop className="size-[20px]" />
                </span>
              ) : (
                <span className="size-[48px] rounded-full bg-[#ff5b5b]" />
              )}
            </button>
          )}
        </div>

        {!done && (
          <div className="mt-4 rounded-2xl bg-white/[0.04] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[1.6px]" style={{ color: ACCENT }}>
              AI Prompt
            </p>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-white/70">
              Tell us about a time you turned an unhappy customer around — 20 seconds is plenty.
            </p>
          </div>
        )}

        {!recording && !done && (
          <button
            onClick={() => setUploaded("guest-service-story.mp4")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0f0f0f] py-3.5 text-[13px] font-semibold text-[#f8f8f8]"
          >
            <IconUpload className="size-[16px]" /> Upload a video file
          </button>
        )}
      </div>

      <div className="px-5 pb-2">
        <PrimaryButton disabled={!done} onClick={() => onDone(clipName.trim() || "My intro")}>
          {done ? "Use this intro" : "Finish recording to continue"}
        </PrimaryButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* -------------------------- Candidate home --------------------------- */

function CandidateHomeScreen({ clipName, onContinue }: { clipName: string; onContinue: () => void }) {
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex size-[76px] items-center justify-center rounded-[26px]"
          style={{ backgroundColor: "rgba(200,255,70,0.1)" }}
        >
          <IconCheck className="size-[32px]" stroke={ACCENT} strokeWidth={2} />
        </motion.div>
        <div className="flex flex-col gap-2">
          <Eyebrow>You're in</Eyebrow>
          <h1 className="font-display text-[26px] font-bold leading-[1.08] text-[#f8f8f8]">Profile complete</h1>
          <p className="text-[14px] leading-[1.5] text-white/55">
            We're matching your "{clipName}" intro and CV to open roles now. You'll get a notification the moment an employer wants to chat.
          </p>
        </div>
        <div className="mt-2 w-full max-w-[300px]">
          <PrimaryButton onClick={onContinue}>Start exploring roles</PrimaryButton>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------- Business Verification · Submit ----------------- */

function VerifySubmitScreen({
  onSubmit,
  onSkip,
  onBack,
}: {
  onSubmit: () => void;
  onSkip: () => void;
  onBack: () => void;
}) {
  const [cr, setCr] = useState("");
  const [file, setFile] = useState<string | null>(null);
  const ready = cr.trim().length >= 6 && file !== null;

  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex items-center justify-between px-4 py-1">
        <BackButton onClick={onBack} />
        <button onClick={onSkip} className="px-2 text-[13px] font-semibold text-white/50 transition-colors hover:text-white/80">
          Skip for now
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-between overflow-y-auto no-scrollbar px-5 pb-6 pt-4">
        <div className="flex flex-col gap-6">
          <div className="animate-fade-up flex flex-col gap-2">
            <Eyebrow>Trust &amp; safety</Eyebrow>
            <h1 className="font-display text-[28px] font-bold leading-[1.06] tracking-[-0.42px] text-[#f8f8f8]">
              Verify your business
            </h1>
            <p className="text-[14px] leading-[1.4] text-white/55">
              A verified badge gets your roles 3× more applicants.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>CR number</FieldLabel>
            <input
              value={cr}
              inputMode="numeric"
              onChange={(e) => setCr(e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
              placeholder="10XXXXXXXX"
              className="w-full rounded-xl border border-white/12 bg-[#0f0f0f] px-4 py-3 text-[14px] tracking-[1px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#c8ff46]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>CR certificate</FieldLabel>
            <button
              onClick={() => setFile(file ? null : "commercial-registration.pdf")}
              className="flex flex-col items-center gap-2 rounded-2xl border border-dashed py-8 transition-colors"
              style={{
                borderColor: file ? "rgba(200,255,70,0.5)" : "rgba(255,255,255,0.18)",
                backgroundColor: file ? "rgba(200,255,70,0.05)" : "#0f0f0f",
              }}
            >
              {file ? (
                <>
                  <span className="flex size-[38px] items-center justify-center rounded-full" style={{ backgroundColor: ACCENT }}>
                    <IconCheck className="size-[18px]" strokeWidth={2.2} />
                  </span>
                  <span className="text-[13px] font-semibold text-[#f8f8f8]">{file}</span>
                  <span className="text-[11px] text-white/45">Tap to remove</span>
                </>
              ) : (
                <>
                  <IconUpload className="size-[26px]" />
                  <span className="text-[13px] font-semibold text-[#f8f8f8]">Upload certificate</span>
                  <span className="text-[11px] text-white/45">PDF, JPG or PNG · max 10MB</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6">
          <PrimaryButton disabled={!ready} onClick={onSubmit}>
            Submit for review
          </PrimaryButton>
          <p className="text-center text-[11px] leading-[1.5] text-white/40">
            We verify against the Ministry of Commerce registry. Your documents are encrypted and never shared.
          </p>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* -------------- Verification result (Pending / Rejected) ------------ */

function VerifyResultScreen({
  variant,
  onPrimary,
  onSecondary,
}: {
  variant: "pending" | "rejected";
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  const pending = variant === "pending";
  return (
    <div className="flex size-full flex-col bg-black">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex size-[76px] items-center justify-center rounded-[26px]"
          style={{
            backgroundColor: pending ? "rgba(200,255,70,0.1)" : "rgba(255,91,91,0.1)",
          }}
        >
          {pending ? (
            <IconClock className="size-[32px]" strokeWidth={1.5} />
          ) : (
            <IconAlert className="size-[32px]" strokeWidth={1.6} />
          )}
        </motion.div>

        <div className="flex flex-col gap-2">
          <Eyebrow color={pending ? ACCENT : "#ff5b5b"}>
            {pending ? "Under review" : "Verification unsuccessful"}
          </Eyebrow>
          <h1 className="font-display text-[26px] font-bold leading-[1.08] tracking-[-0.3px] text-[#f8f8f8]">
            {pending ? "Verifying your business" : "We couldn't verify this"}
          </h1>
          <p className="text-[14px] leading-[1.5] text-white/55">
            {pending
              ? "We're reviewing your CR certificate. This usually takes up to 48 hours — we'll notify you the moment it's approved."
              : "Reason: the uploaded certificate was unclear or expired. Please resubmit a valid, current commercial registration certificate."}
          </p>
        </div>

        <div className="mt-2 w-full max-w-[300px]">
          <PrimaryButton onClick={onPrimary}>
            {pending ? "Continue exploring" : "Resubmit documents"}
          </PrimaryButton>
          <button
            onClick={onSecondary}
            className="mt-3 w-full text-[13px] font-semibold text-white/50 transition-colors hover:text-white/80"
          >
            {pending ? "You can browse the app while we review" : "Contact support"}
          </button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ------------------------------- App -------------------------------- */

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [role, setRole] = useState<Role>("hiring");
  const [channel, setChannel] = useState<Channel>("phone");
  const [otpFrom, setOtpFrom] = useState<Screen>("signup");
  const [granted, setGranted] = useState(false);
  const [clipName, setClipName] = useState("My intro");

  const destination = useMemo(
    () => (channel === "phone" ? "+966 5X XXX XXXX" : "you@company.com"),
    [channel],
  );

  const go = (s: Screen) => setScreen(s);

  function switchRole() {
    setRole((r) => (r === "hiring" ? "seeking" : "hiring"));
    go("discover");
  }

  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center gap-6 bg-[#050505] py-8">
      {/* phone frame */}
      <div className="relative h-[844px] w-[390px] shrink-0 overflow-hidden rounded-[44px] bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
        {screen === "splash" && <SplashScreen onDone={() => go("welcome")} />}

        {screen === "welcome" && (
          <WelcomeScreen
            onPick={(r) => {
              setRole(r);
              go("signup");
            }}
          />
        )}

        {screen === "signup" && (
          <SignUpScreen
            role={role}
            onBack={() => go("welcome")}
            onContinue={() => {
              setChannel("phone");
              setOtpFrom("signup");
              go("otp");
            }}
            onEmail={() => go("signupEmail")}
            onLogin={() => go("login")}
          />
        )}

        {screen === "signupEmail" && (
          <SignUpEmailScreen
            onBack={() => go("signup")}
            onContinue={() => {
              setChannel("email");
              setOtpFrom("signupEmail");
              go("otp");
            }}
            onPhone={() => go("signup")}
            onLogin={() => go("login")}
          />
        )}

        {screen === "login" && (
          <LoginScreen
            onBack={() => go("welcome")}
            onContinue={() => {
              setChannel("phone");
              setOtpFrom("login");
              go("otp");
            }}
            onSignup={() => go("signup")}
          />
        )}

        {screen === "otp" && (
          <OtpScreen
            channel={channel}
            destination={destination}
            onBack={() => go(otpFrom)}
            onEdit={() => go(otpFrom)}
            onVerified={() => go("consent")}
            onLocked={() => go("otpLocked")}
          />
        )}

        {screen === "otpLocked" && (
          <OtpLockedScreen onBack={() => go(otpFrom)} onExpire={() => go("otp")} />
        )}

        {screen === "discover" &&
          (role === "seeking" ? (
            <CandidateApp initialClipName={clipName} onLogout={() => go("welcome")} onSwitchRole={switchRole} />
          ) : (
            <EmployerApp onLogout={() => go("welcome")} onSwitchRole={switchRole} />
          ))}

        {screen === "sessionExpired" && (
          <SessionExpiredScreen onSignIn={() => go("login")} />
        )}

        {(screen === "home" || screen === "permission") && (
          <>
            <HomeScreen
              role={role}
              granted={granted}
              onRecord={() => (granted ? go("recording") : go("permission"))}
              onSessionExpire={() => go("sessionExpired")}
            />
            {screen === "permission" && (
              <PermissionModal
                onAllow={() => {
                  setGranted(true);
                  go("recording");
                }}
                onDeny={() => go("home")}
              />
            )}
          </>
        )}

        {screen === "recording" && (
          <RecordingScreen role={role} onBack={() => go("home")} onDone={() => go("consent")} />
        )}

        {screen === "consent" && (
          <ConsentScreen
            role={role}
            onBack={() => go("otp")}
            onContinue={() => go(role === "seeking" ? "candidateBasics" : "companyProfile")}
          />
        )}

        {screen === "companyProfile" && (
          <CompanyProfileScreen onBack={() => go("consent")} onContinue={() => go("verifySubmit")} />
        )}

        {screen === "candidateBasics" && (
          <CandidateProfileBasicsScreen onBack={() => go("consent")} onContinue={() => go("candidateRecording")} />
        )}

        {screen === "candidateRecording" && (
          <CandidateRecordingScreen
            onBack={() => go("candidateBasics")}
            onSkip={() => go("candidateHome")}
            onDone={(name) => {
              setClipName(name);
              go("candidateHome");
            }}
          />
        )}

        {screen === "candidateHome" && (
          <CandidateHomeScreen clipName={clipName} onContinue={() => go("discover")} />
        )}

        {screen === "verifySubmit" && (
          <VerifySubmitScreen
            onBack={() => go("companyProfile")}
            onSkip={() => go("discover")}
            onSubmit={() => go("verifyPending")}
          />
        )}

        {screen === "verifyPending" && (
          <VerifyResultScreen
            variant="pending"
            onPrimary={() => go("discover")}
            onSecondary={() => go("verifyRejected")}
          />
        )}

        {screen === "verifyRejected" && (
          <VerifyResultScreen
            variant="rejected"
            onPrimary={() => go("verifySubmit")}
            onSecondary={() => go("discover")}
          />
        )}
      </div>

      {/* prototype screen index */}
      <div className="flex max-w-[480px] flex-wrap items-center justify-center gap-2 px-4">
        {SCREEN_INDEX.map((s) => {
          const active = screen === s.id || (s.id === "home" && screen === "permission");
          return (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className="rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors"
              style={{
                backgroundColor: active ? ACCENT : "rgba(255,255,255,0.06)",
                color: active ? "#000" : "rgba(255,255,255,0.6)",
              }}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
