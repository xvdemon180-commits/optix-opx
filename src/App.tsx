import { useMemo, useState } from "react";
import { ArrowUpLeft, ArrowRight, ChevronDown, Crosshair, Gamepad2, Gauge, Menu, Moon, Search, ShieldCheck, Smartphone, Sparkles, Target, X, Zap } from "lucide-react";

type Lang = "ar" | "en";
type Game = "ff" | "ffmax";
type Theme = "space" | "forest" | "minimal";
const copy = {
  ar: {
    nav:["الرئيسية","الأجهزة","الإعدادات","حول المنصة"], start:"ابدأ الآن", badge:"منصة إعدادات الألعاب الذكية",
    heroA:"العب بذكاء.",heroB:"صوّب بدقة.",desc:"اكتشف إعدادات لعب تناسب جهازك وأسلوبك. قرارات أوضح، وتجربة أكثر اتزانًا — بدون وعود وهمية.",
    choose:"اختر لعبتك",ff:"فري فاير",ffmax:"فري فاير ماكس",ffdesc:"ابدأ بتجربة إعدادات Free Fire.",ffmaxdesc:"إعدادات وبيانات منفصلة لـ Free Fire MAX.",
    how:"كيف تعمل المنصة؟",steps:[["01","اختر اللعبة والجهاز","نبدأ بالمعلومات التي تحدد توافق الإعدادات."],["02","حدد أسلوب لعبك","اختر طريقة اللعب وتوزيع الأصابع."],["03","راجع إعداداتك","اطّلع على سبب المطابقة ومستوى توثيق البيانات."]],
    explore:"اكتشف الأجهزة",exploreDesc:"ابحث عن جهازك وتعرّف على المواصفات المتاحة ومصادرها.",browse:"تصفح الأجهزة",integrity:"الشفافية أولًا",integrityDesc:"لن نعرض إعدادًا تجريبيًا كتوصية حقيقية، ولن نخمن مواصفات جهاز غير معروفة.",
    status:"منهجية البيانات",statusDesc:"كل قيمة لها حالة ومصدر. التوافق لا يعني ضمان زيادة الأداء.",footer:"© 2026 OPTIX OPX. جميع الحقوق محفوظة.",theme:"المظهر",language:"اللغة",menu:"القائمة",selected:"تم اختيار اللعبة",demo:"معاينة تجريبية"
  },
  en: {
    nav:["Home","Devices","Configurations","About"],start:"Get started",badge:"Smart gaming configuration platform",
    heroA:"Play smarter.",heroB:"Aim better.",desc:"Discover gaming configurations that fit your device and playstyle. Clearer decisions, balanced experiences — without empty promises.",
    choose:"Choose your game",ff:"Free Fire",ffmax:"Free Fire MAX",ffdesc:"Explore configuration options for Free Fire.",ffmaxdesc:"Separate settings and data for Free Fire MAX.",
    how:"How does it work?",steps:[["01","Choose your game and device","We start with the details that shape compatibility."],["02","Define your playstyle","Choose your approach and finger layout."],["03","Review your setup","See why it matches and how its data is documented."]],
    explore:"Explore devices",exploreDesc:"Find your device and review available specifications and their sources.",browse:"Browse devices",integrity:"Transparency first",integrityDesc:"Experimental data will never be presented as a real recommendation, and unknown device specs will never be guessed.",
    status:"Data methodology",statusDesc:"Every value has a status and a source. Compatibility is not a guaranteed performance gain.",footer:"© 2026 OPTIX OPX. All rights reserved.",theme:"Appearance",language:"Language",menu:"Menu",selected:"Game selected",demo:"Demo preview"
  }
};
export default function App() {
  const [lang,setLang]=useState<Lang>("ar");
  const [theme,setTheme]=useState<Theme>("space");
  const [game,setGame]=useState<Game|null>(null);
  const [menu,setMenu]=useState(false);
  const [query,setQuery]=useState("");
  const t=copy[lang];
  const dir=lang==="ar"?"rtl":"ltr";
  const navIds=["home","devices","configs","about"];
  const themeName=useMemo(()=>({space:lang==="ar"?"فضاء عميق":"Deep Space",forest:lang==="ar"?"غابة واقعية":"Realistic Forest",minimal:lang==="ar"?"مستقبلي بسيط":"Minimal Futuristic"}[theme]),[theme,lang]);
  return <div className={`app theme-${theme}`} dir={dir}>
    <header className="topbar"><a className="brand" href="#home" aria-label="OPTIX OPX home"><span className="brand-mark"><Crosshair size={22}/></span><span>OPTIX <b>OPX</b><small>PLAY SMARTER. AIM BETTER.</small></span></a>
      <nav className="desktop-nav">{t.nav.map((n,i)=><a key={n} href={`#${navIds[i]}`}>{n}</a>)}</nav>
      <div className="header-actions"><button className="lang-btn" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{lang==="ar"?"EN":"عربي"}</button><button className="theme-btn" title={t.theme} onClick={()=>setTheme(theme==="space"?"forest":theme==="forest"?"minimal":"space")}><Moon size={17}/><span>{themeName}</span><ChevronDown size={14}/></button><a className="header-cta" href="#games">{t.start}<ArrowUpLeft size={16}/></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label={t.menu}>{menu?<X/>:<Menu/>}</button></div>
    </header>
    {menu&&<nav className="mobile-nav">{t.nav.map((n,i)=><a key={n} href={`#${navIds[i]}`} onClick={()=>setMenu(false)}>{n}</a>)}</nav>}
    <main>
      <section className="hero" id="home"><div className="hero-grid"></div><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span>{t.badge}</div><h1>{t.heroA}<br/><em>{t.heroB}</em></h1><p>{t.desc}</p><div className="hero-actions"><a href="#games" className="primary-btn">{t.start}<ArrowRight size={18}/></a><a href="#how" className="secondary-btn">{t.nav[3]}</a></div><div className="hero-proof"><span><ShieldCheck size={16}/>{lang==="ar"?"بيانات موثقة بوضوح":"Evidence-aware data"}</span><span><Zap size={16}/>{lang==="ar"?"مطابقة ذكية":"Deterministic matching"}</span></div></div><div className="hero-visual" aria-label="OPTIX OPX aiming interface illustration"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="visual-core"><div className="core-ring"><Crosshair size={66} strokeWidth={1}/></div><span className="core-label">OPX / 001</span></div><div className="float-card card-top"><Target size={16}/><span>{lang==="ar"?"دقة الإعداد":"SETUP PRECISION"}</span><b>01</b></div><div className="float-card card-bottom"><Gauge size={17}/><span>{lang==="ar"?"مطابقة الجهاز":"DEVICE MATCH"}</span><b>READY</b></div><div className="visual-caption">OPTIX / PERFORMANCE LAB</div></div><div className="hero-index">01 <span>/</span> 04</div></section>
      <section className="games-section section-wrap" id="games"><div className="section-heading"><div><span className="section-kicker">01 — GAME SELECT</span><h2>{t.choose}</h2></div><span className="section-note">{lang==="ar"?"اختر اللعبة للمتابعة":"Select a title to continue"}</span></div><div className="game-grid">
        <button className={`game-card freefire ${game==="ff"?"active":""}`} onClick={()=>setGame("ff")}><div className="game-art art-ff"><div className="art-lines"></div><img className="game-logo ff-logo" src="https://cdn.wildflamestudio.com/common/web_event/official2/dist/client/img/full_logo.969f536.png" alt="Free Fire official logo"/><span className="art-number">01 / GARENA</span></div><div className="game-info"><div><span className="game-label">GARENA / BATTLE ROYALE</span><h3>{t.ff}</h3><p>{t.ffdesc}</p></div><span className="round-arrow"><ArrowUpLeft size={20}/></span></div></button>
        <button className={`game-card freefiremax ${game==="ffmax"?"active":""}`} onClick={()=>setGame("ffmax")}><div className="game-art art-max"><div className="art-lines"></div><img className="game-logo max-logo" src="https://cdn.wildflamestudio.com/common/web_event/official2/dist/client/img/max_logo.b96cbd2.png" alt="Free Fire MAX official logo"/><span className="art-number">02 / GARENA</span></div><div className="game-info"><div><span className="game-label">GARENA / ENHANCED BATTLE ROYALE</span><h3>{t.ffmax}</h3><p>{t.ffmaxdesc}</p></div><span className="round-arrow"><ArrowUpLeft size={20}/></span></div></button>
      </div>{game&&<div className="selection-banner"><span className="selection-dot"></span><span>{t.selected}: <b>{game==="ff"?t.ff:t.ffmax}</b> — {t.demo}</span><button onClick={()=>setGame(null)}>{lang==="ar"?"إلغاء":"Clear"}</button></div>}</section>
      <section className="how-section" id="how"><div className="section-wrap"><div className="section-heading"><div><span className="section-kicker">02 — THE PROCESS</span><h2>{t.how}</h2></div><span className="section-note">SIMPLE / CLEAR / INFORMED</span></div><div className="steps-grid">{t.steps.map(([num,title,desc])=><article className="step-card" key={num}><span className="step-num">{num}</span><div className="step-icon">{num==="01"?<Smartphone/>:num==="02"?<Gamepad2/>:<Gauge/>}</div><h3>{title}</h3><p>{desc}</p><span className="step-line"></span></article>)}</div></div></section>
      <section className="device-section section-wrap" id="devices"><div className="device-copy"><span className="section-kicker">03 — DEVICE DISCOVERY</span><h2>{t.explore}</h2><p>{t.exploreDesc}</p><div className="device-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={lang==="ar"?"ابحث عن اسم جهازك...":"Search your device..."}/><button onClick={()=>document.getElementById("device-note")?.scrollIntoView({behavior:"smooth"})}><ArrowLeftFix/></button></div><div className="device-tags"><span>APPLE</span><span>SAMSUNG</span><span>XIAOMI</span><span>POCO</span><span>ONEPLUS</span></div></div><div className="device-display"><img className="device-generic-image" src="/optix-opx/assets/device-generic.svg" alt={lang==="ar"?"رسم توضيحي عام لهاتف، وليس صورة لموديل محدد":"Generic phone illustration, not a specific model"}/><div className="device-spec-float"><Smartphone size={18}/><div><b>{lang==="ar"?"كتالوج الأجهزة":"DEVICE CATALOG"}</b><small>{lang==="ar"?"بيانات بمصادر واضحة":"SOURCE-AWARE SPECS"}</small></div><span className="spec-status">01</span></div><div className="device-orb"></div></div><div id="device-note" className="device-footnote"><ShieldCheck size={16}/>{lang==="ar"?"هذه صورة توضيحية عامة فقط. صور كل موديل ستُضاف بعد التحقق من تطابقها مع الجهاز.":"This is a generic illustration only. Each model photo will be added after its identity is verified."}</div></section>
      <section className="integrity-section" id="about"><div className="section-wrap integrity-inner"><div className="integrity-icon"><ShieldCheck size={30}/></div><div><span className="section-kicker">04 — OUR STANDARD</span><h2>{t.integrity}</h2><p>{t.integrityDesc}</p></div><div className="integrity-side"><span>DATA / 100%</span><b>NO GUESSWORK.</b><small>{t.statusDesc}</small></div></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Crosshair size={20}/></span><span>OPTIX <b>OPX</b><small>PLAY SMARTER. AIM BETTER.</small></span></a><span>{t.footer}</span><a href="#home" className="back-top">{lang==="ar"?"العودة للأعلى":"Back to top"} ↑</a></footer>
  </div>;
}
function ArrowLeftFix(){return <ArrowRight size={17}/>;}
