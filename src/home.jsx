// Home / Dashboard — 5 variations exploring "Right Now Mode" placement
// Each variation shows mobile + desktop side by side

const HomeVariations = () => {
  const family = window.__family || "mixed"; // toddler | schoolage | mixed
  const familyLabel = family === "toddler" ? "2yo + 4yo" : family === "schoolage" ? "7yo + 10yo" : "4yo + 8yo";
  const familyNames = family === "toddler" ? "Sam & Nora" : family === "schoolage" ? "Ben & Cara" : "Mae & Theo";

  return (
    <div className="variations-scroll">
      <div className="variations-row">

        {/* ——— V1: Giant "Plan my Saturday" hero with battery ——— */}
        <Variation num="01" title="Hero energy-check" subtitle="A single question dominates the screen. One tap to begin.">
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
                <div className="block p-3 row gap-3" style={{alignItems:"center", background:"#fff", borderColor: "var(--sand-300)"}}>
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
                <div className="block p-3 row gap-3" style={{alignItems:"center", background:"#fff", borderColor: "var(--sand-300)"}}>
                  <Battery level="high" size="sm"/>
                  <div className="col" style={{flex:1}}>
                    <div className="medium">High</div>
                    <div className="tiny ink-soft">Let's make a day of it</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
              </div>
              <div className="mt-4 row gap-2" style={{alignItems:"center", justifyContent:"center"}}>
                <Icon type="bolt" size={14}/>
                <span className="small crab medium">Or just show me something now →</span>
              </div>
            </div>
            <Note style={{top: 30, right: -120, width: 110}}>
              battery = the whole mental model. no menus.
            </Note>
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

        {/* ——— V2: Dashboard with cards, Right Now as FAB ——— */}
        <Variation num="02" title="Dashboard + floating FAB" subtitle="Familiar feed, but 'Right Now' is always one tap away.">
          <Phone showTabBar activeTab="home">
            <div className="p-3 col gap-3" style={{flex:1, position:"relative"}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div className="col">
                  <div className="tiny ink-soft">Hi, Maya</div>
                  <div className="serif" style={{fontSize: 18, color:"var(--chesapeake-800)"}}>What's next for {familyNames}?</div>
                </div>
                <Icon type="user" size={22}/>
              </div>
              <div className="row gap-2">
                <div className="chip on">Weekend</div>
                <div className="chip">Weeknight</div>
                <div className="chip">Holiday</div>
              </div>
              <div className="block p-3 col gap-2" style={{background:"#fff"}}>
                <div className="tiny ink-soft mono">FOR YOUR SATURDAY</div>
                <div className="medium serif">Kinder Farm Park</div>
                <div className="row gap-2" style={{alignItems:"center"}}>
                  <Battery level="low" size="sm"/>
                  <span className="tiny">Low effort · 22 min drive</span>
                </div>
                <div className="block-img" style={{height:70, marginTop: 4}}/>
              </div>
              <div className="block p-3 col gap-1">
                <div className="tiny ink-soft mono">SAVED</div>
                <div className="row gap-2" style={{alignItems:"center"}}>
                  <div className="block-img" style={{width:42,height:42}}/>
                  <div className="col flex-1">
                    <div className="small medium">B&O Railroad Museum</div>
                    <div className="tiny ink-soft">Indoor backup · 35 min</div>
                  </div>
                  <Icon type="heart" size={14}/>
                </div>
              </div>
              {/* FAB */}
              <div style={{position:"absolute", bottom: 14, right: 14, width: 58, height: 58, borderRadius: 999, background: "var(--crab-500)", border: "2px solid var(--ink)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"var(--shadow-md)"}}>
                <Icon type="bolt" size={24}/>
              </div>
              <Note style={{bottom: 80, right: -130, width: 120}}>
                FAB: "right now".<br/>always visible.
              </Note>
            </div>
          </Phone>

          <Desktop url="deyewa.app/home">
            <div className="row" style={{flex:1}}>
              {/* Sidebar */}
              <div className="col gap-3 p-3" style={{width: 130, borderRight: "1.5px solid var(--sand-300)", background: "var(--sand-100)"}}>
                <Wordmark size={15}/>
                <div className="col gap-2 mt-2">
                  {[["Home","home",true],["Explore","pin"],["Saved","heart"],["Plans","cal"],["Family","user"]].map(([l,i,a])=>(
                    <div key={l} className="row gap-2" style={{alignItems:"center", color: a?"var(--crab-600)":"var(--sand-700)", fontWeight: a?600:400, fontSize:12}}>
                      <Icon type={i} size={14}/> {l}
                    </div>
                  ))}
                </div>
                <div className="block-dashed p-2 mt-3 small text-center">
                  <Icon type="bolt" size={12}/> Right now
                </div>
              </div>
              <div className="col gap-3 p-4" style={{flex:1}}>
                <div className="serif" style={{fontSize: 24, color:"var(--chesapeake-800)"}}>Good morning, Maya</div>
                <div className="hand small ink-soft">68° and partly sunny in Bethesda — a nice outside day.</div>
                <div className="row gap-3 mt-2">
                  <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                    <div className="tiny mono ink-soft">FOR {familyLabel.toUpperCase()}</div>
                    <div className="medium serif">Kinder Farm Park</div>
                    <div className="block-img" style={{height:70}}/>
                    <div className="row gap-2"><Battery level="low" size="sm"/><span className="tiny">Low effort · 22 min</span></div>
                  </div>
                  <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                    <div className="tiny mono ink-soft">RAIN BACKUP</div>
                    <div className="medium serif">Port Discovery</div>
                    <div className="block-img" style={{height:70}}/>
                    <div className="row gap-2"><Battery level="med" size="sm"/><span className="tiny">Medium · 40 min</span></div>
                  </div>
                  <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                    <div className="tiny mono ink-soft">WEEKEND TRIP</div>
                    <div className="medium serif">St. Michaels</div>
                    <div className="block-img" style={{height:70}}/>
                    <div className="row gap-2"><Battery level="high" size="sm"/><span className="tiny">Full day · 1h 20m</span></div>
                  </div>
                </div>
                <div className="row gap-2 mt-2" style={{alignItems:"center"}}>
                  <div className="chip accent">Energy match finder →</div>
                  <div className="chip">Build a weekend</div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V3: "Right Now" as dedicated tab, home is zone map ——— */}
        <Variation num="03" title="Zone-map home" subtitle="Three distance rings. Tap a ring to filter the whole feed.">
          <Phone showTabBar activeTab="home">
            <div className="col" style={{flex:1}}>
              <div className="p-3 col gap-2">
                <div className="tiny mono ink-soft">FROM BETHESDA</div>
                <div className="serif" style={{fontSize: 18, color:"var(--chesapeake-800)"}}>Where are we going today?</div>
              </div>
              <div style={{flex:1, position:"relative", padding: "0 12px"}}>
                {/* concentric zones */}
                <svg viewBox="0 0 280 260" style={{width: "100%", display: "block"}}>
                  <circle cx="140" cy="130" r="120" fill="var(--sky-50)" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  <circle cx="140" cy="130" r="80" fill="var(--sage-50)" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  <circle cx="140" cy="130" r="40" fill="var(--crab-50)" stroke="var(--ink)" strokeWidth="1.5"/>
                  <circle cx="140" cy="130" r="5" fill="var(--crab-500)"/>
                  <text x="140" y="120" textAnchor="middle" fontFamily="Caveat" fontSize="16" fill="var(--crab-700)">your area</text>
                  <text x="140" y="135" textAnchor="middle" fontFamily="Geist Mono" fontSize="9" fill="var(--sand-700)">&lt; 15 min</text>
                  <text x="140" y="75" textAnchor="middle" fontFamily="Caveat" fontSize="16" fill="var(--sage-700)">a drive</text>
                  <text x="140" y="88" textAnchor="middle" fontFamily="Geist Mono" fontSize="9" fill="var(--sand-700)">15–45 min</text>
                  <text x="140" y="25" textAnchor="middle" fontFamily="Caveat" fontSize="16" fill="var(--sky-700)">a trip</text>
                  <text x="140" y="38" textAnchor="middle" fontFamily="Geist Mono" fontSize="9" fill="var(--sand-700)">45+ min</text>
                  {/* pins */}
                  <circle cx="120" cy="140" r="4" fill="var(--chesapeake-600)"/>
                  <circle cx="155" cy="120" r="4" fill="var(--chesapeake-600)"/>
                  <circle cx="95" cy="90" r="4" fill="var(--sage-500)"/>
                  <circle cx="190" cy="150" r="4" fill="var(--sage-500)"/>
                  <circle cx="50" cy="60" r="4" fill="var(--sky-500)"/>
                  <circle cx="220" cy="200" r="4" fill="var(--sky-500)"/>
                </svg>
              </div>
              <div className="p-3 row gap-2" style={{borderTop:"1px dashed var(--sand-300)"}}>
                <div className="chip on">Your area · 6</div>
                <div className="chip">A drive · 14</div>
                <div className="chip">A trip · 22</div>
              </div>
            </div>
            <Note style={{top: 80, right: -130, width: 120}}>
              concentric = drive<br/>time feels intuitive
            </Note>
          </Phone>

          <Desktop url="deyewa.app">
            <div className="row" style={{flex:1}}>
              <div className="col gap-2 p-3" style={{width: 180, background: "var(--sand-100)", borderRight:"1.5px solid var(--sand-300)"}}>
                <Wordmark size={16}/>
                <div className="hand small ink-soft mt-2">Three zones, three moods.</div>
                <div className="col gap-3 mt-3">
                  <div className="block p-2" style={{background:"var(--crab-50)", borderColor:"var(--crab-500)"}}>
                    <div className="small medium">Your area</div>
                    <div className="tiny mono ink-soft">&lt; 15 min · 6 spots</div>
                  </div>
                  <div className="block p-2">
                    <div className="small medium">A drive</div>
                    <div className="tiny mono ink-soft">15–45 min · 14 spots</div>
                  </div>
                  <div className="block p-2">
                    <div className="small medium">A trip</div>
                    <div className="tiny mono ink-soft">45+ min · 22 spots</div>
                  </div>
                </div>
              </div>
              <div style={{flex:1, position:"relative"}}>
                <svg viewBox="0 0 440 380" style={{width:"100%", height:"100%"}}>
                  <circle cx="220" cy="190" r="170" fill="var(--sky-50)" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="4 4"/>
                  <circle cx="220" cy="190" r="110" fill="var(--sage-50)" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="4 4"/>
                  <circle cx="220" cy="190" r="55" fill="var(--crab-50)" stroke="var(--ink)" strokeWidth="1.5"/>
                  <circle cx="220" cy="190" r="6" fill="var(--crab-500)"/>
                  <text x="220" y="175" textAnchor="middle" fontFamily="Caveat" fontSize="20" fill="var(--crab-700)">your area</text>
                  <text x="220" y="105" textAnchor="middle" fontFamily="Caveat" fontSize="20" fill="var(--sage-700)">a drive</text>
                  <text x="220" y="40" textAnchor="middle" fontFamily="Caveat" fontSize="20" fill="var(--sky-700)">a trip</text>
                  {[[200,210],[245,165],[180,150],[280,225],[150,100],[320,130],[90,280],[360,300],[90,60],[380,50]].map(([x,y],i)=>(
                    <g key={i}>
                      <circle cx={x} cy={y} r="6" fill={i<4?"var(--chesapeake-600)":i<8?"var(--sage-500)":"var(--sky-500)"}/>
                    </g>
                  ))}
                </svg>
                <div style={{position:"absolute", bottom: 12, left: "50%", transform:"translateX(-50%)"}} className="row gap-2">
                  <div className="chip accent"><Icon type="bolt" size={10}/> Right now</div>
                  <div className="chip sand"><Icon type="cloud" size={10}/> Rain backup</div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V4: Shake / gesture entry, calm feed ——— */}
        <Variation num="04" title="Calm feed + gesture" subtitle="No FAB, no tabs. Shake phone (or press space) for 'Right Now'.">
          <Phone showTabBar activeTab="home">
            <div className="p-4 col gap-3" style={{flex:1, background:"var(--paper)"}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={17}/>
                <div className="chip sand small"><Icon type="filter" size={10}/> Filters</div>
              </div>
              <div className="hand ink-soft small">Last Saturday you liked Cromwell Valley Park →</div>
              <div className="block p-3 col gap-2" style={{background:"#fff"}}>
                <div className="block-img" style={{height:90}}/>
                <div className="row" style={{justifyContent:"space-between", alignItems:"flex-start"}}>
                  <div className="col">
                    <div className="medium serif">Patapsco Valley</div>
                    <div className="tiny ink-soft">Stream, short trail, pavilion</div>
                  </div>
                  <Battery level="med" size="sm"/>
                </div>
                <div className="row gap-1">
                  <div className="chip sage tiny">Outdoor</div>
                  <div className="chip sand tiny">Stroller ok</div>
                </div>
              </div>
              <div className="block p-3 col gap-2" style={{background:"#fff"}}>
                <div className="block-img" style={{height:90}}/>
                <div className="row" style={{justifyContent:"space-between"}}>
                  <div className="col">
                    <div className="medium serif">Brookside Gardens</div>
                    <div className="tiny ink-soft">Tulips peaking this week</div>
                  </div>
                  <Battery level="low" size="sm"/>
                </div>
              </div>
            </div>
            {/* gesture hint overlay */}
            <div style={{position:"absolute", bottom: 66, left:"50%", transform:"translateX(-50%)", background:"var(--ink)", color:"#fff", fontSize:10, padding:"6px 12px", borderRadius:999, display:"flex", alignItems:"center", gap:6}}>
              <Icon type="bolt" size={12}/> Shake for Right Now
            </div>
            <Note style={{top: 120, right: -130, width: 120}}>
              zero chrome.<br/>gesture-native.
            </Note>
          </Phone>

          <Desktop url="deyewa.app">
            <div className="p-4 col gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={18}/>
                <div className="row gap-3 small ink-soft">
                  <span>Explore</span><span>Saved</span><span>Plans</span>
                  <span className="chip accent small"><Icon type="bolt" size={10}/> space</span>
                </div>
              </div>
              <div className="hand ink-soft small mt-2">Saturday, April 18 — you have the kids all day.</div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
                {[
                  ["Patapsco Valley", "Stream + short trail", "med", "Outdoor"],
                  ["Brookside Gardens", "Tulips peaking this week", "low", "Seasonal"],
                  ["B&O Railroad", "Indoor, engine-obsessed kids", "low", "Indoor"],
                ].map(([t,s,lvl,tag],i)=>(
                  <div key={i} className="block p-2 col gap-2" style={{background:"#fff"}}>
                    <div className="block-img" style={{height:80}}/>
                    <div className="col gap-1">
                      <div className="medium serif small">{t}</div>
                      <div className="tiny ink-soft">{s}</div>
                      <div className="row gap-2"><Battery level={lvl} size="sm"/><span className="chip sage tiny">{tag}</span></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-4">
                <div className="hand small ink-soft">press <span className="mono" style={{background:"var(--sand-200)", padding:"1px 6px", borderRadius:4}}>space</span> for something right now</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V5: Split: "Plan" vs "Right Now" front and center ——— */}
        <Variation num="05" title="Split intent" subtitle="Two doors: planning ahead vs. need it now.">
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
            <Note style={{top: 100, right: -125, width: 115}}>
              two moods.<br/>no third option.
            </Note>
          </Phone>

          <Desktop url="deyewa.app">
            <div className="col p-4 gap-4" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={18}/>
                <div className="chip sand">Maya · {familyNames}</div>
              </div>
              <div className="text-center mt-2">
                <div className="hand ink-soft small">Saturday morning · 68°</div>
                <div className="serif mt-1" style={{fontSize: 30, color:"var(--chesapeake-800)"}}>Which kind of day are we having?</div>
              </div>
              <div className="row gap-3 mt-2" style={{flex:1}}>
                <div className="block p-4 col gap-3" style={{background:"var(--chesapeake-600)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="cal" size={28}/>
                  <div className="serif" style={{fontSize: 26}}>Plan ahead</div>
                  <div className="small" style={{opacity:.9, lineHeight:1.5}}>Four quick questions: energy, ages, indoor vs. out, time. We'll hand-pick 5 outings that actually fit.</div>
                  <div className="mt-3 row gap-2"><Battery level="med" size="sm"/><span className="tiny mono" style={{opacity:.8}}>20 SEC · START →</span></div>
                </div>
                <div className="block p-4 col gap-3" style={{background:"var(--crab-500)", color:"#fff", borderColor:"var(--ink)", flex:1}}>
                  <Icon type="bolt" size={28}/>
                  <div className="serif" style={{fontSize: 26}}>Right now</div>
                  <div className="small" style={{opacity:.95, lineHeight:1.5}}>You're already in the car / on the couch. We'll use your saved prefs and today's weather.</div>
                  <div className="mt-3 row gap-2"><Icon type="sun" size={14}/><span className="tiny mono" style={{opacity:.85}}>3 SEC · GO →</span></div>
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

      </div>
    </div>
  );
};

window.HomeVariations = HomeVariations;
