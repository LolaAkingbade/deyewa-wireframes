// Deyewa hi-fi — Onboarding 20-second quiz flow
// Steps: Welcome → Region → Drive radius → Family → Energy today → Time window → Building plan → Done

const ONB_STEPS = ["welcome","region","drive","family","energy","window","building"];

const ScreenOnboarding = () => {
  const nav = useNav();
  const params = nav.current.params || {};
  const stepIdx = ONB_STEPS.indexOf(params.step || "welcome");
  const goStep = (s) => nav.replace("onboarding", { ...params, step: s });
  const next = () => {
    if (stepIdx >= ONB_STEPS.length - 1) {
      nav.reset("results");
    } else {
      goStep(ONB_STEPS[stepIdx + 1]);
    }
  };
  const skipQuiz = () => nav.reset("results");

  return (
    <div className="h-screen-enter h-col" style={{flex: 1, minHeight: 0}}>
      {params.step !== "welcome" && (
        <div className="pad-x-5 pad-y-3 h-shrink-0 h-row h-center" style={{gap: 12}}>
          <button className="btn btn-ghost btn-icon" onClick={() => stepIdx > 0 ? goStep(ONB_STEPS[stepIdx - 1]) : nav.back()}>
            <HIcon type="back" size={20} />
          </button>
          <div className="h-grow"><StepBars total={ONB_STEPS.length - 1} current={stepIdx - 1} /></div>
          <button className="t-mono-sm h-tap" onClick={skipQuiz}>skip</button>
        </div>
      )}

      <div className="h-grow h-phone-body pad-x-5">
        {(!params.step || params.step === "welcome") && <OnbWelcome onNext={next} onSignIn={() => nav.navigate("auth", { mode: "signin" })} />}
        {params.step === "region" && <OnbRegion onNext={next} />}
        {params.step === "drive" && <OnbDrive onNext={next} />}
        {params.step === "family" && <OnbFamily onNext={next} onAddKid={() => nav.navigate("family_edit", { mode: "add", returnTo: "onboarding" })} />}
        {params.step === "energy" && <OnbEnergy onNext={next} />}
        {params.step === "window" && <OnbWindow onNext={next} />}
        {params.step === "building" && <OnbBuilding onDone={next} />}
      </div>
    </div>
  );
};

const OnbWelcome = ({ onNext, onSignIn }) => (
  <div className="h-col" style={{flex: 1, justifyContent: "space-between", paddingTop: 32, paddingBottom: 24}}>
    <div className="h-col g-3">
      <DeyewaMark size={56} />
      <div className="t-eyebrow" style={{marginTop: 24}}>MARYLAND OUTING PLANNER</div>
      <div className="t-h1" style={{maxWidth: 280}}>Saturdays<br/>worth the drive.</div>
      <div className="t-body text-fg-2" style={{maxWidth: 280}}>
        Twenty-second quiz. We'll learn what your family actually likes — and skip the places that bury parents in logistics.
      </div>
    </div>
    <div className="h-col g-3" style={{paddingBottom: 8}}>
      <div className="surface-sunk pad-3 h-row h-center" style={{gap: 10, borderRadius: 10}}>
        <HIcon type="clock" size={16} />
        <span className="t-body-sm">~ 20 seconds · 6 quick questions</span>
      </div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onNext}>Start the quiz <HIcon type="arrow" size={18} /></button>
      <div className="t-caption h-text-c">
        Already have an account? <span className="h-link" onClick={onSignIn}>Sign in</span>
      </div>
    </div>
  </div>
);

