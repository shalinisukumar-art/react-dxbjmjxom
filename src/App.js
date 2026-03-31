import React, { useState } from "react";

// ─── shared data ────────────────────────────────────────────────
const ITEMS = [
  { id:1, name:"Scooter Rentals",        occ:72, dynPrice:true,  channels:true,  departures:false, bundling:false, uplift:18, baseRev:4200,  optRev:4956  },
  { id:2, name:"Sunset Harbor Cruise",   occ:91, dynPrice:true,  channels:true,  departures:true,  bundling:true,  uplift:31, baseRev:9800,  optRev:12838 },
  { id:3, name:"City Walking Tour AM",   occ:38, dynPrice:true,  channels:false, departures:true,  bundling:true,  uplift:12, baseRev:2100,  optRev:2352  },
  { id:4, name:"Kayak Adventure",        occ:65, dynPrice:false, channels:false, departures:false, bundling:false, uplift:0,  baseRev:3600,  optRev:3600  },
  { id:5, name:"Food & Culture Tour",    occ:84, dynPrice:true,  channels:true,  departures:false, bundling:true,  uplift:24, baseRev:5500,  optRev:6820  },
  { id:6, name:"Snorkel Day Trip",       occ:22, dynPrice:false, channels:false, departures:false, bundling:false, uplift:0,  baseRev:1800,  optRev:1800  },
];

const CAPS = {
  dynPrice:   { label:"Dynamic Pricing",    color:"#1a6b3c", bg:"#d4edda", icon:"💲" },
  channels:   { label:"Channel Control",    color:"#1a4a8a", bg:"#d0e4f8", icon:"📡" },
  departures: { label:"Departure Mgmt",     color:"#7a4000", bg:"#fde8cc", icon:"🚢" },
  bundling:   { label:"Bundling",           color:"#5a2d82", bg:"#ead5f5", icon:"📦" },
};

// ─── tiny components ────────────────────────────────────────────
const Pill = ({ on, cap }) => on ? (
  <span style={{ background: CAPS[cap].bg, color: CAPS[cap].color, padding:"2px 8px", borderRadius:12, fontSize:11, fontWeight:600, whiteSpace:"nowrap" }}>
    {CAPS[cap].icon} {CAPS[cap].label}
  </span>
) : (
  <span style={{ background:"#f0f0f0", color:"#999", padding:"2px 8px", borderRadius:12, fontSize:11, whiteSpace:"nowrap" }}>
    — {CAPS[cap].label}
  </span>
);

