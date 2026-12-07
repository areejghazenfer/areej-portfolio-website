import { useState, useEffect, useRef, Fragment } from 'react';
import { Phone, MapPin, FileText, Layers, List, Package, Camera } from 'lucide-react';

interface Answers {
  firstName: string; lastName: string;
  email: string; phone: string;
  address: string;
  scope: 'one' | 'multiple' | '';
  room: string;
  rooms: string[];
  changeType: string; budget: string;
  timeline: string;
  howHeard: string; howHeardOther: string;
  notes: string;
}

type ScreenId = 's1'|'s2'|'s3'|'s4'|'s5a'|'s5b'|'s6'|'s7a'|'s7b'|'s8'|'s9'|'s10'|'confirm';



const PROCESS_STEPS = [
  { Icon: Phone,    label: 'Intro call',    meta: '20 min · free', items: ["We talk about your room, goals, and budget", "See if we're a fit"] },
  { Icon: MapPin,   label: 'Consultation',  meta: '1 hour',        items: ['Site visit, measurements, and photos', 'Walk through how you use the space and identify where design can help'] },
  { Icon: FileText, label: 'Agreement',     meta: null,            items: ['You receive a proposal and sign the design agreement', '50% of the design fee is due to begin'] },
  { Icon: Layers,   label: 'Design',        meta: null,            items: ['Layout options', 'Design concept and mood board', 'See your room in renders before you buy anything', 'You review and approve before anything is ordered'] },
  { Icon: List,     label: 'Shopping list', meta: null,            items: ['A complete list of every item, with size, finish, quantity, and where to buy it'] },
  { Icon: Package,  label: 'Ordering',      meta: null,            items: ['I place every order and track it until delivery', 'You get my full trade discount, typically 10–20% off retail'] },
  { Icon: Camera,   label: 'Styling',       meta: null,            items: ['I style the room and photograph the finished space', 'Any piece you love is available to purchase'] },
];

const BLANK: Answers = {firstName:'',lastName:'',email:'',phone:'',address:'',scope:'',room:'',rooms:[],changeType:'',budget:'',timeline:'',howHeard:'',howHeardOther:'',notes:''};

// ── Fit scoring ───────────────────────────────────────────────────────────
function calcFit(a: Answers): string {
  const { scope, changeType, budget, rooms, timeline } = a;
  const isRefresh   = changeType === 'Refresh';
  const isExploring = timeline === "I'm just exploring for now";
  let bpr = Infinity;
  if (scope === 'one') {
    const map: Record<string,number> = {'Under $15,000':7500,'$15,000 to $30,000':22500,'$30,000 to $60,000':45000,'$60,000 to $100,000':80000,'$100,000 or more':150000};
    bpr = map[budget] ?? 0;
  } else {
    const map: Record<string,number> = {'Under $30,000':15000,'$30,000 to $75,000':52500,'$75,000 to $150,000':112500,'$150,000 to $300,000':225000,'$300,000 or more':400000};
    const total = map[budget] ?? 0;
    const count = rooms.filter(r => r !== 'Whole home').length || rooms.length || 1;
    bpr = total / count;
  }
  if (isRefresh || isExploring || bpr < 15000) return 'Not a fit yet';
  const isDeep   = ['Full redesign','New furniture'].includes(changeType);
  const highBudget = bpr >= 30000;
  const urgent   = ["I'm ready to start now","In the next 1 to 3 months"].includes(timeline);
  if (isDeep && highBudget && urgent) return 'Strong fit';
  return 'Possible fit';
}

const WEB3FORMS_KEY = "b80e6d59-2eb1-486f-a428-684ac0f37edb";

