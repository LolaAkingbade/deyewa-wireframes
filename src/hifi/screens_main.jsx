// Deyewa hi-fi — Results, Detail, Day-of, Saved, Feedback

// ——— Sample data ———
const PLACES = {
  "kinder-farm": {
    id: "kinder-farm",
    name: "Kinder Farm Park",
    lede: "The working farm that respects parents' time.",
    drive: 22, ages: "3–9", price: "free", duration: "1–2 hrs",
    score: 5, top: true,
    why: "Outdoor + medium energy + ages 4, 8 → low-meltdown win.",
    desc: "Working farm + hayride",
    region: "Anne Arundel · Millersville",
    tags: ["Quiet win","Would repeat","Bring snacks"],
    intel: [
      ["bathrooms", "yes, clean"],
      ["stroller", "yes, full loop"],
      ["parking", "free lot"],
      ["nursing", "yes"],
      ["food", "picnic only"],
      ["rain backup", "no — pivot needed"],
      ["visit length", "1–2 hrs"],
      ["crowd today", "low"],
      ["best ages", "3–9 shine"],
      ["meltdown exit", "easy — short loops"],
    ],
    expect: "Park at the visitor center. Goat barn first, short trail to the chickens, back via the playground if the kids still have it.",
    img: "MEDIA · FARM",
  },
  "brookside": {
    id: "brookside", name: "Brookside Gardens", lede: "Tulips peak this week. Stroller-flat, free.",
    drive: 18, ages: "all", price: "free", duration: "60–90 min", score: 4, top: false,
    why: "Stroller-flat, free, 90 min is plenty.", desc: "Tulips peak this week",
    region: "Montgomery · Wheaton",
    tags: ["Stroller-friendly","Quiet win"], intel: [
      ["bathrooms","yes"],["stroller","yes, all paths"],["parking","free"],["nursing","yes"],
      ["food","cafe nearby"],["rain backup","conservatory"],["visit length","60–90 min"],
      ["crowd today","medium"],["best ages","any"],["meltdown exit","easy"],
    ], expect: "Hit the conservatory first if the kids are antsy, then the path past the tulips.",
    img: "MEDIA · GARDENS",
  },
  "bo-railroad": {
    id: "bo-railroad", name: "B&O Railroad Museum", lede: "Engine-kid heaven. Indoor — full rain backup.",
    drive: 35, ages: "2–10", price: "$22 adult", duration: "2 hrs", score: 4, top: false,
    why: "Indoor backup if rain rolls in by 11.", desc: "Engine kid heaven, indoor",
    region: "Baltimore · Mt Clare",
    tags: ["Rainy day","Trains"], intel: [
      ["bathrooms","yes"],["stroller","yes"],["parking","$5 lot"],["nursing","yes"],
      ["food","food court"],["rain backup","fully indoor"],["visit length","~2 hrs"],
      ["crowd today","medium"],["best ages","2–10"],["meltdown exit","fine — exit doors close"],
    ], expect: "Round house first (the wow). Train rides hourly on weekends.",
    img: "MEDIA · TRAIN HALL",
  },
  "patapsco": {
    id: "patapsco", name: "Patapsco Valley", lede: "A real outing without a real drive.",
    drive: 35, ages: "5+", price: "$3 entry", duration: "2–3 hrs", score: 4, top: false,
    why: "Stream + short trail under a mile.", desc: "Stream + short trail",
    region: "Howard · Ellicott City",
    tags: ["Outdoor","Stream"], intel: [
      ["bathrooms","at lot"],["stroller","no — trail is rooty"],["parking","$3 lot"],["nursing","none on trail"],
      ["food","none — pack"],["rain backup","skip if rain"],["visit length","2–3 hrs"],
      ["crowd today","low"],["best ages","5+"],["meltdown exit","20-min walk back"],
    ], expect: "Park at Avalon. Cascade Falls is the kid magnet — half-mile in.",
    img: "MEDIA · CREEK",
  },
  "glen-echo": {
    id: "glen-echo", name: "Glen Echo Park", lede: "Carousel + arts in a 1900s park.",
    drive: 30, ages: "3–12", price: "free / $2 carousel", duration: "1.5 hrs", score: 4, top: false,
    why: "Arts + carousel · midweek crowd is light.", desc: "Carousel + crafts",
    region: "Montgomery · Glen Echo",
    tags: ["Quirky","Indoor + outdoor"], intel: [
      ["bathrooms","yes"],["stroller","yes"],["parking","free"],["nursing","yes"],
      ["food","food trucks Sat"],["rain backup","gallery + dance hall"],["visit length","1–2 hrs"],
      ["crowd today","low"],["best ages","3–12"],["meltdown exit","easy"],
    ], expect: "Carousel runs on the half hour. Pottery studio downstairs.",
    img: "MEDIA · CAROUSEL",
  },
};

