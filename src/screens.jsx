// Direction B — Screens 04–08 from the PRD

const Screen04Results = () => (
  <div className="variations-scroll">
    <div className="section-intro" style={{padding:"8px 0 16px"}}>
      <div className="eyebrow">SCREEN 04 · RESULTS</div>
      <h2>5 Saturdays worth your drive</h2>
      <p>Trustworthy shortlist with a swap micro-action per card and a sticky save-plan CTA. Three states: default · limited · zero-match pivot.</p>
    </div>
    <div className="variations-row">

      {/* Default state */}
      <Variation num="A" title="Default · 5 strong matches" subtitle="Stack-ranked. Each card answers what / how far / why this one / worth-the-drive.">
        <Phone showTabBar activeTab="home">
          <div className="col" style={{flex:1}}>
            <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
              <div className="tiny mono ink-soft">FOR SATURDAY · 68° · MED ENERGY · 4, 8</div>
              <div className="serif" style={{fontSize:18, lineHeight:1.15, color:"var(--chesapeake-800)", marginTop:4}}>5 Saturdays worth your drive</div>
            </div>
            <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden"}}>
              {[
                ["Kinder Farm Park","Working farm + short hayride","22 min","Outdoor + medium energy + ages 4,8 → low-meltdown win.","★★★★★"],
                ["Brookside Gardens","Tulips peak this week","18 min","Stroller-flat, free, 90 min is plenty for a 4yo.","★★★★☆"],
                ["B&O Railroad","Engine kid heaven, indoor","35 min","Indoor backup if rain rolls in by 11.","★★★★☆"],
              ].map(([n,desc,t,why,score],i)=>(
                <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"flex-start"}}>
                  <div className="block-img" style={{width:60, height:60, flexShrink:0}}/>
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
                    <div className="tiny" style={{color:"var(--crab-600)", textDecoration:"underline", marginTop:2}}>swap this one ↻</div>
                  </div>
                </div>
              ))}
              <div className="block-dashed p-2 text-center tiny ink-soft">2 more below ↓</div>
            </div>
            <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
              <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>Save this plan</div>
            </div>
          </div>
          <Note style={{top: 90, right: -135, width:125}}>
            "why this one"<br/>= the trust line.
          </Note>
        </Phone>

        <Desktop url="deyewa.app/results">
          <div className="col p-4 gap-3" style={{flex:1}}>
            <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
              <Wordmark size={17}/>
              <div className="hand small ink-soft">Saturday morning · 68° · low-energy day · ages 4 and 8</div>
            </div>
            <div className="serif" style={{fontSize:30, color:"var(--chesapeake-800)", lineHeight:1.05}}>5 Saturdays worth your drive</div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, flex:1}}>
              {[
                ["Kinder Farm Park","Working farm + hayride","22 min","Outdoor + medium energy + ages 4,8 → low-meltdown win.","★★★★★"],
                ["Brookside Gardens","Tulips peak this week","18 min","Stroller-flat, free, 90 min is plenty.","★★★★☆"],
                ["B&O Railroad","Engine kid heaven","35 min","Indoor backup if rain rolls in.","★★★★☆"],
                ["Patapsco Valley","Stream + short trail","35 min","Real outing without a real drive.","★★★★☆"],
              ].map(([n,desc,t,why,score],i)=>(
                <div key={i} className="block p-2 row gap-2" style={{background:"#fff"}}>
                  <div className="block-img" style={{width:64,height:64, flexShrink:0}}/>
                  <div className="col flex-1 gap-1">
                    <div className="row" style={{justifyContent:"space-between"}}>
                      <div className="serif small">{n}</div>
                      <div className="tiny crab">{score}</div>
                    </div>
                    <div className="tiny ink-soft">{desc}</div>
                    <div className="row gap-2"><Icon type="car" size={10}/><span className="tiny mono">{t}</span></div>
                    <div className="hand tiny" style={{color:"var(--chesapeake-700)"}}>{why}</div>
                    <div className="tiny" style={{color:"var(--crab-600)", textDecoration:"underline"}}>swap ↻</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="row gap-2" style={{justifyContent:"flex-end"}}>
              <div className="chip sand small">refresh all ↻</div>
              <div className="block-accent p-2 px-4 small medium">Save this plan</div>
            </div>
          </div>
        </Desktop>
      </Variation>

      {/* Limited matches */}
      <Variation num="B" title="Limited · 3 truly worth it" subtitle="Honest copy when only a handful actually fit today.">
        <Phone showTabBar activeTab="home">
          <div className="col" style={{flex:1}}>
            <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)", background:"var(--warning-bg)"}}>
              <div className="tiny mono" style={{color:"var(--warning)"}}>HONEST RESULT</div>
              <div className="serif" style={{fontSize:16, lineHeight:1.2, color:"var(--chesapeake-800)", marginTop:2}}>
                We only found 3 truly worth the drive today.
              </div>
            </div>
            <div className="col gap-2 p-3" style={{flex:1}}>
              {[
                ["Brookside Gardens","18 min","Tulips + stroller-flat. Bring a snack.","★★★★★"],
                ["Cabin John Park","12 min","The train is running. Free, low effort.","★★★★☆"],
                ["Glen Echo","20 min","The carousel + creek walk loop.","★★★☆☆"],
              ].map(([n,t,why,score],i)=>(
                <div key={i} className="block p-2 row gap-2" style={{background:"#fff"}}>
                  <div className="block-img" style={{width:54,height:54}}/>
                  <div className="col flex-1 gap-1">
                    <div className="row" style={{justifyContent:"space-between"}}>
                      <div className="serif small">{n}</div>
                      <div className="tiny crab">{score}</div>
                    </div>
                    <div className="row gap-2"><Icon type="car" size={10}/><span className="tiny mono">{t}</span></div>
                    <div className="hand tiny" style={{color:"var(--chesapeake-700)"}}>{why}</div>
                  </div>
                </div>
              ))}
              <div className="block-dashed p-3 text-center mt-2">
                <div className="hand small ink-soft">Want to widen the net?</div>
                <div className="tiny mono crab mt-1">EXTEND DRIVE TO 60 MIN →</div>
              </div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/results">
          <div className="col p-4 gap-3" style={{flex:1}}>
            <div className="block p-3" style={{background:"var(--warning-bg)", borderColor:"var(--warning)"}}>
              <div className="tiny mono" style={{color:"var(--warning)"}}>HONEST RESULT</div>
              <div className="serif" style={{fontSize:22, color:"var(--chesapeake-800)", marginTop:4}}>
                We only found 3 that are truly worth the drive today.
              </div>
              <div className="hand small ink-soft mt-1">Hot day + nap-window + 30 min limit narrowed things fast. Here they are.</div>
            </div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
              {[
                ["Brookside Gardens","18 min","Tulips peak + stroller-flat","★★★★★"],
                ["Cabin John Park","12 min","Train running. Free. Easy.","★★★★☆"],
                ["Glen Echo","20 min","Carousel + creek loop","★★★☆☆"],
              ].map(([n,t,why,score],i)=>(
                <div key={i} className="block p-2 col gap-2" style={{background:"#fff"}}>
                  <div className="block-img" style={{height:80}}/>
                  <div className="serif small">{n}</div>
                  <div className="row gap-2"><Icon type="car" size={10}/><span className="tiny mono">{t}</span><span className="tiny crab" style={{marginLeft:"auto"}}>{score}</span></div>
                  <div className="hand tiny" style={{color:"var(--chesapeake-700)"}}>{why}</div>
                </div>
              ))}
            </div>
            <div className="row gap-2 mt-2" style={{justifyContent:"center"}}>
              <div className="chip sand small">extend drive → 60 min</div>
              <div className="chip sand small">drop energy → low</div>
              <div className="chip sand small">try indoor backups</div>
            </div>
          </div>
        </Desktop>
      </Variation>

      {/* Zero match pivot */}
      <Variation num="C" title="Zero match · pivot home" subtitle="Weather extreme or rural ZIP — pivot to quiet-at-home wins.">
        <Phone showTabBar activeTab="home">
          <div className="col" style={{flex:1}}>
            <div style={{padding:14, background:"var(--chesapeake-700)", color:"#fff"}}>
              <div className="tiny mono" style={{opacity:.7}}>NOT TODAY</div>
              <div className="serif" style={{fontSize:18, lineHeight:1.2, marginTop:4}}>
                Not a great day to travel. Storm rolling in by 11.
              </div>
              <div className="hand small mt-2" style={{opacity:.85}}>Here are 3 quiet-at-home wins instead.</div>
            </div>
            <div className="col gap-2 p-3" style={{flex:1}}>
              {[
                ["Pillow fort engineering","45 min · screen-free","var(--sage-100)"],
                ["Pancake bar lunch","30 min · let them flip","var(--crab-50)"],
                ["Library audiobook + drawing","60 min · nap-friendly","var(--sky-100)"],
              ].map(([n,t,bg],i)=>(
                <div key={i} className="block p-3 col gap-1" style={{background:bg}}>
                  <div className="serif small">{n}</div>
                  <div className="tiny ink-soft mono">{t}</div>
                </div>
              ))}
              <div className="block-dashed p-2 text-center small mt-2">
                <span className="hand">or — </span>
                <span className="tiny crab">push it to tomorrow ↻</span>
              </div>
            </div>
          </div>
          <Note style={{top: 110, right: -135, width:125}}>
            pivot, not error.<br/>still a "win" page.
          </Note>
        </Phone>

        <Desktop url="deyewa.app/results">
          <div style={{flex:1, background:"var(--chesapeake-700)", color:"#fff", padding:24, display:"flex", flexDirection:"column", gap:16}}>
            <Wordmark size={17} color="#fff"/>
            <div className="tiny mono" style={{opacity:.7, letterSpacing:"0.15em"}}>NOT TODAY</div>
            <div className="serif" style={{fontSize:32, lineHeight:1.05}}>
              Not a great day to travel.<br/>Storm rolling in by 11.
            </div>
            <div className="hand" style={{opacity:.9, fontSize:15}}>Here are 3 quiet-at-home wins instead — no driving, low prep.</div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginTop:8}}>
              {[
                ["Pillow fort engineering","45 min · screen-free"],
                ["Pancake bar lunch","30 min · let them flip"],
                ["Library audiobook + drawing","60 min · nap-friendly"],
              ].map(([n,t],i)=>(
                <div key={i} className="block p-3 col gap-2" style={{background:"rgba(255,255,255,0.12)", borderColor:"rgba(255,255,255,0.4)", color:"#fff"}}>
                  <div style={{height:60, background:"rgba(255,255,255,0.1)", border:"1px dashed rgba(255,255,255,0.3)", borderRadius:6}}/>
                  <div className="serif small">{n}</div>
                  <div className="tiny mono" style={{opacity:.8}}>{t}</div>
                </div>
              ))}
            </div>
            <div className="row gap-2 mt-3">
              <div className="chip" style={{borderColor:"rgba(255,255,255,0.5)", background:"rgba(255,255,255,0.15)", color:"#fff"}}>push to tomorrow ↻</div>
              <div className="chip" style={{borderColor:"rgba(255,255,255,0.5)", background:"rgba(255,255,255,0.15)", color:"#fff"}}>show me anyway</div>
            </div>
          </div>
        </Desktop>
      </Variation>

    </div>
  </div>
);