const OnbRegion = ({ onNext }) => {
  const [pick, setPick] = useState("DMV");
  const regions = [
    ["DMV", "DC, MoCo, PG, NoVA", "most of metro DC"],
    ["Baltimore", "Bmore + suburbs", "Howard, Anne Arundel, Harford"],
    ["Eastern Shore", "Annapolis east", "Talbot, Queen Anne's, Kent"],
    ["Western MD", "Frederick → Garrett", "mountains + valleys"],
    ["Southern MD", "Calvert, St. Mary's, Charles", "tobacco country, beaches"],
  ];
  return (
    <div className="h-col g-4" style={{paddingTop: 24, paddingBottom: 24}}>
      <div className="t-eyebrow">QUESTION 1 / 6</div>
      <div className="t-h2">Where do you start your Saturdays?</div>
      <div className="t-body-sm text-fg-2">We'll only show outings that make sense from your home base.</div>
      <div className="h-col g-2" style={{marginTop: 8}}>
        {regions.map(([r, sub, desc]) => (
          <button key={r}
            onClick={() => setPick(r)}
            className={pick === r ? "" : ""}
            style={{
              background: pick === r ? "var(--chesapeake-600)" : "#fff",
              color: pick === r ? "#fff" : "var(--fg-1)",
              border: pick === r ? "1px solid var(--chesapeake-600)" : "1px solid var(--sand-200)",
              borderRadius: 12, padding: 14, textAlign: "left",
              cursor: "pointer", fontFamily: "var(--font-ui)"
            }}>
            <div className="h-row h-between h-baseline">
              <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 17}}>{r}</div>
              <div style={{fontSize: 11, fontFamily: "var(--font-mono)", opacity: 0.65}}>{sub}</div>
            </div>
            <div style={{fontSize: 13, marginTop: 3, opacity: 0.75}}>{desc}</div>
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onNext} style={{marginTop: 8}}>Continue</button>
    </div>
  );
};

const OnbDrive = ({ onNext }) => {
  const [val, setVal] = useState(45);
  const labels = ["just here", "20 min", "30 min", "45 min", "1 hour", "go far"];
  const idx = Math.min(Math.floor(val / 20), 5);
  return (
    <div className="h-col g-4" style={{paddingTop: 24}}>
      <div className="t-eyebrow">QUESTION 2 / 6</div>
      <div className="t-h2">Worth-the-drive radius?</div>
      <div className="t-body-sm text-fg-2">A weekend isn't infinite. We'll respect this.</div>
      <div className="surface-primary pad-5" style={{marginTop: 16, borderRadius: 16}}>
        <div className="t-eyebrow on-dark">YOUR LIMIT</div>
        <div style={{fontFamily: "var(--font-display)", fontSize: 56, lineHeight: 1, marginTop: 6}}>
          {val}<span style={{fontSize: 22, opacity: 0.7, marginLeft: 6}}>min</span>
        </div>
        <div className="t-body-sm" style={{opacity: 0.85, marginTop: 6, fontStyle: "italic"}}>{labels[idx]}</div>
        <input type="range" min={10} max={120} step={5} value={val} onChange={e => setVal(+e.target.value)}
          style={{ width: "100%", marginTop: 16, accentColor: "var(--crab-500)" }}/>
        <div className="h-row h-between t-mono-sm" style={{color: "rgba(255,255,255,0.65)"}}>
          <span>10</span><span>60</span><span>120 min</span>
        </div>
      </div>
      <div className="t-caption" style={{marginTop: 4}}>You can override per outing. Some places are worth a longer drive — we'll flag those.</div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onNext}>Continue</button>
    </div>
  );
};

const OnbFamily = ({ onNext, onAddKid }) => {
  const [kids, setKids] = useState([
    { name: "Mae", age: 4, notes: "stroller-okay" },
    { name: "Theo", age: 8, notes: "loves trains" },
  ]);
  return (
    <div className="h-col g-4" style={{paddingTop: 24, paddingBottom: 16}}>
      <div className="t-eyebrow">QUESTION 3 / 6</div>
      <div className="t-h2">Who's coming with?</div>
      <div className="t-body-sm text-fg-2">We tailor recs to ages — toddlers, school age, mixed.</div>

      <div className="h-col g-2" style={{marginTop: 8}}>
        {kids.map((k, i) => (
          <div key={i} className="surface pad-4 h-row h-center" style={{gap: 12}}>
            <div className="h-img" style={{width: 44, height: 44, borderRadius: 999, flexShrink: 0}}/>
            <div className="h-col h-grow">
              <div className="semibold">{k.name}</div>
              <div className="t-mono-sm">age {k.age} · {k.notes}</div>
            </div>
            <button className="btn btn-ghost btn-icon"><HIcon type="edit" size={16} /></button>
          </div>
        ))}
        <button className="surface-sunk pad-4 h-row h-center" style={{gap: 8, border: "1px dashed var(--sand-300)", background: "transparent", cursor: "pointer", borderRadius: 12, color: "var(--chesapeake-700)"}} onClick={onAddKid}>
          <HIcon type="plus" size={16} /> <span className="medium">Add a kid</span>
        </button>
      </div>

      <button className="btn btn-primary btn-lg btn-block" onClick={onNext} style={{marginTop: 8}}>Continue</button>
    </div>
  );
};