export default function BookingForm() {
  const [screen, setScreen] = useState<ScreenId>('s1');
  const [logStep, setLogStep] = useState(1);
  const [hist, setHist] = useState<Array<{screen:ScreenId;step:number}>>([]);
  const [A, setA] = useState<Answers>({...BLANK});
  const [animKey, setAnimKey] = useState(0);
  const [errs, setErrs] = useState<Record<string,string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle'|'sending'|'error'>('idle');
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [pinnedStep, setPinnedStep] = useState<number | null>(null);
  const roomInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { document.title = 'Book Your Intro Call — Sillage Interiors'; return () => { document.title = 'Areej Ghazenfer — Portfolio'; }; }, []);

  function goTo(s: ScreenId, step: number) {
    setHist(h => [...h, {screen, step: logStep}]);
    setScreen(s); setLogStep(step); setAnimKey(k => k+1);
    window.scrollTo(0,0);
  }
  function goBack() {
    setHist(h => {
      if (!h.length) return h;
      const prev = h[h.length-1];
      setScreen(prev.screen); setLogStep(prev.step); setAnimKey(k => k+1);
      window.scrollTo(0,0);
      return h.slice(0,-1);
    });
  }
  function setErr(key: string, msg: string) { setErrs(e => ({...e,[key]:msg})); }
  function clearErr(key: string) { setErrs(e => {const n={...e};delete n[key];return n;}); }

  // ── Step 1 ────────────────────────────────────────────────────────────────
  function go1() {
    let v = true;
    if (!A.firstName.trim()) { setErr('fn','Please enter your first name.'); v=false; } else clearErr('fn');
    if (!A.lastName.trim())  { setErr('ln','Please enter your last name.'); v=false; }  else clearErr('ln');
    if (v) goTo('s2',2);
  }

  // ── Step 2 ────────────────────────────────────────────────────────────────
  function go2() {
    let v = true;
    if (!A.email.trim() || !A.email.includes('@')) { setErr('em','Please enter a valid email address.'); v=false; } else clearErr('em');
    if (!A.phone.trim() || A.phone.replace(/\D/g,'').length < 7) { setErr('ph','Please enter a valid phone number.'); v=false; } else clearErr('ph');
    if (v) goTo('s3',3);
  }

  // ── Step 3 ────────────────────────────────────────────────────────────────
  function go3() {
    if (!A.address.trim()) { setErr('addr','Please enter your address.'); return; }
    clearErr('addr');
    goTo('s4',4);
  }

  // ── Scope ─────────────────────────────────────────────────────────────────
  function pickScope(val: 'one'|'multiple') {
    setA(a => ({...a, scope:val}));
    setTimeout(()=>goTo(val==='one'?'s5a':'s5b',5),200);
  }

  // ── Room (single) ─────────────────────────────────────────────────────────
  function go5a() {
    if (!A.room.trim()) return;
    goTo('s6',6);
  }

  // ── Rooms (multi) ─────────────────────────────────────────────────────────
  function go5b() {
    if (!A.rooms[0]?.trim()) return;
    goTo('s6',6);
  }

  // ── Change type ───────────────────────────────────────────────────────────
  function pickChange(val: string) {
    setA(a => ({...a, changeType:val}));
    setTimeout(()=>goTo(A.scope==='one'?'s7a':'s7b',7),220);
  }

  // ── Budget ────────────────────────────────────────────────────────────────
  function pickBudget(val: string) {
    setA(a => ({...a, budget:val}));
    setTimeout(()=>goTo('s8',8),220);
  }

  // ── Timeline ──────────────────────────────────────────────────────────────
  function pickTimeline(val: string) {
    setA(a => ({...a, timeline:val}));
    setTimeout(()=>goTo('s9',9),220);
  }

  // ── How heard ─────────────────────────────────────────────────────────────
  function pickHeard(val: string) {
    setA(a => ({...a, howHeard:val}));
    if (val !== 'Other') setTimeout(()=>goTo('s10',10),220);
  }

  // ── Submit ────────────────────────────────────────────────────────────────
  async function submitForm() {
    if (submitStatus === 'sending') return;
    setSubmitStatus('sending');

    const fit = calcFit(A);
    const roomDisplay = A.scope === 'one' ? A.room : A.rooms.join(', ');
    const heardDisplay = A.howHeard === 'Other' ? `Other: ${A.howHeardOther}` : A.howHeard;

    const data = new FormData();
    data.append('access_key', WEB3FORMS_KEY);
    data.append('subject', `[${fit}] ${A.firstName} ${A.lastName} — Sillage Interiors Inquiry`);
    data.append('from_name', 'Sillage Interiors Booking Form');
    data.append('name', `${A.firstName} ${A.lastName}`);
    data.append('email', A.email);
    data.append('phone', A.phone);
    data.append('address', A.address);
    data.append('fit', fit);
    data.append('project_scope', A.scope === 'one' ? 'One room' : 'Multiple rooms');
    data.append('room', roomDisplay);
    data.append('change_type', A.changeType);
    data.append('budget', A.budget);
    data.append('timeline', A.timeline);
    data.append('how_heard', heardDisplay);
    data.append('notes', A.notes || '(none)');

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        setSubmitStatus('idle');
        goTo('confirm', 10);
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  }

  const progress = screen === 'confirm' ? 100 : (logStep / 10) * 100;

  // ── Shared style helpers ──────────────────────────────────────────────────
  const S = {
    wrap: 'min-h-screen bg-background pt-24 pb-16',
    inner: 'max-w-xl mx-auto px-6',
    qHead: 'font-display text-3xl md:text-4xl font-light leading-tight mb-2',
    qHint: 'text-[13px] text-muted-foreground leading-relaxed mb-6',
    label: 'block text-[11px] tracking-[.1em] uppercase text-muted-foreground mb-2',
    input: 'w-full bg-transparent border-0 border-b border-border pb-2.5 pt-2.5 font-light text-base text-foreground outline-none focus:border-primary transition-colors placeholder:text-border',
    err: 'text-xs text-orange-700 mt-1.5',
    card: (sel: boolean) => `flex flex-col gap-1 px-5 py-4 border cursor-pointer transition-all select-none active:scale-[.99] ${sel ? 'border-primary/70 bg-card' : 'border-border hover:border-muted-foreground hover:bg-card/60'}`,
    cardLabel: 'text-[15px] font-normal',
    cardDesc: 'text-[13px] font-light text-muted-foreground leading-relaxed',
    nav: 'flex items-center gap-5 mt-auto pt-10',
    btnNext: (dis: boolean) => `px-8 py-4 bg-foreground text-background text-[11px] tracking-[.13em] uppercase font-normal border-none cursor-pointer transition-colors ${dis ? 'opacity-25 cursor-not-allowed' : 'hover:bg-primary'}`,
    btnBack: 'text-[12px] tracking-[.08em] text-muted-foreground bg-transparent border-0 cursor-pointer hover:text-foreground transition-colors p-0',
  };

  // ── Render helpers ────────────────────────────────────────────────────────
  function Card({ label, desc, selected, onClick }: { label: string; desc?: string; selected: boolean; onClick: () => void }) {
    return (
      <div className={S.card(selected)} onClick={onClick}>
        <span className={S.cardLabel}>{label}</span>
        {desc && <span className={S.cardDesc}>{desc}</span>}
      </div>
    );
  }

  function NavRow({ onNext, nextDisabled, onBack, nextLabel = 'Continue' }: { onNext?: () => void; nextDisabled?: boolean; onBack?: boolean; nextLabel?: string }) {
    return (
      <div className={S.nav}>
        {onBack !== false && <button className={S.btnBack} onClick={goBack}>Back</button>}
        {onNext && <button className={S.btnNext(!!nextDisabled)} disabled={nextDisabled} onClick={onNext}>{nextLabel}</button>}
      </div>
    );
  }

  const animStyle: React.CSSProperties = { animation: 'bfFadeUp .3s ease both', animationFillMode:'both' };

  return (
    <>
      <style>{`
        @keyframes bfFadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .bf-select{cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239B8E82' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 4px center;padding-right:24px}
      `}</style>

      {/* Progress bar — fixed just below navbar */}
      <div className="fixed top-[72px] left-0 right-0 h-[2px] bg-border z-40">
        <div className="h-full bg-primary transition-[width] duration-500 ease-out" style={{width:`${progress}%`}} />
      </div>

      {screen !== 'confirm' && <div className={S.wrap}>
        <div className={S.inner} key={animKey} style={animStyle}>

          {/* ── Step 1: Name ─────────────────────────────────────────────── */}
          {screen === 's1' && (
            <>
              <div className="mb-12">
                <h1 className="font-display text-[clamp(28px,6vw,42px)] font-light leading-tight mb-3">Book your free 20-minute intro call.</h1>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">A few quick questions so I can come to the call prepared. Takes about 2 minutes.</p>
              </div>
              <h2 className={S.qHead}>What's your name?</h2>
              <div className="grid grid-cols-2 gap-5 mt-6 max-sm:grid-cols-1">
                <div>
                  <label className={S.label} htmlFor="bf-fn">First name</label>
                  <input className={S.input} id="bf-fn" type="text" autoComplete="given-name" placeholder="John" value={A.firstName} onChange={e=>{setA(a=>({...a,firstName:e.target.value}));clearErr('fn');}} />
                  {errs.fn && <p className={S.err}>{errs.fn}</p>}
                </div>
                <div>
                  <label className={S.label} htmlFor="bf-ln">Last name</label>
                  <input className={S.input} id="bf-ln" type="text" autoComplete="family-name" placeholder="Doe" value={A.lastName} onChange={e=>{setA(a=>({...a,lastName:e.target.value}));clearErr('ln');}} />
                  {errs.ln && <p className={S.err}>{errs.ln}</p>}
                </div>
              </div>
              <NavRow onNext={go1} nextDisabled={!A.firstName.trim()||!A.lastName.trim()} onBack={false} />
              <button
                type="button"
                onClick={() => setA({firstName:'Test',lastName:'User',email:'test@example.com',phone:'7035550100',address:'123 Main St, Leesburg, VA 20175',scope:'one',room:'Living room',rooms:[],changeType:'Full redesign',budget:'$30,000 to $60,000',timeline:"I'm ready to start now",howHeard:'Instagram',howHeardOther:'',notes:''})}
                className="mt-6 text-[11px] text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              >
                Fill test data
              </button>
            </>
          )}

          {/* ── Step 2: Contact ───────────────────────────────────────────── */}
          {screen === 's2' && (
            <>
              <h2 className={S.qHead}>How can I reach you?</h2>
              <div className="mt-6 space-y-5">
                <div>
                  <label className={S.label} htmlFor="bf-em">Email</label>
                  <input className={S.input} id="bf-em" type="email" autoComplete="email" placeholder="you@example.com" value={A.email} onChange={e=>{setA(a=>({...a,email:e.target.value}));clearErr('em');}} />
                  {errs.em && <p className={S.err}>{errs.em}</p>}
                </div>
                <div>
                  <label className={S.label} htmlFor="bf-ph">Phone</label>
                  <input className={S.input} id="bf-ph" type="tel" autoComplete="tel" placeholder="(703) 555-0100" value={A.phone} onChange={e=>{setA(a=>({...a,phone:e.target.value}));clearErr('ph');}} />
                  {errs.ph && <p className={S.err}>{errs.ph}</p>}
                </div>
              </div>
              <NavRow onNext={go2} nextDisabled={!A.email.trim()||!A.phone.trim()} />
            </>
          )}

          {/* ── Step 3: Address ───────────────────────────────────────────── */}
          {screen === 's3' && (
            <>
              <h2 className={S.qHead}>Where is your home?</h2>
              <div className="mt-6">
                <label className={S.label} htmlFor="bf-addr">Address</label>
                <input className={S.input} id="bf-addr" type="text" autoComplete="street-address" placeholder="123 Main St, Leesburg, VA 20175" value={A.address} onChange={e=>{setA(a=>({...a,address:e.target.value}));clearErr('addr');}} />
                {errs.addr && <p className={S.err}>{errs.addr}</p>}
              </div>
              <NavRow onNext={go3} nextDisabled={!A.address.trim()} />
            </>
          )}

          {/* ── Step 4: Scope ─────────────────────────────────────────────── */}
          {screen === 's4' && (
            <>
              <h2 className={S.qHead}>Is this for one room or multiple rooms?</h2>
              <div className="flex flex-col gap-2.5 mt-7">
                <Card label="One room" selected={A.scope==='one'} onClick={()=>pickScope('one')} />
                <Card label="Multiple rooms" selected={A.scope==='multiple'} onClick={()=>pickScope('multiple')} />
              </div>
              <NavRow onBack={true} />
            </>
          )}

          {/* ── Step 5a: Single room ──────────────────────────────────────── */}
          {screen === 's5a' && (
            <>
              <h2 className={S.qHead}>Which room?</h2>
              <div className="mt-7">
                <label className={S.label} htmlFor="bf-room">Room name</label>
                <input
                  ref={roomInputRef}
                  className={S.input}
                  id="bf-room"
                  type="text"
                  autoFocus
                  placeholder="e.g. Living room, Primary bedroom..."
                  value={A.room}
                  onChange={e=>setA(a=>({...a,room:e.target.value}))}
                  onKeyDown={e=>{ if(e.key==='Enter' && A.room.trim()) go5a(); }}
                />
              </div>
              <NavRow onNext={go5a} nextDisabled={!A.room.trim()} />
            </>
          )}

          {/* ── Step 5b: Multiple rooms ───────────────────────────────────── */}
          {screen === 's5b' && (
            <>
              <h2 className={S.qHead}>Which rooms?</h2>
              <div className="mt-7">
                <label className={S.label} htmlFor="bf-rooms">Room names</label>
                <input
                  className={S.input}
                  id="bf-rooms"
                  type="text"
                  autoFocus
                  placeholder="e.g. Living room, Primary bedroom, Kitchen..."
                  value={A.rooms[0] || ''}
                  onChange={e => setA(a => ({...a, rooms: e.target.value ? [e.target.value] : []}))}
                  onKeyDown={e => { if (e.key === 'Enter' && A.rooms[0]?.trim()) go5b(); }}
                />
              </div>
              <NavRow onNext={go5b} nextDisabled={!A.rooms[0]?.trim()} />
            </>
          )}

          {/* ── Step 6: Change type ───────────────────────────────────────── */}
          {screen === 's6' && (
            <>
              <h2 className={S.qHead}>What kind of change are you looking for?</h2>
              <div className="flex flex-col gap-2.5 mt-7">
                <Card label="Full redesign" desc="New layout, furniture, lighting, and finishes. The room starts over." selected={A.changeType==='Full redesign'} onClick={()=>pickChange('Full redesign')} />
                <Card label="New furniture" desc="The architecture stays. New furniture and a new arrangement." selected={A.changeType==='New furniture'} onClick={()=>pickChange('New furniture')} />
                <Card label="Refresh" desc="Keep most of what you have and update a few pieces, paint, or decor." selected={A.changeType==='Refresh'} onClick={()=>pickChange('Refresh')} />
              </div>
              <NavRow onBack={true} />
            </>
          )}

          {/* ── Step 7a: Budget (one room) ────────────────────────────────── */}
          {screen === 's7a' && (
            <>
              <h2 className={S.qHead}>What's your budget for the room?</h2>
              <p className={S.qHint}>Include furniture and any built-ins or construction. Don't include the design fee.</p>
              <div className="flex flex-col gap-2.5">
                {['Under $15,000','$15,000 to $30,000','$30,000 to $60,000','$60,000 to $100,000','$100,000 or more'].map(b=>(
                  <Card key={b} label={b} selected={A.budget===b} onClick={()=>pickBudget(b)} />
                ))}
              </div>
              <NavRow onBack={true} />
            </>
          )}

          {/* ── Step 7b: Budget (multiple rooms) ─────────────────────────── */}
          {screen === 's7b' && (
            <>
              <h2 className={S.qHead}>What's your total budget for these rooms?</h2>
              <p className={S.qHint}>Include furniture and any built-ins or construction across all rooms. Don't include the design fee.</p>
              <div className="flex flex-col gap-2.5">
                {['Under $30,000','$30,000 to $75,000','$75,000 to $150,000','$150,000 to $300,000','$300,000 or more'].map(b=>(
                  <Card key={b} label={b} selected={A.budget===b} onClick={()=>pickBudget(b)} />
                ))}
              </div>
              <NavRow onBack={true} />
            </>
          )}

          {/* ── Step 8: Timeline ─────────────────────────────────────────── */}
          {screen === 's8' && (
            <>
              <h2 className={S.qHead}>How soon do you want to get started?</h2>
              <p className={S.qHint}>Design takes at least a month before anything is ordered.</p>
              <div className="flex flex-col gap-2.5">
                {["I'm ready to start now","In the next 1 to 3 months","In the next 3 to 6 months","I'm just exploring for now"].map(t=>(
                  <Card key={t} label={t} selected={A.timeline===t} onClick={()=>pickTimeline(t)} />
                ))}
              </div>
              <NavRow onBack={true} />
            </>
          )}

          {/* ── Step 9: How heard ─────────────────────────────────────────── */}
          {screen === 's9' && (
            <>
              <h2 className={S.qHead}>How did you hear about Sillage?</h2>
              <div className="flex flex-col gap-2.5 mt-7">
                {['Instagram','Facebook group','Friend or family referral','Google search','Other'].map(h=>(
                  <Card key={h} label={h} selected={A.howHeard===h} onClick={()=>pickHeard(h)} />
                ))}
              </div>
              {A.howHeard === 'Other' && (
                <div className="mt-3">
                  <input className={S.input} type="text" placeholder="How did you find us?" value={A.howHeardOther} onChange={e=>setA(a=>({...a,howHeardOther:e.target.value}))} />
                </div>
              )}
              {A.howHeard === 'Other' && (
                <NavRow onNext={()=>goTo('s10',10)} nextDisabled={false} />
              )}
              {A.howHeard !== 'Other' && <NavRow onBack={true} />}
            </>
          )}

          {/* ── Step 10: Notes ────────────────────────────────────────────── */}
          {screen === 's10' && (
            <>
              <h2 className={S.qHead}>Anything you'd like me to know before we talk?</h2>
              <p className={S.qHint}>Optional — a move-in date, an event you're hosting, or what isn't working now.</p>
              <textarea
                className="w-full bg-transparent border border-border p-4 font-light text-[15px] text-foreground outline-none resize-y min-h-[110px] focus:border-primary transition-colors placeholder:text-border"
                placeholder="For example: We're moving in March and want the living room finished before the holidays."
                value={A.notes}
                onChange={e=>setA(a=>({...a,notes:e.target.value}))}
              />
              {submitStatus === 'error' && (
                <p className="text-xs text-orange-700 mt-3">Something went wrong. Please try again.</p>
              )}
              <NavRow onNext={submitForm} nextLabel={submitStatus === 'sending' ? 'Sending...' : 'Submit'} nextDisabled={submitStatus === 'sending'} />
            </>
          )}

        </div>
      </div>}

      {screen === 'confirm' && (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center py-24 px-6">
          <div className="w-full max-w-3xl mx-auto" key={animKey} style={animStyle}>
            <h2 className="font-display text-[clamp(28px,5vw,42px)] font-light leading-tight mb-5 text-center">
              Thank you, {A.firstName}.
            </h2>
            <p className="text-[15px] font-light text-muted-foreground leading-relaxed text-center mb-16">
              Your answers have been sent to the studio. I'll review them and reach out within 48 hours to schedule your free intro call.
            </p>

            {/* What happens next — horizontal timeline */}
            <p className="font-body text-[11px] tracking-[.12em] uppercase text-muted-foreground mb-10 text-center">What happens next</p>
            <div className="flex items-start overflow-x-auto pb-6">
              {PROCESS_STEPS.map((step, i) => (
                <Fragment key={i}>
                  <div
                    className="relative flex flex-col items-center flex-shrink-0"
                    style={{ minWidth: '72px' }}
                    onMouseEnter={() => setHoveredStep(i)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    {/* Tooltip */}
                    {(hoveredStep === i || pinnedStep === i) && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 bg-foreground text-background p-4 z-50 text-left pointer-events-none">
                        <p className="font-body text-[11px] font-normal tracking-widest uppercase mb-1.5">{step.label}</p>
                        {step.meta && <p className="font-body text-[11px] text-primary/70 mb-2">{step.meta}</p>}
                        {step.items.map((item, j) => (
                          <p key={j} className="font-body text-[11px] font-light leading-relaxed opacity-70 mt-1">{item}</p>
                        ))}
                      </div>
                    )}
                    {/* Circle */}
                    <button
                      onClick={() => setPinnedStep(p => p === i ? null : i)}
                      className={`w-10 h-10 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-200 ${
                        i === 0
                          ? 'bg-primary border-primary text-background'
                          : (pinnedStep === i || hoveredStep === i)
                          ? 'border-primary text-primary'
                          : 'border-border text-muted-foreground'
                      }`}
                    >
                      <step.Icon size={15} strokeWidth={1.5} />
                    </button>
                    {/* Label */}
                    <span className="font-body text-[9px] tracking-wide uppercase text-muted-foreground mt-2 text-center leading-tight" style={{ maxWidth: '64px' }}>
                      {step.label}
                    </span>
                  </div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div className="h-px bg-border flex-1 mt-5 mx-1" style={{ minWidth: '8px' }} />
                  )}
                </Fragment>
              ))}
            </div>

            <p className="text-xs text-muted-foreground mt-12 leading-relaxed text-center">
              Questions? Email{' '}
              <a href="mailto:aghazenfer1@gmail.com" className="underline underline-offset-2">aghazenfer1@gmail.com</a>.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
