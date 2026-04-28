// Direction B — Consolidated flow: results · detail · day-of · saved (empty + power) · post-outing
// Visual language: chesapeake/crab solid blocks, stacked-deck metaphor, tight mono eyebrows,
// serif headlines, 2-door decision pattern, hand notes for context.

const SectionHeader = ({eyebrow, h2, p}) => (
  <div className="section-intro" style={{padding:"8px 0 16px"}}>
    <div className="eyebrow">{eyebrow}</div>
    <h2>{h2}</h2>
    <p>{p}</p>
  </div>
);

const DirectionBFull = () => {
  return (
    <div className="variations-scroll">
      <SectionHeader
        eyebrow="DIRECTION B · CONSOLIDATED FLOW"
        h2="Split intent · card deck · worth-the-drive"
        p="End-to-end in one style: solid color blocks for decisions, stacked deck metaphor for choices, mono labels and serif headlines. Each screen below is the chosen variant from our last round, restyled to match."
      />
      <div className="variations-row">

        {/* ——— 04 Results ——— */}
        <Variation num="04" title="Results · 5 Saturdays worth your drive" subtitle="Stack-ranked deck-style cards. Solid chesapeake context strip up top, crab swap action.">
          <Phone showTabBar activeTab="home">
            <div className="col" style={{flex:1}}>
              <div className="p-3" style={{background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>SATURDAY · 68° · MED ENERGY · 4, 8</div>
                <div className="serif mt-1" style={{fontSize:20, lineHeight:1.1}}>5 Saturdays worth your drive</div>
              </div>
              <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden", background:"var(--paper)"}}>
                {[
                  ["Kinder Farm Park","Working farm + hayride","22 min","Outdoor + medium energy + ages 4,8 → low-meltdown win.","★★★★★", true],
                  ["Brookside Gardens","Tulips peak this week","18 min","Stroller-flat, free, 90 min is plenty.","★★★★☆", false],
                  ["B&O Railroad","Engine kid heaven, indoor","35 min","Rain backup if it rolls in by 11.","★★★★☆", false],
                ].map(([n,desc,t,why,score,top],i)=>(
                  <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"flex-start", position:"relative", borderColor: top?"var(--crab-500)":"var(--ink)", borderWidth: top?2:1.5}}>
                    {top && <div style={{position:"absolute", top:-8, right:8, background:"var(--crab-500)", color:"#fff", fontSize:9, padding:"2px 6px", borderRadius:3, fontFamily:"var(--font-mono)", letterSpacing:"0.1em"}}>TOP PICK</div>}
                    <div className="block-img" style={{width:56, height:56, flexShrink:0}}/>
                    <div className="col flex-1 gap-1">
                      <div className="row" style={{justifyContent:"space-between"}}>
                        <div className="serif small">{n}</div>
                        <div className="tiny crab">{score}</div>
                      </div>
                      <div className="tiny ink-soft">{desc}</div>
                      <div className="row gap-1 mt-1" style={{alignItems:"center"}}>
                        <Icon type="car" size={10}/><span className="tiny mono">{t}</span>
                      </div>
                      <div className="hand tiny" style={{color:"var(--chesapeake-700)"}}>{why}</div>
                    </div>
                  </div>
                ))}
                <div className="block-dashed p-2 text-center tiny ink-soft">2 more ↓ · swap any ↻</div>
              </div>
              <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
                <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>Save this plan</div>
              </div>
            </div>
            <Note style={{top: 90, right: -140, width:130}}>
              "why this one"<br/>= the trust line.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/results">
            <div className="col" style={{flex:1}}>
              <div className="p-3 row" style={{background:"var(--chesapeake-600)", color:"#fff", justifyContent:"space-between", alignItems:"center"}}>
                <div className="col">
                  <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>SATURDAY MORNING · 68° · LOW-ENERGY · AGES 4, 8</div>
                  <div className="serif" style={{fontSize:26, lineHeight:1.1, marginTop:2}}>5 Saturdays worth your drive</div>
                </div>
                <div className="chip small" style={{borderColor:"rgba(255,255,255,0.5)", background:"rgba(255,255,255,0.15)", color:"#fff"}}>refresh all ↻</div>
              </div>
              <div className="p-4 col gap-3" style={{flex:1}}>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, flex:1}}>
                  {[
                    ["Kinder Farm Park","Working farm + hayride","22 min","Outdoor + medium energy + ages 4,8 → low-meltdown win.","★★★★★", true],
                    ["Brookside Gardens","Tulips peak this week","18 min","Stroller-flat, free, 90 min is plenty.","★★★★☆", false],
                    ["B&O Railroad","Engine kid heaven","35 min","Indoor backup if rain rolls in.","★★★★☆", false],
                    ["Patapsco Valley","Stream + short trail","35 min","Real outing without a real drive.","★★★★☆", false],
                  ].map(([n,desc,t,why,score,top],i)=>(
                    <div key={i} className="block p-3 row gap-3" style={{background:"#fff", borderColor: top?"var(--crab-500)":"var(--ink)", borderWidth: top?2:1.5, position:"relative"}}>
                      {top && <div style={{position:"absolute", top:-10, right:12, background:"var(--crab-500)", color:"#fff", fontSize:10, padding:"2px 8px", borderRadius:3, fontFamily:"var(--font-mono)", letterSpacing:"0.1em"}}>TOP PICK</div>}
                      <div className="block-img" style={{width:80, height:80, flexShrink:0}}/>
                      <div className="col flex-1 gap-1">
                        <div className="row" style={{justifyContent:"space-between"}}>
                          <div className="serif small">{n}</div>
                          <div className="tiny crab">{score}</div>
                        </div>
                        <div className="tiny ink-soft">{desc}</div>
                        <div className="row gap-2"><Icon type="car" size={10}/><span className="tiny mono">{t}</span></div>
                        <div className="hand tiny" style={{color:"var(--chesapeake-700)"}}>{why}</div>
                        <div className="tiny" style={{color:"var(--crab-600)", textDecoration:"underline", marginTop:2}}>swap this one ↻</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="row gap-2" style={{justifyContent:"flex-end"}}>
                  <div className="chip sand small">widen drive →</div>
                  <div className="block-accent p-2 px-4 small medium">Save this plan →</div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— 05 Outing Detail ——— */}
        <Variation num="05" title="Outing detail · Parent Intel page" subtitle="Hero · 10-field spec grid · parent tags · editorial. Solid chesapeake hero band keeps trust signals tight.">
          <Phone>
            <div className="col" style={{flex:1, overflow:"hidden"}}>
              <div className="p-3 row gap-2" style={{alignItems:"center", background:"var(--chesapeake-600)", color:"#fff"}}>
                <Icon type="arrow" size={14} style={{transform:"rotate(180deg)"}}/>
                <span className="small flex-1" style={{opacity:.85}}>back to results</span>
                <Icon type="heart" size={16}/>
              </div>
              <div className="col" style={{flex:1, overflow:"hidden"}}>
                <div className="block-img" style={{height:140, borderRadius:0, borderLeft:0, borderRight:0, borderTop:0}}/>
                <div className="p-3 col gap-2">
                  <div className="serif" style={{fontSize:20, color:"var(--chesapeake-800)", lineHeight:1.15}}>Kinder Farm Park</div>
                  <div className="hand small" style={{color:"var(--chesapeake-700)", lineHeight:1.4}}>
                    The working farm that actually respects parents' time.
                  </div>
                  <div className="row gap-1 mt-1">
                    <div className="chip small"><Icon type="car" size={9}/> 22 min</div>
                    <div className="chip small">ages 3–9</div>
                    <div className="chip sage small">free</div>
                  </div>
                  <div className="block p-2 col gap-1 mt-3" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)"}}>
                    <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>PARENT INTEL · 10 OF 10</div>
                    <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:4, marginTop:4}}>
                      {[
                        ["bathrooms","yes, clean"],
                        ["stroller","yes"],
                        ["parking","free"],
                        ["nursing","yes"],
                        ["food","picnic only"],
                        ["rain backup","no"],
                        ["visit length","1–2 hrs"],
                        ["crowd today","low"],
                        ["best ages","3–9 shine"],
                        ["meltdown exit","easy"],
                      ].map(([k,v])=>(
                        <div key={k} className="col" style={{padding:"3px 4px", borderBottom:"1px dashed rgba(255,255,255,0.2)"}}>
                          <div className="tiny" style={{fontSize:8, textTransform:"uppercase", letterSpacing:"0.08em", opacity:.6}}>{k}</div>
                          <div className="tiny medium" style={{fontSize:11}}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="tiny mono ink-soft mt-3">REAL-PARENT TAGS</div>
                  <div className="row gap-1 mt-1" style={{flexWrap:"wrap"}}>
                    <div className="chip sage small">Quiet win · 23</div>
                    <div className="chip small">Would repeat · 31</div>
                    <div className="chip small">Skip if tired · 8</div>
                  </div>
                  <div className="tiny mono ink-soft mt-3">WHAT TO EXPECT</div>
                  <div className="hand tiny" style={{color:"var(--ink-soft)", lineHeight:1.5}}>
                    Park at the visitor center — the goat barn is the obvious first stop. Then the short trail down to the chickens. Under a mile, stroller-fine, and the kids will ask to come back.
                  </div>
                </div>
              </div>
              <div className="p-3 row gap-2" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
                <div className="chip sand small"><Icon type="heart" size={10}/></div>
                <div className="chip sand small"><Icon type="pin" size={10}/></div>
                <div className="block-accent p-2 px-4 small medium flex-1 text-center" style={{borderRadius:8}}>Plan my day →</div>
              </div>
            </div>
            <Note style={{top: 240, right: -140, width:130}}>
              spec sheet vibe.<br/>not a brochure.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/place/kinder-farm">
            <div className="col" style={{flex:1, overflow:"hidden"}}>
              <div className="block-img" style={{height:180, borderRadius:0, borderLeft:0, borderRight:0, borderTop:0}}/>
              <div className="p-4 col gap-2" style={{flex:1, overflow:"hidden"}}>
                <div className="row gap-3" style={{alignItems:"flex-end"}}>
                  <div className="serif" style={{fontSize:32, color:"var(--chesapeake-800)", lineHeight:1}}>Kinder Farm Park</div>
                  <div className="hand" style={{color:"var(--chesapeake-700)", paddingBottom:4}}>The working farm that respects parents' time.</div>
                </div>
                <div className="row gap-2">
                  <div className="chip small"><Icon type="car" size={10}/> 22 min</div>
                  <div className="chip small">ages 3–9</div>
                  <div className="chip sage small">free</div>
                  <div className="chip small">1–2 hrs</div>
                </div>
                <div className="row gap-3 mt-2" style={{flex:1}}>
                  <div className="block p-3 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)", flex:2}}>
                    <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>PARENT INTEL · THE 10 THINGS YOU'D GOOGLE</div>
                    <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginTop:4}}>
                      {[
                        ["bathrooms","yes, clean"],
                        ["stroller","yes, full loop"],
                        ["parking","free lot"],
                        ["nursing area","yes"],
                        ["food","picnic only"],
                        ["rain backup","no — indoor pivot needed"],
                        ["visit length","1–2 hrs"],
                        ["crowd today","low"],
                        ["best ages","3–9 shine, 10+ may be bored"],
                        ["meltdown exit","easy — short loops"],
                      ].map(([k,v])=>(
                        <div key={k} className="row gap-2" style={{padding:"4px 0", borderBottom:"1px dashed rgba(255,255,255,0.2)"}}>
                          <div className="tiny" style={{textTransform:"uppercase", letterSpacing:"0.05em", width:90, opacity:.65, fontSize:10}}>{k}</div>
                          <div className="tiny medium" style={{fontSize:12}}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="block p-3 col gap-2" style={{background:"#fff", flex:1}}>
                    <div className="tiny mono ink-soft">REAL-PARENT TAGS</div>
                    <div className="col gap-1">
                      <div className="chip sage small" style={{justifyContent:"space-between"}}><span>Quiet win</span><span className="mono tiny">23</span></div>
                      <div className="chip small" style={{justifyContent:"space-between"}}><span>Would repeat</span><span className="mono tiny ink-soft">31</span></div>
                      <div className="chip small" style={{justifyContent:"space-between"}}><span>Bring more snacks</span><span className="mono tiny ink-soft">12</span></div>
                      <div className="chip small" style={{justifyContent:"space-between"}}><span>Skip if tired</span><span className="mono tiny ink-soft">8</span></div>
                    </div>
                    <div className="tiny mono ink-soft mt-2">WHAT TO EXPECT</div>
                    <div className="hand tiny" style={{lineHeight:1.5}}>
                      Park at the visitor center. Goat barn first, short trail to the chickens, back via the playground if the kids still have it.
                    </div>
                  </div>
                </div>
                <div className="row gap-2 mt-2">
                  <div className="chip sand small"><Icon type="heart" size={10}/> save</div>
                  <div className="chip sand small"><Icon type="pin" size={10}/> directions</div>
                  <div className="chip sand small">share</div>
                  <div className="block-accent p-2 px-4 small medium" style={{borderRadius:8, marginLeft:"auto"}}>Plan my day →</div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— 06 Day-of ——— */}
        <Variation num="06" title="Day-of · Leave-by countdown" subtitle="Calm, not a stopwatch. Big number. Pack list. Itinerary. One-tap backup.">
          <Phone showStatusBar>
            <div className="col" style={{flex:1, background:"var(--paper)"}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="tiny mono ink-soft">SATURDAY · KINDER FARM</div>
                <div className="serif" style={{fontSize:16, color:"var(--chesapeake-800)"}}>Today's plan</div>
              </div>
              <div className="p-4 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>LEAVE BY</div>
                <div className="serif" style={{fontSize:52, lineHeight:1}}>9:42</div>
                <div className="hand small" style={{opacity:.9}}>to make the 10:00 opening with breathing room.</div>
              </div>
              <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden"}}>
                <div className="tiny mono ink-soft">PACK · WEATHER-AWARE</div>
                <div className="col gap-1">
                  {[
                    [true,"snacks for two + extra"],
                    [true,"sunscreen (UV 7 today)"],
                    [false,"light jacket — 62° at 10"],
                    [false,"stroller (loop is short)"],
                  ].map(([on,t],i)=>(
                    <div key={i} className="row gap-2" style={{alignItems:"center"}}>
                      <div style={{width:16,height:16, border:"1.5px solid var(--ink)", borderRadius:4, background: on?"var(--chesapeake-600)":"#fff", display:"flex", alignItems:"center", justifyContent:"center"}}>
                        {on && <Icon type="check" size={12}/>}
                      </div>
                      <span className="small" style={{textDecoration: on?"line-through":"none", opacity: on?0.5:1}}>{t}</span>
                    </div>
                  ))}
                </div>
                <div className="tiny mono ink-soft mt-2">MINI-ITINERARY</div>
                <div className="col gap-1">
                  {["9:50 arrive · 10 min buffer","10:00 goat barn","11:00 short trail loop","11:45 head home"].map((s,i)=>(
                    <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                      <span className="mono tiny ink-soft" style={{width:32}}>{s.slice(0,5)}</span>
                      <span className="small flex-1">{s.slice(8)}</span>
                    </div>
                  ))}
                </div>
                <div className="block p-2 row gap-2 mt-1" style={{background:"var(--crab-50)", borderColor:"var(--crab-500)", alignItems:"center"}}>
                  <Icon type="cloud" size={14}/>
                  <div className="tiny flex-1" style={{color:"var(--crab-700)"}}>backup if rain by 11 →</div>
                  <span className="tiny medium crab">B&amp;O Railroad</span>
                </div>
              </div>
              <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
                <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>We're heading out →</div>
              </div>
            </div>
            <Note style={{top: 120, right: -135, width:125}}>
              big calm number.<br/>not a stopwatch.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/today">
            <div className="row" style={{flex:1}}>
              <div className="col p-4 gap-3" style={{flex:1.2, background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>SATURDAY · KINDER FARM PARK</div>
                <div className="serif" style={{fontSize:96, lineHeight:1}}>9:42</div>
                <div className="hand" style={{fontSize:16, opacity:.9}}>Leave by 9:42 to arrive in time for the 10:00 opening.</div>
                <div className="row gap-1 mt-2">
                  <div className="chip small" style={{borderColor:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.15)", color:"#fff"}}><Icon type="car" size={10}/> 22 min</div>
                  <div className="chip small" style={{borderColor:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.15)", color:"#fff"}}><Icon type="sun" size={10}/> 62°</div>
                  <div className="chip small" style={{borderColor:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.15)", color:"#fff"}}>UV 7</div>
                </div>
                <div className="block-accent p-3 text-center medium mt-auto" style={{borderRadius:10}}>We're heading out →</div>
              </div>
              <div className="col p-4 gap-3" style={{flex:1}}>
                <div className="tiny mono ink-soft">PACK</div>
                <div className="col gap-1">
                  {[[true,"snacks + extra"],[true,"sunscreen (UV 7)"],[false,"light jacket — 62° at 10"],[false,"stroller — loop is short"]].map(([on,t],i)=>(
                    <div key={i} className="row gap-2" style={{alignItems:"center"}}>
                      <div style={{width:14,height:14, border:"1.5px solid var(--ink)", borderRadius:3, background: on?"var(--chesapeake-600)":"#fff"}}/>
                      <span className="small" style={{opacity: on?0.5:1, textDecoration: on?"line-through":"none"}}>{t}</span>
                    </div>
                  ))}
                </div>
                <div className="tiny mono ink-soft mt-2">ITINERARY</div>
                <div className="col gap-1">
                  {["9:50 arrive · 10 min buffer","10:00 goat barn","11:00 short trail loop","11:45 head home"].map((s,i)=>(
                    <div key={i} className="block p-2 row gap-2" style={{background:"#fff"}}>
                      <span className="mono tiny ink-soft" style={{width:36}}>{s.slice(0,5)}</span>
                      <span className="small flex-1">{s.slice(8)}</span>
                    </div>
                  ))}
                </div>
                <div className="block p-2 row gap-2 mt-2" style={{background:"var(--crab-50)", borderColor:"var(--crab-500)", alignItems:"center"}}>
                  <Icon type="cloud" size={14}/>
                  <div className="tiny flex-1" style={{color:"var(--crab-700)"}}>backup if rain by 11 →</div>
                  <span className="tiny medium crab">B&amp;O Railroad</span>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— 07a Saved + Plans · EMPTY ——— */}
        <Variation num="07a" title="Saved · First-time empty" subtitle="Inviting — 'your Maryland playbook starts here.' Two-door language (find / import).">
          <Phone showTabBar activeTab="saved">
            <div className="col" style={{flex:1}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="row gap-2" style={{alignItems:"baseline"}}>
                  <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:2}}>Saved</div>
                  <div className="small ink-soft">Plans</div>
                </div>
              </div>
              <div className="col gap-3 p-4" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
                <img src="assets/compass.svg" style={{width:60, opacity:0.5}}/>
                <div className="serif text-center" style={{fontSize:20, color:"var(--chesapeake-800)", lineHeight:1.2}}>
                  Your Maryland<br/>playbook starts here.
                </div>
                <div className="hand small ink-soft text-center" style={{maxWidth:220}}>
                  Save outings over time — filters get useful around 10 saves.
                </div>
                <div className="col gap-2 mt-2" style={{width:"100%"}}>
                  <div className="block p-3 row gap-2" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)"}}>
                    <Icon type="search" size={16}/>
                    <div className="small flex-1">Find something to save</div>
                    <Icon type="arrow" size={14}/>
                  </div>
                  <div className="block-dashed p-2 row gap-2" style={{alignItems:"center"}}>
                    <Icon type="sparkle" size={14}/>
                    <div className="tiny flex-1 ink-soft hand">or — import a seasonal playbook</div>
                  </div>
                </div>
              </div>
            </div>
            <Note style={{top: 180, right: -140, width:130}}>
              empty ≠ blank.<br/>still aspirational.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/saved">
            <div className="col p-4 gap-3" style={{flex:1}}>
              <div className="row gap-3" style={{alignItems:"baseline"}}>
                <div className="serif" style={{fontSize:24, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:4}}>Saved outings</div>
                <div className="medium ink-soft small">Plans</div>
              </div>
              <div className="col gap-4" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
                <img src="assets/compass.svg" style={{width:90, opacity:0.5}}/>
                <div className="serif text-center" style={{fontSize:34, color:"var(--chesapeake-800)", lineHeight:1.05}}>
                  Your Maryland<br/>playbook starts here.
                </div>
                <div className="hand text-center ink-soft" style={{maxWidth:440, lineHeight:1.5, fontSize:15}}>
                  Save outings and we'll learn what your family likes. Around 10 saves, filters + seasonal playbooks unlock and this becomes the family's go-to list.
                </div>
                <div className="row gap-3 mt-3">
                  <div className="block p-4 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)", width:220}}>
                    <Icon type="search" size={22}/>
                    <div className="serif" style={{fontSize:18}}>Find something</div>
                    <div className="tiny mono" style={{opacity:.75, letterSpacing:"0.1em"}}>20 SEC · QUIZ →</div>
                  </div>
                  <div className="block p-4 col gap-2" style={{background:"var(--crab-500)", color:"#fff", borderColor:"var(--ink)", width:220}}>
                    <Icon type="sparkle" size={22}/>
                    <div className="serif" style={{fontSize:18}}>Import a playbook</div>
                    <div className="tiny mono" style={{opacity:.8, letterSpacing:"0.1em"}}>CHERRY BLOSSOM · CRAB SEASON</div>
                  </div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— 07b Saved + Plans · POWER USER ——— */}
        <Variation num="07b" title="Saved · 23 outings + 4 plans" subtitle="Seasonal playbooks strip, filters sidebar, most-loved patterns. The personal Maryland playbook.">
          <Phone showTabBar activeTab="saved">
            <div className="col" style={{flex:1}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="row gap-2" style={{alignItems:"baseline"}}>
                  <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:2}}>Saved · 23</div>
                  <div className="small ink-soft">Plans · 4</div>
                </div>
              </div>
              <div className="p-3" style={{background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em", marginBottom:6}}>SEASONAL PLAYBOOKS</div>
                <div className="row gap-2" style={{overflow:"hidden"}}>
                  {[["Cherry Blossom","peak Apr 5"],["Crab Season","Jun–Sep"],["Foliage Drive","Oct 15"]].map(([n,d],i)=>(
                    <div key={i} className="block p-2 col" style={{background:"rgba(255,255,255,0.15)", borderColor:"rgba(255,255,255,0.4)", color:"#fff", minWidth:110}}>
                      <div className="serif tiny">{n}</div>
                      <div className="tiny mono" style={{opacity:.75, fontSize:9}}>{d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-2 row gap-1" style={{flexWrap:"wrap", borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="chip on small">DMV</div>
                <div className="chip small">spring</div>
                <div className="chip small">stroller</div>
                <div className="chip small">&lt;30m</div>
              </div>
              <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden"}}>
                {[
                  ["Brookside Gardens","saved 3 wks ago","May–Sept"],
                  ["B&O Railroad","saved 1 mo ago","year-round"],
                  ["Cabin John Park","saved 6 wks ago","spring"],
                ].map(([n,saved,w],i)=>(
                  <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                    <div className="block-img" style={{width:40,height:40}}/>
                    <div className="col flex-1">
                      <div className="small medium">{n}</div>
                      <div className="tiny ink-soft">{saved} · <span className="mono crab">{w}</span></div>
                    </div>
                    <Icon type="heart" size={14}/>
                  </div>
                ))}
              </div>
            </div>
          </Phone>

          <Desktop url="deyewa.app/saved">
            <div className="row" style={{flex:1}}>
              <div className="col p-3 gap-2" style={{width:200, background:"var(--sand-100)", borderRight:"1.5px solid var(--sand-300)"}}>
                <div className="tiny mono ink-soft">FILTERS</div>
                <div className="hand small mt-1">region</div>
                <div className="row gap-1" style={{flexWrap:"wrap"}}>
                  <div className="chip on tiny">DMV</div>
                  <div className="chip tiny">East Shore</div>
                  <div className="chip tiny">West MD</div>
                  <div className="chip tiny">Bmore</div>
                </div>
                <div className="hand small mt-2">season</div>
                <div className="row gap-1" style={{flexWrap:"wrap"}}>
                  <div className="chip tiny">winter</div>
                  <div className="chip on tiny">spring</div>
                  <div className="chip tiny">summer</div>
                  <div className="chip tiny">fall</div>
                </div>
                <div className="hand small mt-2">drive</div>
                <div className="row gap-1">
                  <div className="chip on tiny">&lt;30m</div>
                  <div className="chip tiny">30–60</div>
                  <div className="chip tiny">60+</div>
                </div>
                <div className="hand small mt-2">energy fit</div>
                <Battery level="med" size="lg"/>
              </div>
              <div className="col p-3 gap-3" style={{flex:1}}>
                <div className="row gap-3" style={{alignItems:"baseline"}}>
                  <div className="serif" style={{fontSize:22, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:3}}>Saved · 23</div>
                  <div className="small ink-soft">Plans · 4</div>
                </div>
                <div className="block p-3 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)"}}>
                  <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>SEASONAL PLAYBOOKS · FORK ANY</div>
                  <div className="row gap-2">
                    {[["Cherry Blossom","peak Apr 5–12"],["Crab Season","Jun–Sep"],["Foliage Drive","Oct 15–30"],["Snow Day","Dec–Feb"]].map(([n,d],i)=>(
                      <div key={i} className="block p-2 col flex-1" style={{background:"rgba(255,255,255,0.15)", borderColor:"rgba(255,255,255,0.4)", color:"#fff"}}>
                        <div className="serif small">{n}</div>
                        <div className="tiny mono" style={{opacity:.7, fontSize:10}}>{d}</div>
                        <div className="tiny" style={{marginTop:4, opacity:.9}}>5-stop plan ↻</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="hand small ink-soft mt-1">most-loved · what your saves have in common</div>
                <div className="row gap-2">
                  <div className="chip sage small">stroller-flat (14)</div>
                  <div className="chip sage small">free entry (11)</div>
                  <div className="chip sage small">under 30 min (9)</div>
                </div>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, flex:1}}>
                  {[
                    ["Brookside Gardens","saved 3 wks ago","May–Sept"],
                    ["B&O Railroad","saved 1 mo ago","year-round"],
                    ["Cabin John Park","saved 6 wks ago","spring"],
                    ["Glen Echo","saved 2 mo ago","Apr–Oct"],
                    ["Quiet Waters","saved 3 mo ago","spring/summer"],
                    ["Patapsco","saved 4 mo ago","year-round"],
                  ].map(([n,s,w],i)=>(
                    <div key={i} className="block p-2 col gap-1" style={{background:"#fff"}}>
                      <div className="block-img" style={{height:50}}/>
                      <div className="small medium">{n}</div>
                      <div className="tiny ink-soft">{s}</div>
                      <div className="tiny mono crab">{w}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— 08 Post-outing · combined worth-the-drive + tag picker + comment ——— */}
        <Variation num="08" title="Post-outing · one page, three asks" subtitle="Worth-the-drive at the top (the one tap), tag picker max 3, optional comment. All in 20 seconds.">
          <Phone>
            <div className="col" style={{flex:1}}>
              <div className="p-3 row" style={{justifyContent:"space-between", borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="small ink-soft">skip all</div>
                <div className="tiny mono ink-soft">≈ 20 SEC</div>
              </div>
              <div className="p-4 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>KINDER FARM PARK · 2 HOURS AGO</div>
                <div className="serif" style={{fontSize:22, lineHeight:1.1}}>Worth the drive?</div>
                <div className="hand small" style={{opacity:.85, marginTop:2}}>no stars, no essays — one tap.</div>
                <div className="row gap-2 mt-2">
                  <div className="block p-2 col flex-1 gap-1" style={{background:"var(--sage-500)", color:"#fff", borderColor:"var(--ink)", alignItems:"center"}}>
                    <div style={{fontSize:24}}>👍</div>
                    <div className="serif" style={{fontSize:13}}>Worth it</div>
                  </div>
                  <div className="block p-2 col flex-1 gap-1" style={{background:"rgba(255,255,255,0.1)", borderColor:"rgba(255,255,255,0.4)", color:"#fff", alignItems:"center"}}>
                    <div style={{fontSize:24}}>🤷</div>
                    <div className="serif" style={{fontSize:13}}>It was fine</div>
                  </div>
                  <div className="block p-2 col flex-1 gap-1" style={{background:"rgba(255,255,255,0.1)", borderColor:"rgba(255,255,255,0.4)", color:"#fff", alignItems:"center"}}>
                    <div style={{fontSize:24}}>👎</div>
                    <div className="serif" style={{fontSize:13}}>Skip</div>
                  </div>
                </div>
              </div>
              <div className="p-3 col gap-2" style={{flex:1}}>
                <div className="tiny mono ink-soft">TAG IT · UP TO 3</div>
                <div className="row gap-1" style={{flexWrap:"wrap"}}>
                  {[
                    ["Quiet win",true],
                    ["Messy but fun",false],
                    ["Skip if tired",false],
                    ["Older kids only",false],
                    ["Bring snacks",true],
                    ["Would repeat",true],
                    ["No shade",false],
                    ["Cash only ⚠",false],
                  ].map(([t,on],i)=>(
                    <div key={i} className={`chip ${on?"on":""} tiny`} style={{padding:"6px 10px", fontSize:11}}>{t}</div>
                  ))}
                </div>
                <div className="tiny mono ink-soft mt-3">ONE LINE FOR YOUR ARCHIVE</div>
                <div className="block p-2" style={{background:"#fff", minHeight:54}}>
                  <div className="tiny ink-soft hand" style={{lineHeight:1.5}}>
                    Mae held the goat by herself today.
                    <span style={{display:"inline-block", width:1, height:12, background:"var(--crab-500)", verticalAlign:"middle", marginLeft:2, animation:"blink 1s infinite"}}/>
                  </div>
                </div>
                <div className="row gap-2 mt-1" style={{alignItems:"center"}}>
                  <div style={{width:14,height:14, border:"1.5px solid var(--ink)", borderRadius:3, background:"#fff"}}/>
                  <div className="tiny flex-1">also feature on Deyewa blog</div>
                  <div className="tiny ink-soft hand">opt-in</div>
                </div>
              </div>
              <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
                <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>Save memory →</div>
              </div>
            </div>
            <Note style={{top: 90, right: -140, width:130}}>
              worth-the-drive<br/>= the whole product.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/feedback">
            <div className="col" style={{flex:1}}>
              <div className="p-5 col gap-2" style={{background:"var(--chesapeake-600)", color:"#fff"}}>
                <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                  <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>KINDER FARM PARK · 2 HOURS AGO</div>
                  <div className="tiny hand" style={{opacity:.75}}>≈ 20 seconds</div>
                </div>
                <div className="serif" style={{fontSize:32, lineHeight:1.05}}>Worth the drive?</div>
                <div className="hand" style={{opacity:.9, fontSize:14}}>No stars. No essays. One tap, then tags, then a line for you — all optional after the first.</div>
                <div className="row gap-3 mt-3">
                  <div className="block p-3 col flex-1 gap-2" style={{background:"var(--sage-500)", color:"#fff", borderColor:"var(--ink)", alignItems:"center"}}>
                    <div style={{fontSize:36}}>👍</div>
                    <div className="serif" style={{fontSize:16}}>Worth it</div>
                    <div className="tiny" style={{opacity:.8}}>we'd do this again</div>
                  </div>
                  <div className="block p-3 col flex-1 gap-2" style={{background:"rgba(255,255,255,0.1)", borderColor:"rgba(255,255,255,0.4)", color:"#fff", alignItems:"center"}}>
                    <div style={{fontSize:36}}>🤷</div>
                    <div className="serif" style={{fontSize:16}}>It was fine</div>
                    <div className="tiny" style={{opacity:.7}}>no strong feelings</div>
                  </div>
                  <div className="block p-3 col flex-1 gap-2" style={{background:"rgba(255,255,255,0.1)", borderColor:"rgba(255,255,255,0.4)", color:"#fff", alignItems:"center"}}>
                    <div style={{fontSize:36}}>👎</div>
                    <div className="serif" style={{fontSize:16}}>Skip next time</div>
                    <div className="tiny" style={{opacity:.7}}>won't recommend</div>
                  </div>
                </div>
              </div>
              <div className="row gap-4 p-5" style={{flex:1, background:"var(--paper)"}}>
                <div className="col flex-1 gap-2">
                  <div className="tiny mono ink-soft">TAG IT · UP TO 3 · OTHER PARENTS WILL SEE</div>
                  <div className="row gap-2" style={{flexWrap:"wrap"}}>
                    {[
                      ["Quiet win",true],
                      ["Messy but fun",false],
                      ["Skip if tired",false],
                      ["Better for older kids",false],
                      ["Bring more snacks",true],
                      ["Would repeat",true],
                      ["Not enough shade",false],
                      ["Cash only ⚠",false],
                      ["Crowded weekends",false],
                    ].map(([t,on],i)=>(
                      <div key={i} className={`chip ${on?"on":""} small`} style={{padding:"8px 14px", fontSize:13}}>{t}</div>
                    ))}
                  </div>
                  <div className="hand tiny ink-soft mt-1">3 of 3 picked — that's the cap.</div>
                </div>
                <div className="col flex-1 gap-2">
                  <div className="tiny mono ink-soft">ONE LINE FOR YOUR ARCHIVE · PRIVATE</div>
                  <div className="block p-3" style={{background:"#fff", minHeight:90, position:"relative"}}>
                    <div className="hand ink" style={{fontSize:15, lineHeight:1.5}}>
                      Mae held the goat by herself today.
                      <span style={{display:"inline-block", width:1.5, height:16, background:"var(--crab-500)", verticalAlign:"middle", marginLeft:2, animation:"blink 1s infinite"}}/>
                    </div>
                  </div>
                  <div className="block p-2 row gap-2" style={{background:"var(--sand-100)", alignItems:"center"}}>
                    <div style={{width:16,height:16, border:"1.5px solid var(--ink)", borderRadius:3, background:"#fff"}}/>
                    <div className="small flex-1">Also feature on Deyewa's blog</div>
                    <div className="tiny ink-soft hand">opt-in only</div>
                  </div>
                  <div className="row gap-2 mt-2">
                    <div className="chip sand small">save without comment</div>
                    <div className="block-accent p-2 px-4 small medium" style={{borderRadius:8, marginLeft:"auto"}}>Save memory →</div>
                  </div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

      </div>
    </div>
  );
};

window.DirectionBFull = DirectionBFull;