const Screen05Detail = () => (
  <div className="variations-scroll">
    <div className="section-intro" style={{padding:"8px 0 16px"}}>
      <div className="eyebrow">SCREEN 05 · OUTING DETAIL</div>
      <h2>The Parent Intel page</h2>
      <p>Spec sheet, not marketing. Hero · 10 Parent Intel answers · Real-Parent Tags · What to Expect editorial.</p>
    </div>
    <div className="variations-row">

      <Variation num="A" title="Complete data · all 10 fields" subtitle="The full intel page — hero, spec grid, parent tags, editorial.">
        <Phone>
          <div className="col" style={{flex:1, overflow:"hidden"}}>
            <div className="p-3 row gap-2" style={{alignItems:"center", borderBottom:"1px dashed var(--sand-300)"}}>
              <Icon type="arrow" size={14} style={{transform:"rotate(180deg)"}}/>
              <span className="small ink-soft flex-1">back to results</span>
              <Icon type="heart" size={16}/>
            </div>
            <div className="col" style={{flex:1, overflow:"hidden"}}>
              <div className="block-img" style={{height:140, borderRadius:0, borderLeft:0, borderRight:0, borderTop:0}}/>
              <div className="p-3 col gap-2">
                <div className="serif" style={{fontSize:20, color:"var(--chesapeake-800)", lineHeight:1.15}}>Kinder Farm Park</div>
                <div className="hand small ink-soft" style={{lineHeight:1.4}}>The working farm that respects parents' time — short loop, real animals, free.</div>
                <div className="row gap-1 mt-1">
                  <div className="chip small"><Icon type="car" size={9}/> 22 min</div>
                  <div className="chip small">ages 3–9</div>
                  <div className="chip small">free</div>
                </div>
                <div className="tiny mono ink-soft mt-3">PARENT INTEL</div>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginTop:4}}>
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
                    <div key={k} className="block p-2 col gap-0" style={{background:"#fff", padding:"6px 8px"}}>
                      <div className="tiny ink-soft" style={{fontSize:9, textTransform:"uppercase", letterSpacing:"0.05em"}}>{k}</div>
                      <div className="tiny medium ink">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="tiny mono ink-soft mt-3">REAL-PARENT TAGS</div>
                <div className="row gap-1 mt-1" style={{flexWrap:"wrap"}}>
                  <div className="chip small">Quiet win · 23</div>
                  <div className="chip small">Skip if tired · 8</div>
                  <div className="chip small">Would repeat · 31</div>
                </div>
                <div className="tiny mono ink-soft mt-3">WHAT TO EXPECT</div>
                <div className="hand tiny" style={{color:"var(--ink-soft)", lineHeight:1.5}}>
                  Park at the visitor center; the goat barn is the obvious first stop. Then the short trail down to the chickens — under a mile, stroller-fine.
                </div>
              </div>
            </div>
            <div className="p-3 row gap-2" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
              <div className="chip sand small"><Icon type="heart" size={10}/></div>
              <div className="chip sand small"><Icon type="pin" size={10}/></div>
              <div className="block-accent p-2 px-4 small medium flex-1 text-center" style={{borderRadius:8}}>Plan my day →</div>
            </div>
          </div>
          <Note style={{top: 230, right: -140, width:130}}>
            spec sheet vibe.<br/>not a brochure.
          </Note>
        </Phone>

        <Desktop url="deyewa.app/place/kinder-farm">
          <div className="col" style={{flex:1, overflow:"hidden"}}>
            <div className="block-img" style={{height:160, borderRadius:0, borderLeft:0, borderRight:0, borderTop:0}}/>
            <div className="p-4 col gap-2" style={{flex:1, overflow:"hidden"}}>
              <div className="row gap-3" style={{alignItems:"flex-end"}}>
                <div className="serif" style={{fontSize:30, color:"var(--chesapeake-800)", lineHeight:1.05}}>Kinder Farm Park</div>
                <div className="hand ink-soft" style={{paddingBottom:4}}>The working farm that respects parents' time.</div>
              </div>
              <div className="row gap-2">
                <div className="chip small"><Icon type="car" size={10}/> 22 min</div>
                <div className="chip small">ages 3–9</div>
                <div className="chip small">free</div>
              </div>
              <div className="row gap-3 mt-2" style={{flex:1}}>
                <div className="block p-3 col gap-2" style={{background:"#fff", flex:2}}>
                  <div className="tiny mono ink-soft">PARENT INTEL · the 10 things you'd google</div>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6}}>
                    {[
                      ["bathrooms","yes, clean"],
                      ["stroller","yes, full"],
                      ["parking","free"],
                      ["nursing area","yes"],
                      ["food","picnic only"],
                      ["rain backup","no"],
                      ["visit length","1–2 hrs"],
                      ["crowd today","low"],
                      ["best ages","3–9 shine, 10+ may be bored"],
                      ["meltdown exit","easy — short loops"],
                    ].map(([k,v])=>(
                      <div key={k} className="row gap-2" style={{padding:"4px 0", borderBottom:"1px dashed var(--sand-300)"}}>
                        <div className="tiny ink-soft" style={{textTransform:"uppercase", letterSpacing:"0.05em", width:90}}>{k}</div>
                        <div className="tiny medium">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="block p-3 col gap-2" style={{background:"#fff", flex:1}}>
                  <div className="tiny mono ink-soft">REAL-PARENT TAGS</div>
                  <div className="col gap-1">
                    <div className="chip small" style={{justifyContent:"space-between"}}><span>Quiet win</span><span className="mono tiny ink-soft">23</span></div>
                    <div className="chip small" style={{justifyContent:"space-between"}}><span>Would repeat</span><span className="mono tiny ink-soft">31</span></div>
                    <div className="chip small" style={{justifyContent:"space-between"}}><span>Bring more snacks</span><span className="mono tiny ink-soft">12</span></div>
                    <div className="chip small" style={{justifyContent:"space-between"}}><span>Skip if tired</span><span className="mono tiny ink-soft">8</span></div>
                  </div>
                  <div className="tiny mono ink-soft mt-2">WHAT TO EXPECT</div>
                  <div className="hand tiny" style={{lineHeight:1.5}}>
                    Park at the visitor center. Goat barn first, short trail to the chickens, then back via the playground if the kids still have it in them.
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

      <Variation num="B" title="Seasonal closure · partial data" subtitle="Red banner up top + suggestions. Missing intel fields are hidden.">
        <Phone>
          <div className="col" style={{flex:1}}>
            <div className="p-2 row gap-2" style={{background:"var(--danger-bg)", borderBottom:"1.5px solid var(--danger)", alignItems:"center"}}>
              <Icon type="cloud" size={14}/>
              <div className="tiny medium" style={{color:"var(--danger)", flex:1}}>Closed Dec–March. 3 similar options open now ↓</div>
            </div>
            <div className="block-img" style={{height:120, borderRadius:0, borderLeft:0, borderRight:0, borderTop:0}}/>
            <div className="p-3 col gap-2" style={{flex:1}}>
              <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)"}}>Sandy Point Beach</div>
              <div className="hand small ink-soft">Bay beach with calm water. Closed Dec–March.</div>
              <div className="row gap-1">
                <div className="chip small">ages 4+</div>
                <div className="chip small">$6 entry</div>
              </div>
              <div className="tiny mono ink-soft mt-2">PARENT INTEL · KNOWN</div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6}}>
                {[["bathrooms","yes"],["parking","paid $"],["food","seasonal"],["best ages","4+"]].map(([k,v])=>(
                  <div key={k} className="block p-2" style={{background:"#fff", padding:"6px 8px"}}>
                    <div className="tiny ink-soft" style={{fontSize:9, textTransform:"uppercase"}}>{k}</div>
                    <div className="tiny medium">{v}</div>
                  </div>
                ))}
              </div>
              <div className="tiny ink-soft hand mt-2" style={{fontStyle:"italic"}}>(missing fields hidden — we don't guess.)</div>
              <div className="tiny mono ink-soft mt-2">SIMILAR — OPEN NOW</div>
              <div className="col gap-1">
                {["Quiet Waters Park","North Point State Park","Hammerman Beach"].map(n=>(
                  <div key={n} className="block p-2 row gap-2" style={{background:"#fff"}}>
                    <div className="block-img" style={{width:30,height:30}}/>
                    <div className="small flex-1">{n}</div>
                    <Icon type="arrow" size={12}/>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/place/sandy-point">
          <div className="col" style={{flex:1}}>
            <div className="p-3 row gap-2" style={{background:"var(--danger-bg)", borderBottom:"1.5px solid var(--danger)", alignItems:"center"}}>
              <Icon type="cloud" size={14}/>
              <div className="small medium" style={{color:"var(--danger)", flex:1}}>Closed Dec–March. Here are 3 similar options open now.</div>
              <div className="chip small" style={{borderColor:"var(--danger)", color:"var(--danger)"}}>see open alternatives →</div>
            </div>
            <div className="row" style={{flex:1}}>
              <div className="col p-3 gap-2" style={{flex:1.5}}>
                <div className="block-img" style={{height:120}}/>
                <div className="serif" style={{fontSize:24, color:"var(--chesapeake-800)"}}>Sandy Point Beach</div>
                <div className="hand small ink-soft">Bay beach with calm water and a small playground.</div>
                <div className="tiny mono ink-soft mt-2">KNOWN INTEL · 4 OF 10</div>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6}}>
                  {[["bathrooms","yes"],["parking","paid $6"],["food","seasonal stand"],["best ages","4+"]].map(([k,v])=>(
                    <div key={k} className="row gap-2" style={{padding:"4px 0", borderBottom:"1px dashed var(--sand-300)"}}>
                      <div className="tiny ink-soft" style={{textTransform:"uppercase", width:80}}>{k}</div>
                      <div className="tiny medium">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="hand tiny ink-soft" style={{fontStyle:"italic"}}>missing fields hidden — we don't guess at intel we don't have.</div>
              </div>
              <div className="col p-3 gap-2" style={{flex:1, background:"var(--sand-100)", borderLeft:"1.5px solid var(--sand-300)"}}>
                <div className="tiny mono ink-soft">SIMILAR · OPEN NOW</div>
                {["Quiet Waters Park","North Point State Park","Hammerman Beach"].map((n,i)=>(
                  <div key={n} className="block p-2 row gap-2" style={{background:"#fff"}}>
                    <div className="block-img" style={{width:36,height:36}}/>
                    <div className="col flex-1">
                      <div className="small medium">{n}</div>
                      <div className="tiny ink-soft">{[28,42,55][i]} min</div>
                    </div>
                    <Icon type="arrow" size={12}/>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Desktop>
      </Variation>

      <Variation num="C" title="Community-empty · be the first" subtitle="No parent tags yet — invite the next visitor to seed them.">
        <Phone>
          <div className="col" style={{flex:1}}>
            <div className="block-img" style={{height:120}}/>
            <div className="p-3 col gap-2" style={{flex:1}}>
              <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)"}}>Mt. Briar Wetlands</div>
              <div className="hand small ink-soft">Lesser-known boardwalk through marsh. New on Deyewa.</div>
              <div className="tiny mono ink-soft mt-2">PARENT INTEL</div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6}}>
                {[["stroller","yes"],["parking","free lot"],["bathrooms","portapot"],["visit length","45 min"]].map(([k,v])=>(
                  <div key={k} className="block p-2" style={{background:"#fff", padding:"6px 8px"}}>
                    <div className="tiny ink-soft" style={{fontSize:9, textTransform:"uppercase"}}>{k}</div>
                    <div className="tiny medium">{v}</div>
                  </div>
                ))}
              </div>
              <div className="block-dashed p-3 col gap-2 mt-2" style={{alignItems:"center"}}>
                <Icon type="sparkle" size={20}/>
                <div className="hand small text-center" style={{color:"var(--chesapeake-700)"}}>
                  Be the first to tag this<br/>after your visit.
                </div>
                <div className="tiny mono ink-soft">23 PARENTS WAITING</div>
              </div>
            </div>
            <div className="p-3 row gap-2" style={{borderTop:"1px dashed var(--sand-300)"}}>
              <div className="chip sand small"><Icon type="heart" size={10}/></div>
              <div className="block-accent p-2 px-4 small medium flex-1 text-center" style={{borderRadius:8}}>Plan my day →</div>
            </div>
          </div>
          <Note style={{top: 240, right: -135, width:125}}>
            empty state =<br/>recruitment moment
          </Note>
        </Phone>

        <Desktop url="deyewa.app/place/mt-briar">
          <div className="col p-4 gap-3" style={{flex:1}}>
            <div className="row gap-3">
              <div className="block-img" style={{width:200, height:140}}/>
              <div className="col gap-2 flex-1">
                <div className="chip accent small">NEW · 23 parents waiting for intel</div>
                <div className="serif" style={{fontSize:26, color:"var(--chesapeake-800)"}}>Mt. Briar Wetlands</div>
                <div className="hand ink-soft">Lesser-known boardwalk through marsh. We don't have full intel yet.</div>
                <div className="row gap-1">
                  <div className="chip small">ages all</div>
                  <div className="chip small">free</div>
                </div>
              </div>
            </div>
            <div className="row gap-3" style={{flex:1}}>
              <div className="block p-3 col gap-2" style={{background:"#fff", flex:1}}>
                <div className="tiny mono ink-soft">KNOWN · 4 OF 10</div>
                {[["stroller","yes"],["parking","free lot"],["bathrooms","portapot"],["visit length","45 min"]].map(([k,v])=>(
                  <div key={k} className="row gap-2" style={{padding:"4px 0", borderBottom:"1px dashed var(--sand-300)"}}>
                    <div className="tiny ink-soft" style={{textTransform:"uppercase", width:90}}>{k}</div>
                    <div className="tiny medium">{v}</div>
                  </div>
                ))}
              </div>
              <div className="block-dashed p-4 col gap-2" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
                <Icon type="sparkle" size={28}/>
                <div className="serif" style={{fontSize:18, color:"var(--chesapeake-700)"}}>Be the first to tag this</div>
                <div className="hand small ink-soft text-center">After your visit, drop one tag and we'll surface it for the next family.</div>
                <div className="block-accent p-2 px-4 small medium mt-2" style={{borderRadius:8}}>I'll go this weekend →</div>
              </div>
            </div>
          </div>
        </Desktop>
      </Variation>

    </div>
  </div>
);

const Screen06DayOf = () => (
  <div className="variations-scroll">
    <div className="section-intro" style={{padding:"8px 0 16px"}}>
      <div className="eyebrow">SCREEN 06 · DAY-OF COMPANION</div>
      <h2>Walk me through Saturday morning</h2>
      <p>Leave-by countdown, pack list, mini-itinerary, backup plan, "we made it" check-in. Three states: pre-departure · en route · arrived.</p>
    </div>
    <div className="variations-row">

      <Variation num="A" title="Pre-departure" subtitle="Calm countdown. Pack list. Itinerary. One-tap backup.">
        <Phone showStatusBar>
          <div className="col" style={{flex:1, background:"var(--paper)"}}>
            <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
              <div className="tiny mono ink-soft">SATURDAY · KINDER FARM</div>
              <div className="serif" style={{fontSize:16, color:"var(--chesapeake-800)"}}>Today's plan</div>
            </div>
            <div className="p-4 col gap-2" style={{background:"var(--chesapeake-700)", color:"#fff"}}>
              <div className="tiny mono" style={{opacity:.7}}>LEAVE BY</div>
              <div className="serif" style={{fontSize:48, lineHeight:1}}>9:42</div>
              <div className="hand small" style={{opacity:.85}}>to make the 10:00 opening with breathing room.</div>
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
              <div className="block-dashed p-2 row gap-2 mt-1" style={{alignItems:"center"}}>
                <Icon type="cloud" size={14}/>
                <div className="hand tiny ink-soft flex-1">if it rains by 11 →</div>
                <span className="tiny crab medium">B&O Railroad ↻</span>
              </div>
            </div>
            <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
              <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>We're heading out →</div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/today">
          <div className="row" style={{flex:1}}>
            <div className="col p-4 gap-3" style={{flex:1.2, background:"var(--chesapeake-700)", color:"#fff"}}>
              <div className="tiny mono" style={{opacity:.7}}>SATURDAY · KINDER FARM PARK</div>
              <div className="serif" style={{fontSize:80, lineHeight:1}}>9:42</div>
              <div className="hand" style={{fontSize:16, opacity:.9}}>Leave by 9:42 to arrive in time for the 10:00 opening.</div>
              <div className="row gap-1 mt-3">
                <div className="chip small" style={{borderColor:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.15)", color:"#fff"}}><Icon type="car" size={10}/> 22 min</div>
                <div className="chip small" style={{borderColor:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.15)", color:"#fff"}}><Icon type="sun" size={10}/> 62°</div>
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
              <div className="block-dashed p-2 row gap-2 mt-2" style={{alignItems:"center"}}>
                <Icon type="cloud" size={14}/>
                <div className="hand tiny ink-soft flex-1">backup if rain by 11 →</div>
                <span className="tiny crab medium">B&O Railroad</span>
              </div>
            </div>
          </div>
          <Note style={{top: 50, right: 20, width:130}}>
            big calm number.<br/>not a stopwatch.
          </Note>
        </Desktop>
      </Variation>

      <Variation num="B" title="En route + arrived" subtitle="Timer collapses, directions surface. Then unlocks 'we made it' feedback start.">
        <Phone showStatusBar>
          <div className="col" style={{flex:1}}>
            <div className="p-2 row gap-2" style={{background:"var(--sage-100)", borderBottom:"1.5px solid var(--sage-500)", alignItems:"center"}}>
              <Icon type="car" size={14}/>
              <div className="tiny medium flex-1">heading out · ETA 10:04</div>
              <span className="tiny mono">22 min</span>
            </div>
            <div style={{height:200, background: "linear-gradient(135deg, var(--sage-100), var(--sand-100))", borderBottom:"1px dashed var(--sand-300)", position:"relative", overflow:"hidden"}}>
              <svg viewBox="0 0 320 200" style={{width:"100%",height:"100%"}}>
                <path d="M 20 180 Q 80 120, 140 130 T 280 40" fill="none" stroke="var(--crab-500)" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round"/>
                <circle cx="20" cy="180" r="6" fill="var(--chesapeake-600)"/>
                <circle cx="280" cy="40" r="6" fill="var(--crab-500)" stroke="var(--ink)" strokeWidth="1.5"/>
                <text x="280" y="30" fontFamily="Caveat" fontSize="14" fill="var(--ink)" textAnchor="middle">Kinder Farm</text>
              </svg>
            </div>
            <div className="col gap-2 p-3" style={{flex:1}}>
              <div className="tiny mono ink-soft">NEXT TURN · 0.4 MI</div>
              <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)"}}>Right onto Veterans Hwy</div>
              <div className="block-dashed p-2 row gap-2 mt-2">
                <Icon type="cloud" size={14}/>
                <div className="tiny ink-soft flex-1">no rain showing — backup not needed.</div>
              </div>
            </div>
            <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
              <div className="block p-3 text-center medium" style={{background:"var(--sage-500)", color:"#fff", borderColor:"var(--ink)", borderRadius:10}}>
                <Icon type="check" size={14}/> We made it
              </div>
              <div className="hand tiny ink-soft text-center mt-2">tap when you arrive · we'll check in later</div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/today">
          <div className="row" style={{flex:1}}>
            <div className="col p-4 gap-3" style={{flex:1.2, background:"var(--sage-100)"}}>
              <div className="row gap-2" style={{alignItems:"center"}}>
                <Icon type="car" size={16}/>
                <div className="medium small">heading out · ETA 10:04</div>
                <span className="chip sand small mono" style={{marginLeft:"auto"}}>22 min</span>
              </div>
              <div style={{flex:1, position:"relative", background:"var(--paper)", borderRadius:8, border:"1.5px dashed var(--ink)", overflow:"hidden"}}>
                <svg viewBox="0 0 400 280" style={{width:"100%",height:"100%"}}>
                  <path d="M 30 250 Q 120 180, 200 180 T 370 40" fill="none" stroke="var(--crab-500)" strokeWidth="4" strokeDasharray="8 5" strokeLinecap="round"/>
                  <circle cx="30" cy="250" r="8" fill="var(--chesapeake-600)" stroke="var(--ink)" strokeWidth="1.5"/>
                  <text x="30" y="270" fontFamily="Caveat" fontSize="14" fill="var(--ink)">home</text>
                  <circle cx="370" cy="40" r="8" fill="var(--crab-500)" stroke="var(--ink)" strokeWidth="1.5"/>
                  <text x="370" y="30" fontFamily="Caveat" fontSize="14" fill="var(--ink)" textAnchor="middle">Kinder Farm</text>
                </svg>
              </div>
            </div>
            <div className="col p-4 gap-3" style={{flex:1}}>
              <div className="tiny mono ink-soft">NEXT TURN · 0.4 MI</div>
              <div className="serif" style={{fontSize:22, color:"var(--chesapeake-800)"}}>Right onto Veterans Hwy</div>
              <div className="block p-3 col gap-1" style={{background:"#fff"}}>
                <div className="tiny mono ink-soft">WEATHER CHECK</div>
                <div className="hand small">No rain showing for the next 3 hours. Backup plan stays parked.</div>
              </div>
              <div className="block p-3 text-center medium mt-auto" style={{background:"var(--sage-500)", color:"#fff", borderColor:"var(--ink)", borderRadius:10}}>
                <Icon type="check" size={14}/> We made it
              </div>
              <div className="hand tiny ink-soft text-center">unlocks post-visit feedback</div>
            </div>
          </div>
        </Desktop>
      </Variation>

    </div>
  </div>
);

const Screen07Library = () => (
  <div className="variations-scroll">
    <div className="section-intro" style={{padding:"8px 0 16px"}}>
      <div className="eyebrow">SCREEN 07 · SAVED + PLANS</div>
      <h2>Your family's Maryland playbook</h2>
      <p>Two tabs: saved outings + plans. Seasonal playbooks strip up top. Three states: empty · growing · power user.</p>
    </div>
    <div className="variations-row">

      <Variation num="A" title="Empty state · first save" subtitle="Inviting empty page that explains the long-term value.">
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
                Save your first outing — over time, this becomes the family's go-to list.
              </div>
              <div className="block-accent p-2 px-4 small medium mt-2" style={{borderRadius:8}}>Find something →</div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/saved">
          <div className="col p-4 gap-3" style={{flex:1}}>
            <div className="row gap-3" style={{alignItems:"baseline"}}>
              <div className="serif" style={{fontSize:24, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:4}}>Saved outings</div>
              <div className="medium ink-soft small">Plans</div>
            </div>
            <div className="col gap-3" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
              <img src="assets/compass.svg" style={{width:80, opacity:0.5}}/>
              <div className="serif text-center" style={{fontSize:30, color:"var(--chesapeake-800)", lineHeight:1.1}}>
                Your Maryland playbook starts here.
              </div>
              <div className="hand text-center ink-soft" style={{maxWidth:380, lineHeight:1.5}}>
                Save your first outing and start building the list of places that actually work for your kids. Filters get useful around 10 saves.
              </div>
              <div className="block-accent p-2 px-4 small medium" style={{borderRadius:8}}>Find something to save →</div>
            </div>
          </div>
        </Desktop>
      </Variation>

      <Variation num="B" title="Power user · 23 saves + plans" subtitle="Filters become essential. Seasonal playbooks strip + most-loved patterns.">
        <Phone showTabBar activeTab="saved">
          <div className="col" style={{flex:1}}>
            <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
              <div className="row gap-2" style={{alignItems:"baseline"}}>
                <div className="serif" style={{fontSize:18, color:"var(--chesapeake-800)", borderBottom:"2px solid var(--crab-500)", paddingBottom:2}}>Saved · 23</div>
                <div className="small ink-soft">Plans · 4</div>
              </div>
            </div>
            <div className="p-3" style={{background:"var(--sand-100)", borderBottom:"1px dashed var(--sand-300)"}}>
              <div className="tiny mono ink-soft mb-2">SEASONAL PLAYBOOKS</div>
              <div className="row gap-2" style={{overflow:"hidden"}}>
                {[["Cherry Blossom","var(--crab-100)"],["Crab Season","var(--sky-100)"],["Foliage Drive","var(--sage-100)"]].map(([n,bg],i)=>(
                  <div key={i} className="block p-2 col" style={{background:bg, minWidth:110}}>
                    <div className="serif tiny">{n}</div>
                    <div className="tiny mono ink-soft">5-stop plan</div>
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
                ["Brookside Gardens","saved 3 wks ago","best in May–Sept"],
                ["B&O Railroad","saved 1 mo ago","year-round"],
                ["Cabin John Park","saved 6 wks ago","best in spring"],
              ].map(([n,saved,window],i)=>(
                <div key={i} className="block p-2 row gap-2" style={{background:"#fff", alignItems:"center"}}>
                  <div className="block-img" style={{width:40,height:40}}/>
                  <div className="col flex-1">
                    <div className="small medium">{n}</div>
                    <div className="tiny ink-soft">{saved} · {window}</div>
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
              <div className="block p-2 col gap-2" style={{background:"#fff"}}>
                <div className="tiny mono ink-soft">SEASONAL PLAYBOOKS · FORK ANY</div>
                <div className="row gap-2">
                  {[["Cherry Blossom Week","var(--crab-100)","peak: Apr 5–12"],["Crab Season","var(--sky-100)","Jun–Sep"],["Foliage Drive","var(--sage-100)","Oct 15–30"],["Snow Day","var(--sand-100)","Dec–Feb"]].map(([n,bg,d],i)=>(
                    <div key={i} className="block p-2 col flex-1" style={{background:bg}}>
                      <div className="serif small">{n}</div>
                      <div className="tiny mono ink-soft">{d}</div>
                      <div className="tiny crab" style={{marginTop:4}}>5-stop plan ↻</div>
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
                  ["Brookside Gardens","saved 3 wks ago","best May–Sept"],
                  ["B&O Railroad","saved 1 mo ago","year-round"],
                  ["Cabin John Park","saved 6 wks ago","best spring"],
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

    </div>
  </div>
);

const Screen08Feedback = () => (
  <div className="variations-scroll">
    <div className="section-intro" style={{padding:"8px 0 16px"}}>
      <div className="eyebrow">SCREEN 08 · POST-OUTING FEEDBACK</div>
      <h2>Worth-the-drive, in 15 seconds</h2>
      <p>3 lightweight steps: rating · tag picker · optional memory + caption. Can quick-exit at any step.</p>
    </div>
    <div className="variations-row">

      <Variation num="A" title="Step 1 · Worth-the-drive" subtitle="The whole product hangs on this one tap.">
        <Phone>
          <div className="col p-4" style={{flex:1, background:"linear-gradient(180deg, var(--paper) 0%, var(--sand-100) 100%)"}}>
            <div className="row" style={{justifyContent:"space-between"}}>
              <div className="small ink-soft">skip</div>
              <div className="tiny mono ink-soft">1 OF 3 · 15 SEC</div>
            </div>
            <div className="text-center mt-4">
              <div className="hand ink-soft">Kinder Farm Park · 2 hours ago</div>
              <div className="serif mt-2" style={{fontSize:24, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                Worth the drive?
              </div>
            </div>
            <div className="col gap-3 mt-5" style={{flex:1, justifyContent:"center"}}>
              <div className="block p-4 row gap-3" style={{background:"#fff", alignItems:"center", borderColor:"var(--sage-500)", borderWidth:2}}>
                <div style={{fontSize:32}}>👍</div>
                <div className="col flex-1">
                  <div className="serif" style={{fontSize:18, color:"var(--sage-700)"}}>Worth it</div>
                  <div className="tiny ink-soft">we'd do this again</div>
                </div>
              </div>
              <div className="block p-4 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                <div style={{fontSize:32}}>🤷</div>
                <div className="col flex-1">
                  <div className="serif" style={{fontSize:18}}>It was fine</div>
                  <div className="tiny ink-soft">no strong feelings</div>
                </div>
              </div>
              <div className="block p-4 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                <div style={{fontSize:32}}>👎</div>
                <div className="col flex-1">
                  <div className="serif" style={{fontSize:18}}>Skip next time</div>
                  <div className="tiny ink-soft">won't recommend</div>
                </div>
              </div>
            </div>
            <div className="hand small ink-soft text-center mt-3">no stars. no essays.</div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/feedback">
          <div className="col p-5" style={{flex:1, background:"linear-gradient(180deg, var(--paper), var(--sand-100))", alignItems:"center", justifyContent:"center"}}>
            <div className="hand ink-soft">Kinder Farm Park · 2 hours ago</div>
            <div className="serif mt-2 text-center" style={{fontSize:36, color:"var(--chesapeake-800)"}}>
              Worth the drive?
            </div>
            <div className="row gap-3 mt-5">
              {[
                ["👍","Worth it","we'd do this again","var(--sage-500)"],
                ["🤷","It was fine","no strong feelings","var(--sand-400)"],
                ["👎","Skip next time","won't recommend","var(--danger)"],
              ].map(([e,t,s,c],i)=>(
                <div key={i} className="block p-4 col gap-2" style={{background:"#fff", alignItems:"center", width:160, borderColor: i===0?c:"var(--ink)", borderWidth: i===0?2:1.5}}>
                  <div style={{fontSize:48}}>{e}</div>
                  <div className="serif" style={{fontSize:18, color: i===0?c:"var(--ink)"}}>{t}</div>
                  <div className="tiny ink-soft text-center">{s}</div>
                </div>
              ))}
            </div>
            <div className="hand small ink-soft mt-5">no stars · no essays · we'll get out of your way</div>
          </div>
        </Desktop>
      </Variation>

      <Variation num="B" title="Step 2 · Tag picker (skippable)" subtitle="Max 3 chips. The community signal source.">
        <Phone>
          <div className="col p-4" style={{flex:1}}>
            <div className="row" style={{justifyContent:"space-between"}}>
              <div className="small ink-soft">skip</div>
              <div className="tiny mono ink-soft">2 OF 3</div>
            </div>
            <div className="serif mt-3" style={{fontSize:22, color:"var(--chesapeake-800)", lineHeight:1.15}}>
              How would you tag it?
            </div>
            <div className="hand small ink-soft mt-1">Up to 3. Other parents will see these.</div>
            <div className="row gap-2 mt-4" style={{flexWrap:"wrap"}}>
              {[
                ["Quiet win",true],
                ["Messy but fun",false],
                ["Skip if tired",false],
                ["Better for older kids",false],
                ["Bring more snacks",true],
                ["Would repeat",true],
                ["Not enough shade",false],
                ["Cash only ⚠",false],
              ].map(([t,on],i)=>(
                <div key={i} className={`chip ${on?"on":""} small`} style={{padding:"8px 14px", fontSize:13}}>{t}</div>
              ))}
            </div>
            <div className="block-dashed p-3 mt-auto text-center small ink-soft hand">
              3 of 3 picked — that's enough.
            </div>
            <div className="block-accent p-3 text-center medium mt-2" style={{borderRadius:10}}>Save tags →</div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/feedback">
          <div className="col p-5 gap-3" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <div className="tiny mono ink-soft">2 OF 3</div>
            <div className="serif text-center" style={{fontSize:32, color:"var(--chesapeake-800)"}}>How would you tag it?</div>
            <div className="hand ink-soft">Up to 3. Other parents will see these.</div>
            <div className="row gap-2 mt-4" style={{flexWrap:"wrap", justifyContent:"center", maxWidth:480}}>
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
                <div key={i} className={`chip ${on?"on":""} small`} style={{padding:"10px 16px", fontSize:14}}>{t}</div>
              ))}
            </div>
            <div className="row gap-2 mt-4">
              <div className="chip sand small">skip this step</div>
              <div className="block-accent p-2 px-4 small medium" style={{borderRadius:8}}>save 3 tags →</div>
            </div>
          </div>
        </Desktop>
      </Variation>

      <Variation num="C" title="Step 3 · Memory archive" subtitle="One photo + caption. Opt-in to feature on Deyewa's blog.">
        <Phone>
          <div className="col" style={{flex:1}}>
            <div className="p-3 row" style={{justifyContent:"space-between", borderBottom:"1px dashed var(--sand-300)"}}>
              <div className="small ink-soft">skip</div>
              <div className="tiny mono ink-soft">3 OF 3</div>
            </div>
            <div className="p-4 col gap-3" style={{flex:1}}>
              <div className="serif" style={{fontSize:20, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                One moment worth remembering?
              </div>
              <div className="hand small ink-soft">Goes to your private Family Memory Archive.</div>
              <div className="block-dashed p-3 col gap-2" style={{alignItems:"center", justifyContent:"center", flex:1, minHeight:160}}>
                <Icon type="plus" size={24}/>
                <div className="hand small ink-soft">tap to add a photo</div>
              </div>
              <div className="block p-2" style={{background:"#fff"}}>
                <div className="hand small ink-soft mb-1">one-line caption</div>
                <div className="block-dashed p-2 tiny ink-soft" style={{minHeight:32}}>
                  Mae held the goat by herself today.
                </div>
              </div>
              <div className="block p-2 row gap-2" style={{background:"var(--sand-100)", alignItems:"center"}}>
                <div style={{width:18,height:18, border:"1.5px solid var(--ink)", borderRadius:4, background:"#fff"}}/>
                <div className="tiny flex-1">Feature this on Deyewa's blog?</div>
                <div className="tiny ink-soft hand">(quietly)</div>
              </div>
            </div>
            <div className="p-3" style={{borderTop:"1px dashed var(--sand-300)", background:"var(--paper)"}}>
              <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>Save memory →</div>
            </div>
          </div>
        </Phone>

        <Desktop url="deyewa.app/feedback">
          <div className="col p-5 gap-4" style={{flex:1}}>
            <div className="row" style={{justifyContent:"space-between"}}>
              <Wordmark size={17}/>
              <div className="tiny mono ink-soft">3 OF 3 · OPTIONAL</div>
            </div>
            <div className="serif" style={{fontSize:30, color:"var(--chesapeake-800)", lineHeight:1.1}}>
              One moment worth remembering?
            </div>
            <div className="hand ink-soft">Goes to your private Family Memory Archive — yours forever.</div>
            <div className="row gap-3 mt-2" style={{flex:1}}>
              <div className="block-dashed p-4 col" style={{flex:1, alignItems:"center", justifyContent:"center"}}>
                <Icon type="plus" size={32}/>
                <div className="hand small ink-soft mt-2">drop a photo here</div>
              </div>
              <div className="col gap-2 flex-1">
                <div className="block p-3 col gap-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">caption</div>
                  <div className="block-dashed p-3 tiny ink-soft">Mae held the goat by herself today.</div>
                </div>
                <div className="block p-3 row gap-2" style={{background:"var(--sand-100)", alignItems:"center"}}>
                  <div style={{width:18,height:18, border:"1.5px solid var(--ink)", borderRadius:4, background:"#fff"}}/>
                  <div className="small flex-1">Feature this on Deyewa's blog</div>
                  <div className="tiny ink-soft hand">opt-in only</div>
                </div>
                <div className="hand small ink-soft mt-3" style={{lineHeight:1.5}}>
                  Thanks. Next Saturday's already brewing — we'll nudge you Friday morning.
                </div>
              </div>
            </div>
            <div className="row gap-2" style={{justifyContent:"flex-end"}}>
              <div className="chip sand small">save without photo</div>
              <div className="block-accent p-2 px-4 small medium" style={{borderRadius:8}}>save memory →</div>
            </div>
          </div>
        </Desktop>
      </Variation>

    </div>
  </div>
);

window.Screen04Results = Screen04Results;
window.Screen05Detail = Screen05Detail;
window.Screen06DayOf = Screen06DayOf;
window.Screen07Library = Screen07Library;
window.Screen08Feedback = Screen08Feedback;
