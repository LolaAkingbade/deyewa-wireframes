// Deyewa hi-fi — Secondary screens: auth, account, family_edit, plan_week, search, notifications, share, settings

// ============================================================
// AUTH — sign up / sign in
// ============================================================
const ScreenAuth = () => {
  const nav = useNav();
  const params = nav.current.params || {};
  const [mode, setMode] = useState(params.mode || "signup");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <div className="pad-x-5 pad-y-3 h-row h-center g-2 h-shrink-0">
        <button className="btn btn-ghost btn-icon" onClick={() => nav.back()}><HIcon type="back" size={20}/></button>
        <div className="h-grow"/>
      </div>

      <div className="h-grow h-phone-body pad-x-5">
        <div className="h-col g-3" style={{paddingTop: 16, paddingBottom: 24}}>
          <DeyewaMark size={48}/>
          <div className="t-eyebrow" style={{marginTop: 16}}>{mode === "signup" ? "GET STARTED" : "WELCOME BACK"}</div>
          <div className="t-h1" style={{maxWidth: 280}}>
            {mode === "signup" ? "Build your family's playbook." : "Pick up where you left off."}
          </div>
          <div className="t-body text-fg-2">
            {mode === "signup" ? "We save your prefs, plans, and saved outings across devices." : "Your saved outings, plans, and family details."}
          </div>

          <div className="h-col g-2" style={{marginTop: 16}}>
            <button className="btn btn-outline btn-lg btn-block" style={{justifyContent: "center", gap: 10}}>
              <HIcon type="google" size={18} stroke={0}/> Continue with Google
            </button>
            <button className="btn btn-outline btn-lg btn-block" style={{justifyContent: "center", gap: 10, background: "#1a1a1a", color: "#fff", borderColor: "#1a1a1a"}}>
              <HIcon type="apple" size={18} stroke={0}/> Continue with Apple
            </button>
          </div>

          <div className="h-row h-center g-3" style={{margin: "16px 0"}}>
            <div className="divider h-grow"/>
            <span className="t-mono-sm">OR EMAIL</span>
            <div className="divider h-grow"/>
          </div>

          <div className="h-col g-3">
            <div>
              <label className="h-label">EMAIL</label>
              <input className="h-field" type="email" placeholder="parent@household.com" value={email} onChange={e => setEmail(e.target.value)}/>
            </div>
            <div>
              <label className="h-label">PASSWORD</label>
              <input className="h-field" type="password" placeholder="•••••••••" value={pw} onChange={e => setPw(e.target.value)}/>
            </div>
            {mode === "signin" && <div className="t-body-sm h-text-r"><span className="h-link">Forgot password?</span></div>}
          </div>

          <button className="btn btn-primary btn-lg btn-block" onClick={() => nav.reset(mode === "signup" ? "onboarding" : "results")} style={{marginTop: 16}}>
            {mode === "signup" ? "Create account" : "Sign in"} <HIcon type="arrow" size={16}/>
          </button>

          <div className="t-body-sm h-text-c text-fg-2" style={{marginTop: 12}}>
            {mode === "signup" ? "Already have one? " : "New here? "}
            <span className="h-link" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
              {mode === "signup" ? "Sign in" : "Create an account"}
            </span>
          </div>

          {mode === "signup" && <div className="t-mono-sm h-text-c" style={{color: "var(--fg-3)", marginTop: 16, lineHeight: 1.6}}>By continuing you agree to the<br/>terms · privacy policy.</div>}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ACCOUNT — settings home
// ============================================================
const ScreenAccount = () => {
  const nav = useNav();
  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="You" onBack={null} subtle eyebrow="ACCOUNT"/>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-4" style={{paddingBottom: 16}}>
        {/* Profile */}
        <div className="surface pad-4 h-row h-center g-3 rad-lg">
          <div className="h-avatar" style={{width: 56, height: 56, fontSize: 22}}>MK</div>
          <div className="h-col h-grow">
            <div style={{fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "var(--chesapeake-800)"}}>Maya Kim</div>
            <div className="t-mono-sm">parent@household.com · DMV</div>
          </div>
          <button className="btn btn-ghost btn-icon"><HIcon type="edit" size={16}/></button>
        </div>

        {/* Family members */}
        <div className="h-col g-2">
          <div className="h-row h-between h-center">
            <div className="t-eyebrow">FAMILY</div>
            <button className="t-mono-sm h-tap text-crab" onClick={() => nav.navigate("family_edit", {mode: "add"})}>+ add</button>
          </div>
          <div className="h-col g-2">
            {[
              ["Mae", 4, "stroller-okay · loves animals"],
              ["Theo", 8, "loves trains · big walker"],
            ].map(([n, age, notes]) => (
              <div key={n} className="surface pad-3 h-row h-center g-3 h-card-tap" onClick={() => nav.navigate("family_edit", {mode: "edit", name: n})}>
                <div className="h-img" style={{width: 40, height: 40, borderRadius: 999, flexShrink: 0}}/>
                <div className="h-col h-grow">
                  <div className="semibold" style={{color: "var(--chesapeake-800)"}}>{n}</div>
                  <div className="t-mono-sm">age {age} · {notes}</div>
                </div>
                <HIcon type="arrow" size={16}/>
              </div>
            ))}
          </div>
        </div>

        {/* Settings menu */}
        <div className="h-col g-2">
          <div className="t-eyebrow">PREFERENCES</div>
          <div className="surface" style={{padding: 0, overflow: "hidden", borderRadius: 12}}>
            {[
              ["settings", "Drive radius, region, alerts", "settings"],
              ["bell", "Notifications", "notifications"],
              ["share", "Connected accounts", null],
              ["heart", "Saved outings", "saved"],
              ["cal", "Plans", "plan_week"],
            ].map(([icon, label, route], i, arr) => (
              <button key={label} onClick={() => route && nav.navigate(route)} style={{
                width: "100%", textAlign: "left", padding: "14px 16px",
                background: "transparent", border: 0, borderBottom: i < arr.length - 1 ? "1px solid var(--sand-200)" : 0,
                display: "flex", alignItems: "center", gap: 12, cursor: "pointer", fontFamily: "var(--font-ui)"
              }}>
                <HIcon type={icon} size={18}/>
                <span className="h-grow">{label}</span>
                <HIcon type="arrow" size={14}/>
              </button>
            ))}
          </div>
        </div>

        <div className="h-col g-2">
          <button className="t-body h-text-c h-tap" style={{padding: 12, color: "var(--fg-2)", border: 0, background: "none", cursor: "pointer"}} onClick={() => nav.reset("auth")}>Sign out</button>
        </div>
      </div>

      <HTabBar active="you" onTab={(t) => nav.reset(t.route)}/>
    </div>
  );
};

