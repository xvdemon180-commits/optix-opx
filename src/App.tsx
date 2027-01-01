import { useEffect, useMemo, useState } from "react";
import { devices } from "./data/devices";
import { buildSensitivityProfile, sensitivityProfiles, type SensitivityProfileId, type SensitivityValues } from "./data/sensitivity";
import { ArrowUpLeft, ArrowRight, Backpack, ChevronDown, Crosshair, Footprints, Gamepad2, Gauge, Hand, Heart, Map, Menu, MessageCircle, Moon, PersonStanding, Search, Settings, ShieldCheck, Smartphone, Target, Users, X, Zap, RotateCw, Repeat } from "lucide-react";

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
  useEffect(() => {
    document.getElementById("root")?.setAttribute("data-opx-ready", "true");
  }, []);
  const [lang,setLang]=useState<Lang>("ar");
  const [theme,setTheme]=useState<Theme>("space");
  const [game,setGame]=useState<Game|null>(null);
  const [menu,setMenu]=useState(false);
  const [query,setQuery]=useState("");
  const [selectedMaker,setSelectedMaker]=useState<string|null>(null);
  const [selectedDevice,setSelectedDevice]=useState<string|null>(null);
  const [selectedProfile,setSelectedProfile]=useState<SensitivityProfileId>("one-tap");
  const [customSensitivity,setCustomSensitivity]=useState<Partial<SensitivityValues>>({});
  const [fingerLayout,setFingerLayout]=useState<2|3|4>(3);
  const [selectedHud,setSelectedHud]=useState("move");
  const [hudOpacity,setHudOpacity]=useState(84);
  const [hudGrid,setHudGrid]=useState(true);
  const [hudAspect,setHudAspect]=useState<"wide"|"classic"|"tall">("wide");
  const [hudVisible,setHudVisible]=useState<Record<string,boolean>>({move:true,jump:true,crouch:true,sprint:true,bag:true,map:true,emote:true,interact:true,team:true,status:true,settings:true,fire:true,aim:true,reload:true,weapon:true});
  const [hudPositions,setHudPositions]=useState<Record<string,{x:number;y:number;size:number}>>({
    move:{x:13,y:76,size:130},jump:{x:86,y:75,size:105},crouch:{x:77,y:85,size:92},sprint:{x:23,y:58,size:90},bag:{x:93,y:35,size:86},map:{x:91,y:14,size:92},emote:{x:73,y:22,size:82},interact:{x:62,y:82,size:92},team:{x:10,y:18,size:90},status:{x:48,y:10,size:100},settings:{x:96,y:10,size:78},fire:{x:82,y:72,size:118},aim:{x:10,y:27,size:92},reload:{x:63,y:79,size:76},weapon:{x:91,y:45,size:86}
  });
  const t=copy[lang];
  const manufacturerLogoUrls: Record<string,string> = {
    apple:"https://cdn.simpleicons.org/apple/ffffff", google:"https://cdn.simpleicons.org/google/ffffff",
    asus:"https://cdn.simpleicons.org/asus/ffffff", samsung:"https://cdn.simpleicons.org/samsung/ffffff",
    motorola:"https://cdn.simpleicons.org/motorola/ffffff", xiaomi:"https://cdn.simpleicons.org/xiaomi/ffffff",
    redmi:"https://cdn.simpleicons.org/redmi/ffffff", poco:"https://cdn.simpleicons.org/poco/ffffff",
    oneplus:"https://cdn.simpleicons.org/oneplus/ffffff", oppo:"https://cdn.simpleicons.org/oppo/ffffff",
    realme:"https://cdn.simpleicons.org/realme/ffffff", vivo:"https://cdn.simpleicons.org/vivo/ffffff",
    huawei:"https://cdn.simpleicons.org/huawei/ffffff", honor:"https://cdn.simpleicons.org/honor/ffffff",
    infinix:"https://cdn.simpleicons.org/infinix/ffffff", tecno:"https://cdn.simpleicons.org/tecno/ffffff",
    sony:"https://cdn.simpleicons.org/sony/ffffff", nokia:"https://cdn.simpleicons.org/nokia/ffffff",
    nothing:"https://cdn.simpleicons.org/nothing/ffffff", meizu:"https://cdn.simpleicons.org/meizu/ffffff",
    nubia:"https://cdn.simpleicons.org/nubia/ffffff", redmagic:"https://cdn.simpleicons.org/redmagic/ffffff",
    tcl:"https://cdn.simpleicons.org/tcl/ffffff", htc:"https://cdn.simpleicons.org/htc/ffffff", zte:"https://cdn.simpleicons.org/zte/ffffff"
  };
  const deviceImageUrls: Record<string,string> = {
    "apple-iphone-13":"https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/157/15727/15727229.jpg",
    "asus-rog-phone-8":"https://shop.villman.com/cdn/shop/files/h732_7_e61c685d-e6ee-4e0a-992c-8ada566e44b8_800x.png?v=1714717872",
    "poco-x6-pro":"https://i02.appmifile.com/735_operatorx_operatorx_opx/09/01/2024/2343160ce0d2924c046efe29a4783fd7.png",
    "xiaomi-14t":"https://soliton.az/images/articles/2024/10/05/thumb20241005104034452.jpg",
    "oppo-reno12-5g":"https://oppo-nederland.store/cdn/shop/files/00_OPPO-Reno12-BlackBrown-Front_Back_2500x2500_a397d491-5467-4a8f-b5a1-8634c1416a81.png?v=1742466279",
    "vivo-v40":"https://de-gdpr-exstatic-vivofs.vivo.com/sFhAQhTYYDsNOJz1/1747990619217/13e72c4a86bb6f779e38936061c45eb7.png",
    "infinix-gt-20-pro":"https://id.pro.infinixmobility.com/media/catalog/product/cache/10f519365b01716ddb90abc57de5a837/o/r/orange_1.png"
,
    "google-pixel-8a":"https://sgfm.elcorteingles.es/SGFM/dctm/MEDIA03/202404/29/00157063608970009_17__1200x1200.jpg?height=640&impolicy=Resize&width=640",
    "samsung-galaxy-a55-5g":"https://de2kqc9pq55cj.cloudfront.net/_img_productos/samsung-galaxy-a55-5g-128gb-awesome-navy-foto1.jpg",
    "motorola-edge-50-pro":"https://mobilekidukaan-assets.s3.ap-south-1.amazonaws.com/refubished/01727090449.jpg",
    "redmi-note-13-pro-5g":"https://i02.appmifile.com/893_operator_sg/07/06/2024/fbf181363db7d845dcbdbaa2bb3d2407.png",
    "oneplus-12":"https://www.techbros.ae/cdn/shop/files/12-black.png?v=1773309037&width=1214",
    "realme-12-pro-plus-5g":"https://www.kaizer.gr/image/cache/catalog/proionta/kinhta-thlefona/realme/12%20PRO%20PLUS%205G/xlarge_20241023133154_realme_12_pro_5g_dual_sim_12gb_512gb_submarine_blue-1000x1000h.jpeg",
    "huawei-pura-70":"https://shop-cdncname.huawei.com/mx/uomcdn/MXHW/pms/202405/gbom/6942103123924/800_800_D8BD2686D79A2CB4D72B0E9662C973CCmp.png",
    "tecno-camon-30":"https://cdn.mobilecity.vn/mobilecity-vn/images/2024/04/tecno-camon-30-4g-nau.jpg.webp"  ,
    "samsung-galaxy-a15-5g":"https://connecteddevices.co.za/cdn/shop/files/SamsungGalaxyA15_5G_-Blue_5000x_88b1a8e4-f43d-41dc-adde-a8d069e65187_1024x1024.jpg?v=1716885883",
    "apple-iphone-15":"https://www.dateks.lv/images/pic/2400/2400/039/2251.jpg",
    "samsung-galaxy-s24-ultra":"https://www.joojea.com/30281-home_default/galaxy-s24-ultra-256gb-grigio.jpg",
    "samsung-galaxy-s23":"https://d1eh9yux7w8iql.cloudfront.net/product_images/1538429_d7355a31-7bcf-42dc-bbd1-ac7c276c015c.jpg",
    "samsung-galaxy-a35-5g":"https://api.technodom.kz/f3/api/v1/images/800/800/smartfon_samsung_galaxy_a35_5g_128gbawesome_navy_279419_1.jpg",
    "samsung-galaxy-a25-5g":"https://www.virginmegastore.ae/medias/333482-main.jpg?context=bWFzdGVyfHJvb3R8ODIwOTV8aW1hZ2UvanBlZ3xoMTkvaGFlLzEwNDcwNDY1NjAxNTY2LzMzMzQ4Ml9fbWFpbi5qcGd8MmFjMGI2MjgxNzM4ODhmZDNlMWVhZTc3NDk0YThiYzUzOTA4ZDQ0MDRiMjZjOTc3ZDNlZmNhYmVkMjQ1ZDQ0OA",
    "google-pixel-7a":"https://www.imobily.eu/image/cache/catalog/Google/Pixel7a/Sea/1-800x800.jpg"
  };
  const deviceImageSources: Record<string,string> = {
    "apple-iphone-13":"https://www.bestbuy.ca/fr-ca/produit/iphone-13-de-128-go-d-apple-offert-par-fido-bleu-financement-mensuel/15727229",
    "asus-rog-phone-8":"https://shop.villman.com/products/asus-rog-phone-8-12gb-256gb-phantom-black-pp",
    "poco-x6-pro":"https://www.mi.com/global/product/poco-x6-pro/",
    "xiaomi-14t":"https://soliton.az/az/telefon/mobil-telefonlar/20241005104034452-xiaomi-14t-12-256gb-titan-gray.html",
    "oppo-reno12-5g":"https://oppo-nederland.store/products/oppo-reno12-5g",
    "vivo-v40":"https://www.vivo.com/mx/products/param/v40",
    "infinix-gt-20-pro":"https://id.infinixmobility.com/shop/792"
,
    "google-pixel-8a":"https://www.elcorteingles.es/contenidos/tecnologia/pixel-8a/",
    "samsung-galaxy-a55-5g":"https://loi.com.uy/celulares-y-tablets/smartphones-y-tablets/celulares/samsung-galaxy-a55-5g-128gb-navy",
    "motorola-edge-50-pro":"https://mobilekidukaan.in/buy-mobile-phones-motorola/motorola-edge-50-pro",
    "redmi-note-13-pro-5g":"https://www.mi.com/global/product/redmi-note-13-pro-5g/specs/",
    "oneplus-12":"https://www.techbros.ae/products/oneplus-12-china-global-version",
    "realme-12-pro-plus-5g":"https://www.kaizer.gr/realme-12-pro-plus-5g-12gb-512gb-submarine-blue-eu",
    "huawei-pura-70":"https://consumer.huawei.com/mx/offer/telefonos/pura-70-buy/",
    "tecno-camon-30":"https://mobilecity.vn/dien-thoai/tecno-camon-30-4g-helio-g99-ultimate.html"  ,
    "samsung-galaxy-a15-5g":"https://connecteddevices.co.za/products/samsung-galaxy-a15-5g-128gb-dual-sim-blue-special-import-copy",
    "apple-iphone-15":"https://www.dateks.lv/cenas/viedtalruni/1385684-apple-iphone-15-128gb-blue",
    "samsung-galaxy-s24-ultra":"https://www.joojea.com/galaxy-s24-ultra/7214-galaxy-s24-ultra-256gb-grigio-8806095414485",
    "samsung-galaxy-s23":"https://www.gsmarena.com/samsung_galaxy_s23-12082.php",
    "samsung-galaxy-a35-5g":"https://www.technodom.kz/p/smartfon-samsung-galaxy-a35-5g-128gbawesome-navy-279419",
    "samsung-galaxy-a25-5g":"https://www.virginmegastore.ae/en/electronics-accessories/mobiles-accessories/mobile-phones/smartphones/samsung-galaxy-a25-5g-smartphone-6gb-128gb-dual-sim---light-blue/p/333482",
    "google-pixel-7a":"https://www.imobily.eu/google-pixel-7a-8gb-128gb-sea-29767.html"
  };
  const manufacturerNames: Record<string,string> = { apple:"Apple",google:"Google",asus:"ASUS",samsung:"Samsung",motorola:"Motorola",xiaomi:"Xiaomi",redmi:"Redmi",poco:"POCO",oneplus:"OnePlus",oppo:"OPPO",realme:"realme",vivo:"vivo",huawei:"HUAWEI",honor:"HONOR",infinix:"Infinix",tecno:"TECNO",sony:"Sony",nokia:"Nokia",nothing:"Nothing",meizu:"Meizu",nubia:"nubia",redmagic:"REDMAGIC",tcl:"TCL",htc:"HTC",zte:"ZTE" };
  const manufacturerMarks: Record<string,string> = { apple:"●",google:"G",asus:"A",samsung:"S",motorola:"M",xiaomi:"mi",redmi:"R",poco:"PO",oneplus:"1+",oppo:"O",realme:"r",vivo:"v",huawei:"H",honor:"H",infinix:"i",tecno:"T",sony:"S",nokia:"N",nothing:"N",meizu:"M",nubia:"N",redmagic:"R",tcl:"TCL",htc:"H",zte:"Z" };
    const manufacturers = [...new Set(devices.map(device=>device.manufacturer))].sort((a,b)=>(manufacturerNames[a]||a).localeCompare(manufacturerNames[b]||b));
  const filteredDevices = useMemo(()=>devices.filter(device=>device.manufacturer===selectedMaker && (device.name+" "+(device.processor||"")).toLowerCase().includes(query.toLowerCase())),[selectedMaker,query]);
  const selectedDeviceRecord = devices.find(device=>device.id===selectedDevice) ?? null;
  const generatedSensitivity = selectedDeviceRecord ? buildSensitivityProfile(selectedDeviceRecord,selectedProfile) : null;
  const selectedSensitivity = generatedSensitivity ? {...generatedSensitivity,...customSensitivity} : null;
  const formatRam = (value: number | number[] | null) => value===null ? (lang==="ar"?"غير متاح":"Unknown") : Array.isArray(value) ? value.join(" / ")+" GB" : value+" GB";
  const dir=lang==="ar"?"rtl":"ltr";
  const navIds=["home","devices","configs","about"];
  const themeName=useMemo(()=>({space:lang==="ar"?"فضاء عميق":"Deep Space",forest:lang==="ar"?"غابة واقعية":"Realistic Forest",minimal:lang==="ar"?"مستقبلي بسيط":"Minimal Futuristic"}[theme]),[theme,lang]);
  const hudItems=[{id:"move",ar:"الحركة",en:"MOVE",Icon:Footprints},{id:"jump",ar:"قفز",en:"JUMP",Icon:PersonStanding},{id:"crouch",ar:"انحناء",en:"CROUCH",Icon:PersonStanding},{id:"sprint",ar:"ركض",en:"SPRINT",Icon:Zap},{id:"fire",ar:"إطلاق",en:"FIRE",Icon:Zap},{id:"aim",ar:"تصويب",en:"AIM",Icon:Crosshair},{id:"reload",ar:"إعادة تلقيم",en:"RELOAD",Icon:RotateCw},{id:"weapon",ar:"تبديل السلاح",en:"WEAPON",Icon:Repeat},{id:"bag",ar:"الحقيبة",en:"BAG",Icon:Backpack},{id:"map",ar:"الخريطة",en:"MAP",Icon:Map},{id:"emote",ar:"تعبير",en:"EMOTE",Icon:MessageCircle},{id:"interact",ar:"تفاعل",en:"INTERACT",Icon:Hand},{id:"team",ar:"الفريق",en:"TEAM",Icon:Users},{id:"status",ar:"الحالة",en:"STATUS",Icon:Heart},{id:"settings",ar:"إعدادات",en:"SETTINGS",Icon:Settings}];
  const screenInches=selectedDeviceRecord?.displayInches??null;
  const layoutHint=screenInches===null?(lang==="ar"?"اختر هاتفًا لعرض توصية تقريبية.":"Select a phone to see an approximate layout suggestion.") : screenInches<6.3?(lang==="ar"?"الشاشة صغيرة نسبيًا: ابدأ بتوزيع إصبعين أو ثلاثة.":"Compact display: start by trying 2–3 fingers.") : screenInches>=6.8?(lang==="ar"?"الشاشة كبيرة نسبيًا: جرّب 3 أو 4 أصابع.":"Larger display: try 3 or 4 fingers."):(lang==="ar"?"حجم متوسط: توزيع 3 أصابع نقطة بداية مناسبة للتجربة.":"Mid-size display: 3 fingers is a reasonable starting point.");
  const moveHud=(dx:number,dy:number)=>setHudPositions(current=>({...current,[selectedHud]:{...current[selectedHud],x:Math.max(4,Math.min(96,(current[selectedHud]?.x??50)+dx)),y:Math.max(6,Math.min(94,(current[selectedHud]?.y??50)+dy))}}));
  const resizeSelectedHud=(size:number)=>setHudPositions(current=>({...current,[selectedHud]:{...current[selectedHud],size}}));
  const resetHud=()=>setHudPositions({move:{x:13,y:76,size:130},jump:{x:86,y:75,size:105},crouch:{x:77,y:85,size:92},sprint:{x:23,y:58,size:90},bag:{x:93,y:35,size:86},map:{x:91,y:14,size:92},emote:{x:73,y:22,size:82},interact:{x:62,y:82,size:92},team:{x:10,y:18,size:90},status:{x:48,y:10,size:100},settings:{x:96,y:10,size:78},fire:{x:82,y:72,size:118},aim:{x:10,y:27,size:92},reload:{x:63,y:79,size:76},weapon:{x:91,y:45,size:86}});
  const applyHudPreset=(preset:"balanced"|"left"|"compact"|"three-finger")=>{const base={move:{x:13,y:76,size:130},jump:{x:86,y:75,size:105},crouch:{x:77,y:85,size:92},sprint:{x:23,y:58,size:90},bag:{x:93,y:35,size:86},map:{x:91,y:14,size:92},emote:{x:73,y:22,size:82},interact:{x:62,y:82,size:92},team:{x:10,y:18,size:90},status:{x:48,y:10,size:100},settings:{x:96,y:10,size:78},fire:{x:82,y:72,size:118},aim:{x:10,y:27,size:92},reload:{x:63,y:79,size:76},weapon:{x:91,y:45,size:86}};if(preset==="three-finger"){setFingerLayout(3);setHudPositions({...base,move:{x:35,y:75,size:118},jump:{x:49,y:12,size:92},crouch:{x:22,y:28,size:86},sprint:{x:6,y:49,size:90},fire:{x:82,y:72,size:118},aim:{x:10,y:27,size:92},reload:{x:63,y:80,size:72},weapon:{x:91,y:43,size:82},bag:{x:9,y:77,size:86},map:{x:4,y:8,size:72},emote:{x:6,y:23,size:68},interact:{x:37,y:48,size:72},team:{x:60,y:86,size:72},status:{x:49,y:92,size:80},settings:{x:94,y:8,size:66}});}else if(preset==="left"){setHudPositions({...base,move:{x:87,y:76,size:130},jump:{x:14,y:75,size:105},crouch:{x:23,y:85,size:92},sprint:{x:77,y:58,size:90}});}else if(preset==="compact"){setHudPositions(Object.fromEntries(Object.entries(base).map(([id,p])=>[id,{...p,size:Math.round(p.size*.82)}])) as typeof base);}else setHudPositions(base);setHudVisible({move:true,jump:true,crouch:true,sprint:true,bag:true,map:true,emote:true,interact:true,team:true,status:true,settings:true,fire:true,aim:true,reload:true,weapon:true});};
  const toggleHudItem=(id:string)=>setHudVisible(current=>({...current,[id]:!current[id]}));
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
      </div>{game&&<div className="selection-banner"><span className="selection-dot"></span><span>{t.selected}: <b>{game==="ff"?t.ff:t.ffmax}</b> — {t.demo}</span><a className="selection-continue" href="#devices">{lang==="ar"?"اختيار الجهاز ←":"Choose device →"}</a><button onClick={()=>setGame(null)}>{lang==="ar"?"إلغاء":"Clear"}</button></div>}</section>
      <section className="how-section" id="how"><div className="section-wrap"><div className="section-heading"><div><span className="section-kicker">02 — THE PROCESS</span><h2>{t.how}</h2></div><span className="section-note">SIMPLE / CLEAR / INFORMED</span></div><div className="steps-grid">{t.steps.map(([num,title,desc])=><article className="step-card" key={num}><span className="step-num">{num}</span><div className="step-icon">{num==="01"?<Smartphone/>:num==="02"?<Gamepad2/>:<Gauge/>}</div><h3>{title}</h3><p>{desc}</p><span className="step-line"></span></article>)}</div></div></section>
      <section className="device-section section-wrap" id="devices">
        <div className="manufacturer-heading"><div><span className="section-kicker">03 — DEVICE DIRECTORY</span><h2>{lang==="ar"?"اختر الشركة المصنّعة":"Choose a manufacturer"}</h2><p>{lang==="ar"?"اضغط على الشركة لعرض الهواتف الموجودة في الكتالوج.":"Select a brand to browse the phones currently in the catalog."}</p></div><span className="catalog-count">{devices.length} {lang==="ar"?"جهازًا":"DEVICES"} / {manufacturers.length} {lang==="ar"?"شركة":"BRANDS"}</span></div>
        {!selectedMaker ? <div className="manufacturer-grid">{manufacturers.map(maker=><button className="manufacturer-card" key={maker} onClick={()=>{setSelectedMaker(maker);setSelectedDevice(null);setQuery("");}}><span className={"manufacturer-mark mark-"+maker}>{manufacturerLogoUrls[maker]?<><span className="brand-mark-fallback">{manufacturerMarks[maker]||maker.slice(0,1)}</span><img src={manufacturerLogoUrls[maker]} alt={manufacturerNames[maker]+" logo"} loading="lazy" onError={e=>{e.currentTarget.style.display="none";}}/></>:manufacturerMarks[maker]||maker.slice(0,1)}</span><span className="manufacturer-name">{manufacturerNames[maker]||maker}</span><span className="manufacturer-meta">{devices.filter(device=>device.manufacturer===maker).length} {lang==="ar"?"هواتف":"PHONES"}</span><span className="manufacturer-arrow">↗</span></button>)}</div> : <div className="manufacturer-results">
          <div className="results-toolbar"><button className="back-brands" onClick={()=>{setSelectedMaker(null);setSelectedDevice(null);setQuery("");}}>← {lang==="ar"?"كل الشركات":"All brands"}</button><div className="active-brand"><span className={"manufacturer-mark mark-"+selectedMaker}>{manufacturerMarks[selectedMaker]||selectedMaker.slice(0,1)}</span><div><b>{manufacturerNames[selectedMaker]||selectedMaker}</b><small>{filteredDevices.length} {lang==="ar"?"هاتف":"PHONES"}</small></div></div><label className="catalog-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={lang==="ar"?"ابحث عن موديل...":"Search models..."}/></label></div>
          {filteredDevices.length===0 ? <div className="empty-devices">{lang==="ar"?"لا توجد نتائج مطابقة.":"No matching models found."}</div> : <div className="phone-grid">{filteredDevices.map(device=><button key={device.id} className={"phone-card "+(selectedDevice===device.id?"selected":"")} onClick={()=>{setSelectedDevice(selectedDevice===device.id?null:device.id);setCustomSensitivity({});}}><span className={"phone-visual "+(deviceImageUrls[device.id]?"has-product-image":"")}><span className="phone-device-shape"><span/></span>{deviceImageUrls[device.id]&&<img className="phone-product-image" src={deviceImageUrls[device.id]} alt={device.name+" product photo"} loading="lazy" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.style.display="none";}}/>}<small>{deviceImageUrls[device.id]?"PRODUCT PHOTO":"PHOTO PENDING"}</small></span><span className="phone-card-info"><b>{device.name}</b><small>{device.processor??(lang==="ar"?"المعالج غير متاح":"Processor unknown")}</small><span>{device.displayInches?device.displayInches+'"':"—"} · {device.refreshHz?device.refreshHz+" Hz":"—"}</span></span><span className="phone-open">↗</span></button>)}</div>}
          {selectedDeviceRecord&&<div className="device-detail-panel"><div className="detail-title"><div><span className="section-kicker">DEVICE PROFILE</span><h3>{selectedDeviceRecord.name}</h3></div><button onClick={()=>setSelectedDevice(null)} aria-label="Close details">×</button></div><div className="device-spec-grid"><div><small>{lang==="ar"?"المعالج":"CHIPSET"}</small><b>{selectedDeviceRecord.processor??"—"}</b></div><div><small>{lang==="ar"?"معالج الرسوميات":"GPU"}</small><b>{selectedDeviceRecord.gpu??"—"}</b></div><div><small>{lang==="ar"?"الشاشة":"DISPLAY"}</small><b>{selectedDeviceRecord.displayInches?selectedDeviceRecord.displayInches+'"':"—"}</b></div><div><small>{lang==="ar"?"الدقة":"RESOLUTION"}</small><b>{selectedDeviceRecord.resolution??"—"}</b></div><div><small>{lang==="ar"?"معدل التحديث":"REFRESH RATE"}</small><b>{selectedDeviceRecord.refreshHz?selectedDeviceRecord.refreshHz+" Hz":"—"}</b></div><div><small>{lang==="ar"?"الذاكرة":"RAM"}</small><b>{formatRam(selectedDeviceRecord.ramGb)}</b></div><div><small>{lang==="ar"?"سنة الإصدار":"RELEASE YEAR"}</small><b>{selectedDeviceRecord.releaseYear??"—"}</b></div><div><small>{lang==="ar"?"البطارية":"BATTERY"}</small><b>{selectedDeviceRecord.batteryMah?selectedDeviceRecord.batteryMah+" mAh":"—"}</b></div><div><small>{lang==="ar"?"نظام التشغيل عند الإطلاق":"OS AT LAUNCH"}</small><b>{selectedDeviceRecord.osAtLaunch??"—"}</b></div></div>
              <section className="opx-sensitivity">
                <div className="opx-sensitivity-heading">
                  <div><span className="section-kicker">OPX / {game==="ffmax"?"FREE FIRE MAX":"FREE FIRE"} LAB</span><h4>{lang==="ar"?"أنماط الحساسية":"SENSITIVITY PROFILES"}</h4><p>{lang==="ar"?"اختر أسلوب اللعب لعرض نقطة بداية محسوبة من مواصفات الجهاز.":"Choose a playstyle to generate a device-aware starting profile."}</p></div>
                  <span className="opx-experimental">{lang==="ar"?"تجريبي":"EXPERIMENTAL"}</span>
                </div>
                <div className="opx-profile-grid">{sensitivityProfiles.map(profile=><button key={profile.id} className={`opx-profile-button ${selectedProfile===profile.id?"active":""}`} onClick={()=>{setSelectedProfile(profile.id);setCustomSensitivity({});}}><b>{lang==="ar"?profile.name:profile.nameEn}</b><small>{lang==="ar"?profile.description:profile.descriptionEn}</small></button>)}</div>
                <div className="opx-control-panel">
                   <div className="opx-control-heading"><b>{lang==="ar"?"تخصيص أزرار التحكم":"CONTROL LAYOUT"}</b><small>{lang==="ar"?"اختر توزيع الأصابع، ثم خصّص كل عنصر من المحرر أدناه":"Choose your finger layout, then customize each element in the editor below"}</small></div>
                   <div className="opx-finger-options">
                     {([2,3,4] as const).map(count=><button type="button" key={count} className={`opx-finger-option ${fingerLayout===count?"active":""}`} aria-pressed={fingerLayout===count} onClick={()=>setFingerLayout(count)}><b>{count}</b><span>{lang==="ar"?"أصابع":"FINGERS"}</span></button>)}
                   </div>
                 </div>
                 <div className="opx-hud-editor">
                   <div className="opx-control-heading"><b>{lang==="ar"?"محرر ساحة اللعب التفاعلي":"INTERACTIVE ARENA HUD EDITOR"}</b><small>{lang==="ar"?"اسحب أي عنصر مباشرة داخل المشهد، أو حدده وحركه بالأسهم. اضبط الحجم والشفافية.":"Drag any element around the scene, or select it and use the arrows. Adjust size and opacity."}</small></div>
                   <p className="opx-layout-hint">{layoutHint} {lang==="ar"?"المشهد مرسوم خصيصًا للمعاينة وليس لقطة من اللعبة.":"Original illustrative scene — not an in-game screenshot."}</p>
                   <div className={`opx-hud-stage ${hudGrid?"with-grid":""}`} style={{aspectRatio:hudAspect==="wide"?"16 / 9":hudAspect==="classic"?"4 / 3":"9 / 16",maxWidth:hudAspect==="tall"?"390px":"900px"}} aria-label="Interactive mobile game HUD preview">
                     <div className="opx-world-sky"></div><div className="opx-world-sun"></div><div className="opx-world-mountains"></div><div className="opx-world-hills"></div>
                     <div className="opx-world-tree tree-one"></div><div className="opx-world-tree tree-two"></div><div className="opx-world-tree tree-three"></div>
                     <div className="opx-world-ground"></div><div className="opx-world-path"></div>
                     <div className="opx-hud-topline"><span>OPX / ARENA SIMULATION</span><span>{screenInches?screenInches+'"':"DEVICE PREVIEW"} · {hudAspect==="wide"?"16:9":hudAspect==="classic"?"4:3":"9:16"}</span></div>
                     <div className="opx-hud-compass"><span>NW</span><span>N</span><span>NE</span><span>E</span><span>SE</span></div>
                     <div className="opx-hud-minimap"><i></i><b>MAP</b></div>
                     <div className="opx-hud-center-mark"><span></span></div>
                     <div className="opx-hud-character"><i></i><b></b><em></em></div>
                     <div className="opx-hud-control-layer">
                       {hudItems.map(item=>{const Icon=item.Icon;const pos=hudPositions[item.id];if(!hudVisible[item.id])return null;return <button type="button" key={item.id} className={`opx-hud-control opx-hud-${item.id} ${selectedHud===item.id?"active":""}`} style={{left:`${pos.x}%`,top:`${pos.y}%`,width:`${(item.id==="move"?66:52)*pos.size/100}px`,height:`${(item.id==="move"?66:52)*pos.size/100}px`,opacity:hudOpacity/100}} onPointerDown={event=>{setSelectedHud(item.id);event.currentTarget.setPointerCapture(event.pointerId);}} onPointerMove={event=>{if(!event.currentTarget.hasPointerCapture(event.pointerId))return;const bounds=event.currentTarget.parentElement?.getBoundingClientRect();if(!bounds)return;const rawX=((event.clientX-bounds.left)/bounds.width)*100;const rawY=((event.clientY-bounds.top)/bounds.height)*100;const x=Math.max(4,Math.min(96,hudGrid?Math.round(rawX/2)*2:rawX));const y=Math.max(6,Math.min(94,hudGrid?Math.round(rawY/2)*2:rawY));setHudPositions(current=>({...current,[item.id]:{...current[item.id],x,y}}));}} onPointerUp={event=>{if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}} onPointerCancel={event=>{if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}} onClick={()=>setSelectedHud(item.id)} aria-pressed={selectedHud===item.id} title={lang==="ar"?item.ar:item.en}><Icon size={18}/><small>{lang==="ar"?item.ar:item.en}</small></button>})}
                     </div>
                     <div className="opx-hud-bottom-note">LIVE LAYOUT PREVIEW · DRAG TO MOVE</div>
                   </div>
                   <div className="opx-hud-tools">
                     <div className="opx-hud-selected">{lang==="ar"?"العنصر المحدد":"SELECTED"}: <b>{lang==="ar"?hudItems.find(item=>item.id===selectedHud)?.ar:hudItems.find(item=>item.id===selectedHud)?.en}</b></div>
                     <div className="opx-hud-arrows">
                       <button type="button" onClick={()=>moveHud(0,-2)} aria-label="Move up">↑</button><button type="button" onClick={()=>moveHud(-2,0)} aria-label="Move left">←</button><button type="button" onClick={()=>moveHud(2,0)} aria-label="Move right">→</button><button type="button" onClick={()=>moveHud(0,2)} aria-label="Move down">↓</button><button type="button" onClick={resetHud}>{lang==="ar"?"إعادة الضبط":"Reset layout"}</button>
                     </div>
                   </div>
                   <div className="opx-hud-presets">
                      <div className="opx-hud-subhead">{lang==="ar"?"قوالب سريعة":"QUICK PRESETS"}</div>
                      <div className="opx-hud-preset-buttons"><button type="button" onClick={()=>applyHudPreset("three-finger")}>{lang==="ar"?"3 أصابع — حسب الصورة":"3-Finger Reference"}</button><button type="button" onClick={()=>applyHudPreset("balanced")}>{lang==="ar"?"متوازن":"Balanced"}</button><button type="button" onClick={()=>applyHudPreset("left")}>{lang==="ar"?"عكس الاتجاه":"Left-handed"}</button><button type="button" onClick={()=>applyHudPreset("compact")}>{lang==="ar"?"مصغّر":"Compact"}</button></div>
                      <div className="opx-hud-subhead">{lang==="ar"?"أبعاد المشهد":"PREVIEW ASPECT RATIO"}</div>
                      <div className="opx-hud-preset-buttons"><button type="button" className={hudAspect==="wide"?"active":""} onClick={()=>setHudAspect("wide")}>16:9</button><button type="button" className={hudAspect==="classic"?"active":""} onClick={()=>setHudAspect("classic")}>4:3</button><button type="button" className={hudAspect==="tall"?"active":""} onClick={()=>setHudAspect("tall")}>9:16</button><button type="button" className={hudGrid?"active":""} onClick={()=>setHudGrid(!hudGrid)}>{lang==="ar"?"شبكة المحاذاة":"Snap grid"} {hudGrid?"ON":"OFF"}</button></div>
                      <div className="opx-hud-subhead">{lang==="ar"?"إظهار العناصر":"VISIBLE ELEMENTS"}</div>
                      <div className="opx-hud-visibility">{hudItems.map(item=><label key={item.id}><input type="checkbox" checked={!!hudVisible[item.id]} onChange={()=>toggleHudItem(item.id)}/><span>{lang==="ar"?item.ar:item.en}</span></label>)}</div>
                    </div>
                    <div className="opx-hud-adjustments">
                     <label>{lang==="ar"?"حجم العنصر المحدد":"SELECTED CONTROL SIZE"} <b>{Math.round(hudPositions[selectedHud]?.size??100)}%</b><input type="range" min="55" max="160" value={hudPositions[selectedHud]?.size??100} onChange={event=>resizeSelectedHud(Number(event.target.value))}/></label>
                     <label>{lang==="ar"?"شفافية كل العناصر":"HUD OPACITY"} <b>{hudOpacity}%</b><input type="range" min="25" max="100" value={hudOpacity} onChange={event=>setHudOpacity(Number(event.target.value))}/></label>
                     <button type="button" onClick={()=>navigator.clipboard?.writeText(JSON.stringify({device:selectedDeviceRecord?.name??null,fingerLayout,hudOpacity,controls:hudPositions,visible:hudVisible,aspect:hudAspect,grid:hudGrid},null,2))}>{lang==="ar"?"نسخ تخطيط HUD":"Copy HUD layout"}</button>
                   </div>
                 </div>
                 {selectedSensitivity&&<div className="opx-sensitivity-values">
                  {([{key:"general",label:"General",ar:"عام"},{key:"redDot",label:"Red Dot",ar:"النقطة الحمراء"},{key:"scope2x",label:"2X Scope",ar:"منظار 2X"},{key:"scope4x",label:"4X Scope",ar:"منظار 4X"},{key:"sniperScope",label:"Sniper Scope",ar:"منظار القناصة"},{key:"freeLook",label:"Free Look",ar:"النظرة الحرة"}] as const).map(item=><div className="opx-sensitivity-value opx-sensitivity-editor" key={item.key}><div className="opx-editor-label"><span>{lang==="ar"?item.ar:item.label}</span><b>{selectedSensitivity[item.key]}</b></div><input aria-label={lang==="ar"?item.ar:item.label} type="range" min="0" max="200" step="1" value={selectedSensitivity[item.key]} onChange={e=>setCustomSensitivity(current=>({...current,[item.key]:Number(e.target.value)}))}/><div className="opx-editor-scale"><small>0</small><small>200</small></div></div>)}
                </div>}
                <p className="opx-sensitivity-disclaimer">{lang==="ar"?"هذه قيم بداية تجريبية مولّدة بقواعد ثابتة من المواصفات المتاحة، وليست نتائج اختبار ميداني. ONE TAP يحافظ على General ≥ 185.":"Experimental starting values generated by deterministic rules from available specs, not field-tested results. ONE TAP enforces General ≥ 185."}</p>
                <div className="opx-editor-actions"><button type="button" className="opx-reset-profile" onClick={()=>setCustomSensitivity({})}>{lang==="ar"?"استعادة القيم الأصلية":"Reset generated values"}</button><button className="opx-copy-profile" onClick={()=>selectedSensitivity&&navigator.clipboard?.writeText(`OPTIX OPX / ${game==="ffmax"?"Free Fire MAX":"Free Fire"} / ${selectedDeviceRecord.name} / ${selectedProfile}\nFinger layout: ${fingerLayout}\nHUD opacity: ${hudOpacity}%\nHUD positions: ${JSON.stringify(hudPositions)}\nGeneral: ${selectedSensitivity.general}\nRed Dot: ${selectedSensitivity.redDot}\n2X Scope: ${selectedSensitivity.scope2x}\n4X Scope: ${selectedSensitivity.scope4x}\nSniper Scope: ${selectedSensitivity.sniperScope}\nFree Look: ${selectedSensitivity.freeLook}`)}>{lang==="ar"?"نسخ إعدادات الحساسية":"Copy sensitivity settings"}</button></div>
              </section><p className="detail-note">{selectedDeviceRecord.notes}</p><div className="device-sources"><b>{lang==="ar"?"مصادر الصور والمواصفات":"IMAGE & SPECIFICATION SOURCES"}</b>{deviceImageSources[selectedDeviceRecord.id]&&<a href={deviceImageSources[selectedDeviceRecord.id]} target="_blank" rel="noreferrer">{lang==="ar"?"مصدر صورة المنتج":"Product image source"}</a>}{selectedDeviceRecord.sources.map((source,index)=><a key={source.url+"-"+index} href={source.url} target="_blank" rel="noreferrer">{source.type==="official"?"Official source":"Secondary source"} · {source.fields.join(", ")}</a>)}</div></div>}
        </div>}
        <div className="device-footnote"><ShieldCheck size={16}/>{lang==="ar"?`الكتالوج يحتوي على ${devices.length} موديلًا. أضفنا صورًا مطابقة لمجموعة من الموديلات، وبقية الأجهزة تحمل علامة «الصورة قيد الإضافة» بدل عرض صورة هاتف غير صحيح.`:`${devices.length} models are catalogued. Model-specific product photos are currently available for a subset; remaining models are clearly marked PHOTO PENDING rather than showing an incorrect phone image.`}</div>
      </section>
      <section className="integrity-section" id="about"><div className="section-wrap integrity-inner"><div className="integrity-icon"><ShieldCheck size={30}/></div><div><span className="section-kicker">04 — OUR STANDARD</span><h2>{t.integrity}</h2><p>{t.integrityDesc}</p></div><div className="integrity-side"><span>DATA / 100%</span><b>NO GUESSWORK.</b><small>{t.statusDesc}</small></div></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Crosshair size={20}/></span><span>OPTIX <b>OPX</b><small>PLAY SMARTER. AIM BETTER.</small></span></a><span>{t.footer}</span><a href="#home" className="back-top">{lang==="ar"?"العودة للأعلى":"Back to top"} ↑</a></footer>
  </div>;
}
