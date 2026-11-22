import { useEffect, useMemo, useState } from "react";

type Screen =
  | "auth"
  | "onboarding"
  | "home"
  | "discover"
  | "events"
  | "opportunities"
  | "profile"
  | "professional"
  | "event"
  | "opportunity"
  | "create"
  | "settings"
  | "activity"
  | "saved"
  | "applications"
  | "project"
  | "applicants"
  | "apply"
  | "organization";

type IconName =
  | "home"
  | "search"
  | "calendar"
  | "briefcase"
  | "user"
  | "bell"
  | "sparkle"
  | "arrow"
  | "back"
  | "plus"
  | "bookmark"
  | "location"
  | "check"
  | "settings"
  | "share"
  | "filter"
  | "close"
  | "image"
  | "users"
  | "eye"
  | "clock";

const welcomeStage = "/stage-bg.jpg";

const photos = {
  hero: "https://images.unsplash.com/photo-1529229504105-4ea795dcbf59?auto=format&fit=crop&w=1200&q=88",
  theatre:
    "https://images.unsplash.com/photo-1637275075469-08fa9f2e511f?auto=format&fit=crop&w=1000&q=88",
  dance:
    "https://images.unsplash.com/photo-1541904845547-0eaf866de232?auto=format&fit=crop&w=900&q=88",
  film: "https://images.unsplash.com/photo-1770341565335-0eb5b2465529?auto=format&fit=crop&w=800&q=88",
  director:
    "https://images.unsplash.com/photo-1788988050886-d597db4c9a3f?auto=format&fit=crop&w=800&q=88",
  portrait:
    "https://images.unsplash.com/photo-1766332458302-5404dbb8a71a?auto=format&fit=crop&w=800&q=88",
  stage:
    "https://images.unsplash.com/photo-1550026593-cb89847b168d?auto=format&fit=crop&w=1100&q=88",
  production:
    "https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?auto=format&fit=crop&w=1100&q=88",
  music:
    "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1100&q=88",
  audience:
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1100&q=88",
  rehearsal:
    "https://images.unsplash.com/photo-1630050525402-06c617847d27?auto=format&fit=crop&w=1100&q=88",
  community:
    "https://images.unsplash.com/photo-1638545818407-ac7a54b544fd?auto=format&fit=crop&w=1100&q=88",
};

const navItems: { id: Screen; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "discover", label: "Discover", icon: "search" },
  { id: "events", label: "Events", icon: "calendar" },
  { id: "opportunities", label: "Openings", icon: "briefcase" },
  { id: "profile", label: "Profile", icon: "user" },
];

const professionals = [
  {
    name: "Amara Okafor",
    role: "Director · Playwright",
    city: "London",
    image: photos.director,
    match: "94%",
  },
  { name: "Luca Ferri", role: "Cinematographer", city: "Milan", image: photos.film, match: "89%" },
  {
    name: "Nadia Sayeed",
    role: "Movement Director",
    city: "Berlin",
    image: photos.portrait,
    match: "87%",
  },
];

const opportunities = [
  {
    title: "Lead performer for “Salt / Water”",
    org: "Northlight Theatre Co.",
    meta: "Paid · London · Rehearsals in June",
    tags: ["Actor", "Physical theatre"],
  },
  {
    title: "Director of Photography",
    org: "Afterimage Films",
    meta: "€4,800 · Lisbon · 12 days",
    tags: ["Film", "35mm"],
  },
  {
    title: "Movement artists: open call",
    org: "Bodies in Transit",
    meta: "Paid · Rotterdam · Aug 18–26",
    tags: ["Dance", "International"],
  },
];

function Icon({
  name,
  size = 21,
  strokeWidth = 1.8,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4m8-4v4M3 10h18" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V4h6v3m-12 6h18M10 13v2h4v-2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21c.8-4.2 3.3-6.5 7.5-6.5s6.7 2.3 7.5 6.5" />
      </>
    ),
    bell: (
      <>
        <path d="M6 10a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
        <path d="M9.5 20a3 3 0 0 0 5 0" />
      </>
    ),
    sparkle: (
      <>
        <path d="m12 2 1.4 5.6L19 9l-5.6 1.4L12 16l-1.4-5.6L5 9l5.6-1.4L12 2Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    back: (
      <>
        <path d="M19 12H5m5-5-5 5 5 5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4.5 4.5L19 7" />,
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
      </>
    ),
    filter: <path d="M4 6h16M7 12h10m-7 6h4" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    image: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="m21 16-5-5L6 20" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="9" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c.4-4 2.3-6 6-6s5.6 2 6 6m0-5.5c3.8-.4 5.8 1.4 6 4.5" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`} aria-label="Meemos">
      Meemos<span>On Stage. On Screen.</span>
    </div>
  );
}

function TopBar({
  title,
  onBack,
  action,
}: {
  title?: string;
  onBack?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <header className="topbar">
      {onBack ? (
        <button className="icon-btn" onClick={onBack} aria-label="Go back">
          <Icon name="back" />
        </button>
      ) : (
        <Logo />
      )}
      {title && <strong>{title}</strong>}
      <div className="topbar-action">{action ?? <span />}</div>
    </header>
  );
}

