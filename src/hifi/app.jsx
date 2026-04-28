// Deyewa hi-fi app — full clickable prototype shell
// Wraps screens with AnimatedRoute, ToastHost, and the Tweaks panel.

const HIFI_INITIAL = { route: "results", params: {} };

const ROUTE_LABELS = {
  onboarding: "Onboarding",
  auth: "Auth",
  results: "04 Results",
  detail: "05 Detail",
  dayof: "06 Day-of",
  saved: "07 Saved",
  feedback: "08 Post-outing",
  account: "09 Account",
  family_edit: "10 Family edit",
  plan_week: "11 Plan-the-week",
  search: "12 Search",
  notifications: "13 Notifications",
  share: "14 Share",
  settings: "15 Settings",
};

// Route swap with optional skeleton-on-jump (results only — most expensive screen)
const HifiPhoneApp = ({ jumpAware = false }) => {
  const nav = useNav();
  const route = nav.current.route;
  const params = nav.current.params || {};
  const runtime = useTweaksRuntime();

  // skeletons fire briefly when we just landed on results from a jump or after onboarding/auth
  const [loadingResults, setLoadingResults] = React.useState(false);
  const prevRouteRef = React.useRef(route);

  React.useEffect(() => {
    const prev = prevRouteRef.current;
    prevRouteRef.current = route;
    if (route === "results" && runtime.showSkeleton && (prev === "onboarding" || prev === "auth" || prev !== route)) {
      // Only show skeleton on hard transitions, not the very first mount of results from a fresh landing
      if (prev !== route) {
        setLoadingResults(true);
        const t = setTimeout(() => setLoadingResults(false), 700);
        return () => clearTimeout(t);
      }
    }
  }, [route, runtime.showSkeleton]);

  // Listen for jumps from the rail
  React.useEffect(() => {
    if (!jumpAware) return;
    const handler = (e) => {
      if (runtime.showSkeleton && e.detail.route === "results") {
        setLoadingResults(true);
        setTimeout(() => setLoadingResults(false), 700);
      }
      nav.reset(e.detail.route, e.detail.params || {});
    };
    window.addEventListener("hifi-jump", handler);
    return () => window.removeEventListener("hifi-jump", handler);
  }, [jumpAware, runtime.showSkeleton]);

  if (loadingResults && route === "results") {
    return <AnimatedRoute routeKey="results-skel" anim={runtime.routeAnim}><ResultsSkeleton/></AnimatedRoute>;
  }

  const key = route + JSON.stringify(params);
  return (
    <AnimatedRoute routeKey={key} anim={runtime.routeAnim}>
      {route === "onboarding" && <ScreenOnboarding/>}
      {route === "auth" && <ScreenAuth/>}
      {route === "results" && <ScreenResults/>}
      {route === "detail" && <ScreenDetail/>}
      {route === "dayof" && <ScreenDayOf/>}
      {route === "saved" && <ScreenSaved/>}
      {route === "feedback" && <ScreenFeedback/>}
      {route === "account" && <ScreenAccount/>}
      {route === "family_edit" && <ScreenFamilyEdit/>}
      {route === "plan_week" && <ScreenPlanWeek/>}
      {route === "search" && <ScreenSearch/>}
      {route === "notifications" && <ScreenNotifications/>}
      {route === "share" && <ScreenShare/>}
      {route === "settings" && <ScreenSettings/>}
    </AnimatedRoute>
  );
};

// ---- The phone with its own router + Toasts ----
const PhoneWithRoute = ({ initial, label }) => (
  <NavProvider initial={initial} deviceKey={initial.route + JSON.stringify(initial.params || {})}>
    <HPhone screenLabel={label}>
      <HStatusBar time="9:41"/>
      <ToastHost>
        <HifiPhoneApp/>
      </ToastHost>
    </HPhone>
  </NavProvider>
);

// Wrap PhoneWithRoute so it listens for jump events
const PhoneWithRouteJump = ({ initial, label }) => (
  <NavProvider initial={initial} deviceKey="main">
    <HPhone screenLabel={label}>
      <HStatusBar time="9:41"/>
      <ToastHost>
        <HifiPhoneApp jumpAware={true}/>
      </ToastHost>
    </HPhone>
  </NavProvider>
);