// ============================================================
// FAMILY EDIT — add / edit a kid
// ============================================================
const ScreenFamilyEdit = () => {
  const nav = useNav();
  const params = nav.current.params || {};
  const isAdd = params.mode === "add";
  const returnTo = params.returnTo;
  const initial = isAdd ? "" : (params.name || "Mae");
  const [name, setName] = useState(initial);
  const [age, setAge] = useState(isAdd ? 4 : (initial === "Theo" ? 8 : 4));
  const [notes, setNotes] = useState(isAdd ? "" : (initial === "Theo" ? "loves trains" : "stroller-okay"));
  const [tags, setTags] = useState({stroller: !isAdd, picky: false, sun: !isAdd, loud: false, animals: !isAdd});

  const tagOpts = [
    ["stroller", "Stroller-okay"],
    ["sun", "Sun-sensitive"],
    ["picky", "Picky eater"],
    ["loud", "Big-energy place hater"],
    ["animals", "Loves animals"],
    ["water", "Loves water"],
  ];

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title={isAdd ? "Add a kid" : `Edit ${initial}`} onBack={() => nav.back()} eyebrow={isAdd ? "NEW MEMBER" : "FAMILY"} subtle/>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-4">
        <div className="h-row h-center g-3">
          <div className="h-img" style={{width: 64, height: 64, borderRadius: 999, flexShrink: 0}}/>
          <button className="btn btn-outline btn-sm">Choose photo</button>
        </div>

        <div className="h-col g-3">
          <div>
            <label className="h-label">NAME</label>
            <input className="h-field" value={name} onChange={e => setName(e.target.value)} placeholder="First name"/>
          </div>
          <div>
            <label className="h-label">AGE</label>
            <div className="h-row g-2 h-center">
              <button className="btn btn-outline btn-icon" onClick={() => setAge(a => Math.max(0, a - 1))}><HIcon type="x" size={16}/></button>
              <div className="surface pad-3 h-grow h-text-c" style={{fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600}}>{age}</div>
              <button className="btn btn-outline btn-icon" onClick={() => setAge(a => Math.min(18, a + 1))}><HIcon type="plus" size={16}/></button>
            </div>
          </div>
          <div>
            <label className="h-label">QUICK TAGS</label>
            <div className="h-row g-2 h-wrap">
              {tagOpts.map(([k, l]) => (
                <div key={k} className={`chp chp-lg ${tags[k] ? "on" : ""}`} onClick={() => setTags(s => ({...s, [k]: !s[k]}))}>{l}</div>
              ))}
            </div>
          </div>
          <div>
            <label className="h-label">NOTES (private)</label>
            <textarea className="h-field" value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Anything we should know — meltdown triggers, current obsessions, etc." style={{resize: "none"}}/>
          </div>
        </div>
      </div>

      <div className="h-bottom-bar h-row g-2">
        {!isAdd && <button className="btn btn-outline btn-lg" style={{color: "var(--danger)"}}>Remove</button>}
        <button className="btn btn-primary btn-lg h-grow" onClick={() => returnTo ? nav.reset(returnTo, {step: "energy"}) : nav.back()}>
          {isAdd ? "Add to family" : "Save changes"}
        </button>
      </div>
    </div>
  );
};