function BottomNav({ current, navigate }: { current: Screen; navigate: (s: Screen) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={current === item.id ? "active" : ""}
          onClick={() => navigate(item.id)}
        >
          <Icon name={item.icon} size={20} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

function SectionHead({
  eyebrow,
  title,
  action,
  onAction,
}: {
  eyebrow?: string;
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action && (
        <button onClick={onAction}>
          {action} <Icon name="arrow" size={16} />
        </button>
      )}
    </div>
  );
}

function Auth({ onStart, onDemo }: { onStart: () => void; onDemo: () => void }) {
  const [mode, setMode] = useState<
    "splash" | "welcome" | "signin" | "create" | "verify" | "forgot"
  >("splash");
  const [email, setEmail] = useState("amelie@studio.com");
  if (mode === "splash")
    return (
      <main
        className="splash-page"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(22,10,7,.12),rgba(22,10,7,.8)),url(${welcomeStage})`,
        }}
      >
        <Logo light />
        <div>
          <span className="eyebrow">ON STAGE. ON SCREEN.</span>
          <h1>
            Where creative
            <br />
            worlds connect.
          </h1>
          <button className="primary-btn light-btn" onClick={() => setMode("welcome")}>
            Enter Meemos <Icon name="arrow" />
          </button>
        </div>
      </main>
    );
  if (mode === "verify")
    return (
      <main className="auth-form-page">
        <TopBar onBack={() => setMode("create")} />
        <section>
          <span className="auth-symbol">@</span>
          <span className="eyebrow">CHECK YOUR INBOX</span>
          <h1>
            Verify your
            <br />
            <em>creative identity.</em>
          </h1>
          <p>
            We sent a six-digit code to <b>{email}</b>. It expires in ten minutes.
          </p>
          <div className="code-inputs" aria-label="Verification code">
            {["4", "1", "7", "8", "", ""].map((value, i) => (
              <input key={i} aria-label={`Digit ${i + 1}`} maxLength={1} defaultValue={value} />
            ))}
          </div>
          <button className="primary-btn" onClick={onStart}>
            Verify & continue <Icon name="arrow" />
          </button>
          <button className="text-btn">Resend code in 00:42</button>
        </section>
      </main>
    );
  if (mode === "forgot")
    return (
      <main className="auth-form-page">
        <TopBar onBack={() => setMode("signin")} />
        <section>
          <span className="eyebrow">ACCOUNT RECOVERY</span>
          <h1>
            Find your way
            <br />
            <em>back in.</em>
          </h1>
          <p>Enter your account email and we’ll send a secure reset link.</p>
          <div className="form-stack">
            <label>
              Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
          </div>
          <button className="primary-btn" onClick={() => setMode("signin")}>
            Send reset link <Icon name="arrow" />
          </button>
        </section>
      </main>
    );
  const isSignIn = mode === "signin";
  const isCreate = mode === "create";
  return (
    <main className="auth-page">
      <div
        className="auth-visual"
        style={{
          backgroundImage: `linear-gradient(180deg,transparent 25%,rgba(22,10,7,.86)),url(${welcomeStage})`,
        }}
      >
        <Logo light />
        <div className="auth-quote">
          <p>
            “Every creative life
            <br />
            deserves a stage.”
          </p>
          <span>THE Meemos MANIFESTO / 01</span>
        </div>
      </div>
      <section className="auth-panel">
        <span className="eyebrow">THE CREATIVE ECOSYSTEM</span>
        <h1>
          {isSignIn
            ? "Welcome back."
            : isCreate
              ? "Begin with the essentials."
              : "Your work belongs in the world."}
        </h1>
        <p>
          {isSignIn
            ? "Continue building what only you can make."
            : isCreate
              ? "Create one account for every role your practice holds."
              : "Meet the people, projects and possibilities moving culture forward."}
        </p>
        {(isSignIn || isCreate) && (
          <div className="form-stack">
            {isCreate && (
              <label>
                Full name
                <input placeholder="Your professional name" />
              </label>
            )}
            <label>
              Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              Password
              <input type="password" placeholder="••••••••" />
            </label>
            {isSignIn && (
              <button className="inline-link" onClick={() => setMode("forgot")}>
                Forgot password?
              </button>
            )}
          </div>
        )}
        <button
          className="primary-btn"
          onClick={isSignIn ? onDemo : isCreate ? () => setMode("verify") : () => setMode("create")}
        >
          {isSignIn ? "Sign in" : isCreate ? "Create account" : "Create your profile"}
          <Icon name="arrow" />
        </button>
        <button className="text-btn" onClick={() => setMode(isSignIn ? "create" : "signin")}>
          {isSignIn ? "New to Meemos? Create an account" : "Already a member? Sign in"}
        </button>
        <button className="demo-link" onClick={onDemo}>
          Explore the prototype as Amélie
        </button>
      </section>
    </main>
  );
}

const onboardingData = [
  {
    kicker: "YOUR PRACTICE",
    title: "What do you bring to the room?",
    copy: "Choose every role that feels like yours. You can edit this anytime.",
    options: [
      "Actor",
      "Director",
      "Choreographer",
      "Filmmaker",
      "Writer",
      "Composer",
      "Producer",
      "Designer",
    ],
  },
  {
    kicker: "YOUR CURIOSITY",
    title: "What moves you?",
    copy: "We’ll use these interests to shape your cultural feed.",
    options: [
      "Independent cinema",
      "New writing",
      "Contemporary dance",
      "Immersive work",
      "Live music",
      "Documentary",
      "Opera",
      "Digital performance",
    ],
  },
  {
    kicker: "YOUR CRAFT",
    title: "Name your strengths.",
    copy: "Select skills collaborators should find you for.",
    options: [
      "Devising",
      "Movement direction",
      "Screenwriting",
      "Casting",
      "Editing",
      "16mm film",
      "Stage combat",
      "Sound design",
    ],
  },
  {
    kicker: "YOUR DIRECTION",
    title: "What are you here to find?",
    copy: "Set your goals so recommendations work harder for you.",
    options: [
      "Find collaborators",
      "Book paid work",
      "Build my portfolio",
      "Join a project",
      "Discover events",
      "Mentor others",
    ],
  },
];

function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Record<number, string[]>>({});
  const [location, setLocation] = useState("London, United Kingdom");
  const final = step === 8;
  const toggle = (value: string) =>
    setSelected((all) => ({
      ...all,
      [step]: all[step]?.includes(value)
        ? all[step].filter((x) => x !== value)
        : [...(all[step] || []), value],
    }));
  return (
    <main className="onboarding-page">
      <TopBar
        onBack={step ? () => setStep(step - 1) : undefined}
        action={
          <button className="skip" onClick={onDone}>
            Skip
          </button>
        }
      />
      <div className="progress">
        <i style={{ width: `${((step + 1) / 9) * 100}%` }} />
      </div>
      <section className="onboarding-content">
        <span className="step-count">0{step + 1} / 09</span>
        {step < 4 ? (
          <>
            <span className="eyebrow">{onboardingData[step].kicker}</span>
            <h1>{onboardingData[step].title}</h1>
            <p>{onboardingData[step].copy}</p>
            <div className="choice-grid">
              {onboardingData[step].options.map((option) => (
                <button
                  key={option}
                  className={selected[step]?.includes(option) ? "selected" : ""}
                  onClick={() => toggle(option)}
                >
                  {option}
                  {selected[step]?.includes(option) && <Icon name="check" size={17} />}
                </button>
              ))}
            </div>
          </>
        ) : step === 4 ? (
          <>
            <span className="eyebrow">YOUR WORLD</span>
            <h1>Where does your work begin?</h1>
            <p>Set a base, preferred working radius and language. Remote work stays visible.</p>
            <label className="field-label">
              Primary location
              <div className="input-icon">
                <Icon name="location" />
                <input value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>
            </label>
            <label className="field-label onboarding-field">
              Preferred language
              <div className="input-icon">
                <input defaultValue="English" />
              </div>
            </label>
            <div className="choice-grid single-row">
              {["Local + 50 km", "Nationwide", "International", "Remote"].map((option) => (
                <button key={option}>{option}</button>
              ))}
            </div>
          </>
        ) : step === 5 ? (
          <>
            <span className="eyebrow">YOUR VOICE</span>
            <h1>Give your practice a face.</h1>
            <p>
              Add a professional photograph and a short, honest introduction. You can refine it
              later.
            </p>
            <button className="onboarding-photo">
              <img src={photos.portrait} alt="Profile preview" />
              <span>
                <Icon name="image" /> Change photograph
              </span>
            </button>
            <div className="form-stack">
              <label>
                Professional headline
                <input defaultValue="Actor · Movement artist · Writer" />
              </label>
              <label>
                Biography
                <textarea
                  rows={4}
                  defaultValue="Actor and movement artist working across stage and screen, interested in physically rigorous stories that cross borders."
                />
              </label>
            </div>
            <button className="ai-writing">
              <Icon name="sparkle" />
              <span>
                <b>Help me shape this</b>
                <small>AI will only rewrite what you provide. Review before saving.</small>
              </span>
              <Icon name="arrow" />
            </button>
          </>
        ) : step === 6 ? (
          <>
            <span className="eyebrow">YOUR WORK</span>
            <h1>Start with one thing you’re proud of.</h1>
            <p>Add a portfolio image, showreel or external link now—or return after onboarding.</p>
            <button className="portfolio-onboard">
              <img src={photos.production} alt="Film production team at work" />
              <div>
                <span>PORTFOLIO WORK · FILM</span>
                <b>Notes on Falling</b>
                <small>Performer & co-creator · 2025</small>
              </div>
              <Icon name="check" />
            </button>
            <button className="outline-btn wide">
              <Icon name="plus" /> Add another work or showreel
            </button>
          </>
        ) : step === 7 ? (
          <>
            <span className="eyebrow">YOUR SIGNALS</span>
            <h1>Choose what reaches you.</h1>
            <p>Keep important invitations close without adding noise.</p>
            <div className="preference-list">
              <Toggle
                label="Opportunities matching my roles"
                note="Jobs, auditions and commissions"
                initial
              />
              <Toggle label="Events near me" note="Festivals, screenings and workshops" initial />
              <Toggle
                label="Collaborator requests"
                note="New messages and project invitations"
                initial
              />
              <Toggle label="Meemos editorial" note="A thoughtful weekly digest" />
            </div>
          </>
        ) : (
          <>
            <span className="eyebrow">PROFILE PREVIEW</span>
            <h1>
              Ready for your
              <br />
              first room.
            </h1>
            <p>
              Roles describe what you do. Interests shape what you see. You can change both
              independently.
            </p>
            <div className="preview-card">
              <img src={photos.portrait} alt="Amélie Laurent profile" />
              <div>
                <span>ACTOR · MOVEMENT ARTIST · WRITER</span>
                <h2>Amélie Laurent</h2>
                <p>
                  <Icon name="location" size={13} /> {location}
                </p>
              </div>
            </div>
            <div className="preview-summary">
              <p>
                <span>ROLES</span>
                <b>3 professional identities</b>
              </p>
              <p>
                <span>INTERESTS</span>
                <b>7 creative worlds</b>
              </p>
              <p>
                <span>GOALS</span>
                <b>Work, collaborate, discover</b>
              </p>
            </div>
          </>
        )}
      </section>
      <div className="sticky-action">
        <button className="primary-btn" onClick={() => (final ? onDone() : setStep(step + 1))}>
          {final ? "Enter Meemos" : "Continue"}
          <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Toggle({
  label,
  note,
  initial = false,
}: {
  label: string;
  note?: string;
  initial?: boolean;
}) {
  const [on, setOn] = useState(initial);
  return (
    <button className="toggle-row" onClick={() => setOn(!on)} aria-pressed={on}>
      <span>
        <strong>{label}</strong>
        {note && <small>{note}</small>}
      </span>
      <i className={on ? "on" : ""}>
        <b />
      </i>
    </button>
  );
}

function Home({ navigate }: { navigate: (s: Screen) => void }) {
  const [reminders, setReminders] = useState<string[]>([]);
  const toggleReminder = (name: string) =>
    setReminders((current) =>
      current.includes(name) ? current.filter((x) => x !== name) : [...current, name],
    );
  return (
    <main className="screen has-nav">
      <TopBar
        action={
          <button
            className="icon-btn notification"
            aria-label="Notifications"
            onClick={() => navigate("activity")}
          >
            <Icon name="bell" />
            <i />
          </button>
        }
      />
      <section className="welcome">
        <span className="eyebrow">TUESDAY, 24 MAY</span>
        <h1>
          Good morning,
          <br />
          <em>Amélie.</em>
        </h1>
        <button className="ai-search" onClick={() => navigate("ai")}>
          <Icon name="sparkle" />
          <span>Try “a sound designer for my short film”</span>
          <Icon name="arrow" />
        </button>
        <div className="prompt-links">
          <span>TRY</span>
          <button onClick={() => navigate("ai")}>Cinematographers in Pune</button>
          <button onClick={() => navigate("ai")}>Movement collaborators</button>
        </div>
        <div className="quick-links">
          <button onClick={() => navigate("community")}>
            <Icon name="users" /> Community
          </button>
          <button onClick={() => navigate("activity")}>
            <Icon name="bell" /> Messages
          </button>
          <button onClick={() => navigate("network")}>
            <Icon name="user" /> Network
          </button>
        </div>
      </section>
      <section className="edge-section">
        <SectionHead
          eyebrow="CURATED FOR YOU"
          title="The week in motion"
          action="Explore"
          onAction={() => navigate("events")}
        />
        <button className="editorial-card" onClick={() => navigate("event")}>
          <img src={photos.stage} alt="Dancers performing under dramatic stage light" />
          <span className="card-index">01 / 04</span>
          <div>
            <span className="eyebrow">FEATURED FESTIVAL · BERLIN</span>
            <h3>Tanz im August</h3>
            <p>Radical bodies, new languages and 19 days of performance.</p>
          </div>
        </button>
      </section>
      <section className="edge-section">
        <SectionHead
          eyebrow="UPCOMING NEAR YOU"
          title="Dates for your diary"
          action="All events"
          onAction={() => navigate("events")}
        />
        <div className="home-event-strip">
          {[
            {
              name: "Stories in Motion",
              date: "04 JUN",
              place: "BFI Southbank · London",
              image: photos.audience,
            },
            {
              name: "Directing the Body",
              date: "12 JUN",
              place: "Sadler’s Wells · London",
              image: photos.dance,
            },
            { name: "Tanz im August", date: "08 AUG", place: "Across Berlin", image: photos.stage },
          ].map((event) => (
            <article key={event.name}>
              <button className="event-image-button" onClick={() => navigate("event")}>
                <img src={event.image} alt="" />
              </button>
              <span>{event.date}</span>
              <h3>{event.name}</h3>
              <p>{event.place}</p>
              <button
                className={reminders.includes(event.name) ? "reminded" : ""}
                onClick={() => toggleReminder(event.name)}
              >
                <Icon name={reminders.includes(event.name) ? "check" : "bell"} size={14} />
                {reminders.includes(event.name) ? "Reminder on" : "Be notified"}
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="edge-section">
        <SectionHead
          eyebrow="FEATURED PROJECT"
          title="Work taking shape"
          action="View project"
          onAction={() => navigate("project")}
        />
        <button className="project-story" onClick={() => navigate("project")}>
          <img src={photos.production} alt="Independent film crew working on set" />
          <div>
            <span>SHORT FILM · LONDON</span>
            <h3>Notes on Falling</h3>
            <p>A camera and three bodies move through one continuous choreography.</p>
            <small>6 CONTRIBUTORS · 4 CONFIRMED CREDITS</small>
          </div>
        </button>
      </section>
      <section className="edge-section">
        <SectionHead
          eyebrow="PEOPLE TO KNOW"
          title="Made for collaboration"
          action="View all"
          onAction={() => navigate("discover")}
        />
        <div className="horizontal-scroll">
          {professionals.map((p, i) => (
            <button className="person-card" key={p.name} onClick={() => navigate("professional")}>
              <div>
                <img src={p.image} alt={`${p.name}, ${p.role}`} />
                <span>{p.match} match</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.role}</p>
              <small>{p.city}</small>
              {i === 0 && <b className="available">Available</b>}
            </button>
          ))}
        </div>
      </section>
      <section className="edge-section opportunities-preview">
        <SectionHead
          eyebrow="SELECTED OPENINGS"
          title="Your next room"
          action="See all"
          onAction={() => navigate("opportunities")}
        />
        {opportunities.slice(0, 2).map((o, i) => (
          <button className="list-card" key={o.title} onClick={() => navigate("opportunity")}>
            <span className="list-number">0{i + 1}</span>
            <div>
              <small>{o.org}</small>
              <h3>{o.title}</h3>
              <p>{o.meta}</p>
            </div>
            <Icon name="arrow" />
          </button>
        ))}
      </section>
      <section className="continue-card">
        <div>
          <span className="eyebrow">CONTINUE WHERE YOU LEFT OFF</span>
          <h2>Application in review</h2>
          <p>Lead performer · Northlight Theatre Co.</p>
        </div>
        <button onClick={() => navigate("applications")}>
          Track <Icon name="arrow" size={16} />
        </button>
      </section>
    </main>
  );
}

function Discover({ navigate }: { navigate: (s: Screen) => void }) {
  const [query, setQuery] = useState("");
  const [contentType, setContentType] = useState("People");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<string[]>(["Available now"]);
  const toggleFilter = (filter: string) =>
    setFilters((current) =>
      current.includes(filter) ? current.filter((x) => x !== filter) : [...current, filter],
    );
  useEffect(() => {
    if (!query) return;
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [query]);
  const results = useMemo(
    () =>
      professionals.filter((p) =>
        `${p.name} ${p.role} ${p.city}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const error = !loading && query.trim().toLowerCase() === "offline";
  const empty = !loading && !error && query && results.length === 0;
  return (
    <main className="screen has-nav">
      <TopBar
        title="Discover"
        action={
          <button
            className={`icon-btn ${filters.length > 1 ? "selected-action" : ""}`}
            aria-label="Filters"
            onClick={() => setShowFilters(true)}
          >
            <Icon name="filter" />
          </button>
        }
      />
      <section className="discover-head">
        <h1>
          Find the people
          <br />
          <em>behind the work.</em>
        </h1>
        <div className="discover-types">
          {["People", "Projects", "Organisations", "Openings"].map((type) => (
            <button
              key={type}
              className={contentType === type ? "active" : ""}
              onClick={() => setContentType(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="search-field">
          <Icon name="search" />
          <input
            aria-label="Search people and skills"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, role, skill or city"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <Icon name="close" size={17} />
            </button>
          )}
        </div>
        <div className="chips">
          {["All", "Film", "Theatre", "Dance", "Music"].map((c) => (
            <button
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
      </section>
      <section className="discover-body">
        <div className="result-meta">
          <span>
            {query
              ? `${contentType.toUpperCase()} RESULTS`
              : `RECOMMENDED ${contentType.toUpperCase()}`}
          </span>
          <small>{loading ? "Searching" : `${empty ? 0 : results.length || 3} creatives`}</small>
        </div>
        {contentType !== "People" ? (
          <DiscoveryCollections type={contentType} navigate={navigate} />
        ) : loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState retry={() => setQuery("")} />
        ) : empty ? (
          <EmptyState clear={() => setQuery("")} />
        ) : (
          (query ? results : professionals).map((p) => (
            <button
              className="profile-result"
              key={p.name}
              onClick={() => navigate("professional")}
            >
              <img src={p.image} alt="" />
              <div>
                <small>
                  {p.match} MATCH · {p.city.toUpperCase()}
                </small>
                <h2>{p.name}</h2>
                <p>{p.role}</p>
                <div className="mini-tags">
                  <span>Storytelling</span>
                  <span>Available</span>
                </div>
              </div>
              <Icon name="arrow" />
            </button>
          ))
        )}
        {!query && contentType === "People" && (
          <button className="ai-match-card" onClick={() => setQuery("Movement")}>
            <Icon name="sparkle" />
            <div>
              <span>Meemos MATCH</span>
              <h3>Describe who your project needs.</h3>
              <p>Search with an idea, not a job title.</p>
            </div>
            <Icon name="arrow" />
          </button>
        )}
      </section>
      {showFilters && (
        <div className="sheet-backdrop" role="presentation" onClick={() => setShowFilters(false)}>
          <section
            className="filter-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Discover filters"
            onClick={(event) => event.stopPropagation()}
          >
            <header>
              <div>
                <span className="eyebrow">REFINE DISCOVERY</span>
                <h2>Find your people</h2>
              </div>
              <button className="icon-btn" onClick={() => setShowFilters(false)}>
                <Icon name="close" />
              </button>
            </header>
            {[
              {
                label: "Professional role",
                values: ["Actor", "Director", "Cinematographer", "Composer"],
              },
              { label: "Experience", values: ["Emerging", "3–7 years", "8+ years"] },
              { label: "Location", values: ["London", "Berlin", "Remote", "Within 50 km"] },
              { label: "Availability", values: ["Available now", "Freelance", "Open to travel"] },
            ].map((group) => (
              <fieldset key={group.label}>
                <legend>{group.label}</legend>
                <div className="filter-options">
                  {group.values.map((value) => (
                    <button
                      type="button"
                      key={value}
                      className={filters.includes(value) ? "active" : ""}
                      onClick={() => toggleFilter(value)}
                    >
                      {filters.includes(value) && <Icon name="check" size={13} />}
                      {value}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="sheet-actions">
              <button className="text-btn" onClick={() => setFilters([])}>
                Clear all
              </button>
              <button className="primary-btn" onClick={() => setShowFilters(false)}>
                Show {Math.max(1, 24 - filters.length * 3)} creatives <Icon name="arrow" />
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function DiscoveryCollections({
  type,
  navigate,
}: {
  type: string;
  navigate: (screen: Screen) => void;
}) {
  if (type === "Projects")
    return (
      <div className="discovery-collection">
        {[
          {
            title: "Notes on Falling",
            meta: "Short film · London · 6 contributors",
            image: photos.production,
          },
          {
            title: "A Common Pulse",
            meta: "Live music · Berlin · Open collaboration",
            image: photos.music,
          },
        ].map((item) => (
          <button key={item.title} onClick={() => navigate("project")}>
            <img src={item.image} alt="" />
            <div>
              <span>FEATURED PROJECT</span>
              <h2>{item.title}</h2>
              <p>{item.meta}</p>
            </div>
          </button>
        ))}
      </div>
    );
  if (type === "Organisations")
    return (
      <div className="organization-results">
        <button onClick={() => navigate("organization")}>
          <i>NL</i>
          <span>
            <small>VERIFIED · THEATRE</small>
            <h2>Northlight Theatre Co.</h2>
            <p>London · 3 open opportunities</p>
          </span>
          <Icon name="arrow" />
        </button>
        <button onClick={() => navigate("organizationCreate")}>
          <i>
            <Icon name="plus" />
          </i>
          <span>
            <small>ORGANISATION TOOLS</small>
            <h2>Create an organisation</h2>
            <p>Build a team profile and publish opportunities.</p>
          </span>
          <Icon name="arrow" />
        </button>
      </div>
    );
  return (
    <div className="discovery-openings">
      {opportunities.map((item) => (
        <button key={item.title} onClick={() => navigate("opportunity")}>
          <span>{item.org}</span>
          <h2>{item.title}</h2>
          <p>{item.meta}</p>
          <div className="mini-tags">
            {item.tags.map((tag) => (
              <i key={tag}>{tag}</i>
            ))}
          </div>
        </button>
      ))}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state" aria-live="polite">
      {[1, 2, 3].map((n) => (
        <div key={n}>
          <i />
          <span>
            <b />
            <b />
            <b />
          </span>
        </div>
      ))}
      <p>Looking across the Meemos community…</p>
    </div>
  );
}

function EmptyState({ clear }: { clear: () => void }) {
  return (
    <div className="empty-state">
      <span>NO MATCHES / YET</span>
      <h2>The right person may use different words.</h2>
      <p>Try a role, craft, city or creative discipline.</p>
      <button className="outline-btn" onClick={clear}>
        Reset search
      </button>
    </div>
  );
}

function ErrorState({ retry }: { retry: () => void }) {
  return (
    <div className="empty-state error-state" role="alert">
      <span>CONNECTION INTERRUPTED</span>
      <h2>The room went quiet for a moment.</h2>
      <p>Your search is safe. Check your connection and try again.</p>
      <button className="outline-btn" onClick={retry}>
        Try again
      </button>
    </div>
  );
}

function Events({ navigate }: { navigate: (s: Screen) => void }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [calendar, setCalendar] = useState(false);
  const eventList = [
    { date: "08–26 AUG", title: "Tanz im August", type: "Festival · Berlin", image: photos.stage },
    {
      date: "04 JUN",
      title: "Stories in Motion",
      type: "Screening · London",
      image: photos.theatre,
    },
    { date: "12 JUN", title: "Directing the Body", type: "Workshop · Paris", image: photos.dance },
  ];
  return (
    <main className="screen has-nav">
      <TopBar
        title="Events"
        action={
          <button
            className={`icon-btn ${calendar ? "selected-action" : ""}`}
            onClick={() => setCalendar(!calendar)}
            aria-label="Toggle calendar view"
          >
            <Icon name="calendar" />
          </button>
        }
      />
      <section className="page-intro">
        <span className="eyebrow">WHERE CULTURE GATHERS</span>
        <h1>
          See what’s
          <br />
          <em>happening.</em>
        </h1>
      </section>
      <div className="chips padded">
        <button className="active">For you</button>
        <button>Nearby</button>
        <button>This month</button>
        <button>Saved</button>
      </div>
      {calendar && (
        <section className="calendar-view">
          <div>
            <button>
              <Icon name="back" size={16} />
            </button>
            <b>JUNE 2026</b>
            <button>
              <Icon name="arrow" size={16} />
            </button>
          </div>
          <ol>
            {["M", "T", "W", "T", "F", "S", "S"].map((x, i) => (
              <li key={`${x}${i}`}>{x}</li>
            ))}
            {Array.from({ length: 30 }, (_, i) => (
              <li className={[4, 12, 18, 26].includes(i + 1) ? "has-event" : ""} key={i}>
                {i + 1}
              </li>
            ))}
          </ol>
        </section>
      )}
      <section className="event-list">
        {eventList.map((e, i) => (
          <article className={`event-row ${i === 0 ? "featured" : ""}`} key={e.title}>
            <button className="event-main" onClick={() => navigate("event")}>
              <img src={e.image} alt="" />
              <div>
                <small>{e.date}</small>
                <h2>{e.title}</h2>
                <p>{e.type}</p>
                {i === 0 && <span>EDITOR’S PICK</span>}
              </div>
            </button>
            <button
              aria-label="Save event"
              className={`save-btn ${saved.includes(e.title) ? "saved" : ""}`}
              onClick={() =>
                setSaved(
                  saved.includes(e.title)
                    ? saved.filter((x) => x !== e.title)
                    : [...saved, e.title],
                )
              }
            >
              <Icon name="bookmark" />
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

function Opportunities({ navigate }: { navigate: (s: Screen) => void }) {
  const [filter, setFilter] = useState("Recommended");
  return (
    <main className="screen has-nav">
      <TopBar
        title="Opportunities"
        action={
          <button className="applications-link" onClick={() => navigate("applications")}>
            My applications
          </button>
        }
      />
      <section className="page-intro compact">
        <span className="eyebrow">OPEN CALLS · PAID WORK · COLLABORATIONS</span>
        <h1>
          Enter the
          <br />
          <em>next room.</em>
        </h1>
      </section>
      <div className="chips padded">
        {["Recommended", "Jobs", "Auditions", "Collaborate"].map((x) => (
          <button key={x} className={filter === x ? "active" : ""} onClick={() => setFilter(x)}>
            {x}
          </button>
        ))}
      </div>
      <section className="opportunity-list">
        <div className="result-meta">
          <span>12 MATCHED TO YOUR PRACTICE</span>
          <small>Updated today</small>
        </div>
        {opportunities.map((o, i) => (
          <button
            className="opportunity-card"
            key={o.title}
            onClick={() => navigate("opportunity")}
          >
            <div className="op-top">
              <span>0{i + 1}</span>
              <small>{i === 0 ? "96% MATCH" : i === 1 ? "NEW TODAY" : "CLOSES IN 5 DAYS"}</small>
              <Icon name="bookmark" />
            </div>
            <h2>{o.title}</h2>
            <p className="org">{o.org}</p>
            <p>{o.meta}</p>
            <div className="mini-tags">
              {o.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </button>
        ))}
      </section>
    </main>
  );
}

function Professional({ navigate }: { navigate: (s: Screen) => void }) {
  const [connected, setConnected] = useState(false);
  return (
    <main className="screen detail-screen">
      <div className="profile-hero">
        <img src={photos.director} alt="Amara Okafor portrait" />
        <div className="hero-actions">
          <button className="icon-btn glass" onClick={() => navigate("discover")}>
            <Icon name="back" />
          </button>
          <button className="icon-btn glass">
            <Icon name="share" />
          </button>
        </div>
        <span>AVAILABLE FOR SELECTED PROJECTS</span>
      </div>
      <section className="profile-body">
        <span className="eyebrow">DIRECTOR · PLAYWRIGHT</span>
        <h1>
          Amara
          <br />
          <em>Okafor.</em>
        </h1>
        <p className="location-line">
          <Icon name="location" size={16} /> London · Works internationally
        </p>
        <p className="bio">
          I make intimate, formally restless theatre about memory, migration and the stories we
          inherit. Currently developing a new work between London and Lagos.
        </p>
        <div className="profile-ctas">
          <button className="primary-btn" onClick={() => setConnected(true)}>
            {connected ? (
              <>
                <Icon name="check" /> Request sent
              </>
            ) : (
              <>
                Connect <Icon name="arrow" />
              </>
            )}
          </button>
          <button className="icon-btn bordered">
            <Icon name="bookmark" />
          </button>
        </div>
        <div className="stats">
          <div>
            <strong>12</strong>
            <span>Projects</span>
          </div>
          <div>
            <strong>08</strong>
            <span>Credits</span>
          </div>
          <div>
            <strong>14y</strong>
            <span>Practice</span>
          </div>
        </div>
        <SectionHead eyebrow="SELECTED WORK" title="Portfolio" />
        <button className="portfolio-feature" onClick={() => navigate("project")}>
          <img src={photos.theatre} alt="Scene from The Things We Carry" />
          <span>THEATRE · 2025</span>
          <h2>
            The Things
            <br />
            We Carry
          </h2>
        </button>
        <div className="credits">
          <SectionHead eyebrow="EXPERIENCE" title="Selected credits" />
          <p>
            <span>2025</span>
            <b>The Things We Carry</b>
            <small>Writer & Director · Almeida Theatre · Verified credit</small>
          </p>
          <p>
            <span>2023</span>
            <b>After the Rain</b>
            <small>Director · Young Vic</small>
          </p>
          <p>
            <span>2022</span>
            <b>Mother Tongue</b>
            <small>Associate Director · National Theatre</small>
          </p>
        </div>
        <SectionHead eyebrow="EDUCATION & DEVELOPMENT" title="Training" />
        <div className="training-list">
          <p>
            <span>2012–14</span>
            <b>MA Theatre Directing</b>
            <small>Royal Holloway, University of London</small>
          </p>
          <p>
            <span>2024</span>
            <b>International Directors Lab</b>
            <small>Schaubühne · Berlin</small>
          </p>
        </div>
        <SectionHead eyebrow="PRACTICE" title="Skills & languages" />
        <div className="skill-cloud">
          <span>New writing</span>
          <span>Devising</span>
          <span>Actor direction</span>
          <span>Dramaturgy</span>
          <span>English</span>
          <span>Yoruba</span>
        </div>
        <SectionHead eyebrow="LINKS" title="Elsewhere" />
        <div className="link-list">
          <button>
            amaraworks.com <Icon name="arrow" />
          </button>
          <button>
            Vimeo showreel <Icon name="arrow" />
          </button>
          <button>
            Professional representation <Icon name="arrow" />
          </button>
        </div>
      </section>
    </main>
  );
}

function EventDetail({ navigate }: { navigate: (s: Screen) => void }) {
  const [saved, setSaved] = useState(false);
  const [reminder, setReminder] = useState(false);
  return (
    <main className="screen detail-screen">
      <div className="event-hero">
        <img src={photos.stage} alt="Tanz im August performers" />
        <div className="hero-actions">
          <button className="icon-btn glass" onClick={() => navigate("events")}>
            <Icon name="back" />
          </button>
          <button className="icon-btn glass">
            <Icon name="share" />
          </button>
        </div>
        <div>
          <span>FESTIVAL · BERLIN</span>
          <h1>
            Tanz im
            <br />
            <em>August.</em>
          </h1>
        </div>
      </div>
      <section className="detail-body">
        <div className="date-block">
          <strong>08</strong>
          <span>
            AUG
            <br />— 26 AUG
          </span>
          <small>2026</small>
        </div>
        <p className="lead">
          Berlin’s international festival for contemporary dance—a meeting place for radical bodies
          and new choreographic languages.
        </p>
        <div className="info-rows">
          <p>
            <Icon name="location" />
            <span>
              <b>Across Berlin</b>
              <small>HAU Hebbel am Ufer + 8 venues</small>
            </span>
          </p>
          <p>
            <Icon name="clock" />
            <span>
              <b>19 days · 42 performances</b>
              <small>Various times</small>
            </span>
          </p>
        </div>
        <button
          className={`notify-btn ${reminder ? "active" : ""}`}
          onClick={() => setReminder(!reminder)}
        >
          <Icon name={reminder ? "check" : "bell"} />
          <span>
            <b>{reminder ? "Event reminder is on" : "Be notified about this event"}</b>
            <small>
              {reminder
                ? "We’ll notify you when booking opens."
                : "Get programme and booking updates."}
            </small>
          </span>
        </button>
        <img
          className="detail-image"
          src={photos.dance}
          alt="Contemporary solo dance performance"
        />
        <SectionHead eyebrow="ABOUT" title="A city in motion" />
        <p className="body-copy">
          For three weeks, established icons and new voices transform theatres, museums and
          unexpected spaces across Berlin. The 2026 programme asks how bodies remember—and how
          movement can imagine otherwise.
        </p>
        <div className="event-facts">
          <p>
            <span>ORGANISER</span>
            <b>HAU Hebbel am Ufer</b>
            <small>Verified cultural organisation</small>
          </p>
          <p>
            <span>REGISTRATION</span>
            <b>Programme booking opens 10 June</b>
            <small>Individual performance fees vary</small>
          </p>
          <p>
            <span>ACCESS</span>
            <b>Step-free venues available</b>
            <small>Access details listed per performance</small>
          </p>
        </div>
        <SectionHead eyebrow="SELECTED PROGRAMME" title="Opening week" />
        <div className="programme-list">
          <p>
            <span>08 AUG · 19:30</span>
            <b>Festival opening programme</b>
            <small>HAU1 · 110 min</small>
          </p>
          <p>
            <span>09 AUG · 18:00</span>
            <b>New choreographic voices</b>
            <small>Radialsystem · 75 min</small>
          </p>
          <p>
            <span>10 AUG · 14:00</span>
            <b>Artist encounter</b>
            <small>Free with registration</small>
          </p>
        </div>
      </section>
      <div className="sticky-action split">
        <button className="outline-btn" onClick={() => setSaved(!saved)}>
          <Icon name={saved ? "check" : "bookmark"} />
          {saved ? "Saved" : "Save"}
        </button>
        <button className="primary-btn">
          View programme <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function OpportunityDetail({ navigate }: { navigate: (s: Screen) => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <main className="screen detail-screen">
      <TopBar
        onBack={() => navigate("opportunities")}
        action={
          <button
            className={`icon-btn ${saved ? "selected-action" : ""}`}
            onClick={() => setSaved(!saved)}
          >
            <Icon name={saved ? "check" : "bookmark"} />
          </button>
        }
      />
      <section className="op-detail">
        <span className="eyebrow">96% MATCH · AUDITION</span>
        <h1>
          Lead performer for
          <br />
          <em>“Salt / Water”</em>
        </h1>
        <p className="org">Northlight Theatre Co.</p>
        <div className="key-facts">
          <p>
            <span>LOCATION</span>
            <b>London, UK</b>
          </p>
          <p>
            <span>FEE</span>
            <b>£760 / week</b>
          </p>
          <p>
            <span>DATES</span>
            <b>12 Jun — 28 Jul</b>
          </p>
          <p>
            <span>DEADLINE</span>
            <b>31 May, 18:00</b>
          </p>
        </div>
        <div className="match-note">
          <Icon name="sparkle" />
          <div>
            <span>WHY IT MATCHES</span>
            <p>
              Your movement training, devised theatre credits and location align with this call.
            </p>
          </div>
        </div>
        <SectionHead eyebrow="THE PROJECT" title="About the work" />
        <p className="body-copy">
          An ensemble-led new work exploring coastal memory, grief and ritual. The production
          combines text, live sound and highly physical movement.
        </p>
        <SectionHead eyebrow="WHO THEY NEED" title="The role" />
        <ul>
          <li>Strong movement or dance background</li>
          <li>Experience with devised performance</li>
          <li>Playing age 28–38</li>
          <li>Comfortable contributing to new writing</li>
        </ul>
        <SectionHead eyebrow="APPLICATION" title="What to prepare" />
        <div className="application-requirements">
          <p>
            <Icon name="check" />
            <span>
              <b>Meemos profile</b>
              <small>Biography, experience and verified credits</small>
            </span>
          </p>
          <p>
            <Icon name="image" />
            <span>
              <b>Selected portfolio work</b>
              <small>Choose up to three relevant items</small>
            </span>
          </p>
          <p>
            <Icon name="briefcase" />
            <span>
              <b>Supporting note</b>
              <small>Maximum 500 words · PDF optional</small>
            </span>
          </p>
        </div>
        <button className="attachment-row">
          <Icon name="image" />
          <span>
            <b>Salt / Water role brief.pdf</b>
            <small>PDF · 1.2 MB · supplied by organiser</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="company" onClick={() => navigate("organization")}>
          <span>NL</span>
          <div>
            <small>POSTED BY</small>
            <b>Northlight Theatre Co.</b>
            <p>Verified organisation · 14 productions</p>
          </div>
          <Icon name="arrow" />
        </button>
      </section>
      <div className="sticky-action">
        <button className="primary-btn" onClick={() => navigate("apply")}>
          Start application <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Profile({ navigate }: { navigate: (s: Screen) => void }) {
  return (
    <main className="screen has-nav">
      <TopBar
        title="Profile"
        action={
          <button className="icon-btn" onClick={() => navigate("settings")}>
            <Icon name="settings" />
          </button>
        }
      />
      <section className="my-profile-head">
        <div className="my-avatar">
          <img src={photos.portrait} alt="Amélie Laurent" />
          <i />
        </div>
        <span className="eyebrow">ACTOR · MOVEMENT ARTIST · WRITER</span>
        <h1>
          Amélie
          <br />
          <em>Laurent.</em>
        </h1>
        <p>
          <Icon name="location" size={15} /> London, United Kingdom
        </p>
        <button className="outline-btn" onClick={() => navigate("editProfile")}>
          Edit profile
        </button>
      </section>
      <section className="profile-completion">
        <div>
          <span>PROFILE STRENGTH</span>
          <b>82%</b>
        </div>
        <i>
          <b />
        </i>
        <p>Add two recent credits to appear in more searches.</p>
      </section>
      <section className="dashboard-grid">
        <button>
          <Icon name="eye" />
          <strong>248</strong>
          <span>Profile views</span>
        </button>
        <button onClick={() => navigate("network")}>
          <Icon name="users" />
          <strong>36</strong>
          <span>Connections</span>
        </button>
        <button onClick={() => navigate("applications")}>
          <Icon name="briefcase" />
          <strong>04</strong>
          <span>Applications</span>
        </button>
        <button onClick={() => navigate("create")}>
          <Icon name="plus" />
          <strong>Create</strong>
          <span>Add new work</span>
        </button>
      </section>
      <section className="profile-section">
        <SectionHead eyebrow="ABOUT" title="Biography" />
        <p>
          Actor and movement artist working across stage and screen. Interested in formally bold,
          physically rigorous stories that cross borders.
        </p>
        <SectionHead eyebrow="CURRENTLY" title="Open to" />
        <div className="skill-cloud">
          <span>Screen roles</span>
          <span>New writing</span>
          <span>Movement R&D</span>
          <span>Voice work</span>
        </div>
        <SectionHead
          eyebrow="RECENT WORK"
          title="Portfolio"
          action="Manage"
          onAction={() => navigate("portfolio")}
        />
        <div className="portfolio-grid">
          <img src={photos.hero} alt="" />
          <img src={photos.theatre} alt="" />
          <button onClick={() => navigate("create")}>
            <Icon name="plus" />
            <span>Add work</span>
          </button>
        </div>
      </section>
    </main>
  );
}

function Create({ navigate }: { navigate: (s: Screen) => void }) {
  const [type, setType] = useState("Portfolio work");
  const [published, setPublished] = useState(false);
  const [addingPeople, setAddingPeople] = useState(false);
  const [contributors, setContributors] = useState<string[]>([]);
  const [title, setTitle] = useState("Notes on Falling");
  const [formError, setFormError] = useState("");
  const [draftSaved, setDraftSaved] = useState(false);
  const publish = () => {
    if (!title.trim()) {
      setFormError("Add a title before publishing.");
      return;
    }
    if (type === "New project" && contributors.length === 0) {
      setFormError("Invite at least one contributor or save this project as a draft.");
      return;
    }
    setFormError("");
    setPublished(true);
  };
  if (published)
    return (
      <main className="screen success-screen">
        <div>
          <span className="success-mark">
            <Icon name="check" size={32} />
          </span>
          <span className="eyebrow">PUBLISHED</span>
          <h1>
            Your work is
            <br />
            <em>in the world.</em>
          </h1>
          <p>
            {type === "Opportunity"
              ? "Your call is live. You can now review and manage applicants."
              : type === "New project"
                ? "“Notes on Falling” is live with contributor credits pending confirmation."
                : "“Notes on Falling” is now part of your Meemos portfolio."}
          </p>
          <button
            className="primary-btn"
            onClick={() =>
              navigate(
                type === "Opportunity"
                  ? "applicants"
                  : type === "New project"
                    ? "project"
                    : "profile",
              )
            }
          >
            {type === "Opportunity"
              ? "Manage applicants"
              : type === "New project"
                ? "View project"
                : "View profile"}{" "}
            <Icon name="arrow" />
          </button>
        </div>
      </main>
    );
  return (
    <main className="screen create-screen">
      <TopBar
        onBack={() => navigate("profile")}
        title="Create"
        action={
          <button className="skip" onClick={() => setDraftSaved(true)}>
            {draftSaved ? "Draft saved" : "Save draft"}
          </button>
        }
      />
      <section>
        <span className="eyebrow">ADD TO YOUR PRACTICE</span>
        <h1>
          What are you
          <br />
          <em>making?</em>
        </h1>
        <div className="create-types">
          {["Portfolio work", "New project", "Opportunity"].map((x) => (
            <button className={type === x ? "active" : ""} onClick={() => setType(x)} key={x}>
              {x}
            </button>
          ))}
        </div>
        <button className="upload-zone">
          <Icon name="image" size={30} />
          <b>Add a cover image</b>
          <span>Portrait or landscape · up to 12MB</span>
        </button>
        <div className="form-stack">
          <label>
            Title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-invalid={Boolean(formError && !title)}
            />
          </label>
          <label>
            Discipline
            <select defaultValue="Film">
              <option>Film</option>
              <option>Theatre</option>
              <option>Dance</option>
              <option>Music</option>
            </select>
          </label>
          <label>
            Your role
            <input defaultValue="Performer & co-creator" />
          </label>
          {type === "Opportunity" && (
            <>
              <label>
                Compensation
                <input defaultValue="£760 / week" />
              </label>
              <label>
                Application deadline
                <input type="date" defaultValue="2026-05-31" />
              </label>
            </>
          )}
          {type === "New project" && (
            <>
              <label>
                Project start
                <input type="date" defaultValue="2026-06-12" />
              </label>
              <label>
                Expected completion
                <input type="date" defaultValue="2026-08-28" />
              </label>
            </>
          )}
          <label>
            About
            <textarea
              defaultValue="A movement-led short film about the moment before impact."
              rows={4}
            />
          </label>
        </div>
        <button className="contributors" onClick={() => setAddingPeople(!addingPeople)}>
          <Icon name="users" />
          <span>
            <b>{type === "Opportunity" ? "Hiring team" : "Invite contributors"}</b>
            <small>
              {contributors.length
                ? `${contributors.length} added · credits require confirmation`
                : "Credit collaborators and let them confirm"}
            </small>
          </span>
          <Icon name="plus" />
        </button>
        {addingPeople && (
          <div className="people-sheet">
            <span className="eyebrow">ADD PEOPLE & ASSIGN CREDIT</span>
            {professionals.map((person) => (
              <button
                key={person.name}
                onClick={() =>
                  setContributors((current) =>
                    current.includes(person.name)
                      ? current.filter((x) => x !== person.name)
                      : [...current, person.name],
                  )
                }
              >
                <img src={person.image} alt="" />
                <span>
                  <b>{person.name}</b>
                  <small>{person.role}</small>
                </span>
                <i className={contributors.includes(person.name) ? "selected" : ""}>
                  {contributors.includes(person.name) ? (
                    <Icon name="check" size={15} />
                  ) : (
                    <Icon name="plus" size={15} />
                  )}
                </i>
              </button>
            ))}
            {contributors.length > 0 && (
              <label className="credit-role">
                Contribution credit
                <select>
                  <option>Co-creator</option>
                  <option>Director</option>
                  <option>Performer</option>
                  <option>Director of Photography</option>
                </select>
              </label>
            )}
          </div>
        )}
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
      </section>
      <div className="sticky-action">
        <button className="primary-btn" onClick={publish}>
          Publish to profile <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Settings({
  navigate,
  dark,
  onToggleTheme,
}: {
  navigate: (s: Screen) => void;
  dark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <main className="screen settings-screen">
      <TopBar onBack={() => navigate("profile")} title="Settings" />
      <section>
        <span className="settings-label">PERSONALISATION</span>
        <button className="settings-row" onClick={onToggleTheme}>
          <span>
            <b>Appearance</b>
            <small>{dark ? "Dark mode" : "Light mode"}</small>
          </span>
          <i className={`settings-switch ${dark ? "on" : ""}`}>
            <b />
          </i>
        </button>
        <button className="settings-row">
          <span>
            <b>Creative interests</b>
            <small>7 selected</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row">
          <span>
            <b>Professional roles</b>
            <small>Actor, Movement artist, Writer</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row">
          <span>
            <b>Goals</b>
            <small>Collaborate, paid work, events</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row">
          <span>
            <b>Location & availability</b>
            <small>London · International · Available June</small>
          </span>
          <Icon name="arrow" />
        </button>
        <span className="settings-label">PRIVACY</span>
        <Toggle label="Visible in search" note="Let verified members discover you" initial />
        <Toggle label="Show availability" note="Display your work status publicly" initial />
        <button className="settings-row">
          <span>
            <b>Blocked accounts</b>
            <small>Review and manage blocked people</small>
          </span>
          <Icon name="arrow" />
        </button>
        <span className="settings-label">NOTIFICATIONS</span>
        <Toggle label="Opportunity matches" initial />
        <Toggle label="Collaborator requests" initial />
        <Toggle label="Events near me" />
        <span className="settings-label">ACCOUNT</span>
        <button className="settings-row" onClick={() => navigate("saved")}>
          <span>
            <b>Saved items</b>
            <small>People, projects, events and opportunities</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row" onClick={() => navigate("activity")}>
          <span>
            <b>Activity & messages</b>
            <small>Invitations, confirmations and enquiries</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row" onClick={() => navigate("ai")}>
          <span>
            <b>AI preferences</b>
            <small>Recommendations on · writing help off</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row" onClick={() => navigate("organizationCreate")}>
          <span>
            <b>Organisations & teams</b>
            <small>Create or manage an organisation profile</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row">
          <span>
            <b>Security & support</b>
            <small>Password, devices, help centre</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row">
          <span>
            <b>Account details</b>
            <small>Email, password and linked accounts</small>
          </span>
          <Icon name="arrow" />
        </button>
        <button className="settings-row danger" onClick={() => navigate("auth")}>
          Sign out
        </button>
      </section>
    </main>
  );
}

function Activity({ navigate }: { navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState("Activity");
  const [messageQuery, setMessageQuery] = useState("");
  const items = [
    {
      icon: "briefcase" as IconName,
      title: "Application moved to shortlist",
      body: "Northlight Theatre Co. · Lead performer",
      time: "12 MIN",
    },
    {
      icon: "users" as IconName,
      title: "Credit confirmation requested",
      body: "Luca added you to Notes on Falling as Co-creator",
      time: "2 HRS",
    },
    {
      icon: "user" as IconName,
      title: "Amara wants to connect",
      body: "“I’d love to talk about your movement practice.”",
      time: "YESTERDAY",
    },
    {
      icon: "calendar" as IconName,
      title: "Tanz im August programme released",
      body: "Three saved artists are presenting work.",
      time: "MON",
    },
  ];
  return (
    <main className="screen utility-screen">
      <TopBar
        onBack={() => navigate("home")}
        title="Activity"
        action={<button className="skip">Mark all read</button>}
      />
      <div className="utility-tabs">
        {["Activity", "Messages"].map((x) => (
          <button key={x} onClick={() => setTab(x)} className={tab === x ? "active" : ""}>
            {x}
          </button>
        ))}
      </div>
      <section>
        {tab === "Messages" && (
          <div className="search-field message-search">
            <Icon name="search" />
            <input
              value={messageQuery}
              onChange={(event) => setMessageQuery(event.target.value)}
              placeholder="Search conversations"
              aria-label="Search conversations"
            />
          </div>
        )}
        <div className="result-meta">
          <span>{tab === "Activity" ? "THIS WEEK" : "CONVERSATIONS"}</span>
          <small>3 unread</small>
        </div>
        {tab === "Activity"
          ? items.map((item, i) => (
              <button
                className="activity-row"
                key={item.title}
                onClick={() =>
                  i === 0
                    ? navigate("applications")
                    : i === 1
                      ? navigate("project")
                      : navigate("professional")
                }
              >
                <i>
                  <Icon name={item.icon} />
                </i>
                <span>
                  <small>{item.time}</small>
                  <b>{item.title}</b>
                  <p>{item.body}</p>
                </span>
                {i < 3 && <em aria-label="Unread" />}
              </button>
            ))
          : professionals
              .filter((person) => person.name.toLowerCase().includes(messageQuery.toLowerCase()))
              .map((person, i) => (
                <button className="message-row" key={person.name} onClick={() => navigate("chat")}>
                  <img src={person.image} alt="" />
                  <span>
                    <b>{person.name}</b>
                    <p>
                      {i === 0
                        ? "Would Thursday afternoon work for a call?"
                        : "Thank you for sharing the treatment."}
                    </p>
                  </span>
                  <small>{i + 1}d</small>
                </button>
              ))}
      </section>
    </main>
  );
}

function Saved({ navigate }: { navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState("People");
  return (
    <main className="screen utility-screen">
      <TopBar onBack={() => navigate("settings")} title="Saved" />
      <div className="utility-tabs scroll-tabs">
        {["People", "Projects", "Events", "Openings"].map((x) => (
          <button key={x} onClick={() => setTab(x)} className={tab === x ? "active" : ""}>
            {x}
          </button>
        ))}
      </div>
      <section>
        <div className="result-meta">
          <span>SAVED {tab.toUpperCase()}</span>
          <small>Private to you</small>
        </div>
        {tab === "People" ? (
          professionals.slice(0, 2).map((person) => (
            <button
              className="profile-result"
              key={person.name}
              onClick={() => navigate("professional")}
            >
              <img src={person.image} alt="" />
              <div>
                <small>{person.city.toUpperCase()}</small>
                <h2>{person.name}</h2>
                <p>{person.role}</p>
              </div>
              <Icon name="bookmark" />
            </button>
          ))
        ) : tab === "Events" ? (
          <button className="saved-editorial" onClick={() => navigate("event")}>
            <img src={photos.stage} alt="" />
            <div>
              <span>08–26 AUG · BERLIN</span>
              <h2>Tanz im August</h2>
              <p>International festival for contemporary dance</p>
            </div>
          </button>
        ) : tab === "Projects" ? (
          <button className="saved-editorial" onClick={() => navigate("project")}>
            <img src={photos.production} alt="" />
            <div>
              <span>SHORT FILM · 2025</span>
              <h2>Notes on Falling</h2>
              <p>Six collaborators · four confirmed credits</p>
            </div>
          </button>
        ) : (
          opportunities.slice(0, 2).map((o) => (
            <button className="list-card" key={o.title} onClick={() => navigate("opportunity")}>
              <Icon name="briefcase" />
              <div>
                <small>{o.org}</small>
                <h3>{o.title}</h3>
                <p>{o.meta}</p>
              </div>
              <Icon name="arrow" />
            </button>
          ))
        )}
      </section>
    </main>
  );
}

function Applications({ navigate }: { navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState("Active");
  const applications = [
    {
      title: "Lead performer — Salt / Water",
      org: "Northlight Theatre Co.",
      status: "SHORTLISTED",
      date: "Updated today",
    },
    {
      title: "Movement artist — Lineage",
      org: "Arbor Dance",
      status: "IN REVIEW",
      date: "Applied 22 May",
    },
    {
      title: "Voice artist — Field Notes",
      org: "Stillwater Audio",
      status: "SUBMITTED",
      date: "Applied 18 May",
    },
  ];
  return (
    <main className="screen utility-screen">
      <TopBar onBack={() => navigate("opportunities")} title="My applications" />
      <div className="utility-tabs">
        {["Active", "Archived"].map((x) => (
          <button key={x} className={tab === x ? "active" : ""} onClick={() => setTab(x)}>
            {x}
          </button>
        ))}
      </div>
      <section>
        <div className="result-meta">
          <span>{tab === "Active" ? "3 APPLICATIONS IN MOTION" : "PAST APPLICATIONS"}</span>
          <small>Last 90 days</small>
        </div>
        {tab === "Active" ? (
          applications.map((app, i) => (
            <button
              className="application-card"
              key={app.title}
              onClick={() => navigate("opportunity")}
            >
              <div>
                <span className={`status status-${i}`}>{app.status}</span>
                <small>{app.date}</small>
              </div>
              <h2>{app.title}</h2>
              <p>{app.org}</p>
              <ol>
                <li className="done">Submitted</li>
                <li className={i < 2 ? "done" : ""}>In review</li>
                <li className={i === 0 ? "done" : ""}>Shortlist</li>
              </ol>
            </button>
          ))
        ) : (
          <EmptyState clear={() => setTab("Active")} />
        )}
      </section>
    </main>
  );
}

function ProjectDetail({ navigate }: { navigate: (s: Screen) => void }) {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <main className="screen detail-screen">
      <div className="project-hero">
        <img src={photos.production} alt="Film crew working on Notes on Falling" />
        <div className="hero-actions">
          <button className="icon-btn glass" onClick={() => navigate("profile")}>
            <Icon name="back" />
          </button>
          <button className="icon-btn glass">
            <Icon name="share" />
          </button>
        </div>
        <div>
          <span>SHORT FILM · IN POST-PRODUCTION</span>
          <h1>
            Notes on
            <br />
            <em>Falling.</em>
          </h1>
        </div>
      </div>
      <section className="detail-body">
        <p className="lead">
          A movement-led short film about gravity, memory and the moment before impact.
        </p>
        <div className="project-meta">
          <p>
            <span>YEAR</span>
            <b>2025</b>
          </p>
          <p>
            <span>LOCATION</span>
            <b>London</b>
          </p>
          <p>
            <span>RUNTIME</span>
            <b>14 min</b>
          </p>
        </div>
        <SectionHead eyebrow="THE WORK" title="Background" />
        <p className="body-copy">
          Developed through a week of movement research, the film brings performers and a handheld
          camera into one continuous choreography.
        </p>
        <SectionHead eyebrow="CONTRIBUTORS" title="People & credits" action="Manage" />
        <div className="credit-list">
          {professionals.map((person, i) => (
            <div key={person.name}>
              <img src={person.image} alt="" />
              <span>
                <b>{person.name}</b>
                <small>
                  {i === 0 ? "Director" : i === 1 ? "Director of Photography" : "Movement Director"}
                </small>
              </span>
              <em>{i === 2 && !confirmed ? "PENDING" : "CONFIRMED"}</em>
            </div>
          ))}
        </div>
        {!confirmed && (
          <div className="credit-request">
            <Icon name="users" />
            <span>
              <b>Credit awaiting your confirmation</b>
              <p>Nadia assigned you as Movement Co-creator. Confirm only if this is accurate.</p>
            </span>
            <button onClick={() => setConfirmed(true)}>Review</button>
          </div>
        )}
      </section>
    </main>
  );
}

function Applicants({ navigate }: { navigate: (s: Screen) => void }) {
  const [statuses, setStatuses] = useState<Record<string, string>>({});
  const [listingOpen, setListingOpen] = useState(true);
  return (
    <main className="screen utility-screen">
      <TopBar
        onBack={() => navigate("profile")}
        title="Manage applicants"
        action={
          <button className="applications-link" onClick={() => setListingOpen(!listingOpen)}>
            {listingOpen ? "Close listing" : "Reopen"}
          </button>
        }
      />
      <section className="applicant-intro">
        <span className="eyebrow">LEAD PERFORMER · SALT / WATER</span>
        <div className={`listing-status ${listingOpen ? "open" : ""}`}>
          <i />
          {listingOpen ? "LIVE · ACCEPTING APPLICATIONS" : "CLOSED · HIDDEN FROM SEARCH"}
        </div>
        <h1>
          18 people
          <br />
          <em>in the room.</em>
        </h1>
        <div className="applicant-stats">
          <span>
            <b>18</b>All
          </span>
          <span>
            <b>06</b>Shortlist
          </span>
          <span>
            <b>02</b>Invited
          </span>
        </div>
      </section>
      <section>
        {professionals.map((person) => (
          <article className="applicant-card" key={person.name}>
            <button className="applicant-photo" onClick={() => navigate("professional")}>
              <img src={person.image} alt={`${person.name} profile`} />
            </button>
            <div>
              <span>92% ROLE MATCH</span>
              <h2>{person.name}</h2>
              <p>
                {person.role} · {person.city}
              </p>
              <small>Devising · Movement · Screen</small>
              <div className="applicant-actions">
                <button
                  onClick={() => setStatuses((all) => ({ ...all, [person.name]: "Shortlisted" }))}
                >
                  {statuses[person.name] === "Shortlisted" ? "Shortlisted" : "Shortlist"}
                  <Icon
                    name={statuses[person.name] === "Shortlisted" ? "check" : "plus"}
                    size={14}
                  />
                </button>
                <button onClick={() => navigate("activity")}>Contact</button>
                <button
                  className="reject-action"
                  onClick={() => setStatuses((all) => ({ ...all, [person.name]: "Not selected" }))}
                >
                  Reject
                </button>
              </div>
              {statuses[person.name] && (
                <em className="decision-status">{statuses[person.name]}</em>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function ApplyFlow({ navigate }: { navigate: (s: Screen) => void }) {
  const [step, setStep] = useState(0);
  const [selectedWork, setSelectedWork] = useState<string[]>(["Notes on Falling"]);
  const [note, setNote] = useState("");
  const [documentAdded, setDocumentAdded] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState("");
  const advance = () => {
    if (step === 0 && selectedWork.length === 0) {
      setError("Select at least one relevant portfolio item.");
      return;
    }
    if (step === 1 && note.trim().length < 30) {
      setError("Add a supporting note of at least 30 characters.");
      return;
    }
    if (step === 2 && !agreed) {
      setError("Confirm the application is accurate before submitting.");
      return;
    }
    setError("");
    setStep(step + 1);
  };
  if (step === 3)
    return (
      <main className="screen success-screen application-success">
        <div>
          <span className="success-mark">
            <Icon name="check" size={32} />
          </span>
          <span className="eyebrow">APPLICATION SUBMITTED</span>
          <h1>
            Your work is
            <br />
            <em>with Northlight.</em>
          </h1>
          <p>
            Confirmation MIM-2841 was sent to your email. Track every update from My applications.
          </p>
          <button className="primary-btn" onClick={() => navigate("applications")}>
            Track application <Icon name="arrow" />
          </button>
        </div>
      </main>
    );
  const works = [
    { name: "Notes on Falling", image: photos.production, meta: "Short film · Performer" },
    { name: "Still / Moving", image: photos.hero, meta: "Live work · Co-creator" },
    { name: "After the Rain", image: photos.theatre, meta: "Theatre · Ensemble" },
  ];
  return (
    <main className="screen apply-screen">
      <TopBar
        onBack={() => (step ? setStep(step - 1) : navigate("opportunity"))}
        title="Apply"
        action={<span className="step-label">0{step + 1} / 03</span>}
      />
      <div className="progress">
        <i style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>
      <section>
        <span className="eyebrow">SALT / WATER · LEAD PERFORMER</span>
        {step === 0 && (
          <>
            <h1>
              Select your
              <br />
              <em>best work.</em>
            </h1>
            <p className="form-intro">
              Choose up to three relevant portfolio items. Your profile and confirmed credits are
              included automatically.
            </p>
            <div className="included-profile">
              <Icon name="check" />
              <span>
                <b>Meemos professional profile</b>
                <small>Biography, experience and 8 verified credits</small>
              </span>
            </div>
            <div className="portfolio-select">
              {works.map((work) => (
                <button
                  key={work.name}
                  className={selectedWork.includes(work.name) ? "selected" : ""}
                  onClick={() =>
                    setSelectedWork((all) =>
                      all.includes(work.name)
                        ? all.filter((x) => x !== work.name)
                        : all.length < 3
                          ? [...all, work.name]
                          : all,
                    )
                  }
                >
                  <img src={work.image} alt="" />
                  <span>
                    <b>{work.name}</b>
                    <small>{work.meta}</small>
                  </span>
                  <i>{selectedWork.includes(work.name) && <Icon name="check" size={15} />}</i>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <h1>
              Make the
              <br />
              <em>connection.</em>
            </h1>
            <p className="form-intro">
              Explain why this work and your practice meet. Keep it specific and truthful.
            </p>
            <label className="supporting-note">
              Supporting note
              <textarea
                rows={8}
                maxLength={500}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="I’m drawn to the project’s use of movement and live sound because…"
              />
              <small>{note.length} / 500 characters</small>
            </label>
            <button
              className={`document-upload ${documentAdded ? "added" : ""}`}
              onClick={() => setDocumentAdded(!documentAdded)}
            >
              <Icon name={documentAdded ? "check" : "plus"} />
              <span>
                <b>{documentAdded ? "Supporting material added" : "Add supporting document"}</b>
                <small>
                  {documentAdded
                    ? "movement-reel-notes.pdf · 640 KB"
                    : "Optional · PDF, DOC or DOCX · 10 MB max"}
                </small>
              </span>
            </button>
            <div className="ai-disclosure">
              <Icon name="sparkle" />
              <p>
                Writing assistance is optional. Meemos will never add experience or credits you did
                not provide.
              </p>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <h1>
              Review before
              <br />
              <em>sending.</em>
            </h1>
            <p className="form-intro">
              Northlight Theatre Co. will receive only the information shown here.
            </p>
            <div className="review-block">
              <span>PROFILE</span>
              <b>Amélie Laurent</b>
              <p>Actor · Movement artist · Writer</p>
            </div>
            <div className="review-block">
              <span>SELECTED WORK</span>
              <b>{selectedWork.join(" · ")}</b>
              <p>
                {selectedWork.length} portfolio item{selectedWork.length > 1 ? "s" : ""}
              </p>
            </div>
            <div className="review-block">
              <span>SUPPORTING NOTE</span>
              <p>{note}</p>
            </div>
            <label className="consent-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
              />
              <span>I confirm this application is accurate and represents my own experience.</span>
            </label>
          </>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </section>
      <div className="sticky-action">
        <button className="primary-btn" onClick={advance}>
          {step === 2 ? "Submit application" : "Continue"} <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Organization({ navigate }: { navigate: (s: Screen) => void }) {
  const [following, setFollowing] = useState(false);
  return (
    <main className="screen detail-screen">
      <div className="organization-cover">
        <img src={photos.audience} alt="Audience inside a cinema auditorium" />
        <div className="hero-actions">
          <button className="icon-btn glass" onClick={() => navigate("opportunity")}>
            <Icon name="back" />
          </button>
          <button className="icon-btn glass">
            <Icon name="share" />
          </button>
        </div>
      </div>
      <section className="organization-body">
        <div className="organization-mark">NL</div>
        <span className="eyebrow">VERIFIED ORGANISATION · THEATRE</span>
        <h1>
          Northlight
          <br />
          <em>Theatre Co.</em>
        </h1>
        <p className="location-line">
          <Icon name="location" size={16} /> London · Touring nationally
        </p>
        <p className="bio">
          An artist-led producing company making formally ambitious new theatre with movement, live
          sound and contemporary writing at its centre.
        </p>
        <div className="profile-ctas">
          <button className="primary-btn" onClick={() => setFollowing(!following)}>
            {following ? (
              <>
                <Icon name="check" /> Following
              </>
            ) : (
              <>
                Follow organisation <Icon name="plus" />
              </>
            )}
          </button>
          <button className="outline-btn" onClick={() => navigate("activity")}>
            Contact
          </button>
        </div>
        <div className="stats">
          <div>
            <strong>14</strong>
            <span>Productions</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Open roles</span>
          </div>
          <div>
            <strong>2017</strong>
            <span>Founded</span>
          </div>
        </div>
        <SectionHead eyebrow="NOW HIRING" title="Open opportunities" />
        <button className="opportunity-card compact-card" onClick={() => navigate("opportunity")}>
          <div className="op-top">
            <span>01</span>
            <small>OPEN UNTIL 31 MAY</small>
            <Icon name="arrow" />
          </div>
          <h2>Lead performer for “Salt / Water”</h2>
          <p>Paid · London · Rehearsals in June</p>
        </button>
        <SectionHead eyebrow="SELECTED WORK" title="Recent productions" />
        <div className="organization-work">
          <img src={photos.theatre} alt="" />
          <div>
            <span>2025 · NEW WRITING</span>
            <h2>The Things We Carry</h2>
            <p>Almeida Theatre · London</p>
          </div>
        </div>
        <SectionHead eyebrow="CONTACT" title="Professional links" />
        <div className="link-list">
          <button>
            northlighttheatre.org <Icon name="arrow" />
          </button>
          <button>
            General enquiries <Icon name="arrow" />
          </button>
        </div>
      </section>
    </main>
  );
}

function EditProfile({ navigate }: { navigate: (s: Screen) => void }) {
  const [section, setSection] = useState("Identity");
  const [roles, setRoles] = useState(["Actor", "Movement artist", "Writer"]);
  const [skills, setSkills] = useState(["Devising", "Screen acting", "Movement", "Voice"]);
  const [saved, setSaved] = useState(false);
  const toggle = (value: string, values: string[], setter: (next: string[]) => void) =>
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  return (
    <main className="screen management-screen">
      <TopBar
        onBack={() => navigate("profile")}
        title="Edit profile"
        action={
          <button className="applications-link" onClick={() => setSaved(true)}>
            Save
          </button>
        }
      />
      <div className="management-tabs">
        {["Identity", "Practice", "Experience"].map((item) => (
          <button
            key={item}
            className={section === item ? "active" : ""}
            onClick={() => setSection(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <section>
        {section === "Identity" && (
          <>
            <div className="edit-photo">
              <img src={photos.portrait} alt="Amélie Laurent" />
              <button>
                <Icon name="image" /> Change
              </button>
            </div>
            <div className="form-stack">
              <label>
                Professional name
                <input defaultValue="Amélie Laurent" />
              </label>
              <label>
                Headline
                <input defaultValue="Actor · Movement artist · Writer" />
              </label>
              <label>
                Biography
                <textarea
                  rows={6}
                  defaultValue="Actor and movement artist working across stage and screen. Interested in formally bold, physically rigorous stories that cross borders."
                />
              </label>
              <label>
                Location
                <input defaultValue="London, United Kingdom" />
              </label>
              <label>
                Professional website
                <input defaultValue="https://amelielaurent.work" />
              </label>
            </div>
            <div className="availability-control">
              <span>
                <b>Availability</b>
                <small>Visible to verified members</small>
              </span>
              <select defaultValue="Available from June">
                <option>Available now</option>
                <option>Available from June</option>
                <option>Not currently available</option>
              </select>
            </div>
          </>
        )}
        {section === "Practice" && (
          <>
            <span className="settings-label">PROFESSIONAL ROLES</span>
            <div className="manage-chips">
              {["Actor", "Director", "Movement artist", "Writer", "Producer", "Voice artist"].map(
                (role) => (
                  <button
                    key={role}
                    className={roles.includes(role) ? "active" : ""}
                    onClick={() => toggle(role, roles, setRoles)}
                  >
                    {roles.includes(role) && <Icon name="check" size={13} />}
                    {role}
                  </button>
                ),
              )}
            </div>
            <span className="settings-label">SKILLS</span>
            <div className="manage-chips">
              {[
                "Devising",
                "Screen acting",
                "Movement",
                "Voice",
                "Stage combat",
                "Improvisation",
                "Dance",
                "Playwriting",
              ].map((skill) => (
                <button
                  key={skill}
                  className={skills.includes(skill) ? "active" : ""}
                  onClick={() => toggle(skill, skills, setSkills)}
                >
                  {skills.includes(skill) && <Icon name="check" size={13} />}
                  {skill}
                </button>
              ))}
            </div>
            <div className="form-stack spaced">
              <label>
                Languages
                <input defaultValue="English, French" />
              </label>
              <label>
                Working radius
                <select defaultValue="International">
                  <option>Local</option>
                  <option>Nationwide</option>
                  <option>International</option>
                  <option>Remote only</option>
                </select>
              </label>
            </div>
          </>
        )}
        {section === "Experience" && (
          <>
            <div className="management-head">
              <div>
                <span className="eyebrow">CREDITS & TRAINING</span>
                <h2>Experience</h2>
              </div>
              <button>
                <Icon name="plus" /> Add
              </button>
            </div>
            <div className="editable-list">
              {[
                { title: "Still / Moving", meta: "Lead performer · Field Arts · 2025" },
                { title: "After the Rain", meta: "Ensemble · Young Vic · 2023" },
                { title: "MA Movement Practice", meta: "Central · 2021" },
              ].map((item) => (
                <button key={item.title}>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.meta}</small>
                  </span>
                  <Icon name="arrow" />
                </button>
              ))}
            </div>
            <div className="verified-note">
              <Icon name="check" />
              <p>
                Confirmed project credits are edited by the project owner. You can request
                corrections at any time.
              </p>
            </div>
          </>
        )}
      </section>
      {saved && (
        <div className="toast" role="status">
          <Icon name="check" /> Profile changes saved
          <button onClick={() => setSaved(false)}>
            <Icon name="close" size={15} />
          </button>
        </div>
      )}
    </main>
  );
}

function PortfolioManager({ navigate }: { navigate: (s: Screen) => void }) {
  const [filter, setFilter] = useState("All");
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [items, setItems] = useState([
    { title: "Notes on Falling", type: "Video", image: photos.production },
    { title: "Still / Moving", type: "Images", image: photos.hero },
    { title: "Voice reel 2026", type: "External link", image: photos.theatre },
  ]);
  return (
    <main className="screen management-screen">
      <TopBar
        onBack={() => navigate("profile")}
        title="Portfolio"
        action={
          <button className="icon-btn" onClick={() => setUploading(true)}>
            <Icon name="plus" />
          </button>
        }
      />
      <section>
        <div className="management-head">
          <div>
            <span className="eyebrow">PUBLIC WORK</span>
            <h1>Your portfolio</h1>
          </div>
          <small>{items.length} items</small>
        </div>
        <div className="chips">
          {["All", "Images", "Video", "Links"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="portfolio-manager-grid">
          {items
            .filter(
              (item) =>
                filter === "All" || item.type.startsWith(filter === "Links" ? "External" : filter),
            )
            .map((item, index) => (
              <article key={item.title}>
                <img src={item.image} alt="" />
                <span>
                  0{index + 1} · {item.type.toUpperCase()}
                </span>
                <h2>{item.title}</h2>
                <div>
                  <button onClick={() => setEditing(item.title)}>Edit</button>
                  <button
                    onClick={() => setItems(items.filter((work) => work.title !== item.title))}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
        </div>
      </section>
      {(uploading || editing) && (
        <div
          className="sheet-backdrop"
          onClick={() => {
            setUploading(false);
            setEditing(null);
          }}
        >
          <section className="portfolio-sheet" onClick={(event) => event.stopPropagation()}>
            <header>
              <div>
                <span className="eyebrow">{editing ? "EDIT PORTFOLIO ITEM" : "ADD NEW WORK"}</span>
                <h2>{editing || "Choose a format"}</h2>
              </div>
              <button
                className="icon-btn"
                onClick={() => {
                  setUploading(false);
                  setEditing(null);
                }}
              >
                <Icon name="close" />
              </button>
            </header>
            {!editing && (
              <div className="format-grid">
                {[
                  ["image", "Images"],
                  ["eye", "Video / showreel"],
                  ["arrow", "External link"],
                ].map(([icon, label]) => (
                  <button key={label} onClick={() => setEditing("Untitled work")}>
                    <Icon name={icon as IconName} />
                    <b>{label}</b>
                  </button>
                ))}
              </div>
            )}{" "}
            {editing && (
              <>
                <div className="form-stack">
                  <label>
                    Title
                    <input defaultValue={editing} />
                  </label>
                  <label>
                    Your role
                    <input defaultValue="Performer & co-creator" />
                  </label>
                  <label>
                    Description
                    <textarea
                      rows={4}
                      defaultValue="A movement-led work exploring memory and gravity."
                    />
                  </label>
                  <label>
                    External URL
                    <input placeholder="https://" />
                  </label>
                </div>
                <button
                  className="primary-btn"
                  onClick={() => {
                    if (editing === "Untitled work")
                      setItems([
                        ...items,
                        { title: "New portfolio work", type: "Video", image: photos.rehearsal },
                      ]);
                    setEditing(null);
                    setUploading(false);
                  }}
                >
                  Save portfolio item <Icon name="check" />
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

function OrganizationCreate({ navigate }: { navigate: (s: Screen) => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const next = () => {
    if (!name.trim()) return setError("Enter the organisation’s public name.");
    setError("");
    setStep(step + 1);
  };
  if (step === 2)
    return (
      <main className="screen success-screen">
        <div>
          <span className="success-mark">
            <Icon name="check" size={32} />
          </span>
          <span className="eyebrow">ORGANISATION CREATED</span>
          <h1>
            Your team has
            <br />
            <em>a new home.</em>
          </h1>
          <p>{name} is ready for projects, team members and opportunities.</p>
          <button className="primary-btn" onClick={() => navigate("organization")}>
            View organisation <Icon name="arrow" />
          </button>
        </div>
      </main>
    );
  return (
    <main className="screen management-screen">
      <TopBar
        onBack={() => (step ? setStep(step - 1) : navigate("discover"))}
        title="Create organisation"
        action={<span className="step-label">0{step + 1} / 02</span>}
      />
      <div className="progress">
        <i style={{ width: `${(step + 1) * 50}%` }} />
      </div>
      <section>
        <span className="eyebrow">{step ? "PUBLIC PROFILE" : "ORGANISATION IDENTITY"}</span>
        <h1>
          {step ? (
            <>
              Tell people
              <br />
              <em>what you make.</em>
            </>
          ) : (
            <>
              Build a home
              <br />
              <em>for your team.</em>
            </>
          )}
        </h1>
        {step === 0 ? (
          <div className="form-stack">
            <label>
              Organisation name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Northlight Theatre Co."
              />
            </label>
            <label>
              Organisation type
              <select>
                <option>Theatre company</option>
                <option>Film production company</option>
                <option>Festival</option>
                <option>Creative collective</option>
                <option>Venue</option>
              </select>
            </label>
            <label>
              Your role
              <input defaultValue="Founder / authorised representative" />
            </label>
          </div>
        ) : (
          <>
            <button className="upload-zone">
              <Icon name="image" />
              <b>Add logo or mark</b>
              <span>Square image recommended</span>
            </button>
            <div className="form-stack">
              <label>
                About
                <textarea
                  rows={5}
                  defaultValue="An artist-led organisation creating ambitious new work across stage and screen."
                />
              </label>
              <label>
                Location
                <input defaultValue="London, United Kingdom" />
              </label>
              <label>
                Website
                <input placeholder="https://" />
              </label>
            </div>
            <label className="consent-row">
              <input type="checkbox" defaultChecked />
              <span>I am authorised to create and manage this organisation.</span>
            </label>
          </>
        )}
        {error && <p className="form-error">{error}</p>}
      </section>
      <div className="sticky-action">
        <button className="primary-btn" onClick={next}>
          {step ? "Create organisation" : "Continue"} <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Network({ navigate }: { navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState("Requests");
  const [accepted, setAccepted] = useState<string[]>([]);
  return (
    <main className="screen utility-screen">
      <TopBar
        onBack={() => navigate("profile")}
        title="Network"
        action={
          <button className="icon-btn" onClick={() => navigate("discover")}>
            <Icon name="search" />
          </button>
        }
      />
      <div className="utility-tabs">
        {["Requests", "Connections", "Invitations"].map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <section>
        <div className="result-meta">
          <span>{tab.toUpperCase()}</span>
          <small>{tab === "Requests" ? "2 new" : "36 people"}</small>
        </div>
        {professionals.map((person, index) => (
          <article className="network-card" key={person.name}>
            <button onClick={() => navigate("professional")}>
              <img src={person.image} alt="" />
            </button>
            <div>
              <span>{person.match} PRACTICE MATCH</span>
              <h2>{person.name}</h2>
              <p>
                {person.role} · {person.city}
              </p>
              {tab === "Requests" ? (
                <div>
                  <button onClick={() => setAccepted([...accepted, person.name])}>
                    {accepted.includes(person.name) ? "Connected" : "Accept"}
                  </button>
                  <button>Decline</button>
                </div>
              ) : (
                <button className="message-network" onClick={() => navigate("chat")}>
                  Message
                </button>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function Chat({ navigate }: { navigate: (s: Screen) => void }) {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      mine: false,
      text: "Hi Amélie — I loved the movement language in Notes on Falling.",
      time: "10:14",
    },
    {
      mine: true,
      text: "Thank you. We built it through a week of camera and movement research.",
      time: "10:21",
    },
    {
      mine: false,
      text: "Would Thursday afternoon work for a call about our new stage project?",
      time: "11:03",
    },
  ]);
  const send = () => {
    if (!draft.trim()) return;
    setMessages([...messages, { mine: true, text: draft.trim(), time: "Now" }]);
    setDraft("");
  };
  return (
    <main className="screen chat-screen">
      <TopBar
        onBack={() => navigate("activity")}
        title="Amara Okafor"
        action={
          <button className="icon-btn" onClick={() => navigate("professional")}>
            <Icon name="user" />
          </button>
        }
      />
      <div className="chat-context">
        <span>ABOUT</span>
        <button onClick={() => navigate("project")}>
          Untitled stage project · View brief <Icon name="arrow" size={15} />
        </button>
      </div>
      <section className="message-thread">
        <span className="day-marker">TODAY</span>
        {messages.map((message, index) => (
          <div className={message.mine ? "mine" : ""} key={`${message.time}${index}`}>
            <p>{message.text}</p>
            <small>{message.time}</small>
          </div>
        ))}
      </section>
      <div className="message-compose">
        <button aria-label="Add attachment">
          <Icon name="plus" />
        </button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && send()}
          placeholder="Write a message…"
          aria-label="Message"
        />
        <button className="send-message" onClick={send} aria-label="Send message">
          <Icon name="arrow" />
        </button>
      </div>
    </main>
  );
}

function Community({ navigate }: { navigate: (s: Screen) => void }) {
  const [composer, setComposer] = useState(false);
  const [postText, setPostText] = useState("");
  const [published, setPublished] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const posts = [
    {
      author: "Amara Okafor",
      role: "Director · Playwright",
      text: "Three days into rehearsals for The Things We Carry. Today we worked without text and found the centre of the final scene.",
      image: photos.rehearsal,
      time: "2 HOURS AGO",
    },
    {
      author: "Luca Ferri",
      role: "Cinematographer",
      text: "Testing the last rolls of 35mm for a quiet new film about work, weather and the northern coast.",
      image: photos.production,
      time: "YESTERDAY",
    },
  ];
  return (
    <main className="screen community-screen">
      <TopBar
        onBack={() => navigate("home")}
        title="Community"
        action={
          <button className="icon-btn" onClick={() => setComposer(true)}>
            <Icon name="plus" />
          </button>
        }
      />
      <section className="community-intro">
        <span className="eyebrow">FROM THE Meemos COMMUNITY</span>
        <h1>
          Work in
          <br />
          <em>progress.</em>
        </h1>
        <p>Notes, questions and discoveries from creative practice—not a popularity feed.</p>
      </section>
      {published && (
        <div className="publish-confirm">
          <Icon name="check" /> Your update is live in the community.
        </div>
      )}
      <section className="feed">
        {posts.map((post, index) => (
          <article key={post.author}>
            <header>
              <img src={index ? photos.film : photos.director} alt="" />
              <div>
                <button onClick={() => navigate("professional")}>{post.author}</button>
                <span>
                  {post.role} · {post.time}
                </span>
              </div>
            </header>
            <p>{post.text}</p>
            <button className="feed-image" onClick={() => navigate("project")}>
              <img src={post.image} alt="" />
            </button>
            <footer>
              <button>
                <Icon name="users" size={16} /> {index ? 8 : 14} responses
              </button>
              <button
                className={saved.includes(post.author) ? "active" : ""}
                onClick={() =>
                  setSaved(
                    saved.includes(post.author)
                      ? saved.filter((name) => name !== post.author)
                      : [...saved, post.author],
                  )
                }
              >
                <Icon name={saved.includes(post.author) ? "check" : "bookmark"} size={16} />{" "}
                {saved.includes(post.author) ? "Saved" : "Save"}
              </button>
            </footer>
          </article>
        ))}
      </section>
      {composer && (
        <div className="sheet-backdrop" onClick={() => setComposer(false)}>
          <section className="community-composer" onClick={(event) => event.stopPropagation()}>
            <header>
              <button onClick={() => setComposer(false)}>Cancel</button>
              <b>New update</b>
              <button
                onClick={() => {
                  if (postText.trim()) {
                    setPublished(true);
                    setComposer(false);
                    setPostText("");
                  }
                }}
              >
                Publish
              </button>
            </header>
            <div>
              <img src={photos.portrait} alt="" />
              <textarea
                autoFocus
                value={postText}
                onChange={(event) => setPostText(event.target.value)}
                rows={7}
                placeholder="Share a process note, a question or new work…"
              />
            </div>
            <button className="add-media">
              <Icon name="image" /> Add image, video or project
            </button>
            <p>Keep credits accurate and only share work you have permission to publish.</p>
          </section>
        </div>
      )}
    </main>
  );
}

function AiAssistant({ navigate }: { navigate: (s: Screen) => void }) {
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [loading, setLoading] = useState(false);
  const ask = (value = query) => {
    if (!value.trim()) return;
    setQuery(value);
    setLoading(true);
    setTimeout(() => {
      setAsked(value);
      setLoading(false);
    }, 500);
  };
  return (
    <main className="screen ai-screen">
      <TopBar onBack={() => navigate("home")} title="Meemos AI" action={<Icon name="sparkle" />} />
      <section className="ai-intro">
        <span className="eyebrow">DISCOVERY ASSISTANT</span>
        <h1>
          Ask with an idea,
          <br />
          <em>not a filter.</em>
        </h1>
        <p>
          Search across verified profiles, projects, events and active opportunities. Meemos explains
          why each result appears.
        </p>
        <div className="ai-query">
          <textarea
            rows={3}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find cinematographers in Pune with independent film experience."
          />
          <button onClick={() => ask()}>
            <Icon name="arrow" />
          </button>
        </div>
        <div className="ai-prompts">
          {[
            "Movement directors available in June",
            "Documentary projects seeking composers",
            "Film workshops near London",
          ].map((prompt) => (
            <button key={prompt} onClick={() => ask(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      </section>
      {loading ? (
        <div className="ai-thinking">
          <Icon name="sparkle" />
          <span>
            <b>Searching the Meemos ecosystem</b>
            <small>Comparing roles, skills, availability and verified work…</small>
          </span>
        </div>
      ) : asked ? (
        <section className="ai-results">
          <div className="ai-answer">
            <span>SEARCH INTERPRETATION</span>
            <p>
              Showing professionals whose verified work and stated availability relate to “{asked}”.
              No experience or credits were generated.
            </p>
          </div>
          <SectionHead eyebrow="BEST MATCHES" title="People & possibilities" />
          <button className="ai-result-card" onClick={() => navigate("professional")}>
            <img src={photos.film} alt="" />
            <div>
              <span>89% RELEVANCE</span>
              <h2>Luca Ferri</h2>
              <p>Cinematographer · Milan · Available for travel</p>
              <small>
                <b>WHY:</b> 4 independent film credits, 35mm experience and June availability.
              </small>
            </div>
          </button>
          <button className="ai-result-card project-result" onClick={() => navigate("project")}>
            <img src={photos.production} alt="" />
            <div>
              <span>RELATED PROJECT</span>
              <h2>Notes on Falling</h2>
              <p>Short film · London</p>
              <small>
                <b>WHY:</b> Seeking a camera assistant for two post-production pickups.
              </small>
            </div>
          </button>
        </section>
      ) : (
        <section className="ai-empty">
          <Icon name="search" size={30} />
          <h2>Your creative brief can be specific.</h2>
          <p>Include a discipline, location, working style, experience or availability.</p>
        </section>
      )}
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("auth");
  const [dark, setDark] = useState(false);
  const tabScreen = navItems.some((x) => x.id === screen) ? screen : "home";
  const navigate = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className={`app-shell ${dark ? "dark-mode" : ""}`}>
      {screen === "auth" && (
        <Auth onStart={() => navigate("onboarding")} onDemo={() => navigate("home")} />
      )}
      {screen === "onboarding" && <Onboarding onDone={() => navigate("home")} />}
      {screen === "home" && <Home navigate={navigate} />}
      {screen === "discover" && <Discover navigate={navigate} />}
      {screen === "events" && <Events navigate={navigate} />}
      {screen === "opportunities" && <Opportunities navigate={navigate} />}
      {screen === "profile" && <Profile navigate={navigate} />}
      {screen === "professional" && <Professional navigate={navigate} />}
      {screen === "event" && <EventDetail navigate={navigate} />}
      {screen === "opportunity" && <OpportunityDetail navigate={navigate} />}
      {screen === "create" && <Create navigate={navigate} />}
      {screen === "settings" && (
        <Settings navigate={navigate} dark={dark} onToggleTheme={() => setDark(!dark)} />
      )}
      {screen === "activity" && <Activity navigate={navigate} />}
      {screen === "saved" && <Saved navigate={navigate} />}
      {screen === "applications" && <Applications navigate={navigate} />}
      {screen === "project" && <ProjectDetail navigate={navigate} />}
      {screen === "applicants" && <Applicants navigate={navigate} />}
      {screen === "apply" && <ApplyFlow navigate={navigate} />}
      {screen === "organization" && <Organization navigate={navigate} />}
      {screen === "editProfile" && <EditProfile navigate={navigate} />}
      {screen === "portfolio" && <PortfolioManager navigate={navigate} />}
      {screen === "organizationCreate" && <OrganizationCreate navigate={navigate} />}
      {screen === "network" && <Network navigate={navigate} />}
      {screen === "chat" && <Chat navigate={navigate} />}
      {screen === "community" && <Community navigate={navigate} />}
      {screen === "ai" && <AiAssistant navigate={navigate} />}
      {navItems.some((x) => x.id === screen) && (
        <BottomNav current={tabScreen} navigate={navigate} />
      )}
      {navItems.some((x) => x.id === screen) && (
        <button className="floating-create" onClick={() => navigate("create")} aria-label="Create">
          <Icon name="plus" size={24} />
        </button>
      )}
    </div>
  );
}
