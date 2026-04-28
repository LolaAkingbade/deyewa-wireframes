// Shared wireframe primitives

const { useState, useEffect } = React;

// ——— Sketch icon set (simple stroke SVGs that switch to clean in clean mode) ———
const Icon = ({ type, size = 16 }) => {
  const s = size;
  const stroke = "currentColor";
  const sw = 1.5;
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke, strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (type) {
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>;
    case "pin":    return <svg {...common}><path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case "bolt":   return <svg {...common}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>;
    case "heart":  return <svg {...common}><path d="M12 20s-7-4.5-9-9.5C1.5 6 5 3 8 4.5c2 1 3 3 4 3.5 1-.5 2-2.5 4-3.5 3-1.5 6.5 1.5 5 6-2 5-9 9.5-9 9.5Z"/></svg>;
    case "cal":    return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case "user":   return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 5-6 8-6s7 2 8 6"/></svg>;
    case "sun":    return <svg {...common}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>;
    case "cloud":  return <svg {...common}><path d="M7 18a4 4 0 0 1 .5-7.9A6 6 0 0 1 19 11.5a3.5 3.5 0 0 1-.5 6.5H7Z"/></svg>;
    case "car":    return <svg {...common}><path d="M5 17h14l-1.5-6H6.5L5 17Z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/></svg>;
    case "clock":  return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "home":   return <svg {...common}><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z"/></svg>;
    case "sparkle":return <svg {...common}><path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/></svg>;
    case "arrow":  return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "plus":   return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case "check":  return <svg {...common}><path d="m5 12 5 5L20 7"/></svg>;
    case "filter": return <svg {...common}><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z"/></svg>;
    default: return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="2"/></svg>;
  }
};

// ——— Battery energy meter ———
const Battery = ({ level, size = "md" }) => {
  // level: "low" (1), "med" (2), "high" (3)
  const filled = level === "low" ? 1 : level === "med" ? 2 : 3;
  const colorClass = level === "low" ? "on" : level === "med" ? "med" : "high";
  return (
    <span className="battery">
      <span className={`battery-body ${size}`}>
        {[0,1,2].map(i => (
          <span key={i} className={`battery-cell ${i < filled ? colorClass : ""}`} />
        ))}
      </span>
      <span className="battery-tip" />
    </span>
  );
};

// ——— Phone & Desktop frames ———
const Phone = ({ children, showStatusBar = true, showTabBar = false, activeTab = "home" }) => (
  <div className="phone">
    <div className="phone-screen">
      {showStatusBar && (
        <div className="status-bar">
          <span>9:41</span>
          <span className="right">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><rect x="0" y="6" width="2" height="4" rx="1"/><rect x="3" y="4" width="2" height="6" rx="1"/><rect x="6" y="2" width="2" height="8" rx="1"/><rect x="9" y="0" width="2" height="10" rx="1"/></svg>
            <svg width="14" height="10" viewBox="0 0 20 14"><rect x="1" y="1" width="16" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="3" width="12" height="8" rx="1.5" fill="currentColor"/><rect x="18" y="5" width="1.5" height="4" rx="0.5" fill="currentColor"/></svg>
          </span>
        </div>
      )}
      <div style={{flex: 1, overflow: "hidden", display: "flex", flexDirection: "column"}}>
        {children}
      </div>
      {showTabBar && (
        <div className="tab-bar">
          {[
            {key: "home", label: "Explore", icon: "home"},
            {key: "saved", label: "Saved", icon: "heart"},
            {key: "plans", label: "Plans", icon: "cal"},
            {key: "you", label: "You", icon: "user"},
          ].map(t => (
            <div key={t.key} className={`tb-item ${activeTab === t.key ? "active" : ""}`}>
              <Icon type={t.icon} size={18} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

const Desktop = ({ children, url = "deyewa.app" }) => (
  <div className="desktop">
    <div className="desktop-chrome">
      <span className="dot" style={{background: "#E06841"}}></span>
      <span className="dot" style={{background: "#E9B949"}}></span>
      <span className="dot" style={{background: "#5D7F57"}}></span>
      <span className="desktop-url">{url}</span>
    </div>
    <div className="desktop-body">
      {children}
    </div>
  </div>
);

// ——— Variation card wrapper ———
const Variation = ({ num, title, subtitle, children }) => (
  <div className="variation-card">
    <div className="variation-header">
      <span className="variation-num">{num}</span>
      <div className="variation-title-block">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
    <div className="device-pair">
      {children}
    </div>
  </div>
);

// ——— Note / annotation helpers ———
const Note = ({ children, style }) => (
  <div className="note" style={style}>{children}</div>
);

// ——— Deyewa wordmark (inline, sketchy feel) ———
const Wordmark = ({ size = 20, color = "var(--chesapeake-700)" }) => (
  <span style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: size, color, letterSpacing: "-0.02em"}}>
    Deyewa
  </span>
);

window.Icon = Icon;
window.Battery = Battery;
window.Phone = Phone;
window.Desktop = Desktop;
window.Variation = Variation;
window.Note = Note;
window.Wordmark = Wordmark;