const OnbEnergy = ({ onNext }) => {
  const [pick, setPick] = useState("med");
  const opts = [
    { k: "low",  label: "Low",     desc: "Tired humans. Short loop, low ambition.",            icon: 1 },
    { k: "med",  label: "Medium",  desc: "We can do a real outing without a meltdown.",         icon: 2 },
    { k: "high", label: "High",    desc: "Send it. Big day, bring snacks for two.",             icon: 3 },
  ];
  return (
    <div className="h-col g-4" style={{paddingTop: 24}}>
      <div className="t-eyebrow">QUESTION 4 / 6</div>
      <div className="t-h2">Energy level today?</div>
      <div className="t-body-sm text-fg-2">Be honest. Toddler energy weights heavily.</div>
      <div className="h-col g-2" style={{marginTop: 8}}>
        {opts.map(o => (
          <button key={o.k} onClick={() => setPick(o.k)} style={{
            background: pick === o.k ? "var(--chesapeake-600)" : "#fff",
            color: pick === o.k ? "#fff" : "var(--fg-1)",
            border: pick === o.k ? "1px solid var(--chesapeake-600)" : "1px solid var(--sand-200)",
            borderRadius: 12, padding: 16, textAlign: "left", cursor: "pointer", fontFamily: "var(--font-ui)"
          }}>
            <div className="h-row h-between h-center">
              <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18}}>{o.label}</div>
              <Batt level={o.k} />
            </div>
            <div style={{fontSize: 13, marginTop: 4, opacity: 0.78}}>{o.desc}</div>
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onNext}>Continue</button>
    </div>
  );
};

const OnbWindow = ({ onNext }) => {
  const [day, setDay] = useState("sat");
  const [when, setWhen] = useState("morning");
  return (
    <div className="h-col g-4" style={{paddingTop: 24}}>
      <div className="t-eyebrow">QUESTION 5 / 6</div>
      <div className="t-h2">When are you going?</div>
      <div className="t-body-sm text-fg-2">We'll pull weather, crowds, and opening times.</div>
      <div className="h-col g-3" style={{marginTop: 8}}>
        <div>
          <div className="h-label">DAY</div>
          <div className="h-row g-2 h-wrap">
            {[["sat", "Saturday"],["sun", "Sunday"],["fri","Friday"],["weekday","Weekday"]].map(([k, l]) => (
              <div key={k} className={`chp chp-lg ${day === k ? "on" : ""}`} onClick={() => setDay(k)}>{l}</div>
            ))}
          </div>
        </div>
        <div>
          <div className="h-label">TIME OF DAY</div>
          <div className="h-row g-2 h-wrap">
            {[["morning","Morning · 8–12"],["afternoon","Afternoon · 12–4"],["allday","All day"]].map(([k, l]) => (
              <div key={k} className={`chp chp-lg ${when === k ? "on" : ""}`} onClick={() => setWhen(k)}>{l}</div>
            ))}
          </div>
        </div>
      </div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onNext}>Build my Saturday</button>
    </div>
  );
};

const OnbBuilding = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const lines = [
    "Reading 312 outings within 45 min…",
    "Cross-checking ages 4 + 8…",
    "Pulling Saturday morning weather (68°)…",
    "Finding 5 worth your drive.",
  ];
  useEffect(() => {
    if (step < lines.length) {
      const t = setTimeout(() => setStep(s => s + 1), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onDone, 600);
    return () => clearTimeout(t);
  }, [step]);
  return (
    <div className="h-col h-center" style={{flex: 1, gap: 24, paddingTop: 80}}>
      <DeyewaMark size={64} />
      <div className="t-h2 h-text-c" style={{maxWidth: 240}}>Building your Saturday</div>
      <div className="h-col g-2" style={{width: "100%", maxWidth: 280}}>
        {lines.map((l, i) => (
          <div key={i} className="h-row g-2 h-center" style={{opacity: i < step ? 1 : i === step ? 0.65 : 0.25}}>
            <div style={{width: 16, height: 16, borderRadius: 999, border: "1.5px solid var(--chesapeake-600)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: i < step ? "var(--chesapeake-600)" : "transparent"}}>
              {i < step && <HIcon type="check" size={10} />}
            </div>
            <div className="t-body-sm" style={{color: "var(--fg-1)"}}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

window.ScreenOnboarding = ScreenOnboarding;
