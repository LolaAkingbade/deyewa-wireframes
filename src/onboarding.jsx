// Onboarding / family profile setup — 5 variations

const OnboardingVariations = () => {
  return (
    <div className="variations-scroll">
      <div className="variations-row">

        {/* ——— V1: Conversational step-by-step ——— */}
        <Variation num="01" title="One question at a time" subtitle="Big type, warm voice, progress dots. Feels like chatting.">
          <Phone>
            <div className="p-4 col" style={{flex:1, justifyContent:"space-between"}}>
              <div className="col gap-3">
                <div className="row gap-2" style={{alignItems:"center"}}>
                  <Icon type="arrow" size={16} style={{transform:"rotate(180deg)"}}/>
                  <div className="row gap-1">
                    {[1,1,1,0,0].map((o,i)=><div key={i} style={{width:18,height:4,borderRadius:2,background: o?"var(--crab-500)":"var(--sand-300)"}}/>)}
                  </div>
                </div>
                <div className="tiny mono ink-soft mt-3">QUESTION 3 OF 5</div>
                <div className="serif" style={{fontSize: 26, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                  Who's coming along?
                </div>
                <div className="hand ink-soft small">Ages help us filter the meltdown-prone spots.</div>
                <div className="col gap-2 mt-3">
                  {[["Nora","4"],["Sam","2"]].map(([n,a],i)=>(
                    <div key={i} className="block p-3 row gap-3" style={{alignItems:"center", background:"#fff"}}>
                      <div style={{width:36,height:36,borderRadius:999,background:"var(--crab-100)",border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center"}} className="serif">{n[0]}</div>
                      <div className="col flex-1">
                        <div className="medium">{n}</div>
                        <div className="tiny ink-soft">{a} years old</div>
                      </div>
                      <Icon type="check" size={14}/>
                    </div>
                  ))}
                  <div className="block-dashed p-3 row gap-2" style={{alignItems:"center", justifyContent:"center"}}>
                    <Icon type="plus" size={14}/>
                    <span className="small ink-soft">Add another</span>
                  </div>
                </div>
              </div>
              <div className="block-filled p-3 text-center medium">Continue</div>
            </div>
          </Phone>

          <Desktop url="deyewa.app/welcome">
            <div className="row" style={{flex:1}}>
              <div className="col p-5 gap-4" style={{flex:1.5, justifyContent:"space-between"}}>
                <Wordmark size={18}/>
                <div className="col gap-3" style={{maxWidth: 340}}>
                  <div className="tiny mono ink-soft">QUESTION 3 OF 5</div>
                  <div className="serif" style={{fontSize: 36, lineHeight:1.1, color:"var(--chesapeake-800)"}}>Who's coming along?</div>
                  <div className="hand ink-soft">Ages help us skip the meltdown-prone spots.</div>
                  <div className="col gap-2 mt-3">
                    {[["Nora",4],["Sam",2]].map(([n,a],i)=>(
                      <div key={i} className="block p-3 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                        <div style={{width:32,height:32,borderRadius:999,background:"var(--crab-100)",border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center"}} className="serif small">{n[0]}</div>
                        <div className="flex-1"><div className="small medium">{n}</div><div className="tiny ink-soft">{a} years old</div></div>
                        <Icon type="check" size={14}/>
                      </div>
                    ))}
                    <div className="block-dashed p-2 text-center small"><Icon type="plus" size={12}/> Add another</div>
                  </div>
                  <div className="row gap-2 mt-3">
                    <div className="chip sand small">Skip</div>
                    <div className="block-filled p-2 px-4 small medium">Continue →</div>
                  </div>
                </div>
                <div className="row gap-1">
                  {[1,1,1,0,0].map((o,i)=><div key={i} style={{width:32,height:5,borderRadius:3,background: o?"var(--crab-500)":"var(--sand-300)"}}/>)}
                </div>
              </div>
              <div style={{flex:1, background: "var(--chesapeake-600)", position:"relative"}}>
                <img src="assets/lighthouse.svg" style={{width: "70%", position:"absolute", bottom: 20, left:"15%", opacity:.9}}/>
                <div className="hand" style={{position:"absolute", top: 40, left: 40, color:"#fff", fontSize:16, maxWidth: 200, opacity:.9}}>
                  "We pick the places first, you just tell us who's coming."
                </div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V2: Single card "family sketchbook" ——— */}
        <Variation num="02" title="Family sketchbook" subtitle="Every question on one page. Scroll to fill out like a form you'd pass to a sitter.">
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
                      <div className="serif small">Mae</div>
                      <div className="tiny mono ink-soft">4</div>
                    </div>
                    <div className="block p-2 col flex-1" style={{alignItems:"center"}}>
                      <div className="serif small">Theo</div>
                      <div className="tiny mono ink-soft">8</div>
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
            <Note style={{top: 200, right: -130, width: 125}}>
              editable forever.<br/>not a one-time thing.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/profile">
            <div className="p-4 col gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <Wordmark size={17}/>
                <div className="chip accent small">Step 1 of 1 — done when you are</div>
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
                    <div className="chip sand small">90m+</div>
                  </div>
                </div>
                <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">the kids</div>
                  <div className="row gap-2">
                    <div className="block-dashed p-2 col flex-1 text-center small">Mae<br/><span className="tiny mono ink-soft">4yo</span></div>
                    <div className="block-dashed p-2 col flex-1 text-center small">Theo<br/><span className="tiny mono ink-soft">8yo</span></div>
                    <div className="block-dashed p-2 col flex-1 text-center small"><Icon type="plus" size={14}/></div>
                  </div>
                  <div className="hand small ink-soft mt-2">usually we have…</div>
                  <Battery level="med" size="lg"/>
                </div>
                <div className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">things that matter</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    {["Stroller-friendly","Clean bathrooms","Food onsite","Shade","No crowds","Nap-friendly"].map(c=>(
                      <div key={c} className={`chip small ${["Stroller-friendly","Clean bathrooms"].includes(c)?"on":""}`}>{c}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="row gap-2 mt-2" style={{justifyContent:"flex-end"}}>
                <div className="chip sand small">Save & keep exploring</div>
                <div className="block-filled p-2 px-4 small medium">Save profile</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V3: Card stack / Tinder-swipe ——— */}
        <Variation num="03" title="Swipe to tell us" subtitle="Pick the picture that looks like your weekend. No typing at all.">
          <Phone>
            <div className="p-4 col" style={{flex:1}}>
              <div className="tiny mono ink-soft">PICK THE ONE THAT'S US</div>
              <div className="serif mt-1" style={{fontSize: 18, color:"var(--chesapeake-800)"}}>Which Saturday is yours?</div>
              <div style={{flex:1, position:"relative", marginTop: 12}}>
                <div className="block p-3 col gap-2" style={{background:"#fff", position:"absolute", inset: 0, transform:"rotate(-3deg) translateY(12px)", zIndex:1, opacity:.6}}>
                  <div className="block-img" style={{height:130}}/>
                </div>
                <div className="block p-3 col gap-2" style={{background:"#fff", position:"absolute", inset:0, zIndex:2, boxShadow:"var(--shadow-md)"}}>
                  <div className="block-img" style={{height:150}}/>
                  <div className="serif" style={{fontSize:16, color:"var(--chesapeake-800)"}}>Backyard day</div>
                  <div className="tiny ink-soft">Pajamas until 11. Maybe a walk.</div>
                  <div className="row gap-2 mt-2">
                    <Battery level="low" size="sm"/>
                    <span className="tiny mono ink-soft">LOW ENERGY</span>
                  </div>
                </div>
              </div>
              <div className="row gap-3 mt-3" style={{justifyContent:"center"}}>
                <div style={{width:44,height:44,borderRadius:999,border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center",background:"#fff"}}>✕</div>
                <div style={{width:44,height:44,borderRadius:999,border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--crab-500)",color:"#fff"}}>
                  <Icon type="check" size={20}/>
                </div>
              </div>
              <div className="row gap-1 mt-3" style={{justifyContent:"center"}}>
                {[1,1,0,0,0,0].map((o,i)=><div key={i} style={{width:6,height:6,borderRadius:999,background: o?"var(--crab-500)":"var(--sand-300)"}}/>)}
              </div>
            </div>
            <Note style={{top: 50, right: -135, width: 125}}>
              visual &gt; form fields<br/>when kids are hungry
            </Note>
          </Phone>

          <Desktop url="deyewa.app/welcome">
            <div className="col p-4 gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <Wordmark size={17}/>
                <div className="tiny mono ink-soft">STEP 2 OF 4</div>
              </div>
              <div className="text-center mt-3">
                <div className="serif" style={{fontSize: 28, color:"var(--chesapeake-800)"}}>Which Saturday feels most like yours?</div>
                <div className="hand ink-soft mt-1 small">Pick any that fit — you can pick more than one.</div>
              </div>
              <div className="row gap-3 mt-3" style={{flex:1}}>
                {[
                  ["Backyard day","Pajamas 'til 11","low","var(--sage-100)"],
                  ["Farmers market","Coffee + pretzel","med","var(--crab-50)"],
                  ["Trail & picnic","Real outing","med","var(--sage-100)"],
                  ["Road trip","Pack the car","high","var(--sky-100)"],
                ].map(([t,s,lvl,bg],i)=>(
                  <div key={i} className="block p-2 col gap-2 flex-1" style={{background:"#fff", cursor:"pointer", border: i===1?"2px solid var(--crab-500)":"1.5px solid var(--ink)"}}>
                    <div style={{height:120,background:bg,borderRadius:6,border:"1.5px solid var(--ink)"}}/>
                    <div className="serif small">{t}</div>
                    <div className="tiny ink-soft">{s}</div>
                    <div className="row gap-1"><Battery level={lvl} size="sm"/>{i===1 && <Icon type="check" size={14}/>}</div>
                  </div>
                ))}
              </div>
              <div className="row gap-2 mt-2" style={{justifyContent:"space-between"}}>
                <div className="small ink-soft">← back</div>
                <div className="block-filled p-2 px-4 small medium">next →</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V4: Import / existing life ——— */}
        <Variation num="04" title="Skip the questionnaire" subtitle="Connect your calendar or paste a favorite place. We build the profile from real signal.">
          <Phone>
            <div className="p-4 col gap-3" style={{flex:1}}>
              <Wordmark size={18}/>
              <div className="serif mt-2" style={{fontSize: 22, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                We can skip the quiz.
              </div>
              <div className="hand small ink-soft">Pick a shortcut:</div>
              <div className="col gap-2 mt-2">
                <div className="block p-3 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                  <Icon type="cal" size={20}/>
                  <div className="col flex-1">
                    <div className="small medium">Connect family calendar</div>
                    <div className="tiny ink-soft">We'll learn the rhythms</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
                <div className="block p-3 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                  <Icon type="heart" size={20}/>
                  <div className="col flex-1">
                    <div className="small medium">Name 3 places you love</div>
                    <div className="tiny ink-soft">We'll recommend similar vibes</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
                <div className="block p-3 row gap-3" style={{background:"#fff", alignItems:"center"}}>
                  <Icon type="pin" size={20}/>
                  <div className="col flex-1">
                    <div className="small medium">Just share location</div>
                    <div className="tiny ink-soft">Start with our area picks</div>
                  </div>
                  <Icon type="arrow" size={14}/>
                </div>
              </div>
              <div className="mt-3 text-center">
                <div className="hand small ink-soft">or the long way — <span style={{textDecoration:"underline"}}>answer 5 questions</span></div>
              </div>
            </div>
            <Note style={{bottom: 40, right: -135, width: 125}}>
              onboarding-hater mode.<br/>fast track.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/welcome">
            <div className="p-5 col gap-3" style={{flex:1}}>
              <Wordmark size={18}/>
              <div className="mt-2">
                <div className="eyebrow" style={{color:"var(--crab-600)", fontFamily:"var(--font-mono)", fontSize:11, letterSpacing:"0.15em"}}>NO FORMS</div>
                <div className="serif mt-1" style={{fontSize: 32, color:"var(--chesapeake-800)"}}>Show us your life, we'll take it from there.</div>
              </div>
              <div className="row gap-3 mt-3" style={{flex:1}}>
                {[
                  ["cal","Connect calendar","30 sec · we read Saturdays only"],
                  ["heart","Name 3 favorite places","1 min · we find the pattern"],
                  ["pin","Just share location","5 sec · start with our picks"]
                ].map(([ic,t,sub],i)=>(
                  <div key={i} className="block p-3 col gap-2 flex-1" style={{background:"#fff"}}>
                    <Icon type={ic} size={22}/>
                    <div className="serif" style={{fontSize: 16}}>{t}</div>
                    <div className="small ink-soft">{sub}</div>
                    <div className="mt-2 block-filled p-2 text-center small medium" style={{borderRadius:6}}>Start</div>
                  </div>
                ))}
              </div>
              <div className="text-center small ink-soft">
                or <span style={{textDecoration:"underline", cursor:"pointer"}}>go the long way — 5 questions</span>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V5: "Morning check-in" — no onboarding, just start ——— */}
        <Variation num="05" title="Zero onboarding" subtitle="Skip the quiz entirely. First session IS the energy match finder.">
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
            <Note style={{top: 130, right: -135, width: 125}}>
              2 fields.<br/>no account.<br/>trust later.
            </Note>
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

      </div>
    </div>
  );
};

window.OnboardingVariations = OnboardingVariations;
