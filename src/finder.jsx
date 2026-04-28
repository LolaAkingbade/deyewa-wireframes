// Energy Match Finder — 5 variations of the 3-5 question flow

const FinderVariations = () => {
  return (
    <div className="variations-scroll">
      <div className="variations-row">

        {/* ——— V1: Vertical scroll, all questions visible ——— */}
        <Variation num="01" title="Single-scroll finder" subtitle="All 4 questions on one screen. Honest, no surprises about length.">
          <Phone>
            <div className="col" style={{flex:1}}>
              <div className="p-3" style={{borderBottom:"1px dashed var(--sand-300)"}}>
                <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                  <div className="tiny mono ink-soft">4 QUESTIONS · 20 SEC</div>
                  <div className="small ink-soft">✕</div>
                </div>
                <div className="serif mt-1" style={{fontSize: 20, color:"var(--chesapeake-800)"}}>Energy match</div>
              </div>
              <div className="col gap-3 p-3" style={{flex:1, overflow:"hidden"}}>
                <div>
                  <div className="hand small ink-soft mb-2">1 · how much energy today?</div>
                  <div className="row gap-1">
                    {["low","med","high"].map((l,i)=>(
                      <div key={l} className={`block p-2 col flex-1 ${i===1?"":""}`} style={{alignItems:"center", background: i===1?"var(--crab-50)":"#fff", borderColor:i===1?"var(--crab-500)":"var(--ink)"}}>
                        <Battery level={l} size="sm"/>
                        <div className="tiny mt-1" style={{textTransform:"capitalize"}}>{l==="med"?"medium":l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">2 · who's along?</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    <div className="chip on small">Mae · 4</div>
                    <div className="chip on small">Theo · 8</div>
                    <div className="chip small">+ friend</div>
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">3 · indoor or out?</div>
                  <div className="row gap-1">
                    <div className="chip small"><Icon type="sun" size={10}/> Out</div>
                    <div className="chip on small"><Icon type="cloud" size={10}/> Mix</div>
                    <div className="chip small"><Icon type="home" size={10}/> In</div>
                  </div>
                </div>
                <div>
                  <div className="hand small ink-soft mb-2">4 · how far?</div>
                  <div className="row gap-1">
                    <div className="chip small">15m</div>
                    <div className="chip on small">30m</div>
                    <div className="chip small">60m</div>
                    <div className="chip small">no limit</div>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <div className="block-accent p-3 text-center medium" style={{borderRadius:10}}>Show me 5 spots →</div>
              </div>
            </div>
            <Note style={{top: 60, right: -130, width:120}}>
              see the whole form.<br/>no dread.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/match">
            <div className="col p-4 gap-3" style={{flex:1}}>
              <div className="row" style={{justifyContent:"space-between", alignItems:"center"}}>
                <Wordmark size={17}/>
                <div className="tiny mono ink-soft">4 QUESTIONS</div>
              </div>
              <div className="serif mt-2" style={{fontSize: 28, color:"var(--chesapeake-800)"}}>Let's match your Saturday energy</div>
              <div className="row gap-3 mt-3" style={{flex:1}}>
                <div className="block p-3 col gap-3 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">energy today?</div>
                  <div className="row gap-2">
                    {["low","med","high"].map((l,i)=>(
                      <div key={l} className="col flex-1" style={{alignItems:"center", padding: 10, background: i===1?"var(--crab-50)":"#fff", border: i===1?"2px solid var(--crab-500)":"1.5px solid var(--ink)", borderRadius:8}}>
                        <Battery level={l} size="lg"/>
                        <div className="tiny mt-2" style={{textTransform:"capitalize"}}>{l==="med"?"medium":l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="hand small ink-soft mt-2">how far we'll drive</div>
                  <div className="row gap-1">
                    <div className="chip small">15m</div>
                    <div className="chip on small">30m</div>
                    <div className="chip small">60m</div>
                    <div className="chip small">no limit</div>
                  </div>
                </div>
                <div className="block p-3 col gap-3 flex-1" style={{background:"#fff"}}>
                  <div className="hand small ink-soft">who's along?</div>
                  <div className="row gap-1" style={{flexWrap:"wrap"}}>
                    <div className="chip on small">Mae · 4</div>
                    <div className="chip on small">Theo · 8</div>
                    <div className="chip small">+ add</div>
                  </div>
                  <div className="hand small ink-soft mt-2">indoor or out?</div>
                  <div className="col gap-1">
                    <div className="chip small"><Icon type="sun" size={10}/> Mostly out</div>
                    <div className="chip on small"><Icon type="cloud" size={10}/> Either, need rain backup</div>
                    <div className="chip small"><Icon type="home" size={10}/> Mostly in</div>
                  </div>
                  <div className="hand small ink-soft mt-2">time we have</div>
                  <div className="row gap-1">
                    <div className="chip small">1 hr</div>
                    <div className="chip on small">½ day</div>
                    <div className="chip small">full day</div>
                  </div>
                </div>
              </div>
              <div className="block-accent p-3 text-center medium" style={{borderRadius:10, maxWidth:280, alignSelf:"flex-end"}}>Show me 5 spots →</div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V2: Battery-first, everything orbits it ——— */}
        <Variation num="02" title="Battery-first" subtitle="One giant battery you drag. Everything else is secondary.">
          <Phone>
            <div className="col p-4 gap-3" style={{flex:1, background:"var(--paper)"}}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div className="small ink-soft">← cancel</div>
                <div className="tiny mono ink-soft">1 / 3</div>
              </div>
              <div className="serif mt-2" style={{fontSize: 22, lineHeight:1.15, color:"var(--chesapeake-800)"}}>
                Honestly — how full is<br/>the tank today?
              </div>
              <div className="hand ink-soft small">Drag it. We won't judge.</div>
              <div className="text-center mt-4" style={{padding: "20px 0"}}>
                <div style={{transform:"scale(2.2)", display:"inline-block", marginBottom: 24}}>
                  <Battery level="med" size="lg"/>
                </div>
                <div className="mt-4 row gap-2" style={{justifyContent:"center", alignItems:"center"}}>
                  <div style={{width:10,height:10,borderRadius:999,background:"var(--sage-500)"}}/>
                  <div style={{width:10,height:10,borderRadius:999,background:"var(--warning)", border:"2px solid var(--ink)"}}/>
                  <div style={{width:10,height:10,borderRadius:999,background:"var(--sand-300)"}}/>
                </div>
                <div className="serif mt-3" style={{fontSize:18,color:"var(--chesapeake-700)"}}>Medium</div>
                <div className="hand small ink-soft mt-1">A real outing, not a big one.</div>
              </div>
              <div className="block-accent p-3 text-center medium mt-auto" style={{borderRadius:10}}>Next →</div>
            </div>
            <Note style={{top: 180, right: -140, width:130}}>
              make THE<br/>question feel<br/>important.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/match">
            <div className="col" style={{flex:1, background:"linear-gradient(180deg, var(--sand-100), var(--paper))"}}>
              <div className="p-4 row" style={{justifyContent:"space-between"}}>
                <Wordmark size={17}/>
                <div className="tiny mono ink-soft">QUESTION 1 OF 3</div>
              </div>
              <div className="col text-center p-5" style={{flex:1, justifyContent:"center", alignItems:"center"}}>
                <div className="hand ink-soft">Honestly.</div>
                <div className="serif" style={{fontSize: 44, color:"var(--chesapeake-800)", lineHeight:1.05, marginTop:8}}>
                  How full is the tank?
                </div>
                <div className="hand ink-soft mt-2 small">Click the number of cells.</div>
                <div className="mt-4" style={{transform:"scale(3)"}}>
                  <Battery level="med" size="lg"/>
                </div>
                <div className="mt-5 row gap-4">
                  <div className="col" style={{alignItems:"center"}}>
                    <Battery level="low" size="sm"/>
                    <div className="tiny ink-soft mt-1">low</div>
                  </div>
                  <div className="col" style={{alignItems:"center"}}>
                    <div style={{border:"2px solid var(--crab-500)", borderRadius:4, padding:2}}>
                      <Battery level="med" size="sm"/>
                    </div>
                    <div className="tiny crab medium mt-1">medium</div>
                  </div>
                  <div className="col" style={{alignItems:"center"}}>
                    <Battery level="high" size="sm"/>
                    <div className="tiny ink-soft mt-1">high</div>
                  </div>
                </div>
              </div>
              <div className="p-4 text-center">
                <div className="block-accent p-2 px-4 small medium" style={{display:"inline-block", borderRadius:10}}>Next →</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V3: Results live-preview underneath ——— */}
        <Variation num="03" title="Live preview" subtitle="Tweak inputs, watch the match count + spots update in real time.">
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
                    <div className="chip on tiny">Mae 4</div>
                    <div className="chip on tiny">Theo 8</div>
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
            <Note style={{top: 60, right: 20, width:140}}>
              no "submit" moment<br/>— it's a dashboard.
            </Note>
          </Desktop>
        </Variation>

        {/* ——— V4: Conversational AI-style ——— */}
        <Variation num="04" title="Conversational" subtitle="Chat bubbles. Feels like texting your smartest friend.">
          <Phone>
            <div className="col" style={{flex:1}}>
              <div className="p-3 row gap-2" style={{borderBottom:"1px dashed var(--sand-300)", alignItems:"center"}}>
                <div style={{width:28,height:28,borderRadius:999, background:"var(--chesapeake-600)", border:"1.5px solid var(--ink)", display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <img src="assets/compass.svg" style={{width:18,height:18, filter:"brightness(0) invert(1)"}}/>
                </div>
                <div className="col">
                  <div className="small medium">Deyewa</div>
                  <div className="tiny ink-soft mono">TYPICALLY REPLIES INSTANTLY</div>
                </div>
              </div>
              <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden"}}>
                <div style={{alignSelf:"flex-start", maxWidth:"80%", background:"var(--sand-100)", padding:"8px 12px", borderRadius:"12px 12px 12px 2px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                  Morning. How's the tank today?
                </div>
                <div style={{alignSelf:"flex-end", maxWidth:"70%", background:"var(--chesapeake-600)", color:"#fff", padding:"8px 12px", borderRadius:"12px 12px 2px 12px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                  Medium. Didn't sleep great.
                </div>
                <div style={{alignSelf:"flex-start", maxWidth:"80%", background:"var(--sand-100)", padding:"8px 12px", borderRadius:"12px 12px 12px 2px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                  Got it. Mae & Theo both coming?
                </div>
                <div style={{alignSelf:"flex-end", maxWidth:"70%", background:"var(--chesapeake-600)", color:"#fff", padding:"8px 12px", borderRadius:"12px 12px 2px 12px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                  Yeah. ½ day. Willing to drive.
                </div>
                <div style={{alignSelf:"flex-start", maxWidth:"80%", background:"var(--sand-100)", padding:"8px 12px", borderRadius:"12px 12px 12px 2px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                  Last Q — indoor backup needed?
                </div>
                <div className="row gap-1 mt-1" style={{alignSelf:"flex-end"}}>
                  <div className="chip accent small">yes pls</div>
                  <div className="chip small">nah</div>
                </div>
              </div>
              <div className="p-2 row gap-2" style={{borderTop:"1px dashed var(--sand-300)", alignItems:"center"}}>
                <div className="block-dashed p-2 flex-1 tiny ink-soft">Type or tap a chip…</div>
                <div style={{width:32,height:32, borderRadius:999, background:"var(--crab-500)", border:"1.5px solid var(--ink)", display:"flex",alignItems:"center",justifyContent:"center", color:"#fff"}}>
                  <Icon type="arrow" size={14}/>
                </div>
              </div>
            </div>
            <Note style={{top: 90, right: -130, width:120}}>
              writes like a<br/>real friend.
            </Note>
          </Phone>

          <Desktop url="deyewa.app/chat">
            <div className="row" style={{flex:1}}>
              <div className="col" style={{flex:1, borderRight:"1.5px solid var(--sand-300)"}}>
                <div className="p-3 row gap-2" style={{alignItems:"center", borderBottom:"1px dashed var(--sand-300)"}}>
                  <div style={{width:28,height:28,borderRadius:999,background:"var(--chesapeake-600)", border:"1.5px solid var(--ink)", display:"flex", alignItems:"center",justifyContent:"center"}}>
                    <img src="assets/compass.svg" style={{width:18,height:18, filter:"brightness(0) invert(1)"}}/>
                  </div>
                  <div className="medium">Deyewa</div>
                </div>
                <div className="col gap-2 p-3" style={{flex:1, overflow:"hidden"}}>
                  <div style={{alignSelf:"flex-start", maxWidth:"75%", background:"var(--sand-100)", padding:"8px 12px", borderRadius:"12px 12px 12px 2px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                    Morning Maya. How's the tank?
                  </div>
                  <div style={{alignSelf:"flex-end", maxWidth:"60%", background:"var(--chesapeake-600)", color:"#fff", padding:"8px 12px", borderRadius:"12px 12px 2px 12px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                    Medium. Didn't sleep great.
                  </div>
                  <div style={{alignSelf:"flex-start", maxWidth:"75%", background:"var(--sand-100)", padding:"8px 12px", borderRadius:"12px 12px 12px 2px", fontSize:13, border:"1.5px solid var(--ink)"}}>
                    Got it. Sticking close to Bethesda or willing to drive?
                  </div>
                  <div className="row gap-1 mt-1" style={{alignSelf:"flex-end"}}>
                    <div className="chip accent small">up to 30 min</div>
                    <div className="chip small">stay close</div>
                    <div className="chip small">no limit</div>
                  </div>
                </div>
                <div className="p-2 row gap-2" style={{borderTop:"1px dashed var(--sand-300)", alignItems:"center"}}>
                  <div className="block-dashed p-2 flex-1 tiny ink-soft">Type or tap a chip…</div>
                  <div style={{width:28,height:28,borderRadius:999,background:"var(--crab-500)", border:"1.5px solid var(--ink)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff"}}>
                    <Icon type="arrow" size={12}/>
                  </div>
                </div>
              </div>
              <div className="col p-3 gap-2" style={{width: 240, background:"var(--sand-100)"}}>
                <div className="tiny mono ink-soft">CONTEXT</div>
                <div className="block p-2 col gap-1 small" style={{background:"#fff"}}>
                  <div className="row" style={{justifyContent:"space-between"}}><span className="ink-soft">energy</span><Battery level="med" size="sm"/></div>
                  <div className="row" style={{justifyContent:"space-between"}}><span className="ink-soft">kids</span><span className="mono tiny">4, 8</span></div>
                  <div className="row" style={{justifyContent:"space-between"}}><span className="ink-soft">weather</span><span>68° ☁</span></div>
                </div>
                <div className="hand small ink-soft mt-2">I'll suggest 3 spots when you're ready.</div>
              </div>
            </div>
          </Desktop>
        </Variation>

        {/* ——— V5: Swipe cards (physical card deck) ——— */}
        <Variation num="05" title="Card deck" subtitle="Flip through questions like a physical card deck. Playful, fast.">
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
            <Note style={{top: 60, right: -130, width:120}}>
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

window.FinderVariations = FinderVariations;
