// Deyewa hi-fi shell — frames, router, status bars, tab bars, icons

const { useState, useEffect, useRef, useMemo, useContext, createContext } = React;

// ——— Router context ———
const NavContext = createContext(null);

const useNav = () => useContext(NavContext);

const NavProvider = ({ initial, deviceKey, children }) => {
  const [stack, setStack] = useState([initial]);
  const current = stack[stack.length - 1];

  const navigate = (route, params = {}) => setStack(s => [...s, { route, params }]);
  const replace = (route, params = {}) => setStack(s => [...s.slice(0, -1), { route, params }]);
  const back = () => setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  const reset = (route, params = {}) => setStack([{ route, params }]);

  return (
    <NavContext.Provider value={{ current, stack, navigate, replace, back, reset, deviceKey }}>
      {children}
    </NavContext.Provider>
  );
};

// ——— Hi-fi icons (clean line) ———
const HIcon = ({ type, size = 18, stroke = 1.6 }) => {
  const s = size;
  const sw = stroke;
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (type) {
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "pin":    return <svg {...common}><path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case "bolt":   return <svg {...common}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>;
    case "heart":  return <svg {...common}><path d="M12 20s-7-4.5-9-9.5C1.5 6 5 3 8 4.5c2 1 3 3 4 3.5 1-.5 2-2.5 4-3.5 3-1.5 6.5 1.5 5 6-2 5-9 9.5-9 9.5Z"/></svg>;
    case "heart-fill":  return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-9-9.5C1.5 6 5 3 8 4.5c2 1 3 3 4 3.5 1-.5 2-2.5 4-3.5 3-1.5 6.5 1.5 5 6-2 5-9 9.5-9 9.5Z"/></svg>;
    case "cal":    return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case "user":   return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 5-6 8-6s7 2 8 6"/></svg>;
    case "users":  return <svg {...common}><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0.8-3.5 4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c2 0 4.5 1.5 5 5"/></svg>;
    case "sun":    return <svg {...common}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>;
    case "cloud":  return <svg {...common}><path d="M7 18a4 4 0 0 1 .5-7.9A6 6 0 0 1 19 11.5a3.5 3.5 0 0 1-.5 6.5H7Z"/></svg>;
    case "rain":   return <svg {...common}><path d="M7 14a4 4 0 0 1 .5-7.9A6 6 0 0 1 19 7.5a3.5 3.5 0 0 1-.5 6.5H7Z"/><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"/></svg>;
    case "car":    return <svg {...common}><path d="M5 17h14l-1.5-6H6.5L5 17Z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/></svg>;
    case "clock":  return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "home":   return <svg {...common}><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z"/></svg>;
    case "sparkle":return <svg {...common}><path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/></svg>;
    case "arrow":  return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "arrow-up":  return <svg {...common}><path d="M12 19V5M6 11l6-6 6 6"/></svg>;
    case "back":   return <svg {...common}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>;
    case "plus":   return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case "x":      return <svg {...common}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case "check":  return <svg {...common}><path d="m5 12 5 5L20 7"/></svg>;
    case "filter": return <svg {...common}><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z"/></svg>;
    case "share":  return <svg {...common}><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 11l8-4M8 13l8 4"/></svg>;
    case "bell":   return <svg {...common}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z"/><path d="M10 21h4"/></svg>;
    case "settings": return <svg {...common}><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2.1-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2l-.4-2.6h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2.1 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2L3 14.8l2 3.4 2.4-1a7 7 0 0 0 2 1.2l.4 2.6h4l.4-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2.1-1.6c.1-.4.1-.8.1-1.2Z"/></svg>;
    case "compass": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="m9 15 1.5-4.5L15 9l-1.5 4.5L9 15Z"/></svg>;
    case "swap":    return <svg {...common}><path d="M5 8h13l-3-3M19 16H6l3 3"/></svg>;
    case "more":    return <svg {...common}><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></svg>;
    case "google":  return <svg width={s} height={s} viewBox="0 0 24 24"><path fill="#4285F4" d="M21.6 12.2c0-.7-.06-1.4-.18-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.7 3-4.3 3-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-1 6.7-2.5l-3.3-2.5a6 6 0 0 1-9-3.1H3v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3a10 10 0 0 0 0 9l3.4-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3 7.5l3.4 2.6A6 6 0 0 1 12 6Z"/></svg>;
    case "apple":   return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.4c0-2.8 2.3-4.1 2.4-4.2-1.3-1.9-3.4-2.2-4.1-2.2-1.7-.2-3.4 1-4.3 1-.9 0-2.3-1-3.8-1-2 0-3.8 1.1-4.8 2.9-2 3.5-.5 8.7 1.5 11.5.9 1.4 2.1 3 3.6 3 1.5-.1 2-.9 3.7-.9 1.7 0 2.2.9 3.7.9 1.5 0 2.5-1.4 3.4-2.8.7-1 1.3-2.2 1.7-3.4-2.4-.9-3.0-3.4-3.0-4.8ZM13.7 4.4c.8-.9 1.3-2.2 1.2-3.4-1.1 0-2.5.7-3.3 1.6-.7.8-1.3 2.1-1.2 3.4 1.3.1 2.5-.6 3.3-1.6Z"/></svg>;
    case "edit":    return <svg {...common}><path d="M16 4l4 4-12 12H4v-4L16 4Z"/></svg>;
    case "dot-grid": return <svg {...common}><circle cx="6" cy="6" r="1"/><circle cx="12" cy="6" r="1"/><circle cx="18" cy="6" r="1"/><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/><circle cx="6" cy="18" r="1"/><circle cx="12" cy="18" r="1"/><circle cx="18" cy="18" r="1"/></svg>;
    case "leaf":    return <svg {...common}><path d="M5 19c0-9 7-14 15-14-1 8-5 15-14 15-1 0-1-1 0-1L11 13"/></svg>;
    case "battery": return <svg {...common}><rect x="2" y="7" width="18" height="10" rx="2"/><rect x="22" y="10" width="1" height="4"/><rect x="4" y="9" width="6" height="6" rx="0.5" fill="currentColor"/></svg>;
    default: return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="2"/></svg>;
  }
};