const FHCheckbox = ({ state }) => {
  const map = { complete:{ bg:"#e8f5e9", border:"#4caf50", tick:"#4caf50" }, defaults:{ bg:"#fff8ee", border:"#e6a817", tick:null }, incomplete:{ bg:"#fff0ee", border:"#e07060", tick:null } };
  const s = map[state];
  return (
    <div style={{ width:22, height:22, borderRadius:4, border:`2px solid ${s.border}`, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
      {s.tick && <svg width="13" height="10" viewBox="0 0 13 10"><polyline points="1,5 5,9 12,1" fill="none" stroke={s.tick} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
    </div>
  );
};

const Toggle = ({ on, onChange }) => (
  <div onClick={() => onChange && onChange(!on)} style={{ cursor:"pointer", width:40, height:22, borderRadius:11, background:on?"#2E7D32":"#ccc", position:"relative", transition:"background .2s", flexShrink:0, display:"inline-block" }}>
    <div style={{ position:"absolute", top:3, left:on?20:3, width:16, height:16, borderRadius:"50%", background:"#fff", transition:"left .2s", boxShadow:"0 1px 3px #0003" }}/>
  </div>
);

// ─── TOP NAV ────────────────────────────────────────────────────
function TopNav({ activePage, setPage }) {
  return (
    <div style={{ background:"#1557a0", display:"flex", alignItems:"center", padding:"0 16px", height:48, gap:2, flexShrink:0 }}>
      <div style={{ color:"#fff", marginRight:16, fontSize:22 }}>⚓</div>
      {["Bookings","Manifest","Reports","Items","Customers","Settings"].map(n => (
        <button key={n} onClick={() => n==="Settings" && setPage("settings")} style={{ color:"#fff", background: (n==="Settings"&&(activePage==="settings"||activePage==="revmgmt")) ? "rgba(255,255,255,0.2)" : "transparent", border:"none", padding:"0 14px", height:48, cursor:"pointer", fontSize:13, fontWeight:500, display:"flex", alignItems:"center", gap:4 }}>
          {n}{n==="Settings"&&<span style={{fontSize:12}}>⚠️</span>}
        </button>
      ))}
      <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:12, color:"#fff", fontSize:13 }}>
        <span>☁️</span><span>❓</span>
        <span style={{ background:"rgba(255,255,255,0.2)", padding:"3px 10px", borderRadius:4 }}>Shalini Sukumar Adventures</span>
        <span style={{ background:"#e55", padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:700 }}>Demo</span>
      </div>
    </div>
  );
}

// ─── SETTINGS SIDEBAR ───────────────────────────────────────────
function SettingsSidebar({ active, setActive }) {
  const sections = [
    { group:null, items:[["overview","Overview"],["users","Users & Permissions"],["bank","Bank & Payments ⚠️"],["activity","Recent Activity"]] },
    { group:"Communication", items:[["info","Info & Policies"],["canned","Canned Messages"],["headlines","Public Headlines"],["locations","Locations"]] },
    { group:"Online Booking", items:[["embeds","Book Buttons & Embeds"],["analytics","Analytics & Tracking"],["flows","Booking Flows"],["crosssell","Cross Sell Partners"],["restrictions","Booking Restrictions"]] },
    { group:"Build", items:[["ctypes","Customer Types"],["fields","Custom Fields"],["resources","Resources"],["pricesheets","Price Sheets"]] },
    { group:"Revenue", items:[["revmgmt","Revenue Management 🆕"]] },
  ];
  return (
    <div style={{ width:220, borderRight:"1px solid #e0e0e0", background:"#fff", overflowY:"auto", flexShrink:0 }}>
      <div style={{ padding:"8px" }}>
        <input placeholder="Filter list" style={{ width:"100%", padding:"6px 10px", border:"1px solid #ccc", borderRadius:4, fontSize:13, boxSizing:"border-box" }}/>
      </div>
      {sections.map(s => (
        <div key={s.group||"top"}>
          {s.group && <div style={{ padding:"10px 16px 4px", fontSize:11, color:"#888", fontWeight:700, textTransform:"uppercase", letterSpacing:.5 }}>{s.group}</div>}
          {s.items.map(([id,label]) => (
            <button key={id} onClick={() => setActive(id)} style={{ display:"block", width:"100%", textAlign:"left", padding:"8px 16px", background:active===id?"#1557a0":"transparent", color:active===id?"#fff":"#333", border:"none", cursor:"pointer", fontSize:13, fontWeight:active===id?600:400 }}>
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── COMPANY REVENUE MANAGEMENT PAGE ───────────────────────────
function CompanyRevMgmt({ setPage, setSelectedItem }) {
  const totalBase = ITEMS.reduce((s,i)=>s+i.baseRev,0);
  const totalOpt  = ITEMS.reduce((s,i)=>s+i.optRev,0);
  const upliftPct = (((totalOpt-totalBase)/totalBase)*100).toFixed(1);
  const enabledCount = ITEMS.filter(i=>i.dynPrice).length;

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"28px 32px", background:"#f9f9f9" }}>
      <h2 style={{ margin:"0 0 4px", fontSize:22, color:"#1a1a1a" }}>Revenue Management</h2>
      <p style={{ margin:"0 0 24px", color:"#666", fontSize:13 }}>FareHarbor's intelligent revenue tools — see what's active across all your items and track the impact.</p>

      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {[
          { label:"Total Revenue Uplift", value:`+${upliftPct}%`, sub:`$${(totalOpt-totalBase).toLocaleString()} additional`, color:"#1a6b3c", bg:"#e8f5e9" },
          { label:"Dynamic Pricing Active", value:`${enabledCount}/${ITEMS.length}`, sub:"items enabled", color:"#1557a0", bg:"#e3eefa" },
          { label:"Optimised Rev (MTD)", value:`$${totalOpt.toLocaleString()}`, sub:`vs $${totalBase.toLocaleString()} baseline`, color:"#7a4000", bg:"#fff3e0" },
          { label:"Active Capabilities", value:"4", sub:"across your catalogue", color:"#5a2d82", bg:"#f3e5f5" },
        ].map(k => (
          <div key={k.label} style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:8, padding:"16px 18px", borderTop:`3px solid ${k.color}` }}>
            <div style={{ fontSize:11, color:"#888", textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>{k.label}</div>
            <div style={{ fontSize:26, fontWeight:800, color:k.color }}>{k.value}</div>
            <div style={{ fontSize:12, color:"#888", marginTop:3 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Capability legend */}
      <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
        {Object.entries(CAPS).map(([k,v]) => (
          <span key={k} style={{ background:v.bg, color:v.color, padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:600 }}>{v.icon} {v.label}</span>
        ))}
      </div>

      {/* Items table */}
      <div style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:8, overflow:"hidden" }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid #eee", display:"grid", gridTemplateColumns:"1.8fr 80px 1.8fr 100px 120px 90px", gap:8, fontSize:11, color:"#888", textTransform:"uppercase", letterSpacing:.5, fontWeight:700 }}>
          <span>Item</span><span>Occupancy</span><span>Active Capabilities</span><span>Rev Uplift</span><span>Opt. Revenue</span><span></span>
        </div>
        {ITEMS.map(item => (
          <div key={item.id} style={{ padding:"14px 20px", borderBottom:"1px solid #f0f0f0", display:"grid", gridTemplateColumns:"1.8fr 80px 1.8fr 100px 120px 90px", gap:8, alignItems:"center" }}>
            <div>
              <div style={{ fontWeight:600, fontSize:13, color:"#1a1a1a" }}>{item.name}</div>
              <div style={{ fontSize:11, color:"#888", marginTop:1 }}>{item.dynPrice ? "Revenue Management On" : "Not enrolled"}</div>
            </div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color: item.occ>=80?"#1a6b3c":item.occ>=50?"#1557a0":"#b84b00" }}>{item.occ}%</div>
              <div style={{ height:4, background:"#eee", borderRadius:2, marginTop:4, width:56 }}>
                <div style={{ width:`${item.occ}%`, maxWidth:"100%", height:"100%", background:item.occ>=80?"#4caf50":item.occ>=50?"#1557a0":"#e67e22", borderRadius:2 }}/>
              </div>
            </div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
              {Object.keys(CAPS).map(c => <Pill key={c} on={item[c]} cap={c}/>)}
            </div>
            <div style={{ fontSize:14, fontWeight:700, color: item.uplift>0?"#1a6b3c":"#aaa" }}>
              {item.uplift>0 ? `+${item.uplift}%` : "—"}
            </div>
            <div style={{ fontSize:13, color:"#333", fontWeight:600 }}>${item.optRev.toLocaleString()}</div>
            <button onClick={() => { setSelectedItem(item); setPage("item"); }} style={{ background:"#1557a0", border:"none", color:"#fff", padding:"6px 12px", borderRadius:5, fontSize:12, cursor:"pointer", fontWeight:600 }}>
              Manage →
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop:20, background:"#e3eefa", border:"1px solid #b3d0f5", borderRadius:8, padding:"14px 18px", fontSize:13, color:"#1557a0" }}>
        💡 <strong>Tip:</strong> Items without Dynamic Pricing are leaving revenue on the table. Click <strong>Manage</strong> on any item to enable Revenue Management features.
      </div>
    </div>
  );
}

// ─── ITEM SIDEBAR ────────────────────────────────────────────────
function ItemSidebar({ active, setActive }) {
  return (
    <div style={{ width:220, borderRight:"1px solid #e0e0e0", background:"#fff", flexShrink:0, paddingTop:8 }}>
      <button onClick={()=>setActive("overview")} style={{ display:"block", width:"100%", textAlign:"left", padding:"6px 16px", fontSize:12, color:"#1557a0", border:"none", background:"transparent", cursor:"pointer", marginBottom:4 }}>← All items</button>
      <div style={{ padding:"8px 16px 4px", display:"flex", alignItems:"center", gap:6 }}>
        <span style={{ width:10, height:10, borderRadius:"50%", background:"#4caf50", display:"inline-block" }}/>
        <span style={{ fontWeight:700, fontSize:13 }}>Scooter Rentals</span>
      </div>
      <button onClick={()=>setActive("overview")} style={{ display:"block", width:"100%", textAlign:"left", padding:"8px 16px 8px 24px", background:active==="overview"?"#1557a0":"transparent", color:active==="overview"?"#fff":"#333", border:"none", cursor:"pointer", fontSize:13, fontWeight:active==="overview"?600:400 }}>
        ✦ Overview
      </button>
      {[["Availability"],["Calendar","Calendar"],["Options & Prices","prices"],["Resource Requirements"],["Availability Schedules"]].map(([l,id])=>(
        <button key={l} onClick={()=>id&&setActive(id)} style={{ display:"block", width:"100%", textAlign:"left", padding:"7px 16px 7px 24px", background:"transparent", color:"#555", border:"none", cursor:"pointer", fontSize:13 }}>{l}</button>
      ))}
      <div style={{ padding:"10px 16px 4px", fontSize:11, color:"#888", fontWeight:700, textTransform:"uppercase", letterSpacing:.5 }}>Booking</div>
      {["Listing","Book Buttons & Embeds"].map(l=><button key={l} style={{ display:"block", width:"100%", textAlign:"left", padding:"7px 16px 7px 24px", background:"transparent", color:"#555", border:"none", cursor:"pointer", fontSize:13 }}>{l}</button>)}
      <button style={{ display:"block", width:"100%", textAlign:"left", padding:"7px 16px 7px 24px", background:"transparent", color:"#555", border:"none", cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", gap:6 }}>Bookability <span style={{ background:"#4caf50", color:"#fff", borderRadius:4, padding:"1px 7px", fontSize:11, fontWeight:700 }}>On</span></button>
      <div style={{ padding:"10px 16px 4px", fontSize:11, color:"#888", fontWeight:700, textTransform:"uppercase", letterSpacing:.5 }}>Settings</div>
      {["Notifications","Info & Policies","Integrations"].map(l=><button key={l} style={{ display:"block", width:"100%", textAlign:"left", padding:"7px 16px 7px 24px", background:"transparent", color:"#555", border:"none", cursor:"pointer", fontSize:13 }}>{l}</button>)}
      <div style={{ padding:"10px 16px 4px", fontSize:11, color:"#1a6b3c", fontWeight:700, textTransform:"uppercase", letterSpacing:.5 }}>Revenue</div>
      <button onClick={()=>setActive("dynpricing")} style={{ display:"block", width:"100%", textAlign:"left", padding:"8px 16px 8px 24px", background:active==="dynpricing"?"#1a6b3c":"transparent", color:active==="dynpricing"?"#fff":"#1a6b3c", border:"none", cursor:"pointer", fontSize:13, fontWeight:600 }}>
        💲 Dynamic Pricing
      </button>
    </div>
  );
}

// ─── CHECKLIST ITEM ROW ──────────────────────────────────────────
function ChecklistRow({ label, sub, state, onClick, highlight }) {
  const bg = state==="complete"?"#f0fbf0": state==="defaults"?"#fffaf0":"#fff5f3";
  return (
    <div onClick={onClick} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 16px", background: highlight?"#e8f0fe":bg, borderBottom:"1px solid #eee", cursor: onClick?"pointer":"default", borderLeft: highlight?"3px solid #1557a0":"3px solid transparent" }}>
      <div>
        <div style={{ fontSize:13, fontWeight: highlight?700:500, color: highlight?"#1557a0":"#333" }}>{label}</div>
        {sub && <div style={{ fontSize:11, color:"#888", marginTop:1 }}>{sub}</div>}
      </div>
      <FHCheckbox state={state}/>
    </div>
  );
}

// ─── ITEM OVERVIEW (checklist) ────────────────────────────────────
function ItemOverview({ item, setSubPage }) {
  return (
    <div style={{ flex:1, overflowY:"auto", background:"#f5f5f5" }}>
      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,#5a3e28,#8b6347)", height:120, display:"flex", alignItems:"flex-end", justifyContent:"space-between", padding:"16px 24px" }}>
        <h1 style={{ margin:0, color:"#fff", fontSize:24, fontWeight:800 }}>Scooter Rentals</h1>
        <button style={{ background:"#fff", border:"none", padding:"7px 16px", borderRadius:6, fontSize:13, fontWeight:600, cursor:"pointer" }}>View in booking flow ↗</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20, padding:"20px 24px" }}>
        {/* Checklist */}
        <div style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:8, overflow:"hidden" }}>
          <div style={{ padding:"16px 18px", borderBottom:"1px solid #eee" }}>
            <div style={{ fontWeight:700, fontSize:15 }}>Item Setup Checklist</div>
            <div style={{ fontSize:12, color:"#666", marginTop:3 }}>Use this list to perfect your item for bookings and easily navigate to common settings.</div>
            <div style={{ display:"flex", gap:14, marginTop:10, fontSize:12 }}>
              {[["#e8f5e9","#4caf50","Complete"],["#fff8ee","#e6a817","Using defaults"],["#fff0ee","#e07060","Incomplete"]].map(([bg,c,l])=>(
                <span key={l} style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ width:12, height:12, borderRadius:2, background:bg, border:`1.5px solid ${c}`, display:"inline-block" }}/>{l}</span>
              ))}
            </div>
          </div>
          <ChecklistRow label="Set confirmation notes ›" state="complete"/>
          <ChecklistRow label="Set cancellation notes ›" sub="Using default cancellation notes" state="defaults"/>
          <ChecklistRow label="Add an item description ›" state="complete"/>
          <ChecklistRow label="Upload photos ›" state="complete"/>
          <ChecklistRow label="Add customer types ›" state="complete"/>
          <ChecklistRow label="Create availabilities ›" sub="7228 future availabilities" state="complete"/>
          <ChecklistRow label="Make bookable ›" state="complete"/>
          <ChecklistRow label="Add to booking flows ›" sub="Default Booking Flow" state="complete"/>
          <ChecklistRow label="Add to custom calendars ›" state="incomplete"/>

          {/* ── NEW: Revenue Management section ── */}
          <div style={{ padding:"12px 16px 6px", background:"#f0f7ff", borderTop:"2px solid #b3d0f5" }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#1557a0", textTransform:"uppercase", letterSpacing:.5 }}>💡 Revenue Management — New</div>
          </div>
          <ChecklistRow
            label="Enable Dynamic Pricing ›"
            sub={item?.dynPrice ? "Active — prices adjusting automatically" : "Not enabled — set up price optimisation"}
            state={item?.dynPrice ? "complete" : "incomplete"}
            onClick={() => setSubPage("dynpricing")}
            highlight
          />
          <ChecklistRow
            label="Configure Channel Control ›"
            sub={item?.channels ? "Active — OTA channels managed" : "Not configured"}
            state={item?.channels ? "complete" : "incomplete"}
            onClick={() => setSubPage("dynpricing")}
          />
          <ChecklistRow
            label="Departure Management ›"
            sub={item?.departures ? "Active — viability rules set" : "Not configured"}
            state={item?.departures ? "complete" : "incomplete"}
            onClick={() => setSubPage("dynpricing")}
          />
          <ChecklistRow
            label="Set up Bundling ›"
            sub={item?.bundling ? "1 active bundle" : "Not configured"}
            state={item?.bundling ? "complete" : "incomplete"}
            onClick={() => setSubPage("dynpricing")}
          />
        </div>

        {/* Help panel */}
        <div>
          <div style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:8, padding:"18px 20px", marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:14 }}>Get Help</div>
            {[["Tips for writing item descriptions","Increase your online bookings with engaging and informative descriptions."],
              ["Adding customer types to items","Customer types are the types of people or options that can be booked for your items."],
              ["Creating availabilities","Availabilities represent the specific dates and times that an item can be booked."],
              ["Adding an item to a custom calendar","Add your item to one or more custom calendars from the Bookings section."],
              ["See all item help pages","Read more about items in our Help Center."]
            ].map(([t,d])=>(
              <div key={t} style={{ marginBottom:12, paddingBottom:12, borderBottom:"1px solid #f0f0f0" }}>
                <div style={{ color:"#1557a0", fontSize:13, fontWeight:600, cursor:"pointer" }}>{t}</div>
                <div style={{ fontSize:12, color:"#555", marginTop:2 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"#e3eefa", border:"1px solid #b3d0f5", borderRadius:8, padding:"16px 18px", display:"flex", gap:12, alignItems:"flex-start" }}>
            <span style={{ fontSize:28 }}>❓</span>
            <div>
              <div style={{ color:"#1557a0", fontWeight:700, fontSize:14 }}>We're always here to help</div>
              <div style={{ fontSize:12, color:"#444", marginTop:3 }}>Contact FareHarbor Support for assistance with item settings.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DYNAMIC PRICING DETAIL PAGE (dark revenue dashboard) ────────
const occupancyData = [
  { day:"Mon", forecast:42, actual:38, hotel:55 },
  { day:"Tue", forecast:48, actual:45, hotel:60 },
  { day:"Wed", forecast:61, actual:58, hotel:68 },
  { day:"Thu", forecast:74, actual:70, hotel:79 },
  { day:"Fri", forecast:88, actual:85, hotel:91 },
  { day:"Sat", forecast:95, actual:93, hotel:97 },
  { day:"Sun", forecast:78, actual:76, hotel:82 },
];
const revenueData = [
  { month:"Jan", baseline:18400, optimized:22100 },
  { month:"Feb", baseline:21000, optimized:26800 },
  { month:"Mar", baseline:29500, optimized:37200 },
  { month:"Apr", baseline:34000, optimized:44600 },
  { month:"May", baseline:41000, optimized:53900 },
  { month:"Jun", baseline:52000, optimized:68400 },
];
const RMTours = [
  { id:1, name:"Scooter Rentals",      occupancy:72, basePrice:89,  dynPrice:105, status:"normal", pax:14, cap:20 },
  { id:2, name:"Sunset Harbor Cruise", occupancy:91, basePrice:89,  dynPrice:119, status:"peak",   pax:22, cap:24 },
  { id:3, name:"City Walking Tour AM", occupancy:38, basePrice:45,  dynPrice:35,  status:"soft",   pax:6,  cap:16 },
  { id:4, name:"Food & Culture Tour",  occupancy:85, basePrice:95,  dynPrice:115, status:"peak",   pax:17, cap:20 },
  { id:5, name:"Snorkel Day Trip",     occupancy:22, basePrice:110, dynPrice:88,  status:"soft",   pax:4,  cap:18 },
];
const RMChannels = [
  { name:"Direct (FareHarbor)", active:true,  demand:"High",   cos:"0%",  revenue:38200 },
  { name:"Viator",              active:true,  demand:"Medium", cos:"25%", revenue:14300 },
  { name:"GetYourGuide",        active:false, demand:"Low",    cos:"25%", revenue:0     },
  { name:"Airbnb Experiences",  active:true,  demand:"Medium", cos:"20%", revenue:8100  },
  { name:"TripAdvisor",         active:false, demand:"Low",    cos:"30%", revenue:0     },
];
const RMBundles = [
  { name:"Harbor + City Walk",  tours:["Sunset Harbor Cruise","City Walking Tour AM"], uplift:"+$28 AOV", bookings:14, status:"Active"    },
  { name:"Kayak + Snorkel",     tours:["Kayak Adventure","Snorkel Day Trip"],          uplift:"+$42 AOV", bookings:7,  status:"Active"    },
  { name:"Food + Culture Combo",tours:["Food & Culture Tour","City Walking Tour AM"],  uplift:"+$35 AOV", bookings:0,  status:"Suggested" },
];
const stC = { peak:"#00c9a7", soft:"#f5a623", normal:"#4a9eff" };
const stB = { peak:"#00c9a71a", soft:"#f5a6231a", normal:"#4a9eff1a" };
function RMBadge({ status }) {
  return <span style={{ background:stB[status], color:stC[status], padding:"2px 10px", borderRadius:20, fontSize:11, fontWeight:700, textTransform:"capitalize" }}>{status==="peak"?"🔥 Peak":status==="soft"?"⚠️ Soft":"✓ Normal"}</span>;
}
function DarkToggle({ on, onChange }) {
  return <div onClick={()=>onChange&&onChange(!on)} style={{ cursor:"pointer", width:44, height:24, borderRadius:12, background:on?"#00c9a7":"#3a4556", position:"relative", transition:"background .2s", flexShrink:0 }}><div style={{ position:"absolute", top:3, left:on?22:3, width:18, height:18, borderRadius:"50%", background:"#fff", transition:"left .2s" }}/></div>;
}

function DynPricingPage({ item, onBack }) {
  const [tab, setTab]           = useState("Overview");
  const [chState, setChState]   = useState(RMChannels.map(c=>c.active));
  const [prices, setPrices]     = useState(RMTours.map(t=>({ dyn:t.dynPrice, auto:true })));
  const [ppcState, setPpcState] = useState(RMTours.map(()=>true));
  const NAV2 = ["Overview","Demand Forecast","Price Optimization","Channel Control","Departures","Bundling"];

  const kpis = [
    { label:"Revenue Uplift",    value:"+22.4%",  sub:"vs. baseline",      color:"#00c9a7" },
    { label:"Avg Occupancy",     value:"68%",     sub:"+9pts this week",   color:"#4a9eff" },
    { label:"Active Rules",      value:"12",      sub:"across 5 tours",    color:"#f5a623" },
    { label:"Forecasted Rev.",   value:"$68,400", sub:"this month",        color:"#00c9a7" },
  ];

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", background:"#0f1923", color:"#e8edf5", fontFamily:"'Inter',-apple-system,sans-serif" }}>
      {/* Back bar — sits atop the dark panel, styled to blend */}
      <div style={{ background:"#131f2e", borderBottom:"1px solid #1e2d40", padding:"10px 20px", display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
        <button onClick={onBack} style={{ background:"transparent", border:"1px solid #2a3d52", color:"#8899aa", padding:"5px 12px", borderRadius:6, fontSize:12, cursor:"pointer" }}>← Back to Overview</button>
        <span style={{ color:"#8899aa", fontSize:13 }}>Scooter Rentals</span>
        <span style={{ color:"#3a4556" }}>›</span>
        <span style={{ color:"#4a9eff", fontSize:13, fontWeight:600 }}>💲 Revenue Management</span>
      </div>

      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        {/* Dark sidebar */}
        <div style={{ width:200, background:"#131f2e", borderRight:"1px solid #1e2d40", display:"flex", flexDirection:"column", flexShrink:0 }}>
          <div style={{ padding:"16px 16px 12px", borderBottom:"1px solid #1e2d40" }}>
            <div style={{ fontSize:10, fontWeight:700, color:"#4a9eff", letterSpacing:2, textTransform:"uppercase", marginBottom:3 }}>FareHarbor</div>
            <div style={{ fontSize:13, fontWeight:700, color:"#fff" }}>Revenue Manager</div>
          </div>
          <nav style={{ padding:"8px 0", flex:1 }}>
            {NAV2.map(n=>(
              <button key={n} onClick={()=>setTab(n)} style={{ display:"block", width:"100%", textAlign:"left", padding:"9px 16px", background:tab===n?"#1e3a5f":"transparent", color:tab===n?"#4a9eff":"#8899aa", border:"none", cursor:"pointer", fontSize:12, fontWeight:tab===n?700:400, borderLeft:tab===n?"3px solid #4a9eff":"3px solid transparent" }}>
                {n==="Overview"&&"📊 "}{n==="Demand Forecast"&&"🔮 "}{n==="Price Optimization"&&"💲 "}{n==="Channel Control"&&"📡 "}{n==="Departures"&&"🚢 "}{n==="Bundling"&&"📦 "}{n}
              </button>
            ))}
          </nav>
          <div style={{ padding:"12px 16px", borderTop:"1px solid #1e2d40", fontSize:10, color:"#556677" }}>
            <div style={{ marginBottom:3 }}>📍 Scooter Rentals</div>
            <div>Synced 2 min ago</div>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex:1, overflowY:"auto", padding:"22px 26px" }}>
          {/* Header */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
            <div>
              <h2 style={{ margin:0, fontSize:18, fontWeight:800, color:"#fff" }}>{tab}</h2>
              <div style={{ color:"#6a7f96", fontSize:12, marginTop:2 }}>
                {tab==="Overview"&&"Intelligent revenue optimisation for this item"}
                {tab==="Demand Forecast"&&"ML-powered predictions using FareHarbor + Booking.com signals"}
                {tab==="Price Optimization"&&"Dynamic pricing rules with floor/ceiling protection"}
                {tab==="Channel Control"&&"Availability & paid marketing automation by channel"}
                {tab==="Departures"&&"Viability analysis and consolidation recommendations"}
                {tab==="Bundling"&&"AI-suggested bundles to increase average order value"}
              </div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <select style={{ background:"#1a2b3c", border:"1px solid #2a3d52", color:"#c8d6e5", padding:"6px 10px", borderRadius:6, fontSize:12 }}>
                <option>Next 7 days</option><option>Next 30 days</option><option>This Season</option>
              </select>
              <button style={{ background:"#4a9eff", border:"none", color:"#fff", padding:"6px 14px", borderRadius:6, fontWeight:700, fontSize:12, cursor:"pointer" }}>+ New Rule</button>
            </div>
          </div>

          {/* ── OVERVIEW ── */}
          {tab==="Overview" && (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
                {kpis.map(k=>(
                  <div key={k.label} style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"16px 18px" }}>
                    <div style={{ fontSize:10, color:"#6a7f96", marginBottom:6, textTransform:"uppercase", letterSpacing:1 }}>{k.label}</div>
                    <div style={{ fontSize:24, fontWeight:800, color:k.color }}>{k.value}</div>
                    <div style={{ fontSize:11, color:"#4a9eff", marginTop:3 }}>{k.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:16, marginBottom:20 }}>
                <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"18px 20px" }}>
                  <div style={{ fontWeight:700, fontSize:13, marginBottom:12 }}>Revenue: Baseline vs. Optimised</div>
                  <div style={{ display:"flex", gap:8 }}>
                    {revenueData.map((d,i)=>(
                      <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                        <div style={{ width:"100%", height:100, display:"flex", alignItems:"flex-end", gap:2 }}>
                          <div style={{ flex:1, background:"#4a9eff44", borderRadius:"3px 3px 0 0", height:`${(d.baseline/68400)*100}%` }}/>
                          <div style={{ flex:1, background:"#00c9a7", borderRadius:"3px 3px 0 0", height:`${(d.optimized/68400)*100}%` }}/>
                        </div>
                        <div style={{ fontSize:10, color:"#6a7f96" }}>{d.month}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"flex", gap:16, marginTop:8, fontSize:11, color:"#8899aa" }}>
                    <span><span style={{ display:"inline-block", width:10, height:10, background:"#4a9eff44", borderRadius:2, marginRight:4 }}/>Baseline</span>
                    <span><span style={{ display:"inline-block", width:10, height:10, background:"#00c9a7", borderRadius:2, marginRight:4 }}/>Optimised</span>
                  </div>
                </div>
                <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"18px 20px" }}>
                  <div style={{ fontWeight:700, fontSize:13, marginBottom:12 }}>Tour Status</div>
                  {RMTours.map(t=>(
                    <div key={t.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                      <div style={{ fontSize:12, color:"#c8d6e5", flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", marginRight:8 }}>{t.name}</div>
                      <div style={{ width:60, height:5, background:"#1e2d40", borderRadius:3, margin:"0 8px", overflow:"hidden", flexShrink:0 }}>
                        <div style={{ width:`${t.occupancy}%`, height:"100%", background:t.occupancy>=80?"#00c9a7":t.occupancy>=50?"#4a9eff":"#f5a623", borderRadius:3 }}/>
                      </div>
                      <RMBadge status={t.status}/>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"16px 20px" }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:10 }}>🤖 AI Recommendations</div>
                {[
                  { icon:"💲", msg:"Sunset Harbor Cruise is 92% booked — raise price to $119 (+$30)", tag:"Pricing", color:"#00c9a7" },
                  { icon:"📡", msg:"Snorkel Day Trip has low demand — increase Viator PPC budget by 40%", tag:"Marketing", color:"#4a9eff" },
                  { icon:"📦", msg:"Bundle Kayak Adventure + Snorkel Day Trip to shift demand", tag:"Bundle", color:"#f5a623" },
                  { icon:"🚢", msg:"City Walking Tour AM (Tue) — 6/16 booked. Consider consolidating with PM", tag:"Operations", color:"#e855c8" },
                ].map((r,i)=>(
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:i<3?"1px solid #1e2d40":"none" }}>
                    <span style={{ fontSize:18 }}>{r.icon}</span>
                    <div style={{ flex:1, fontSize:12, color:"#c8d6e5" }}>{r.msg}</div>
                    <span style={{ background:r.color+"22", color:r.color, padding:"2px 8px", borderRadius:20, fontSize:10, fontWeight:700 }}>{r.tag}</span>
                    <button style={{ background:"#1e3a5f", border:"1px solid #2a5080", color:"#4a9eff", padding:"4px 12px", borderRadius:5, fontSize:11, cursor:"pointer", fontWeight:600 }}>Apply</button>
                    <button style={{ background:"transparent", border:"none", color:"#6a7f96", fontSize:11, cursor:"pointer" }}>Dismiss</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── DEMAND FORECAST ── */}
          {tab==="Demand Forecast" && (
            <>
              <div style={{ background:"#0d2a1f", border:"1px solid #00c9a733", borderRadius:10, padding:"12px 16px", marginBottom:20, display:"flex", gap:10, alignItems:"center" }}>
                <span style={{ fontSize:18 }}>🔮</span>
                <div style={{ fontSize:12, color:"#00c9a7" }}>ML model active — integrating FareHarbor booking history + <strong>Booking.com hotel occupancy signals</strong>. Hotel data provides 14–21 day early demand visibility.</div>
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"18px 20px", marginBottom:16 }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:16 }}>7-Day Occupancy Forecast vs. Hotel Signal</div>
                <div style={{ display:"flex", gap:6, alignItems:"flex-end", height:160 }}>
                  {occupancyData.map((d,i)=>(
                    <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                      <div style={{ fontSize:10, color:"#00c9a7", fontWeight:700 }}>{d.hotel}%</div>
                      <div style={{ width:"100%", position:"relative", height:120, display:"flex", alignItems:"flex-end", gap:2 }}>
                        <div style={{ flex:1, background:"#f5a62355", borderRadius:"3px 3px 0 0", height:`${d.hotel/100*120}px`, border:"1px dashed #f5a623" }}/>
                        <div style={{ flex:1, background:"#4a9eff", borderRadius:"3px 3px 0 0", height:`${d.forecast/100*120}px` }}/>
                        <div style={{ flex:1, background:"#00c9a7", borderRadius:"3px 3px 0 0", height:`${d.actual/100*120}px` }}/>
                      </div>
                      <div style={{ fontSize:10, color:"#6a7f96" }}>{d.day}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display:"flex", gap:16, marginTop:10, fontSize:11, color:"#8899aa" }}>
                  <span><span style={{ display:"inline-block", width:10, height:10, background:"#f5a62355", border:"1px dashed #f5a623", borderRadius:2, marginRight:4 }}/>Hotel Demand</span>
                  <span><span style={{ display:"inline-block", width:10, height:10, background:"#4a9eff", borderRadius:2, marginRight:4 }}/>Tour Forecast</span>
                  <span><span style={{ display:"inline-block", width:10, height:10, background:"#00c9a7", borderRadius:2, marginRight:4 }}/>Actual Bookings</span>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
                {[{ label:"Forecast Accuracy", value:"91.2%", icon:"🎯", color:"#00c9a7", sub:"Last 30 days" },
                  { label:"Peak Days Detected", value:"Fri–Sat", icon:"📈", color:"#4a9eff", sub:"This week" },
                  { label:"Hotel Lead Advantage", value:"+17 days", icon:"⏱️", color:"#f5a623", sub:"Ahead of tour signal" }
                ].map(k=>(
                  <div key={k.label} style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"18px 20px", textAlign:"center" }}>
                    <div style={{ fontSize:24, marginBottom:6 }}>{k.icon}</div>
                    <div style={{ fontSize:22, fontWeight:800, color:k.color }}>{k.value}</div>
                    <div style={{ fontSize:12, color:"#c8d6e5", marginTop:4 }}>{k.label}</div>
                    <div style={{ fontSize:11, color:"#6a7f96", marginTop:2 }}>{k.sub}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── PRICE OPTIMIZATION ── */}
          {tab==="Price Optimization" && (
            <>
              <div style={{ background:"#1a1a2e", border:"1px solid #2a2a4a", borderRadius:10, padding:"12px 16px", marginBottom:20, fontSize:12, color:"#aab0cc" }}>
                💡 Prices managed via a <strong>parent rate</strong> with child sheets derived by % rules. Floor & ceiling thresholds prevent unsafe changes. Rounding ensures clean pricing (e.g. $105 not $103.75).
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, overflow:"hidden", marginBottom:16 }}>
                <div style={{ padding:"14px 18px", borderBottom:"1px solid #1e2d40", display:"grid", gridTemplateColumns:"2fr 80px 90px 100px 100px 80px 70px", gap:8, fontSize:10, color:"#6a7f96", textTransform:"uppercase", letterSpacing:1 }}>
                  <span>Tour</span><span>Occupancy</span><span>Base</span><span>Dynamic</span><span>Status</span><span>Auto</span><span>Action</span>
                </div>
                {RMTours.map((t,i)=>(
                  <div key={t.id} style={{ padding:"13px 18px", borderBottom:"1px solid #1e2d401a", display:"grid", gridTemplateColumns:"2fr 80px 90px 100px 100px 80px 70px", gap:8, alignItems:"center" }}>
                    <span style={{ fontSize:12, fontWeight:600, color:"#e8edf5" }}>{t.name}</span>
                    <div>
                      <div style={{ fontSize:12, color:t.occupancy>=80?"#00c9a7":t.occupancy>=50?"#4a9eff":"#f5a623", fontWeight:700 }}>{t.occupancy}%</div>
                      <div style={{ height:3, background:"#1e2d40", borderRadius:2, marginTop:3, width:50 }}><div style={{ width:`${t.occupancy}%`, maxWidth:"100%", height:"100%", background:t.occupancy>=80?"#00c9a7":t.occupancy>=50?"#4a9eff":"#f5a623", borderRadius:2 }}/></div>
                    </div>
                    <span style={{ fontSize:12, color:"#8899aa" }}>${t.basePrice}</span>
                    <span style={{ fontSize:13, fontWeight:700, color:prices[i].dyn>t.basePrice?"#00c9a7":prices[i].dyn<t.basePrice?"#f5a623":"#c8d6e5" }}>${prices[i].dyn} {prices[i].dyn>t.basePrice?"↑":prices[i].dyn<t.basePrice?"↓":""}</span>
                    <RMBadge status={t.status}/>
                    <DarkToggle on={prices[i].auto} onChange={v=>setPrices(s=>s.map((x,j)=>j===i?{...x,auto:v}:x))}/>
                    <button style={{ background:"#1e3a5f", border:"1px solid #2a5080", color:"#4a9eff", padding:"4px 10px", borderRadius:5, fontSize:10, cursor:"pointer", fontWeight:600 }}>Edit</button>
                  </div>
                ))}
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"16px 18px" }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:10 }}>Global Price Rules</div>
                {[
                  { label:"Price Floor (min)", value:"−30%", color:"#f5a623" },
                  { label:"Price Ceiling (max)", value:"+50%", color:"#00c9a7" },
                  { label:"Rounding Rule", value:"Nearest $5", color:"#4a9eff" },
                  { label:"Trigger: High Demand (>80%)", value:"+25%", color:"#00c9a7" },
                  { label:"Trigger: Soft Demand (<40%)", value:"−20%", color:"#f5a623" },
                ].map(r=>(
                  <div key={r.label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #1e2d4066" }}>
                    <span style={{ fontSize:12, color:"#8899aa" }}>{r.label}</span>
                    <span style={{ fontSize:12, fontWeight:700, color:r.color }}>{r.value}</span>
                  </div>
                ))}
                <button style={{ marginTop:12, fontSize:12, color:"#4a9eff", background:"transparent", border:"1px dashed #2a5080", padding:"6px 14px", borderRadius:5, cursor:"pointer" }}>+ Add Rule</button>
              </div>
            </>
          )}

          {/* ── CHANNEL CONTROL ── */}
          {tab==="Channel Control" && (
            <>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, overflow:"hidden", marginBottom:16 }}>
                <div style={{ padding:"14px 18px 10px", borderBottom:"1px solid #1e2d40" }}>
                  <div style={{ fontWeight:700, fontSize:13 }}>Channel Availability</div>
                  <div style={{ fontSize:11, color:"#6a7f96", marginTop:2 }}>Open or close distribution channels based on demand and cost of sale</div>
                </div>
                {RMChannels.map((c,i)=>(
                  <div key={c.name} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 60px 80px", gap:12, padding:"13px 18px", borderBottom:"1px solid #1e2d4066", alignItems:"center" }}>
                    <div>
                      <div style={{ fontWeight:600, fontSize:12, color:"#e8edf5" }}>{c.name}</div>
                      <div style={{ fontSize:10, color:"#6a7f96", marginTop:1 }}>CoS: {c.cos}</div>
                    </div>
                    <span style={{ fontSize:11, color:c.demand==="High"?"#00c9a7":c.demand==="Medium"?"#4a9eff":"#f5a623", fontWeight:700 }}>{c.demand}</span>
                    <span style={{ fontSize:12, color:chState[i]?"#00c9a7":"#8899aa", fontWeight:700 }}>${chState[i]?c.revenue.toLocaleString():"0"}</span>
                    <DarkToggle on={chState[i]} onChange={v=>setChState(s=>s.map((x,j)=>j===i?v:x))}/>
                    <span style={{ fontSize:11, color:chState[i]?"#00c9a7":"#f5a623", fontWeight:700 }}>{chState[i]?"✓ Open":"✗ Closed"}</span>
                  </div>
                ))}
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"16px 18px" }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:4 }}>Paid Marketing (PPC) — Auto-bidding</div>
                <div style={{ fontSize:11, color:"#6a7f96", marginBottom:14 }}>Increase spend for soft tours, reduce for organic sell-outs</div>
                {RMTours.map((t,i)=>(
                  <div key={t.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #1e2d4066" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:600, color:"#c8d6e5" }}>{t.name}</div>
                      <div style={{ fontSize:10, color:"#6a7f96" }}>Occupancy: {t.occupancy}%</div>
                    </div>
                    <div style={{ fontSize:12, color:t.occupancy<50?"#00c9a7":t.occupancy>80?"#f5a623":"#8899aa", fontWeight:700, marginRight:16 }}>
                      {t.occupancy<50?"📈 Boost":t.occupancy>80?"📉 Reduce":"→ Hold"}
                    </div>
                    <DarkToggle on={ppcState[i]} onChange={v=>setPpcState(s=>s.map((x,j)=>j===i?v:x))}/>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── DEPARTURES ── */}
          {tab==="Departures" && (
            <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, overflow:"hidden" }}>
              <div style={{ padding:"14px 18px", borderBottom:"1px solid #1e2d40" }}>
                <div style={{ fontWeight:700, fontSize:13 }}>Departure Viability Analysis</div>
                <div style={{ fontSize:11, color:"#6a7f96", marginTop:2 }}>Forecast-based assessment of whether departures will cover fixed costs</div>
              </div>
              {[
                { tour:"Sunset Harbor Cruise", date:"Fri Apr 4", pax:22, cap:24, revenue:2618, fixedCost:800, action:"✅ Run — High confidence", color:"#00c9a7", bg:"#00c9a71a" },
                { tour:"City Walking Tour AM",  date:"Tue Apr 1", pax:6,  cap:16, revenue:210,  fixedCost:320, action:"⚠️ Consolidate with PM",   color:"#f5a623", bg:"#f5a6231a" },
                { tour:"Kayak Adventure",       date:"Sat Apr 5", pax:8,  cap:12, revenue:600,  fixedCost:400, action:"✅ Run — Profitable",       color:"#00c9a7", bg:"#00c9a71a" },
                { tour:"Snorkel Day Trip",       date:"Wed Apr 2", pax:4,  cap:18, revenue:352,  fixedCost:750, action:"🔴 Cancel — Below cost",    color:"#e84855", bg:"#e848551a" },
              ].map((d,i)=>(
                <div key={i} style={{ padding:"16px 18px", borderBottom:"1px solid #1e2d4066" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:12, color:"#e8edf5" }}>{d.tour}</div>
                      <div style={{ fontSize:11, color:"#6a7f96", marginTop:2 }}>{d.date} · {d.pax}/{d.cap} booked · Rev: ${d.revenue} · Fixed: ${d.fixedCost}</div>
                    </div>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <span style={{ background:d.bg, color:d.color, padding:"4px 12px", borderRadius:20, fontSize:11, fontWeight:700 }}>{d.action}</span>
                      <button style={{ background:"#1e3a5f", border:"1px solid #2a5080", color:"#4a9eff", padding:"4px 12px", borderRadius:5, fontSize:11, cursor:"pointer" }}>Act</button>
                    </div>
                  </div>
                  <div style={{ marginTop:10, height:5, background:"#1e2d40", borderRadius:3 }}>
                    <div style={{ width:`${(d.pax/d.cap)*100}%`, height:"100%", background:d.color, borderRadius:3 }}/>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── BUNDLING ── */}
          {tab==="Bundling" && (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:20 }}>
                {RMBundles.map((b,i)=>(
                  <div key={i} style={{ background:"#131f2e", border:`1px solid ${b.status==="Suggested"?"#f5a62366":"#1e2d40"}`, borderRadius:10, padding:"18px 20px" }}>
                    {b.status==="Suggested"
                      ? <div style={{ background:"#f5a6231a", color:"#f5a623", padding:"2px 8px", borderRadius:20, fontSize:10, fontWeight:700, display:"inline-block", marginBottom:10 }}>🤖 AI Suggested</div>
                      : <div style={{ background:"#00c9a71a", color:"#00c9a7", padding:"2px 8px", borderRadius:20, fontSize:10, fontWeight:700, display:"inline-block", marginBottom:10 }}>✓ Active</div>
                    }
                    <div style={{ fontWeight:800, fontSize:13, color:"#fff", marginBottom:6 }}>📦 {b.name}</div>
                    {b.tours.map(t=><div key={t} style={{ fontSize:11, color:"#8899aa", marginBottom:2 }}>• {t}</div>)}
                    <div style={{ marginTop:12, paddingTop:10, borderTop:"1px solid #1e2d40", display:"flex", justifyContent:"space-between" }}>
                      <div><div style={{ fontSize:10, color:"#6a7f96" }}>AOV Uplift</div><div style={{ fontSize:15, fontWeight:800, color:"#00c9a7" }}>{b.uplift}</div></div>
                      <div><div style={{ fontSize:10, color:"#6a7f96" }}>Bookings</div><div style={{ fontSize:15, fontWeight:800, color:"#4a9eff" }}>{b.bookings}</div></div>
                    </div>
                    <button style={{ marginTop:10, width:"100%", padding:"8px", background:b.status==="Suggested"?"#f5a62322":"#1e3a5f", border:`1px solid ${b.status==="Suggested"?"#f5a62366":"#2a5080"}`, color:b.status==="Suggested"?"#f5a623":"#4a9eff", borderRadius:6, fontSize:12, fontWeight:700, cursor:"pointer" }}>
                      {b.status==="Suggested"?"Activate Bundle":"Edit Bundle"}
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ background:"#131f2e", border:"1px solid #1e2d40", borderRadius:10, padding:"16px 18px" }}>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:12 }}>Bundle Performance</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                  {[{ label:"Avg AOV increase", value:"+$35", color:"#00c9a7" },{ label:"Slow products moved", value:"3 tours", color:"#4a9eff" },{ label:"Bundle conversion", value:"18.4%", color:"#f5a623" }].map(k=>(
                    <div key={k.label} style={{ background:"#0f1923", borderRadius:8, padding:"14px 16px", textAlign:"center" }}>
                      <div style={{ fontSize:20, fontWeight:800, color:k.color }}>{k.value}</div>
                      <div style={{ fontSize:11, color:"#6a7f96", marginTop:3 }}>{k.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ───────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]           = useState("settings");      // settings | item
  const [settingsTab, setSettingsTab] = useState("revmgmt");
  const [itemSubPage, setItemSubPage] = useState("overview");  // overview | dynpricing
  const [selectedItem, setSelectedItem] = useState(ITEMS[0]);

  const goToItem = (item) => { setSelectedItem(item); setPage("item"); setItemSubPage("overview"); };

  return (
    <div style={{ fontFamily:"'Inter',-apple-system,sans-serif", height:"100vh", display:"flex", flexDirection:"column", overflow:"hidden", fontSize:14 }}>
      <TopNav activePage={page} setPage={p => { setPage(p); if(p==="settings") setSettingsTab("revmgmt"); }}/>
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        {page==="settings" && (
          <>
            <SettingsSidebar active={settingsTab} setActive={id => { setSettingsTab(id); if(id==="revmgmt") setPage("settings"); }}/>
            {settingsTab==="revmgmt"
              ? <CompanyRevMgmt setPage={goToItem} setSelectedItem={setSelectedItem}/>
              : (
                <div style={{ flex:1, padding:"32px", background:"#f9f9f9" }}>
                  <h2 style={{ color:"#1a1a1a" }}>Shalini Sukumar Adventures</h2>
                  <p style={{ color:"#666" }}>Select <strong>Revenue Management</strong> from the sidebar to see the new revenue portal.</p>
                </div>
              )
            }
          </>
        )}
        {page==="item" && (
          <>
            <ItemSidebar active={itemSubPage} setActive={id => setItemSubPage(id)}/>
            {itemSubPage==="overview"
              ? <ItemOverview item={selectedItem} setSubPage={setItemSubPage}/>
              : <DynPricingPage item={selectedItem} onBack={() => setItemSubPage("overview")}/>
            }
          </>
        )}
      </div>
    </div>
  );
}