const PLACE_ORDER = ["kinder-farm","brookside","bo-railroad","patapsco","glen-echo"];

// ============================================================
// 04 RESULTS
// ============================================================
const ScreenResults = () => {
  const nav = useNav();
  const [order, setOrder] = useState(PLACE_ORDER);
  const [swapping, setSwapping] = useState(null);

  const onTab = (t) => nav.reset(t.route);

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      {/* Hero band */}
      <div className="surface-primary" style={{borderRadius: 0, padding: "20px 24px 22px", flexShrink: 0}}>
        <div className="h-row h-between h-center">
          <div className="t-eyebrow on-dark">SAT · 68° · MEDIUM ENERGY · AGES 4, 8</div>
          <button className="btn btn-on-dark-outline btn-sm" onClick={() => nav.reset("onboarding")}>edit</button>
        </div>
        <div style={{fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 600, lineHeight: 1.1, marginTop: 8, letterSpacing: "-0.02em"}}>
          5 Saturdays<br/>worth your drive.
        </div>
        <div className="h-row g-2" style={{marginTop: 14}}>
          <button className="btn btn-on-dark-outline btn-sm" onClick={() => nav.navigate("share", {plan: "saturday"})}><HIcon type="share" size={14} /> share</button>
          <button className="btn btn-on-dark-outline btn-sm"><HIcon type="swap" size={14} /> refresh all</button>
          <button className="btn btn-on-dark-outline btn-sm" onClick={() => nav.navigate("plan_week")}><HIcon type="cal" size={14} /> all weekend</button>
        </div>
      </div>

      <div className="h-grow h-phone-body pad-x-4 pad-y-4" style={{display: "flex", flexDirection: "column", gap: 14}}>
        {order.map((id, i) => {
          const p = PLACES[id];
          return (
            <div key={id}
              className="h-card-tap"
              onClick={() => nav.navigate("detail", { placeId: id })}
              style={{
                background: "#fff",
                border: p.top ? "2px solid var(--crab-500)" : "1px solid var(--sand-200)",
                borderRadius: 14,
                padding: 12,
                position: "relative",
                display: "flex",
                gap: 12,
                alignItems: "stretch",
                boxShadow: "var(--shadow-xs)",
              }}>
              {p.top && <span className="top-badge">★ TOP PICK · #1</span>}
              <HImg label={p.img.split("·")[1]?.trim() || "MEDIA"} height={84} width={84} variant={i % 3 === 0 ? "default" : i % 3 === 1 ? "warm" : "default"} style={{flexShrink: 0, borderRadius: 10}}/>
              <div className="h-col h-grow g-1" style={{minWidth: 0}}>
                <div className="h-row h-between h-baseline g-2">
                  <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--chesapeake-800)", letterSpacing: "-0.01em"}}>{p.name}</div>
                  <div className="t-mono-sm text-crab">{"★".repeat(p.score)}{"☆".repeat(5-p.score)}</div>
                </div>
                <div className="t-body-sm" style={{color: "var(--fg-2)", lineHeight: 1.4}}>{p.desc}</div>
                <div className="h-row g-2 h-center" style={{marginTop: 4}}>
                  <span className="t-mono-sm h-row h-center" style={{gap: 4, color: "var(--fg-2)"}}><HIcon type="car" size={12}/>{p.drive} min</span>
                  <span className="t-mono-sm" style={{color: "var(--fg-3)"}}>·</span>
                  <span className="t-mono-sm" style={{color: "var(--fg-2)"}}>{p.price}</span>
                </div>
                <div style={{
                  fontFamily: "var(--font-display)", fontSize: 13, fontStyle: "italic",
                  color: "var(--chesapeake-700)", marginTop: 4, lineHeight: 1.4
                }}>{p.why}</div>
                <div className="h-row g-2 h-center" style={{marginTop: 6}}>
                  <button className="t-mono-sm h-tap text-crab h-row h-center" onClick={(e) => { e.stopPropagation(); setSwapping(id); }} style={{gap: 4, padding: 0, background: "none", border: 0, cursor: "pointer"}}>
                    <HIcon type="swap" size={11}/> swap
                  </button>
                  <button className="t-mono-sm h-tap" onClick={(e) => { e.stopPropagation(); }} style={{gap: 4, padding: 0, background: "none", border: 0, cursor: "pointer", color: "var(--fg-3)"}}>save</button>
                </div>
              </div>
            </div>
          );
        })}
        <button className="surface-sunk pad-3 h-text-c h-tap" style={{borderRadius: 10, border: "1px dashed var(--sand-300)", background: "transparent"}}>
          <span className="t-body-sm text-fg-2">Widen drive radius →</span>
        </button>
      </div>

      <div className="h-bottom-bar">
        <button className="btn btn-accent btn-lg btn-block" onClick={() => nav.navigate("share", {plan: "saturday"})}>
          Save this plan <HIcon type="check" size={16}/>
        </button>
      </div>

      <HTabBar active="explore" onTab={onTab} />

      {swapping && (
        <SwapSheet placeId={swapping} onClose={() => setSwapping(null)} onSwap={(newId) => {
          setOrder(o => o.map(id => id === swapping ? newId : id));
          setSwapping(null);
        }}/>
      )}
    </div>
  );
};

