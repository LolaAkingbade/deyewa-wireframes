// Deyewa hi-fi — micro-interactions + Tweaks
// Wraps the routed app in animated transitions, ripples, heart pop, toasts.
// Exposes window.HToast, window.HHeart, window.AnimatedRoute, window.HSkel.
// Tweaks panel controls accent / density / radius / header style / motion / notch / fonts.

const { useEffect: useEffectM, useRef: useRefM, useState: useStateM, useCallback: useCallbackM } = React;

// =====================================================================
// Toast — global imperative API. Renders into the active phone screen.
// =====================================================================
const ToastContext = React.createContext(null);
const useToast = () => React.useContext(ToastContext);

const ToastHost = ({ children }) => {
  const [toasts, setToasts] = useStateM([]);
  const idRef = useRefM(0);
  const push = useCallbackM((label, opts = {}) => {
    const id = ++idRef.current;
    setToasts(t => [...t, { id, label, accent: !!opts.accent, icon: opts.icon || "check" }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2200);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      {toasts.map(t => (
        <div key={t.id} className={`h-toast-bottom ${t.accent ? "is-accent" : ""}`}>
          <HIcon type={t.icon} size={14} stroke={2.2}/> {t.label}
        </div>
      ))}
    </ToastContext.Provider>
  );
};

// =====================================================================
// AnimatedRoute — fades/slides each route change inside a phone.
// =====================================================================
const AnimatedRoute = ({ routeKey, anim = "up", children }) => (
  <div key={routeKey} className="h-route" data-anim={anim}>{children}</div>
);

// =====================================================================
// HHeart — animated heart toggle with burst
// =====================================================================
const HHeart = ({ on, onChange, size = 20, dark = false }) => {
  const [popping, setPopping] = useStateM(false);
  const handle = (e) => {
    e?.stopPropagation?.();
    if (!on) { setPopping(true); setTimeout(() => setPopping(false), 600); }
    onChange && onChange(!on);
  };
  return (
    <span className={`h-heart-wrap ${popping ? "is-popping" : ""}`} onClick={handle}
      style={{cursor:"pointer", color: on ? "var(--tweak-accent)" : (dark ? "rgba(255,255,255,0.85)" : "var(--chesapeake-800)")}}>
      <span className="h-heart-burst"/>
      <HIcon type={on ? "heart-fill" : "heart"} size={size}/>
    </span>
  );
};

// =====================================================================
// HSkel — skeleton block
// =====================================================================
const HSkel = ({ w = "100%", h = 12, r = 6, dark = false, style = {} }) => (
  <span className={`h-skel ${dark ? "dark" : ""}`} style={{width: w, height: h, borderRadius: r, ...style}}/>
);

const ResultsSkeleton = () => (
  <div className="h-col" style={{flex: 1, minHeight: 0}}>
    <div style={{background: "var(--chesapeake-600)", padding: "20px 24px 22px", flexShrink: 0}}>
      <HSkel w={180} h={10} r={4} dark style={{marginBottom: 12}}/>
      <HSkel w={220} h={26} r={6} dark style={{marginBottom: 8}}/>
      <HSkel w={160} h={26} r={6} dark style={{marginBottom: 14}}/>
      <span style={{display:"flex", gap: 8}}>
        <HSkel w={70} h={28} r={999} dark/>
        <HSkel w={90} h={28} r={999} dark/>
        <HSkel w={100} h={28} r={999} dark/>
      </span>
    </div>
    <div className="pad-x-4 pad-y-4 h-col g-3" style={{flex:1}}>
      {[0,1,2,3,4].map(i => (
        <div key={i} style={{
          background: "#fff", border: "1px solid var(--sand-200)",
          borderRadius: 14, padding: 12, display:"flex", gap: 12
        }}>
          <HSkel w={84} h={84} r={10}/>
          <span className="h-col h-grow g-2" style={{display:"flex", flexDirection:"column"}}>
            <HSkel w="60%" h={16} r={4}/>
            <HSkel w="80%" h={11} r={3}/>
            <HSkel w="40%" h={11} r={3}/>
            <HSkel w="70%" h={12} r={3}/>
          </span>
        </div>
      ))}
    </div>
    <div style={{height: 76, borderTop: "1px solid var(--sand-200)"}}/>
  </div>
);

// =====================================================================
// Ripple effect — global delegated handler
// =====================================================================
const useGlobalRipple = () => {
  useEffectM(() => {
    const handler = (e) => {
      const btn = e.target.closest(".hifi .btn");
      if (!btn || btn.classList.contains("is-rippling")) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--rx", ((e.clientX - r.left) / r.width * 100) + "%");
      btn.style.setProperty("--ry", ((e.clientY - r.top) / r.height * 100) + "%");
      btn.classList.add("is-rippling");
      setTimeout(() => btn.classList.remove("is-rippling"), 380);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, []);
};

// =====================================================================
// Tweaks defaults — read from EDITMODE block in Wireframes.html
// =====================================================================
const TWEAK_KEYS = [
  "accent","density","radius","header","motion","notch","font","showSkeleton","routeAnim"
];

// Color presets — accent
const ACCENT_PRESETS = {
  crab:       { 50:"#FDF1EC", 100:"#FADCCF", 200:"#F5B89F", 500:"#E06841", 600:"#C44E2A", 700:"#9C3D21" },
  sage:       { 50:"#F1F5F0", 100:"#DCE7D9", 200:"#BFD4B9", 500:"#5D7F57", 600:"#476641", 700:"#3E5739" },
  goldenrod:  { 50:"#FBF1DF", 100:"#F5E0B0", 200:"#EAC472", 500:"#C99432", 600:"#9F7322", 700:"#73531A" },
  plum:       { 50:"#F4ECF1", 100:"#E2C9D8", 200:"#C997B0", 500:"#8B3D67", 600:"#6F2E51", 700:"#52213C" },
  oxblood:    { 50:"#F6E9E6", 100:"#E5BBB1", 200:"#D08877", 500:"#9A2F1A", 600:"#7A2413", 700:"#561A0E" },
};

// Apply tweaks to the document via CSS custom properties
const applyTweaks = (t, rootEl) => {
  const root = rootEl || document.documentElement;
  const acc = ACCENT_PRESETS[t.accent] || ACCENT_PRESETS.crab;
  root.style.setProperty("--tweak-accent",     acc[500]);
  root.style.setProperty("--tweak-accent-hover", acc[600]);
  root.style.setProperty("--tweak-accent-50",  acc[50]);
  root.style.setProperty("--tweak-accent-100", acc[100]);
  root.style.setProperty("--tweak-accent-200", acc[200]);
  root.style.setProperty("--tweak-accent-600", acc[600]);
  root.style.setProperty("--tweak-accent-700", acc[700]);

  // Density: compact .82 / regular 1 / comfy 1.2
  const dens = t.density === "compact" ? 0.82 : t.density === "comfy" ? 1.2 : 1;
  root.style.setProperty("--tweak-density", dens);

  // Card radius
  const rad = t.radius === "sharp" ? 4 : t.radius === "soft" ? 22 : 14;
  root.style.setProperty("--tweak-radius-card", rad + "px");

  // Motion
  const mot = t.motion === "off" ? 0 : t.motion === "lush" ? 1.4 : 1;
  root.style.setProperty("--motion-scale", mot);

  // Font scale (1 / 1.06 / 1.14)
  const fs = t.font === "small" ? 0.94 : t.font === "large" ? 1.1 : 1;
  root.style.setProperty("--tweak-font-scale", fs);
};

// =====================================================================
// TweaksController — binds tweak state to the hifi root
// =====================================================================
const HifiTweaksController = ({ defaults, hifiRootRef }) => {
  const [t, setTweak] = useTweaks(defaults);

  useEffectM(() => {
    applyTweaks(t);
    // mirror into header-style + notch attributes on the .hifi root
    const root = hifiRootRef?.current;
    if (root) {
      root.setAttribute("data-header", t.header || "chesapeake");
    }
    // Apply notch to ALL phones
    document.querySelectorAll(".h-phone").forEach(p => {
      p.setAttribute("data-notch", t.notch || "default");
    });
  }, [t]);

  return (
    <TweaksPanel title="Tweaks · Deyewa">
      <TweakSection label="Brand"/>
      <TweakSelect label="Accent" value={t.accent}
        options={[
          {value:"crab",      label:"Crab orange (default)"},
          {value:"sage",      label:"Sage green"},
          {value:"goldenrod", label:"Goldenrod"},
          {value:"plum",      label:"Plum"},
          {value:"oxblood",   label:"Oxblood"},
        ]}
        onChange={v => setTweak("accent", v)}/>

      <TweakRadio label="Hero header" value={t.header}
        options={[
          {value:"chesapeake", label:"Deep"},
          {value:"accent",     label:"Accent"},
          {value:"paper",      label:"Paper"},
        ]}
        onChange={v => setTweak("header", v)}/>

      <TweakSection label="Layout"/>
      <TweakRadio label="Density" value={t.density}
        options={["compact","regular","comfy"]}
        onChange={v => setTweak("density", v)}/>
      <TweakRadio label="Card corners" value={t.radius}
        options={[
          {value:"sharp",   label:"Sharp"},
          {value:"regular", label:"Regular"},
          {value:"soft",    label:"Soft"},
        ]}
        onChange={v => setTweak("radius", v)}/>
      <TweakRadio label="Type scale" value={t.font}
        options={[
          {value:"small",   label:"S"},
          {value:"regular", label:"M"},
          {value:"large",   label:"L"},
        ]}
        onChange={v => setTweak("font", v)}/>

      <TweakSection label="Motion"/>
      <TweakRadio label="Animation" value={t.motion}
        options={[
          {value:"off",     label:"Off"},
          {value:"regular", label:"Default"},
          {value:"lush",    label:"Lush"},
        ]}
        onChange={v => setTweak("motion", v)}/>
      <TweakSelect label="Route swap" value={t.routeAnim}
        options={[
          {value:"up",    label:"Slide up + fade"},
          {value:"slide", label:"Slide left"},
          {value:"fade",  label:"Crossfade"},
          {value:"scale", label:"Subtle zoom"},
        ]}
        onChange={v => setTweak("routeAnim", v)}/>
      <TweakToggle label="Show loader on jump" value={!!t.showSkeleton}
        onChange={v => setTweak("showSkeleton", v)}/>

      <TweakSection label="Device"/>
      <TweakRadio label="Notch" value={t.notch}
        options={[
          {value:"default", label:"Pill"},
          {value:"bar",     label:"Bar"},
          {value:"dot",     label:"Dot"},
          {value:"hidden",  label:"Hide"},
        ]}
        onChange={v => setTweak("notch", v)}/>
    </TweaksPanel>
  );
};

// Read current routeAnim & showSkeleton from CSS / DOM lookup helpers.
// We expose a context so screens know route animation type.
const TweaksRuntimeCtx = React.createContext({ routeAnim: "up", showSkeleton: false });
const useTweaksRuntime = () => React.useContext(TweaksRuntimeCtx);

Object.assign(window, {
  ToastHost, useToast, AnimatedRoute, HHeart, HSkel, ResultsSkeleton,
  useGlobalRipple, HifiTweaksController, applyTweaks, ACCENT_PRESETS,
  TweaksRuntimeCtx, useTweaksRuntime,
});