// ============================================================
// PLAN-THE-WEEK — multi-day Sat/Sun planner
// ============================================================
const ScreenPlanWeek = () => {
  const nav = useNav();
  const [day, setDay] = useState("sat");

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="This weekend" onBack={() => nav.back()} eyebrow="PLAN A WEEKEND"
        right={<button className="btn btn-ghost btn-icon" onClick={() => nav.navigate("share", {plan: "weekend"})}><HIcon type="share" size={18}/></button>}/>

      <div className="h-shrink-0 pad-x-5 pad-y-3" style={{borderBottom: "1px solid var(--sand-200)"}}>
        <div className="h-tabpill">
          <button className={day === "sat" ? "on" : ""} onClick={() => setDay("sat")}>Saturday · Apr 18</button>
          <button className={day === "sun" ? "on" : ""} onClick={() => setDay("sun")}>Sunday · Apr 19</button>
        </div>
      </div>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-3">
        {/* Day header */}
        <div className="h-row h-between h-center">
          <div>
            <div className="t-eyebrow">FORECAST</div>
            <div className="h-row g-2 h-center" style={{marginTop: 4}}>
              <HIcon type={day === "sat" ? "sun" : "cloud"} size={20}/>
              <span style={{fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--chesapeake-800)"}}>
                {day === "sat" ? "68°" : "59°"}
              </span>
              <span className="t-mono-sm">{day === "sat" ? "sunny · low UV" : "cloudy · 30% rain pm"}</span>
            </div>
          </div>
          <Batt level={day === "sat" ? "med" : "low"}/>
        </div>

        {/* Timeline blocks */}
        <div className="h-col g-2" style={{marginTop: 4}}>
          {(day === "sat" ? [
            ["MORNING · 8–12", "Kinder Farm Park", "kinder-farm", "60 min · stroll · low energy", true],
            ["LUNCH · 12–1", "Picnic at the visitor center", null, "pack snacks", false],
            ["AFTERNOON · 1–4", "Open · suggest", null, null, false],
          ] : [
            ["MORNING · 8–12", "Lazy start at home", null, "rain risk · low ambition", false],
            ["AFTERNOON · 12–4", "B&O Railroad Museum", "bo-railroad", "indoor · 2 hrs", true],
            ["EVENING · 4–6", "Open · suggest", null, null, false],
          ]).map(([slot, title, placeId, meta, filled], i) => (
            <div key={i} style={{
              background: filled ? "#fff" : "transparent",
              border: filled ? "1px solid var(--sand-200)" : "1px dashed var(--sand-300)",
              borderRadius: 12, padding: 12,
              cursor: placeId ? "pointer" : "default"
            }} onClick={() => placeId && nav.navigate("detail", {placeId})}>
              <div className="t-eyebrow" style={{marginBottom: 6}}>{slot}</div>
              <div className="h-row h-center g-3">
                {placeId && <HImg label={PLACES[placeId].img.split("·")[1]?.trim()} height={48} width={48} style={{borderRadius: 8, flexShrink: 0}}/>}
                <div className="h-col h-grow">
                  <div className={filled ? "" : "text-fg-3"} style={{fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: filled ? "var(--chesapeake-800)" : "var(--fg-3)"}}>{title}</div>
                  {meta && <div className="t-mono-sm" style={{marginTop: 2}}>{meta}</div>}
                </div>
                {!filled && <button className="btn btn-ghost btn-icon" onClick={(e) => {e.stopPropagation(); nav.navigate("search", {slot});}}><HIcon type="plus" size={16}/></button>}
                {filled && <button className="btn btn-ghost btn-icon" onClick={(e) => e.stopPropagation()}><HIcon type="more" size={16}/></button>}
              </div>
            </div>
          ))}
        </div>

        <div className="surface pad-3 h-row h-center g-3" style={{
          background: "var(--info-bg)", borderColor: "var(--sky-300)", marginTop: 4
        }}>
          <HIcon type="sparkle" size={18}/>
          <div className="t-body-sm h-grow">Auto-balance? We'll fill open slots so the whole weekend doesn't peak at once.</div>
          <button className="btn btn-primary btn-sm">try it</button>
        </div>
      </div>

      <div className="h-bottom-bar">
        <button className="btn btn-accent btn-lg btn-block" onClick={() => nav.navigate("dayof", {placeId: "kinder-farm"})}>
          Lock the weekend <HIcon type="check" size={16}/>
        </button>
      </div>
    </div>
  );
};

