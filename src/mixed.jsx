// Two mixed directions combining the user's picks.
// Direction A = Hero energy-check (Home V1) + Family sketchbook (Onboarding V2) + Live preview (Finder V3)
// Direction B = Split intent (Home V5) + Zero onboarding (Home V5 of Onboarding) + Card deck (Finder V5)

const DirectionA = () => {
  const family = window.__family || "mixed";
  const familyNames = family === "toddler" ? "Sam & Nora" : family === "schoolage" ? "Ben & Cara" : "Mae & Theo";
  const familyLabel = family === "toddler" ? "2yo + 4yo" : family === "schoolage" ? "7yo + 10yo" : "4yo + 8yo";

  return (
    <div className="variations-scroll">
      <div className="variations-row">

        {/* ——— Step 1: Onboarding (family sketchbook) ——— */}
        <Variation num="01" title="Onboarding · Family sketchbook" subtitle="One editable page. Not a one-time thing — they'll come back and adjust.">
          <Phone>
            <div className="col" style={{flex:1, overflow:"hidden"}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="tiny mono ink-soft">TELL US ABOUT</div>
                <div className="serif" style={{fontSize: 20, color:"var(--chesapeake-800)"}}>Your family</div>
              </div>
              <div className="col gap-3 p-3" style={{flex:1, overflow:"hidden"}}>
                <div>
                  <div className="hand small ink-soft mb-2">home base</div>
                  <div className="block p-2 row gap-2"><Icon type="pin" size={14}/><span className="small">Bethesda, MD</span></div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">the kids</div>
                  <div className="row gap-2">
                    <div className="block p-2 col flex-1" style={{alignItems:"center"}}>
                      <div className="serif small">{familyNames.split(" & ")[0]}</div>
                      <div className="tiny mono ink-soft">{familyLabel.split(" + ")[0].replace("yo","")}</div>
                    </div>
                    <div className="block p-2 col flex-1" style={{alignItems:"center"}}>
                      <div className="serif small">{familyNames.split(" & ")[1]}</div>
                      <div className="tiny mono ink-soft">{familyLabel.split(" + ")[1].replace("yo","")}</div>
                    </div>
                    <div className="block-dashed p-2 col flex-1" style={{alignItems:"center"}}>
                      <Icon type="plus" size={14}/>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">usual energy</div>
                  <Battery level="med" size="lg"/>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">things to flag</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    <div className="chip on small">Stroller</div>
                    <div className="chip small">Nap friendly</div>
                    <div className="chip on small">Bathrooms</div>
                    <div className="chip small">No crowds</div>
                  </div>
                </div>
              </div>
              <div className="block-filled p-3 text-center medium" style={{margin:12, borderRadius:10}}>Save profile</div>
            </div>
            <Note style={{top: 210, right: -135, width: 125}}>
              editable forever.<br/>not a one-time thing.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/profile">
            <div className="p-4 col gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <Wordmark size={17}/>
                <div className="chip accent small">Save when you're ready</div>
              </div>
              <div className="serif mt-2" style={{fontSize: 24, color:"var(--chesapeake-800)"}}>Your family, in about 90 seconds</div>
              <div className="row gap-3 mt-2" style={{flex:1}}>
                <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">home base</div>
                  <div className="block p-2 row gap-2"><Icon type="pin" size={14}/><span className="small">Bethesda, MD</span></div>
                  <div className="hand small ink-soft mt-2">willing to drive</div>
                  <div className="row gap-1">
                    <div className="chip sand small">15m</div>
                    <div className="chip on small">30m</div>
                    <div className="chip sand small">60m</div>
                    <div className="chip sand small">90+</div>
                  </div>
                </div>
                <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">the kids</div>
                  <div className="row gap-2">
                    <div className="block-dashed p-2 col flex-1 text-center small">{familyNames.split(" & ")[0]}<br/><span className="tiny mono ink-soft">{familyLabel.split(" + ")[0]}</span></div>
                    <div className="block-dashed p-2 col flex-1 text-center small">{familyNames.split(" & ")[1]}<br/><span className="tiny mono ink-soft">{familyLabel.split(" + ")[1]}</span></div>
                    <div className="block-dashed p-2 col flex-1 text-center small"><Icon type="plus" size={14}/></div>
                  </div>
                  <div className="hand small ink-soft mt-2">usually we have…</div>
                  <Battery level="med" size="lg"/>
                </div>
                <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">things that matter</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    {["Stroller","Bathrooms","Food onsite","Shade","No crowds","Nap-friendly"].map(c=>(
                      <div key={c} className={`chip small ${["Stroller","Bathrooms"].includes(c)?"on":""}`}>{c}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="row gap-2 mt-2" style={{justifyContent:"flex-end"}}>
                <div className="block-filled p-2 px-4 small medium">Save profile</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— Step 2: Home (hero energy-check) ——— */}
        <Variation num="02" title="Home · Hero energy-check" subtitle="One question dominates the screen. Battery is the mental model.">
          <Phone showTabBar activeTab="home">
            <div className="p-4 col gap-3" style={{flex:1, background: "linear-gradient(180deg, var(--sand-100) 0%, var(--paper) 60%)"}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={18}/>
                <div className="row gap-2" style={{alignItems:"center"}}>
                  <Icon type="sun" size={16}/>
                  <span className="mono small">68°</span>
                </div>
              </div>
              <div className="hand small ink-soft mt-2">Good morning,</div>
              <div className="serif" style={{fontSize: 22, lineHeight: 1.15, color: "var(--chesapeake-800)"}}>
                What kind of Saturday are we having?
              </div>
              <div className="col gap-2 mt-3">
                <div className="block p-3 row gap-3" style={{alignItems:"center", background:"#fff"}}>
                  <Battery level="low" size="sm"/>
                  <div className="col" style={{flex:1}}>
                    <div className="medium">Low energy</div>
                    <div className="tiny ink-soft">Stroller, snacks, minimal driving</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
                <div className="block p-3 row gap-3" style={{alignItems:"center", background:"var(--crab-50)", borderColor: "var(--crab-500)"}}>
                  <Battery level="med" size="sm"/>
                  <div className="col" style={{flex:1}}>
                    <div className="medium">Medium</div>
                    <div className="tiny ink-soft">A real outing — happy tired kids</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
                <div className="block p-3 row gap-3" style={{alignItems:"center", background:"#fff"}}>
                  <Battery level="high" size="sm"/>
                  <div className="col" style={{flex:1}}>
                    <div className="medium">High</div>
                    <div className="tiny ink-soft">Let's make a day of it</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
              </div>
              <div className="mt-3 row gap-2" style={{alignItems:"center", justifyContent:"center"}}>
                <Icon type="bolt" size={14}/>
                <span className="small crab medium">Or show me something now →</span>
              </div>
            </div>
          </Phone>

          <Desktop url="deyewa.app">
            <div className="p-4 col gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <div className="row gap-3" style={{alignItems:"center"}}>
                  <Wordmark size={20}/>
                  <div className="row gap-3 ink-soft small">
                    <span>Explore</span><span>Saved</span><span>Plans</span>
                  </div>
                </div>
                <div className="chip sand">{familyNames} · {familyLabel}</div>
              </div>
              <div className="mt-4 text-center">
                <div className="hand small ink-soft">Saturday, April 18 · 68° partly sunny</div>
                <div className="serif mt-2" style={{fontSize: 36, color: "var(--chesapeake-800)", lineHeight:1.1}}>
                  What kind of Saturday<br/>are we having?
                </div>
              </div>
              <div className="row gap-3 mt-4" style={{justifyContent:"center"}}>
                {["low","med","high"].map((lvl,i)=>(
                  <div key={lvl} className="block p-3 col gap-2" style={{width: 150, alignItems:"center", background: i===1?"var(--crab-50)":"#fff", borderColor: i===1?"var(--crab-500)":"var(--sand-300)"}}>
                    <Battery level={lvl} size="lg"/>
                    <div className="medium" style={{textTransform:"capitalize"}}>{lvl==="med"?"Medium":lvl} energy</div>
                    <div className="tiny ink-soft text-center">
                      {lvl==="low" && "Close, simple, stroller"}
                      {lvl==="med" && "Real outing, happy tired"}
                      {lvl==="high" && "Pack the car, big day"}
                    </div>
                  </div>
                ))}
              </div>
              <div className="row gap-2 mt-4" style={{justifyContent:"center", alignItems:"center"}}>
                <div className="block-dashed p-2 px-4 small">
                  <Icon type="bolt" size={12}/> Right now mode
                </div>
                <span className="ink-soft small">or</span>
                <div className="block-dashed p-2 px-4 small">Build a weekend</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— Step 3: Energy Match Finder (live preview) ——— */}
        <Variation num="03" title="Match finder · Live preview" subtitle="After picking a battery level, the finder opens. Adjust anything, results update live.">
          <Phone>
            <div className="col" style={{flex:1}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="serif" style={{fontSize: 18, color:"var(--chesapeake-800)"}}>Match your Saturday</div>
                <div className="hand tiny ink-soft mt-1">Adjust anything — results update live below.</div>
              </div>
              <div className="p-3 col gap-3" style={{background:"var(--sand-100)", borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="row" style={{justifyContent:"space-between",alignItems:"center"}}>
                  <span className="hand small">energy</span>
                  <Battery level="med" size="sm"/>
                </div>
                <div className="row" style={{justifyContent:"space-between",alignItems:"center"}}>
                  <span className="hand small">drive</span>
                  <span className="mono small">30 min</span>
                </div>
                <div className="row" style={{justifyContent:"space-between",alignItems:"center"}}>
                  <span className="hand small">weather</span>
                  <span className="small"><Icon type="sun" size={12}/> out ok</span>
                </div>
              </div>
              <div className="p-3 col gap-2" style={{flex:1, overflow:"hidden"}}>
                <div className="row" style={{justifyContent:"space-between",alignItems:"center"}}>
                  <div className="tiny mono ink-soft">7 MATCHES · TOP 3</div>
                  <div className="tiny crab hand">live ↻</div>
                </div>
                {[["Kinder Farm Park","22 min","low"],["Brookside Gardens","18 min","low"],["Rockville Town Sq","8 min","med"]].map(([n,t,l],i)=>(
                  <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                    <div className="block-img" style={{width:36,height:36}}/>
                    <div className="flex-1 col">
                      <div className="small medium">{n}</div>
                      <div className="tiny ink-soft mono">{t}</div>
                    </div>
                    <Battery level={l} size="sm"/>
                  </div>
                ))}
              </div>
              <div className="p-3 block-accent text-center medium" style={{borderRadius:10, margin:12, marginTop:0}}>See all 7 →</div>
            </div>
            <Note style={{top: 50, right: -135, width:125}}>
              no "submit".<br/>feels like a<br/>dashboard.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/match">
            <div className="row" style={{flex:1}}>
              <div className="col p-3 gap-3" style={{width: 220, background:"var(--sand-100)", borderRight:"1.5px solid var(--sand-300)"}}>
                <Wordmark size={15}/>
                <div className="serif small mt-1">Energy match</div>
                <div>
                  <div className="hand small ink-soft mb-1">energy</div>
                  <Battery level="med" size="lg"/>
                </div>
                <div>
                  <div className="hand small ink-soft mb-1">drive · 30 min</div>
                  <div style={{height: 4, background:"var(--sand-300)", borderRadius:999, position:"relative"}}>
                    <div style={{width:"50%", height:"100%", background:"var(--crab-500)", borderRadius:999}}/>
                    <div style={{position:"absolute", left:"50%", top:-6, width:16,height:16, background:"var(--crab-500)", border:"2px solid var(--ink)", borderRadius:999, transform:"translateX(-50%)"}}/>
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-1">who's along</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    <div className="chip on tiny">{familyNames.split(" & ")[0]} {familyLabel.split(" + ")[0].replace("yo","")}</div>
                    <div className="chip on tiny">{familyNames.split(" & ")[1]} {familyLabel.split(" + ")[1].replace("yo","")}</div>
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-1">indoor / out</div>
                  <div className="row gap-1">
                    <div className="chip tiny"><Icon type="sun" size={9}/> out</div>
                    <div className="chip on tiny">mix</div>
                    <div className="chip tiny"><Icon type="home" size={9}/> in</div>
                  </div>
                </div>
              </div>
              <div className="col p-3 gap-2" style={{flex:1}}>
                <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                  <div className="serif" style={{fontSize:20, color:"var(--chesapeake-800)"}}>7 spots match</div>
                  <div className="hand small crab">updates live ↻</div>
                </div>
                <div className="hand small ink-soft">Drop energy to low → 12 spots. Extend drive to 60 → 19 spots.</div>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:6}}>
                  {[
                    ["Kinder Farm Park","22 min · low effort","low"],
                    ["Brookside Gardens","18 min · tulips","low"],
                    ["Rockville Town Sq","8 min · easy win","med"],
                    ["Patapsco Valley","35 min · trail","med"],
                  ].map(([n,s,l],i)=>(
                    <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                      <div className="block-img" style={{width:40,height:40}}/>
                      <div className="flex-1 col">
                        <div className="small medium">{n}</div>
                        <div className="tiny ink-soft">{s}</div>
                      </div>
                      <Battery level={l} size="sm"/>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

      </div>
    </div>
  );
};

const DirectionB = () => {
  return (
    <div className="variations-scroll">
      <div className="variations-row">

        {/* ——— Step 1: Zero onboarding ——— */}
        <Variation num="01" title="Onboarding · Zero onboarding" subtitle="No quiz. Two fields. Account later. First session IS the planner.">
          <Phone>
            <div className="col" style={{flex:1, background:"var(--paper)"}}>
              <div className="p-4">
                <Wordmark size={18}/>
              </div>
              <div className="p-4 col gap-3" style={{flex:1, justifyContent:"center"}}>
                <div className="serif" style={{fontSize: 28, lineHeight:1.1, color:"var(--chesapeake-800)"}}>
                  A great Saturday,<br/>already planned.
                </div>
                <div className="hand ink-soft" style={{fontSize: 14}}>
                  No account yet. Tell us the ages, we'll show you what's worth the drive.
                </div>
                <div className="mt-3 col gap-2">
                  <div className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                    <Icon type="user" size={14}/>
                    <span className="tiny ink-soft">Kids' ages (e.g. 4, 8)</span>
                  </div>
                  <div className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                    <Icon type="pin" size={14}/>
                    <span className="tiny ink-soft">Where are you today?</span>
                  </div>
                </div>
                <div className="block-accent p-3 text-center medium mt-2" style={{borderRadius:10}}>
                  Plan my Saturday →
                </div>
                <div className="hand ink-soft small text-center mt-2">save to your phone — no email needed</div>
              </div>
              <div className="p-4 text-center small ink-soft" style={{borderTop:"1px dashed var(--sand-300)"}}>
                already have an account? <span style={{textDecoration:"underline"}}>sign in</span>
              </div>
            </div>
          </Phone>

          <Desktop url="deyewa.app">
            <div style={{flex:1, position:"relative", background:"var(--chesapeake-600)", color:"#fff"}}>
              <div className="p-4 row" style={{justifyContent:"space-between"}}>
                <Wordmark size={18} color="#fff"/>
                <div className="small" style={{opacity:.8}}>sign in →</div>
              </div>
              <div className="p-5 col gap-3" style={{maxWidth: 480, margin:"40px auto 0"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>FIRST TIME HERE</div>
                <div className="serif" style={{fontSize: 44, lineHeight:1.05}}>
                  A great Saturday,<br/>already planned.
                </div>
                <div className="hand" style={{fontSize: 15, opacity:.9, maxWidth: 380}}>
                  Two fields, ten seconds. We'll show you what's worth the drive before you even make an account.
                </div>
                <div className="row gap-2 mt-3">
                  <div className="block p-3 flex-1" style={{background:"rgba(255,255,255,0.15)", borderColor:"rgba(255,255,255,0.4)", color:"#fff"}}>
                    <div className="tiny" style={{opacity:.75}}>KIDS' AGES</div>
                    <div className="medium mono">4, 8</div>
                  </div>
                  <div className="block p-3 flex-1" style={{background:"rgba(255,255,255,0.15)", borderColor:"rgba(255,255,255,0.4)", color:"#fff"}}>
                    <div className="tiny" style={{opacity:.75}}>ZIP CODE</div>
                    <div className="medium mono">20814</div>
                  </div>
                </div>
                <div className="block-accent p-3 text-center medium mt-2" style={{borderRadius:10}}>
                  Plan my Saturday →
                </div>
              </div>
              <img src="assets/lighthouse.svg" style={{position:"absolute", right: 20, bottom: 10, width: 120, opacity:.5}}/>
            </div>
          </Desktop>
        </Variation>

        {/* ——— Step 2: Split intent home ——— */}
        <Variation num="02" title="Home · Split intent" subtitle="Two doors: plan ahead vs. need it now. No third option.">
          <Phone showTabBar activeTab="home">
            <div className="col" style={{flex:1}}>
              <div className="p-3">
                <div className="tiny mono ink-soft">HI MAYA · SATURDAY</div>
                <div className="serif mt-1" style={{fontSize: 18, color:"var(--chesapeake-800)"}}>Which kind of day?</div>
              </div>
              <div className="col gap-3 p-3" style={{flex:1}}>
                <div className="block p-3 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="cal" size={20}/>
                  <div className="serif" style={{fontSize: 20}}>Plan ahead</div>
                  <div className="small" style={{opacity:.85}}>Answer 4 questions. Get 5 perfect-fit outings.</div>
                  <div className="tiny mono mt-2" style={{opacity:.75}}>≈ 20 SEC</div>
                </div>
                <div className="block p-3 col gap-2" style={{background:"var(--crab-500)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="bolt" size={20}/>
                  <div className="serif" style={{fontSize: 20}}>Right now</div>
                  <div className="small" style={{opacity:.9}}>Nearby, low-prep, weather-aware. Out the door in 15.</div>
                  <div className="tiny mono mt-2" style={{opacity:.8}}>≈ 3 SEC</div>
                </div>
              </div>
              <div className="p-3 row gap-2" style={{borderTop:"1px dashed var(--sand-300)"}}>
                <div className="chip sand small">6 saved</div>
                <div className="chip sand small">2 plans</div>
              </div>
            </div>
          </Phone>

          <Desktop url="deyewa.app">
            <div className="col p-4 gap-4" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={18}/>
                <div className="chip sand">Maya</div>
              </div>
              <div className="text-center mt-2">
                <div className="hand ink-soft small">Saturday morning · 68°</div>
                <div className="serif mt-1" style={{fontSize: 30, color:"var(--chesapeake-800)"}}>Which kind of day are we having?</div>
              </div>
              <div className="row gap-3 mt-2" style={{flex:1}}>
                <div className="block p-4 col gap-3" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="cal" size={28}/>
                  <div className="serif" style={{fontSize: 26}}>Plan ahead</div>
                  <div className="small" style={{opacity:.9, lineHeight:1.5}}>Four quick questions. We'll hand-pick 5 outings that actually fit.</div>
                  <div className="mt-3 row gap-2"><Battery level="med" size="sm"/><span className="tiny mono" style={{opacity:.8}}>20 SEC · START →</span></div>
                </div>
                <div className="block p-4 col gap-3" style={{background:"var(--crab-500)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="bolt" size={28}/>
                  <div className="serif" style={{fontSize: 26}}>Right now</div>
                  <div className="small" style={{opacity:.95, lineHeight:1.5}}>You're already in the car / on the couch. We'll use saved prefs + today's weather.</div>
                  <div className="mt-3 row gap-2"><Icon type="sun" size={14}/><span className="tiny mono" style={{opacity:.85}}>3 SEC · GO →</span></div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— Step 3: Card deck finder ——— */}
        <Variation num="03" title="Match finder · Card deck" subtitle="Tapping 'Plan ahead' flips through questions like a physical deck.">
          <Phone>
            <div className="col p-4" style={{flex:1, background:"var(--sand-100)"}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div className="small ink-soft">close</div>
                <div className="tiny mono ink-soft">CARD 2 OF 4</div>
              </div>
              <div style={{flex:1, position:"relative", marginTop:20}}>
                <div className="block" style={{position:"absolute", inset:0, transform:"rotate(4deg) translate(8px, 8px)", background:"var(--paper)", zIndex:1, opacity:.5}}/>
                <div className="block" style={{position:"absolute", inset:0, transform:"rotate(-2deg) translate(-4px, 4px)", background:"var(--paper)", zIndex:2, opacity:.8}}/>
                <div className="block p-4 col gap-3" style={{position:"absolute", inset:0, background:"#fff", zIndex:3, boxShadow:"var(--shadow-md)"}}>
                  <div className="tiny mono ink-soft">ENERGY</div>
                  <div className="serif" style={{fontSize: 22, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                    How's your tank<br/>this morning?
                  </div>
                  <div className="col gap-2 mt-2">
                    <div className="block p-2 row gap-2" style={{background:"var(--sand-100)", alignItems:"center"}}>
                      <Battery level="low" size="sm"/>
                      <div className="small flex-1">Low — keep it tiny</div>
                    </div>
                    <div className="block p-2 row gap-2" style={{background:"var(--crab-50)", borderColor:"var(--crab-500)", alignItems:"center"}}>
                      <Battery level="med" size="sm"/>
                      <div className="small flex-1 medium">Medium — happy tired</div>
                      <Icon type="check" size={14}/>
                    </div>
                    <div className="block p-2 row gap-2" style={{background:"var(--sand-100)", alignItems:"center"}}>
                      <Battery level="high" size="sm"/>
                      <div className="small flex-1">High — make a day of it</div>
                    </div>
                  </div>
                  <div className="hand small ink-soft text-center mt-auto">swipe left / right →</div>
                </div>
              </div>
              <div className="row gap-1 mt-3" style={{justifyContent:"center"}}>
                {[1,1,0,0].map((o,i)=><div key={i} style={{width:8,height:8,borderRadius:999,background: o?"var(--crab-500)":"var(--sand-400)"}}/>)}
              </div>
            </div>
            <Note style={{top: 60, right: -135, width:125}}>
              cards feel small<br/>& finishable.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/match">
            <div className="col p-4" style={{flex:1, background:"linear-gradient(180deg, var(--sand-100), var(--paper))", alignItems:"center"}}>
              <div className="row" style={{justifyContent:"space-between", width:"100%"}}>
                <Wordmark size={17}/>
                <div className="tiny mono ink-soft">2 OF 4 · ENERGY</div>
              </div>
              <div style={{position:"relative", width: 360, height: 260, marginTop: 30}}>
                <div className="block" style={{position:"absolute", inset:0, transform:"rotate(5deg) translate(16px, 8px)", background:"var(--paper)", zIndex:1, opacity:.5}}/>
                <div className="block" style={{position:"absolute", inset:0, transform:"rotate(-3deg) translate(-8px, 4px)", background:"var(--paper)", zIndex:2, opacity:.85}}/>
                <div className="block p-4 col gap-3" style={{position:"absolute", inset:0, background:"#fff", zIndex:3, boxShadow:"var(--shadow-md)"}}>
                  <div className="tiny mono ink-soft">ENERGY</div>
                  <div className="serif" style={{fontSize: 26, lineHeight:1.1, color:"var(--chesapeake-800)"}}>
                    How's your tank<br/>this morning?
                  </div>
                  <div className="row gap-2 mt-2">
                    {["low","med","high"].map((l,i)=>(
                      <div key={l} className="block p-2 col flex-1 gap-1" style={{alignItems:"center", background: i===1?"var(--crab-50)":"#fff", borderColor: i===1?"var(--crab-500)":"var(--ink)"}}>
                        <Battery level={l} size="sm"/>
                        <div className="tiny medium" style={{textTransform:"capitalize"}}>{l==="med"?"medium":l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="hand small ink-soft text-center mt-auto">← prev · next →</div>
                </div>
              </div>
              <div className="row gap-2 mt-5" style={{alignItems:"center"}}>
                <div style={{width:36,height:36,borderRadius:999,background:"#fff",border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon type="arrow" size={14} style={{transform:"rotate(180deg)"}}/></div>
                <div className="row gap-1">
                  {[1,1,0,0].map((o,i)=><div key={i} style={{width:10,height:10,borderRadius:999,background: o?"var(--crab-500)":"var(--sand-400)"}}/>)}
                </div>
                <div style={{width:36,height:36,borderRadius:999,background:"var(--crab-500)", color:"#fff", border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon type="arrow" size={14}/></div>
              </div>
            </div>
          </Desktop>
        </Variation>

      </div>
    </div>
  );
};

window.DirectionA = DirectionA;
window.DirectionB = DirectionB;