// ——— Phone frame (with router & status bar) ———
const HPhone = ({ children, screenLabel }) => {
  return (
    <div className="h-phone" data-screen-label={screenLabel}>
      <div className="h-phone-notch" />
      <div className="h-phone-screen">
        {children}
      </div>
    </div>
  );
};

const HStatusBar = ({ time = "9:41", onDark = false, transparent = false }) => (
  <div className="h-status" style={{
    color: onDark ? "#fff" : "var(--fg-1)",
    background: transparent ? "transparent" : "transparent"
  }}>
    <span style={{paddingLeft: 8}}>{time}</span>
    <span className="right" style={{paddingRight: 8}}>
      {/* Signal */}
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="2.5" height="4" rx="0.6"/><rect x="3.5" y="5" width="2.5" height="6" rx="0.6"/><rect x="7" y="3" width="2.5" height="8" rx="0.6"/><rect x="10.5" y="0" width="2.5" height="11" rx="0.6"/></svg>
      {/* Wifi */}
      <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 4a10 10 0 0 1 12 0M4 6.5a7 7 0 0 1 8 0M6 9a4 4 0 0 1 4 0"/></svg>
      {/* Battery */}
      <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.5" y="0.5" width="22" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1"/><rect x="2.5" y="2.5" width="17" height="7" rx="1" fill="currentColor"/><rect x="23" y="4" width="1.5" height="4" rx="0.5" fill="currentColor"/></svg>
    </span>
  </div>
);