// ============================================================
// PROTOTYPE TAB — single phone, full graph, plus Tweaks panel
// ============================================================
const HifiPrototype = () => {
  const rootRef = React.useRef(null);
  const [t, setTweak] = useTweaks(HIFI_TWEAK_DEFAULTS);

  // Apply tweaks once on mount + whenever they change
  React.useEffect(() => {
    applyTweaks(t);
    if (rootRef.current) rootRef.current.setAttribute("data-header", t.header || "chesapeake");
    document.querySelectorAll(".h-phone").forEach(p => p.setAttribute("data-notch", t.notch || "default"));
    // Apply font scale to .h-phone-screen so ONLY phone content scales, not the page chrome
    document.querySelectorAll(".h-phone-screen").forEach(p => {
      p.style.fontSize = `calc(15px * ${t.font === "small" ? 0.94 : t.font === "large" ? 1.1 : 1})`;
    });
  }, [t]);

  // Global ripple
  useGlobalRipple();

  const runtime = { routeAnim: t.routeAnim, showSkeleton: !!t.showSkeleton };

  return (
    <TweaksRuntimeCtx.Provider value={runtime}>
      <div ref={rootRef} className="hifi hifi-stage" data-screen-label="Hi-fi · Prototype" data-header={t.header}>
        <HSectionIntro
          eyebrow="DIRECTION B · HI-FI"
          h2="Saturdays, worth the drive."
          p="The full clickable graph. Every link works — from the cold-start quiz to the post-outing memory. Tap around, navigate between screens, hit the back arrows. The Explore tab on the bottom returns to the deck of Saturdays."
        />
        <div style={{display: "flex", gap: 32, alignItems: "flex-start"}}>
          <PhoneWithRouteJump initial={{route: "results", params: {}}} label="Hi-fi · Prototype"/>
          <div className="h-col g-4" style={{maxWidth: 320, paddingTop: 24}}>
            <div>
              <div className="t-eyebrow" style={{marginBottom: 6}}>WHAT'S IN HERE</div>
              <ul style={{margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.7, color: "var(--fg-2)"}}>
                <li>20-second onboarding quiz (welcome → region → drive → family → energy → time → building)</li>
                <li>The deck of 5 Saturdays with swap sheets and sticky save</li>
                <li>Outing detail with 10-of-10 Parent Intel</li>
                <li>Day-of leave-by countdown + weather-aware pack list</li>
                <li>Saved + Plans (full + empty states)</li>
                <li>Post-outing one-tap memory</li>
                <li>Account, Family edit, Plan-the-week, Search, Notifications, Share, Settings, Sign-in</li>
              </ul>
            </div>
            <div>
              <div className="t-eyebrow" style={{marginBottom: 6}}>JUMP TO A SCREEN</div>
              <JumpRail/>
            </div>
            <div className="surface-sunk pad-3 rad-md" style={{fontSize: 12.5, color: "var(--fg-2)", lineHeight: 1.6}}>
              <span className="semibold text-chesa-deep">Tip — </span>
              Tap the <span className="semibold">Tweaks</span> toggle in the toolbar to recolor the brand, swap header treatments, change density &amp; corners, dial motion, switch the device notch, and toggle skeleton loaders on jump.
            </div>
          </div>
        </div>

        {/* Tweaks panel */}
        <TweaksPanel title="Tweaks · Deyewa">
          <TweakSection label="Brand"/>
          <TweakSelect label="Accent" value={t.accent}
            options={[
              {value:"crab",      label:"Crab orange"},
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
          <TweakRadio label="Corners" value={t.radius}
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
          <TweakToggle label="Skeleton on jump" value={!!t.showSkeleton}
            onChange={v => setTweak("showSkeleton", v)}/>

          <TweakSection label="Device"/>
          <TweakRadio label="Notch" value={t.notch}
            options={[
              {value:"default", label:"Pill"},
              {value:"bar",     label:"Bar"},
              {value:"dot",     label:"Dot"},
              {value:"hidden",  label:"Off"},
            ]}
            onChange={v => setTweak("notch", v)}/>
        </TweaksPanel>
      </div>
    </TweaksRuntimeCtx.Provider>
  );
};

const JumpRail = () => {
  const items = [
    ["onboarding", "Onboarding · welcome", {step: "welcome"}],
    ["auth", "Sign in / sign up", {mode: "signup"}],
    ["results", "Saturdays results", {}],
    ["detail", "Outing detail", {placeId: "kinder-farm"}],
    ["dayof", "Day-of countdown", {placeId: "kinder-farm"}],
    ["saved", "Saved + plans", {}],
    ["feedback", "Worth-the-drive", {placeId: "kinder-farm"}],
    ["plan_week", "Plan-the-week", {}],
    ["search", "Browse all", {}],
    ["notifications", "Notifications", {}],
    ["account", "Account", {}],
    ["settings", "Settings", {}],
    ["family_edit", "Edit kid", {mode: "edit", name: "Mae"}],
    ["share", "Share plan", {plan: "saturday"}],
  ];
  return (
    <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6}}>
      {items.map(([r, l, p]) => (
        <button key={r + l} className="t-mono-sm h-tap" onClick={() => {
          window.dispatchEvent(new CustomEvent("hifi-jump", {detail: {route: r, params: p}}));
        }} style={{
          textAlign: "left", border: 0, background: "var(--sand-50)",
          padding: "8px 10px", borderRadius: 6, cursor: "pointer",
          color: "var(--chesapeake-700)", fontSize: 11
        }}>{l}</button>
      ))}
    </div>
  );
};