// ============================================================
// SEARCH — browse all outings
// ============================================================
const ScreenSearch = () => {
  const nav = useNav();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const cats = [["all","All"],["outdoor","Outdoor"],["museums","Museums"],["water","Water"],["farms","Farms"],["history","History"],["food","Food"]];
  const items = PLACE_ORDER;

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="Browse" onBack={() => nav.back()} eyebrow="312 PLACES IN MARYLAND" subtle/>

      <div className="pad-x-5 pad-y-3 h-shrink-0">
        <div className="h-row h-center" style={{
          background: "#fff", border: "1px solid var(--sand-300)", borderRadius: 10, padding: "10px 14px", gap: 10
        }}>
          <HIcon type="search" size={18}/>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search outings, towns, vibes…" style={{
            border: 0, outline: 0, fontFamily: "var(--font-ui)", fontSize: 15, flex: 1, background: "transparent"
          }}/>
          {q && <button className="btn btn-ghost btn-icon" style={{padding: 4, width: 22, height: 22}} onClick={() => setQ("")}><HIcon type="x" size={14}/></button>}
        </div>
      </div>

      <div className="pad-x-5 pad-y-2 h-shrink-0 h-scroll-x">
        <div className="h-row g-2">
          {cats.map(([k, l]) => (
            <div key={k} className={`chp chp-lg ${cat === k ? "on" : ""}`} onClick={() => setCat(k)}>{l}</div>
          ))}
        </div>
      </div>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-3" style={{paddingBottom: 16}}>
        {!q && (
          <>
            <div className="t-eyebrow">EDITORIAL · STAFF PICKS</div>
            <div className="h-row g-3 h-scroll-x" style={{margin: "0 -20px", padding: "0 20px"}}>
              {[["Tulip pilgrimage", "5 spots peaking now"],["Crab cakes worth crossing the bay", "8 spots, no tourists"],["Storm-ready indoor", "12 indoor heroes"]].map(([t, sub], i) => (
                <div key={i} className="rad-lg" style={{minWidth: 220, flexShrink: 0, overflow: "hidden", border: "1px solid var(--sand-200)", background: "#fff", cursor: "pointer"}}>
                  <HImg label={`STORY ${i+1}`} height={120} variant={i === 0 ? "warm" : i === 1 ? "default" : "dark"} style={{borderRadius: 0, border: 0}}/>
                  <div className="pad-3">
                    <div style={{fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: "var(--chesapeake-800)"}}>{t}</div>
                    <div className="t-mono-sm" style={{marginTop: 4}}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="t-eyebrow" style={{marginTop: 8}}>NEAR YOU · 22 RESULTS</div>
          </>
        )}
        {q && <div className="t-eyebrow">{`${items.length} matches for "${q}"`}</div>}

        <div className="h-col g-2">
          {items.map(id => {
            const p = PLACES[id];
            return (
              <div key={id} className="surface pad-3 h-row h-center g-3 h-card-tap" onClick={() => nav.navigate("detail", {placeId: id})}>
                <HImg label={p.img.split("·")[1]?.trim()} height={56} width={56} style={{borderRadius: 8, flexShrink: 0}}/>
                <div className="h-col h-grow">
                  <div className="semibold" style={{color: "var(--chesapeake-800)"}}>{p.name}</div>
                  <div className="t-body-sm text-fg-2">{p.desc}</div>
                  <div className="t-mono-sm" style={{marginTop: 2}}>{p.drive} min · {p.region.split(" · ")[0]}</div>
                </div>
                <HIcon type="heart" size={16}/>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// NOTIFICATIONS — alerts + weather
// ============================================================
const ScreenNotifications = () => {
  const nav = useNav();
  const items = [
    {icon: "rain", title: "Rain likely Sunday afternoon", body: "Your Sunday plan is outdoor — want to swap to B&O Railroad?", when: "2h ago", action: "swap", route: "dayof", tone: "warn"},
    {icon: "leaf", title: "Tulip peak hits this Saturday", body: "Brookside saved 3 wks ago — 90% bloom forecast.", when: "yesterday", action: "open", route: "detail", placeId: "brookside", tone: "ok"},
    {icon: "sparkle", title: "New playbook unlocked", body: "23 saves got you Cherry Blossom + Crab Season.", when: "2 days ago", action: "view", route: "saved", tone: "info"},
    {icon: "users", title: "Alex saved Glen Echo", body: "Your shared family folder.", when: "3 days ago", action: null, tone: "info"},
  ];
  const toneBg = {warn: "var(--crab-50)", ok: "var(--sage-100)", info: "var(--sand-50)"};
  const toneBd = {warn: "var(--crab-200)", ok: "var(--sage-300)", info: "var(--sand-200)"};

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="Notifications" onBack={() => nav.back()} eyebrow="WHAT CHANGED" subtle
        right={<button className="btn btn-ghost btn-icon"><HIcon type="settings" size={18}/></button>}/>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-3" style={{paddingBottom: 16}}>
        {items.map((it, i) => (
          <div key={i} className="rad-lg pad-3" style={{
            background: toneBg[it.tone], border: "1px solid " + toneBd[it.tone],
            display: "flex", gap: 12, alignItems: "flex-start"
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, background: "#fff",
              border: "1px solid " + toneBd[it.tone], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              color: it.tone === "warn" ? "var(--crab-600)" : it.tone === "ok" ? "var(--sage-700)" : "var(--chesapeake-700)"
            }}>
              <HIcon type={it.icon} size={18}/>
            </div>
            <div className="h-col h-grow g-1">
              <div className="semibold" style={{color: "var(--chesapeake-800)", fontFamily: "var(--font-display)"}}>{it.title}</div>
              <div className="t-body-sm">{it.body}</div>
              <div className="h-row h-between h-center" style={{marginTop: 4}}>
                <span className="t-mono-sm">{it.when}</span>
                {it.action && <button className="btn btn-primary btn-sm" onClick={() => nav.navigate(it.route, {placeId: it.placeId})}>{it.action} →</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// SHARE — send a plan
// ============================================================
const ScreenShare = () => {
  const nav = useNav();
  const params = nav.current.params || {};
  const [chan, setChan] = useState(null);
  const placeName = params.placeId ? PLACES[params.placeId]?.name : null;
  const isPlan = params.plan;
  const subject = isPlan ? (isPlan === "weekend" ? "This weekend's plan" : "Saturday plan") : placeName;

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="Share" onBack={() => nav.back()} eyebrow="SEND TO PARTNER OR FAMILY" subtle/>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-4">
        {/* Preview card */}
        <div className="surface-primary pad-4 rad-lg">
          <div className="t-eyebrow on-dark">DEYEWA PLAN</div>
          <div style={{fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, marginTop: 6, letterSpacing: "-0.01em"}}>{subject}</div>
          {isPlan === "saturday" && <>
            <div className="t-body-sm" style={{color: "rgba(255,255,255,0.85)", marginTop: 4, fontStyle: "italic"}}>Sat morning · 5 outings · all under 35 min drive</div>
            <div className="h-row g-2" style={{marginTop: 12}}>
              {PLACE_ORDER.slice(0, 3).map((id, i) => (
                <HImg key={id} label="MEDIA" height={48} width="100%" variant={i === 0 ? "warm" : "dark"} style={{flex: 1, borderRadius: 8, border: "1px solid rgba(255,255,255,0.20)"}}/>
              ))}
            </div>
          </>}
          {!isPlan && placeName && <>
            <div className="t-body-sm" style={{color: "rgba(255,255,255,0.85)", marginTop: 4, fontStyle: "italic"}}>{PLACES[params.placeId].lede}</div>
            <HImg label="MEDIA" height={120} variant="dark" style={{marginTop: 12, border: "1px solid rgba(255,255,255,0.2)"}}/>
          </>}
        </div>

        {/* Channels */}
        <div className="h-col g-2">
          <div className="t-eyebrow">SEND VIA</div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12}}>
            {[
              ["msg", "Messages", "💬"],
              ["mail", "Email", "✉"],
              ["wa", "WhatsApp", "🟢"],
              ["link", "Copy link", "🔗"],
            ].map(([k, l, e]) => (
              <button key={k} onClick={() => setChan(k)} style={{
                background: chan === k ? "var(--chesapeake-600)" : "#fff",
                color: chan === k ? "#fff" : "var(--fg-1)",
                border: "1px solid " + (chan === k ? "var(--chesapeake-600)" : "var(--sand-200)"),
                borderRadius: 12, padding: "14px 6px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 6, alignItems: "center", fontFamily: "var(--font-ui)"
              }}>
                <span style={{fontSize: 22}}>{e}</span>
                <span style={{fontSize: 11, fontWeight: 500}}>{l}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recents */}
        <div className="h-col g-2">
          <div className="t-eyebrow">RECENT · TAP TO SEND</div>
          <div className="h-col g-2">
            {[
              ["Alex (partner)", "shared 4 plans", "AK"],
              ["Mom", "shared Cherry Blossom", "M"],
              ["Sat playgroup", "shared 12 outings", "SP"],
            ].map(([n, m, init]) => (
              <button key={n} className="surface pad-3 h-row h-center g-3 h-card-tap" style={{background: "#fff", border: "1px solid var(--sand-200)", cursor: "pointer", textAlign: "left"}}>
                <div className="h-avatar" style={{flexShrink: 0}}>{init}</div>
                <div className="h-col h-grow">
                  <div className="semibold" style={{color: "var(--chesapeake-800)"}}>{n}</div>
                  <div className="t-mono-sm">{m}</div>
                </div>
                <HIcon type="arrow" size={16}/>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-bottom-bar">
        <button className="btn btn-accent btn-lg btn-block" disabled={!chan} style={{opacity: chan ? 1 : 0.5}} onClick={() => nav.back()}>
          Send {chan ? "→ " + chan : ""}
        </button>
      </div>
    </div>
  );
};

// ============================================================
// SETTINGS — drive radius, region, alerts
// ============================================================
const ScreenSettings = () => {
  const nav = useNav();
  const [drive, setDrive] = useState(45);
  const [region, setRegion] = useState("DMV");
  const [alerts, setAlerts] = useState({rain: true, peak: true, save: false, share: true});

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="Settings" onBack={() => nav.back()} eyebrow="PREFERENCES" subtle/>

      <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-5">
        {/* Drive */}
        <div className="h-col g-2">
          <div className="t-eyebrow">DRIVE RADIUS</div>
          <div className="surface pad-4 rad-lg">
            <div className="h-row h-between h-baseline">
              <div style={{fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: "var(--chesapeake-800)"}}>
                {drive}<span style={{fontSize: 16, opacity: 0.6, marginLeft: 4}}>min</span>
              </div>
              <div className="t-mono-sm">≈ {Math.round(drive * 0.7)} mi</div>
            </div>
            <input type="range" min={10} max={120} step={5} value={drive} onChange={e => setDrive(+e.target.value)} style={{width: "100%", marginTop: 10, accentColor: "var(--crab-500)"}}/>
            <div className="h-row h-between t-mono-sm" style={{color: "var(--fg-3)"}}>
              <span>10</span><span>60</span><span>120</span>
            </div>
          </div>
        </div>

        {/* Region */}
        <div className="h-col g-2">
          <div className="t-eyebrow">HOME BASE</div>
          <div className="h-col" style={{border: "1px solid var(--sand-200)", borderRadius: 12, overflow: "hidden", background: "#fff"}}>
            {["DMV","Baltimore","Eastern Shore","Western MD","Southern MD"].map((r, i, arr) => (
              <button key={r} onClick={() => setRegion(r)} style={{
                padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "transparent", border: 0, borderBottom: i < arr.length - 1 ? "1px solid var(--sand-200)" : 0,
                cursor: "pointer", fontFamily: "var(--font-ui)", fontSize: 15, color: "var(--fg-1)"
              }}>
                <span>{r}</span>
                {region === r && <HIcon type="check" size={16}/>}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="h-col g-2">
          <div className="t-eyebrow">ALERTS</div>
          <div style={{border: "1px solid var(--sand-200)", borderRadius: 12, overflow: "hidden", background: "#fff"}}>
            {[
              ["rain", "Rain affecting your plans", "We'll suggest indoor swaps"],
              ["peak", "Saved-place peak windows", "Tulip bloom, fall colors, etc."],
              ["save", "New saves from family", "Alex, Mom, etc."],
              ["share", "Shared plans", "When someone sends you a plan"],
            ].map(([k, l, sub], i, arr) => (
              <div key={k} style={{padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, borderBottom: i < arr.length - 1 ? "1px solid var(--sand-200)" : 0}}>
                <div className="h-col h-grow">
                  <div className="t-body" style={{fontWeight: 500, color: "var(--fg-1)"}}>{l}</div>
                  <div className="t-mono-sm">{sub}</div>
                </div>
                <Switch on={alerts[k]} onChange={() => setAlerts(s => ({...s, [k]: !s[k]}))}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {
  ScreenAuth, ScreenAccount, ScreenFamilyEdit, ScreenPlanWeek,
  ScreenSearch, ScreenNotifications, ScreenShare, ScreenSettings
});