// ——— Bottom tab bar ———
const HTabBar = ({ active, onTab }) => {
  const items = [
    { key: "explore", label: "Explore", icon: "compass", route: "results" },
    { key: "saved",   label: "Saved",   icon: "heart",   route: "saved" },
    { key: "plans",   label: "Plans",   icon: "cal",     route: "plan_week" },
    { key: "you",     label: "You",     icon: "user",    route: "account" },
  ];
  return (
    <div className="h-tabbar">
      {items.map(t => (
        <button key={t.key} className={`h-tab ${active === t.key ? "active" : ""}`} onClick={() => onTab && onTab(t)}>
          <HIcon type={t.icon} size={22} stroke={active === t.key ? 1.8 : 1.5} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
};

// ——— Phone screen header with back button ———
const HScreenHeader = ({ title, onBack, onDark = false, right, eyebrow, subtle = false }) => {
  const color = onDark ? "#fff" : "var(--chesapeake-800)";
  const sub = onDark ? "rgba(255,255,255,0.65)" : "var(--fg-3)";
  return (
    <div className="h-row h-center pad-x-5 pad-y-3 h-shrink-0" style={{
      gap: 12,
      borderBottom: subtle ? "none" : (onDark ? "1px solid rgba(255,255,255,0.10)" : "1px solid var(--sand-200)"),
    }}>
      {onBack && (
        <button className="btn btn-ghost btn-icon" onClick={onBack} style={{ color, padding: 6, width: 36, height: 36 }}>
          <HIcon type="back" size={20} />
        </button>
      )}
      <div className="h-col h-grow" style={{minWidth: 0}}>
        {eyebrow && <div className="t-eyebrow" style={{color: sub, marginBottom: 2}}>{eyebrow}</div>}
        {title && <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18, color, letterSpacing: "-0.01em", lineHeight: 1.2}}>{title}</div>}
      </div>
      {right}
    </div>
  );
};

// ——— Desktop frame ———
const HDesktop = ({ children, url = "deyewa.app", screenLabel }) => (
  <div className="h-desktop" data-screen-label={screenLabel}>
    <div className="h-desktop-chrome">
      <span className="dot" style={{background: "#FF5F57"}}/>
      <span className="dot" style={{background: "#FEBC2E"}}/>
      <span className="dot" style={{background: "#28C840"}}/>
      <span className="h-desktop-url">{url}</span>
    </div>
    <div className="h-desktop-body">{children}</div>
  </div>
);

const HAppHeader = ({ active, onNav, user = "MK", onAvatar }) => {
  const items = [
    { key: "results", label: "Explore" },
    { key: "saved",   label: "Saved" },
    { key: "plan_week", label: "Plans" },
    { key: "search",  label: "Browse" },
  ];
  return (
    <div className="h-app-header">
      <div className="brand">
        <DeyewaMark size={26} />
        <span>Deyewa</span>
      </div>
      <div className="nav">
        {items.map(it => (
          <button key={it.key} className={`h-app-nav-link ${active === it.key ? "active" : ""}`} onClick={() => onNav && onNav(it.key)}>
            {it.label}
          </button>
        ))}
      </div>
      <div className="spacer" />
      <button className="btn btn-ghost btn-icon" onClick={() => onNav && onNav("search")} title="Search"><HIcon type="search" size={18} /></button>
      <button className="btn btn-ghost btn-icon" onClick={() => onNav && onNav("notifications")} title="Notifications"><HIcon type="bell" size={18} /></button>
      <button className="h-avatar h-tap" onClick={onAvatar}>{user}</button>
    </div>
  );
};

// ——— Brand mark inline (compass-rose) ———
const DeyewaMark = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="30" fill="#1F4E5F"/>
    <circle cx="32" cy="32" r="22" fill="none" stroke="#FBF7F1" strokeWidth="1.5" opacity="0.35"/>
    <path d="M32 10 L36 30 L32 54 L28 30 Z" fill="#E06841"/>
    <path d="M10 32 L30 28 L54 32 L30 36 Z" fill="#FBF7F1"/>
    <circle cx="32" cy="32" r="3" fill="#1F4E5F" stroke="#FBF7F1" strokeWidth="1.5"/>
  </svg>
);

// ——— Card / variation wrapper (for the rail) ———
const HCard = ({ num, title, sub, children }) => (
  <div className="hifi-card">
    <div className="head">
      <span className="num">{num}</span>
      <div>
        <div className="title">{title}</div>
        {sub && <div className="sub">{sub}</div>}
      </div>
    </div>
    <div className="pair">{children}</div>
  </div>
);

// ——— Image placeholder ———
const HImg = ({ label, height = 120, width = "100%", variant = "default", style = {} }) => (
  <div className={`h-img ${variant !== "default" ? variant : ""}`} style={{ height, width, ...style }}>
    {label && <div className="h-img-label">{label}</div>}
  </div>
);

// ——— Battery dots (energy fit) ———
const Batt = ({ level = "med" }) => {
  const filled = level === "low" ? 1 : level === "med" ? 2 : 3;
  const cls = level === "low" ? "" : level === "med" ? "med" : "high";
  return (
    <span className="batt-row">
      {[0,1,2].map(i => <span key={i} className={`batt-dot ${i < filled ? "on" : ""} ${cls}`}/>)}
    </span>
  );
};

// ——— Step bars (onboarding progress) ———
const StepBars = ({ total, current }) => (
  <div className="steps">
    {Array.from({length: total}).map((_, i) => (
      <span key={i} className={`step-bar ${i < current ? "done" : i === current ? "on" : ""}`}/>
    ))}
  </div>
);

// ——— Toggle ———
const Switch = ({ on, onChange }) => (
  <button className={`h-switch ${on ? "on" : ""}`} onClick={() => onChange && onChange(!on)} />
);

// ——— Section intro for the rail ———
const HSectionIntro = ({ eyebrow, h2, p }) => (
  <div className="hifi-section-intro">
    {eyebrow && <div className="eyebrow">{eyebrow}</div>}
    <h2>{h2}</h2>
    {p && <p>{p}</p>}
  </div>
);

// Expose
Object.assign(window, {
  NavProvider, NavContext, useNav,
  HIcon, HPhone, HDesktop, HStatusBar, HTabBar, HScreenHeader, HAppHeader,
  HCard, HImg, Batt, StepBars, Switch, HSectionIntro, DeyewaMark
});