// ============================================================
// SCREEN GALLERY — preview every screen at a glance
// ============================================================
const HifiGallery = () => {
  const screens = [
    {route: "onboarding", params: {step: "welcome"}, num: "00a", title: "Onboarding · welcome", sub: "the cold-start moment"},
    {route: "onboarding", params: {step: "region"}, num: "00b", title: "Onboarding · region", sub: "1 of 6"},
    {route: "onboarding", params: {step: "drive"}, num: "00c", title: "Onboarding · drive radius", sub: "2 of 6"},
    {route: "onboarding", params: {step: "energy"}, num: "00d", title: "Onboarding · energy", sub: "4 of 6"},
    {route: "auth", params: {mode: "signup"}, num: "00e", title: "Sign up", sub: "email + Google + Apple"},
    {route: "results", params: {}, num: "04", title: "Results", sub: "deck of 5 Saturdays"},
    {route: "detail", params: {placeId: "kinder-farm"}, num: "05", title: "Outing detail", sub: "Parent Intel · 10 of 10"},
    {route: "dayof", params: {placeId: "kinder-farm"}, num: "06", title: "Day-of", sub: "leave-by countdown"},
    {route: "saved", params: {}, num: "07", title: "Saved + plans", sub: "playbooks unlocked"},
    {route: "feedback", params: {placeId: "kinder-farm"}, num: "08", title: "Post-outing", sub: "worth the drive?"},
    {route: "account", params: {}, num: "09", title: "Account", sub: "you + family"},
    {route: "family_edit", params: {mode: "edit", name: "Mae"}, num: "10", title: "Family · edit kid", sub: "age, tags, notes"},
    {route: "plan_week", params: {}, num: "11", title: "Plan-the-week", sub: "Sat + Sun timeline"},
    {route: "search", params: {}, num: "12", title: "Browse all", sub: "312 outings · editorial"},
    {route: "notifications", params: {}, num: "13", title: "Notifications", sub: "weather + saves"},
    {route: "share", params: {plan: "saturday"}, num: "14", title: "Share plan", sub: "messages, email, link"},
    {route: "settings", params: {}, num: "15", title: "Settings", sub: "drive radius, region, alerts"},
  ];
  return (
    <TweaksRuntimeCtx.Provider value={{routeAnim: "up", showSkeleton: false}}>
      <div className="hifi hifi-stage" data-screen-label="Hi-fi · Gallery">
        <HSectionIntro
          eyebrow="DIRECTION B · HI-FI · GALLERY"
          h2="Every screen, side by side."
          p="The complete map. Each phone is independently navigable — try them. Top-pick highlighted in coral, primary deep-blue, real type, real spacing."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, 360px)",
          gap: "56px 32px",
          alignItems: "start",
          padding: "12px 0"
        }}>
          {screens.map(s => (
            <HCard key={s.num + s.route} num={s.num} title={s.title} sub={s.sub}>
              <PhoneWithRoute initial={{route: s.route, params: s.params}} label={s.title}/>
            </HCard>
          ))}
        </div>
      </div>
    </TweaksRuntimeCtx.Provider>
  );
};

Object.assign(window, { HifiPrototype, HifiGallery, PhoneWithRouteJump, ROUTE_LABELS });