const SwapSheet = ({ placeId, onClose, onSwap }) => {
  const candidates = ["glen-echo","patapsco","brookside","bo-railroad"].filter(id => id !== placeId);
  return (
    <div onClick={onClose} style={{
      position: "absolute", inset: 0, background: "rgba(28,25,23,0.55)", zIndex: 30,
      display: "flex", alignItems: "flex-end"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, width: "100%",
        padding: "20px 20px 28px", animation: "hifi-fade-in 240ms var(--ease)"
      }}>
        <div style={{width: 36, height: 4, background: "var(--sand-300)", borderRadius: 999, margin: "0 auto 16px"}}/>
        <div className="t-eyebrow">SWAP {PLACES[placeId].name.toUpperCase()}</div>
        <div className="t-h3" style={{marginTop: 4, marginBottom: 12}}>What about one of these?</div>
        <div className="h-col g-2">
          {candidates.map(id => {
            const p = PLACES[id];
            return (
              <button key={id} onClick={() => onSwap(id)} style={{
                background: "var(--sand-50)", border: "1px solid var(--sand-200)", borderRadius: 12,
                padding: 12, display: "flex", gap: 12, alignItems: "center", cursor: "pointer", textAlign: "left"
              }}>
                <HImg label={p.img.split("·")[1]?.trim()} height={44} width={44} style={{borderRadius: 8, flexShrink: 0}}/>
                <div className="h-col h-grow g-1">
                  <div className="semibold" style={{color: "var(--chesapeake-800)"}}>{p.name}</div>
                  <div className="t-mono-sm">{p.drive} min · {p.price}</div>
                </div>
                <HIcon type="arrow" size={16}/>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 05 DETAIL
// ============================================================
const ScreenDetail = () => {
  const nav = useNav();
  const id = nav.current.params?.placeId || "kinder-farm";
  const p = PLACES[id];
  const [saved, setSaved] = useState(false);

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <div className="h-row h-center pad-x-4 pad-y-3 h-shrink-0" style={{
        position: "absolute", top: 44, left: 0, right: 0, zIndex: 20, gap: 8,
        background: "linear-gradient(to bottom, rgba(28,25,23,0.4), transparent)"
      }}>
        <button className="btn btn-icon" onClick={() => nav.back()} style={{background: "rgba(253,247,241,0.92)", color: "var(--chesapeake-800)"}}>
          <HIcon type="back" size={20}/>
        </button>
        <div className="h-grow"/>
        <button className="btn btn-icon" onClick={() => setSaved(!saved)} style={{background: "rgba(253,247,241,0.92)", color: saved ? "var(--crab-500)" : "var(--chesapeake-800)"}}>
          <HIcon type={saved ? "heart-fill" : "heart"} size={20}/>
        </button>
        <button className="btn btn-icon" onClick={() => nav.navigate("share", {placeId: id})} style={{background: "rgba(253,247,241,0.92)", color: "var(--chesapeake-800)"}}>
          <HIcon type="share" size={18}/>
        </button>
      </div>

      <div className="h-grow h-phone-body" style={{padding: 0}}>
        {/* Hero image */}
        <HImg label={p.img} height={220} style={{borderRadius: 0, border: 0, borderBottom: "1px solid var(--sand-200)"}}/>

        <div className="pad-x-5 pad-y-4 h-col g-3">
          <div className="h-col g-1">
            <div className="t-eyebrow">{p.region.toUpperCase()}</div>
            <div className="t-h1" style={{fontSize: 30, marginTop: 4}}>{p.name}</div>
            <div className="t-lede">{p.lede}</div>
          </div>

          <div className="h-row g-2 h-wrap">
            <div className="chp"><HIcon type="car" size={11}/> {p.drive} min</div>
            <div className="chp">ages {p.ages}</div>
            <div className="chp on-sage">{p.price}</div>
            <div className="chp">{p.duration}</div>
          </div>

          {/* Parent intel grid */}
          <div className="surface-primary pad-4 rad-lg" style={{marginTop: 8}}>
            <div className="h-row h-between h-center" style={{marginBottom: 10}}>
              <div className="t-eyebrow on-dark">PARENT INTEL · 10 OF 10</div>
              <span className="t-mono-sm" style={{color: "rgba(255,255,255,0.55)"}}>the things you'd google</span>
            </div>
            <div className="intel-grid">
              {p.intel.map(([k,v]) => (
                <div key={k}>
                  <div className="k">{k}</div>
                  <div className="v">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-col g-2" style={{marginTop: 4}}>
            <div className="t-eyebrow">REAL-PARENT TAGS</div>
            <div className="h-row g-2 h-wrap">
              <div className="chp on-sage">Quiet win <span className="t-mono-sm" style={{marginLeft: 4, opacity: 0.7}}>23</span></div>
              <div className="chp">Would repeat <span className="t-mono-sm" style={{marginLeft: 4, opacity: 0.55}}>31</span></div>
              <div className="chp">Bring snacks <span className="t-mono-sm" style={{marginLeft: 4, opacity: 0.55}}>12</span></div>
              <div className="chp">Skip if tired <span className="t-mono-sm" style={{marginLeft: 4, opacity: 0.55}}>8</span></div>
            </div>
          </div>

          <div className="h-col g-2" style={{marginTop: 4}}>
            <div className="t-eyebrow">WHAT TO EXPECT</div>
            <div className="t-body" style={{color: "var(--fg-1)", lineHeight: 1.55}}>{p.expect}</div>
          </div>
        </div>
      </div>

      <div className="h-bottom-bar h-row g-2">
        <button className="btn btn-outline btn-icon" onClick={() => setSaved(!saved)} style={{color: saved ? "var(--crab-500)" : "var(--chesapeake-700)"}}>
          <HIcon type={saved ? "heart-fill" : "heart"} size={18}/>
        </button>
        <button className="btn btn-outline btn-icon"><HIcon type="pin" size={18}/></button>
        <button className="btn btn-accent btn-lg h-grow" onClick={() => nav.navigate("dayof", {placeId: id})}>
          Plan my day <HIcon type="arrow" size={16}/>
        </button>
      </div>
    </div>
  );
};

// ============================================================
// 06 DAY-OF
// ============================================================
const ScreenDayOf = () => {
  const nav = useNav();
  const id = nav.current.params?.placeId || "kinder-farm";
  const p = PLACES[id];
  const [pack, setPack] = useState({ snacks: true, sun: true, jacket: false, stroller: false });

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <HScreenHeader title="Today's plan" eyebrow={`SATURDAY · ${p.name.toUpperCase()}`} onBack={() => nav.back()}
        right={<button className="btn btn-ghost btn-icon" onClick={() => nav.navigate("share", {placeId: id})}><HIcon type="share" size={18}/></button>}/>

      <div className="h-grow h-phone-body">
        {/* Big leave-by hero */}
        <div className="surface-primary-deep pad-5" style={{borderRadius: 0, padding: "28px 24px 32px"}}>
          <div className="t-eyebrow on-dark">LEAVE BY</div>
          <div style={{fontFamily: "var(--font-display)", fontSize: 80, lineHeight: 1, fontWeight: 600, marginTop: 6, letterSpacing: "-0.03em"}}>9:42</div>
          <div className="t-body" style={{opacity: 0.9, marginTop: 10, fontStyle: "italic", color: "rgba(255,255,255,0.85)"}}>to make the 10:00 opening with breathing room.</div>
          <div className="h-row g-2 h-wrap" style={{marginTop: 16}}>
            <div className="chp on-dark"><HIcon type="car" size={11}/> {p.drive} min</div>
            <div className="chp on-dark"><HIcon type="sun" size={11}/> 62° at 10</div>
            <div className="chp on-dark">UV 7</div>
          </div>
        </div>

        <div className="pad-5 h-col g-4">
          <div className="h-col g-2">
            <div className="t-eyebrow">PACK · WEATHER-AWARE</div>
            <div className="h-col g-2">
              {[
                ["snacks", "Snacks for two + extra"],
                ["sun", "Sunscreen — UV 7 today"],
                ["jacket", "Light jacket — 62° at 10"],
                ["stroller", "Stroller — loop is short, optional"],
              ].map(([k, l]) => {
                const on = pack[k];
                return (
                  <div key={k} className="h-row h-center g-3 h-tap" onClick={() => setPack(p => ({...p, [k]: !p[k]}))}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6,
                      border: "1.5px solid " + (on ? "var(--chesapeake-600)" : "var(--sand-400)"),
                      background: on ? "var(--chesapeake-600)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      color: "#fff"
                    }}>
                      {on && <HIcon type="check" size={14} stroke={2.2}/>}
                    </div>
                    <span className="t-body" style={{textDecoration: on ? "line-through" : "none", opacity: on ? 0.5 : 1}}>{l}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-col g-2">
            <div className="t-eyebrow">MINI-ITINERARY</div>
            <div className="h-col g-2">
              {[
                ["9:50", "Arrive · 10 min buffer"],
                ["10:00", "Goat barn (the wow)"],
                ["11:00", "Short trail loop"],
                ["11:45", "Head home"],
              ].map(([t, what], i) => (
                <div key={i} className="surface pad-3 h-row h-center g-3">
                  <div className="t-mono semibold" style={{width: 44, color: "var(--chesapeake-700)"}}>{t}</div>
                  <div className="t-body h-grow">{what}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface pad-3 h-row h-center g-3" style={{
            background: "var(--crab-50)", borderColor: "var(--crab-200)"
          }}>
            <HIcon type="rain" size={20}/>
            <div className="h-col h-grow">
              <div className="t-eyebrow" style={{color: "var(--crab-700)", marginBottom: 2}}>RAIN BACKUP</div>
              <div className="t-body-sm">If rain rolls in by 11 — pivot to <span className="semibold text-crab">B&O Railroad</span></div>
            </div>
            <button className="btn btn-ghost btn-icon" onClick={() => nav.navigate("detail", {placeId: "bo-railroad"})}>
              <HIcon type="arrow" size={16}/>
            </button>
          </div>
        </div>
      </div>

      <div className="h-bottom-bar">
        <button className="btn btn-accent btn-lg btn-block" onClick={() => nav.navigate("feedback", {placeId: id})}>
          We're heading out <HIcon type="arrow" size={16}/>
        </button>
      </div>
    </div>
  );
};

// ============================================================
// 07 SAVED + plans
// ============================================================
const ScreenSaved = () => {
  const nav = useNav();
  const [empty, setEmpty] = useState(false);
  const [tab, setTab] = useState("saved");

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <div className="pad-x-5 pad-y-4 h-shrink-0">
        <div className="h-row h-between h-center" style={{marginBottom: 12}}>
          <div className="h-tabpill">
            <button className={tab === "saved" ? "on" : ""} onClick={() => setTab("saved")}>Saved · 23</button>
            <button className={tab === "plans" ? "on" : ""} onClick={() => setTab("plans")}>Plans · 4</button>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={() => setEmpty(!empty)} title="Toggle empty state"><HIcon type="dot-grid" size={18}/></button>
        </div>
      </div>

      {empty ? <SavedEmpty nav={nav}/> : (tab === "saved" ? <SavedFull nav={nav}/> : <PlansFull nav={nav}/>)}

      <HTabBar active="saved" onTab={(t) => nav.reset(t.route)}/>
    </div>
  );
};

const SavedEmpty = ({ nav }) => (
  <div className="h-grow h-phone-body pad-x-5" style={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 18, padding: "20px 24px"}}>
    <DeyewaMark size={64}/>
    <div className="t-h1 h-text-c" style={{fontSize: 30, lineHeight: 1.05, maxWidth: 240}}>
      Your Maryland<br/>playbook starts here.
    </div>
    <div className="t-body h-text-c text-fg-2" style={{maxWidth: 280}}>
      Save outings and we'll learn what your family likes. Around 10 saves, filters and seasonal playbooks unlock.
    </div>
    <div className="h-col g-3" style={{width: "100%", marginTop: 8}}>
      <button className="surface-primary pad-4 h-text-l h-tap rad-lg" onClick={() => nav.navigate("onboarding", {step: "welcome"})} style={{display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", textAlign: "left", border: 0, color: "#fff"}}>
        <HIcon type="search" size={22}/>
        <div style={{fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600}}>Find something</div>
        <div className="t-mono-sm" style={{color: "rgba(255,255,255,0.7)"}}>20 SEC · QUIZ →</div>
      </button>
      <button className="surface-accent pad-4 rad-lg" onClick={() => nav.navigate("search")} style={{display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", textAlign: "left", border: 0, color: "#fff", cursor: "pointer"}}>
        <HIcon type="sparkle" size={22}/>
        <div style={{fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600}}>Browse all outings</div>
        <div className="t-mono-sm" style={{color: "rgba(255,255,255,0.85)"}}>312 PLACES IN MARYLAND</div>
      </button>
    </div>
  </div>
);

const SavedFull = ({ nav }) => (
  <div className="h-grow h-phone-body">
    {/* Seasonal playbooks strip */}
    <div className="surface-primary pad-4" style={{borderRadius: 0, padding: "16px 20px"}}>
      <div className="t-eyebrow on-dark" style={{marginBottom: 8}}>SEASONAL PLAYBOOKS</div>
      <div className="h-scroll-x h-row g-2" style={{marginRight: -20, paddingRight: 20}}>
        {[["Cherry Blossom","peak Apr 5–12","5 stops"],["Crab Season","Jun–Sep","7 stops"],["Foliage Drive","Oct 15–30","5 stops"],["Snow Day","Dec–Feb","4 stops"]].map(([n,d,s], i) => (
          <div key={i} className="rad-lg pad-3" style={{
            background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.25)", minWidth: 140, flexShrink: 0,
            cursor: "pointer"
          }}>
            <div style={{fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600}}>{n}</div>
            <div className="t-mono-sm" style={{color: "rgba(255,255,255,0.7)", marginTop: 4}}>{d}</div>
            <div className="t-mono-sm" style={{color: "rgba(255,255,255,0.85)", marginTop: 6}}>{s} ↻</div>
          </div>
        ))}
      </div>
    </div>

    <div className="pad-x-5 pad-y-3">
      <div className="h-row g-2 h-wrap">
        <div className="chp on">DMV</div>
        <div className="chp">spring</div>
        <div className="chp">stroller</div>
        <div className="chp">&lt;30m</div>
        <div className="chp"><HIcon type="filter" size={11}/> more</div>
      </div>
    </div>

    <div className="pad-x-5 pad-y-2">
      <div className="t-eyebrow" style={{marginBottom: 6}}>MOST-LOVED — WHAT YOUR SAVES HAVE IN COMMON</div>
      <div className="h-row g-2 h-wrap">
        <div className="chp on-sage">stroller-flat (14)</div>
        <div className="chp on-sage">free entry (11)</div>
        <div className="chp on-sage">under 30 min (9)</div>
      </div>
    </div>

    <div className="pad-x-5 pad-y-3 h-col g-2" style={{paddingBottom: 16}}>
      {[
        ["brookside", "saved 3 wks ago", "May–Sept"],
        ["bo-railroad", "saved 1 mo ago", "year-round"],
        ["glen-echo", "saved 6 wks ago", "Apr–Oct"],
        ["patapsco", "saved 2 mo ago", "spring/summer"],
      ].map(([id, when, season]) => {
        const p = PLACES[id];
        return (
          <div key={id} className="surface pad-3 h-row h-center g-3 h-card-tap" onClick={() => nav.navigate("detail", {placeId: id})}>
            <HImg label={p.img.split("·")[1]?.trim()} height={48} width={48} style={{borderRadius: 8, flexShrink: 0}}/>
            <div className="h-col h-grow">
              <div className="semibold" style={{color: "var(--chesapeake-800)"}}>{p.name}</div>
              <div className="t-mono-sm">{when} · <span style={{color: "var(--crab-600)"}}>{season}</span></div>
            </div>
            <HIcon type="heart-fill" size={18}/>
          </div>
        );
      })}
    </div>
  </div>
);

const PlansFull = ({ nav }) => (
  <div className="h-grow h-phone-body pad-x-5 pad-y-3 h-col g-3" style={{paddingBottom: 16}}>
    {[
      ["This Saturday", "Kinder Farm Park", "9:42 leave-by", true],
      ["Next Sunday", "Brookside + lunch", "in 9 days", false],
      ["Cherry Blossom run", "Apr 12 · 5 stops", "draft", false],
      ["Beach week", "Memorial Day · 4 days", "draft", false],
    ].map(([title, where, meta, active], i) => (
      <div key={i} className="h-card-tap" onClick={() => nav.navigate("dayof", {placeId: "kinder-farm"})} style={{
        background: active ? "var(--chesapeake-600)" : "#fff", color: active ? "#fff" : "var(--fg-1)",
        border: active ? "1px solid var(--chesapeake-600)" : "1px solid var(--sand-200)", borderRadius: 12, padding: 16,
        cursor: "pointer"
      }}>
        <div className="t-mono-sm" style={{color: active ? "rgba(255,255,255,0.65)" : "var(--fg-3)", marginBottom: 4, letterSpacing: "0.1em", textTransform: "uppercase"}}>{title}</div>
        <div style={{fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em"}}>{where}</div>
        <div className="h-row h-between h-center" style={{marginTop: 6}}>
          <div className="t-mono-sm" style={{color: active ? "rgba(255,255,255,0.85)" : "var(--fg-2)"}}>{meta}</div>
          {active && <span className="chp on-dark on" style={{padding: "2px 8px"}}>active</span>}
        </div>
      </div>
    ))}
    <button className="surface-sunk pad-4 h-text-c h-tap" style={{borderRadius: 12, border: "1px dashed var(--sand-300)", background: "transparent", cursor: "pointer"}} onClick={() => nav.navigate("plan_week")}>
      <HIcon type="plus" size={16}/> <span className="medium" style={{marginLeft: 4}}>Plan a weekend</span>
    </button>
  </div>
);

// ============================================================
// 08 FEEDBACK
// ============================================================
const ScreenFeedback = () => {
  const nav = useNav();
  const id = nav.current.params?.placeId || "kinder-farm";
  const p = PLACES[id];
  const [rating, setRating] = useState(null);
  const [tags, setTags] = useState({Quiet: true, Bring: true, Repeat: true});
  const [text, setText] = useState("Mae held the goat by herself today.");
  const [share, setShare] = useState(false);

  const tagOpts = ["Quiet win","Messy but fun","Skip if tired","Older kids only","Bring snacks","Would repeat","No shade","Cash only"];
  const tagKey = t => t.split(" ")[0];

  return (
    <div className="h-col" style={{flex: 1, minHeight: 0}}>
      <div className="pad-x-5 pad-y-3 h-row h-between h-center h-shrink-0">
        <button className="t-mono-sm h-tap text-fg-3" onClick={() => nav.reset("results")}>skip</button>
        <span className="t-mono-sm">≈ 20 SEC</span>
      </div>

      {/* Worth-the-drive hero */}
      <div className="surface-primary" style={{borderRadius: 0, padding: "20px 24px 24px"}}>
        <div className="t-eyebrow on-dark">{p.name.toUpperCase()} · 2 HOURS AGO</div>
        <div style={{fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, lineHeight: 1.1, marginTop: 6, letterSpacing: "-0.02em"}}>Worth the drive?</div>
        <div className="t-body-sm" style={{color: "rgba(255,255,255,0.8)", marginTop: 4, fontStyle: "italic"}}>No stars, no essays — one tap.</div>
        <div className="h-row g-2" style={{marginTop: 14}}>
          {[
            ["worth", "Worth it", "👍", "var(--sage-500)"],
            ["fine", "It was fine", "🤷", "rgba(255,255,255,0.10)"],
            ["skip", "Skip", "👎", "rgba(255,255,255,0.10)"],
          ].map(([k, l, e, bg]) => {
            const on = rating === k;
            return (
              <button key={k} onClick={() => setRating(k)} style={{
                flex: 1, background: on ? bg : "rgba(255,255,255,0.10)",
                border: on ? "1px solid " + (k === "worth" ? "var(--sage-500)" : "rgba(255,255,255,0.5)") : "1px solid rgba(255,255,255,0.25)",
                borderRadius: 12, padding: "12px 8px", cursor: "pointer", color: "#fff",
                display: "flex", flexDirection: "column", gap: 4, alignItems: "center", fontFamily: "var(--font-ui)"
              }}>
                <div style={{fontSize: 24}}>{e}</div>
                <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13}}>{l}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-grow h-phone-body pad-x-5 pad-y-4 h-col g-4">
        <div>
          <div className="t-eyebrow" style={{marginBottom: 8}}>TAG IT · UP TO 3</div>
          <div className="h-row g-2 h-wrap">
            {tagOpts.map(t => {
              const k = tagKey(t);
              const on = tags[k];
              return (
                <div key={t} className={`chp chp-lg ${on ? "on" : ""}`} onClick={() => setTags(s => ({...s, [k]: !s[k]}))}>
                  {t}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="t-eyebrow" style={{marginBottom: 8}}>ONE LINE FOR YOUR ARCHIVE · PRIVATE</div>
          <textarea className="h-field" value={text} onChange={e => setText(e.target.value)} rows={3}
            style={{fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 15, color: "var(--chesapeake-700)", resize: "none"}}/>
        </div>

        <div className="surface-sunk pad-3 h-row h-center g-3" style={{borderRadius: 10}}>
          <Switch on={share} onChange={setShare}/>
          <div className="h-col h-grow">
            <div className="t-body-sm semibold">Also feature on Deyewa's blog</div>
            <div className="t-mono-sm">opt-in only</div>
          </div>
        </div>
      </div>

      <div className="h-bottom-bar">
        <button className="btn btn-accent btn-lg btn-block" onClick={() => nav.reset("results")}>
          Save memory <HIcon type="check" size={16}/>
        </button>
      </div>
    </div>
  );
};

Object.assign(window, {
  ScreenResults, ScreenDetail, ScreenDayOf, ScreenSaved, ScreenFeedback, PLACES, PLACE_ORDER
});
