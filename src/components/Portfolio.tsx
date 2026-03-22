"use client";

import { useState, useEffect, useRef, CSSProperties, FC, RefObject } from "react";

interface Theme {
  bg:string;bg2:string;surface:string;surface2:string;surface3:string;
  border:string;borderHover:string;
  text:string;textSoft:string;muted:string;mutedLight:string;
  accent:string;accentDark:string;accent2:string;accent3:string;
  success:string;warning:string;
  glow:string;glow2:string;navBg:string;overlay:string;
  gridLine:string;inputBg:string;
}
interface Skill{name:string;pct:number;cat:string;color:string;}
interface TechItem{icon:string;label:string;bg:string;}
interface Project{id:number;title:string;sub:string;desc:string;long:string;tags:string[];cat:"mobile"|"web"|"fullstack";icon:string;grad:string;github:string;demo:string;stars:number;forks:number;}
interface ExperienceItem{role:string;org:string;date:string;type:"work"|"edu";icon:string;color:string;points:string[];}
interface StatItem{num:number;suf:string;label:string;icon:string;}
interface FormState{name:string;email:string;msg:string;}
interface FormErrors{name?:string;email?:string;msg?:string;}
interface StatCardProps{num:number;suf:string;label:string;icon:string;go:boolean;t:Theme;}
interface ModalProps{p:Project;onClose:()=>void;t:Theme;}

const NAV=["Home","About","Skills","Projects","Experience","Contact"];
const TYPED=["Full-Stack Developer","Mobile Developer","Flutter Expert","React Engineer","Problem Solver"];

const SKILLS:Skill[]=[
  {name:"Flutter ",pct:92,cat:"Mobile",color:"#818cf8"},
  {name:"Kotlin",pct:80,cat:"Mobile",color:"#a78bfa"},
  {name:"React.js",pct:88,cat:"Frontend",color:"#38bdf8"},
  {name:"Node.js",pct:85,cat:"Backend",color:"#34d399"},
  {name:"MongoDB",pct:80,cat:"Database",color:"#4ade80"},
  {name:"MySQL",pct:78,cat:"Database",color:"#fb923c"},
  {name:"Spring Boot",pct:72,cat:"Backend",color:"#f472b6"},
  {name:"Git / GitHub",pct:90,cat:"DevOps",color:"#94a3b8"},
];

const TECH:TechItem[]=[
  {icon:"📱",label:"Flutter",bg:"#e0e7ff"},{icon:"🤖",label:"Kotlin",bg:"#ede9fe"},
  {icon:"⚛️",label:"React",bg:"#e0f2fe"},{icon:"🟢",label:"Node.js",bg:"#dcfce7"},
  {icon:"🍃",label:"MongoDB",bg:"#d1fae5"},{icon:"🐬",label:"MySQL",bg:"#fff7ed"},
  {icon:"🌱",label:"Spring",bg:"#dcfce7"},{icon:"🐙",label:"GitHub",bg:"#f1f5f9"},
  {icon:"📬",label:"Postman",bg:"#fff7ed"},{icon:"🎨",label:"Figma",bg:"#fce7f3"}
];

const PROJECTS:Project[]=[
  {id:1,title:"ShopEase",sub:"E-Commerce Mobile App",
   desc:"Full-featured Flutter shopping app with BLoC, REST API, cart, wishlist, order tracking and Stripe payment gateway.",
   long:"Built with Flutter + BLoC, this app features product search & filtering, real-time cart sync, push notifications via Firebase, an admin dashboard, and 50ms response times thanks to optimised API calls and local caching.",
   tags:["Flutter","Node.js","MongoDB","BLoC","Stripe"],cat:"mobile",icon:"🛒",
   grad:"linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#4c1d95 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:48,forks:12},
  {id:2,title:"TaskFlow",sub:"Project Management Web App",
   desc:"React project management tool with drag-and-drop Kanban, team collaboration, real-time notifications and analytics.",
   long:"Kanban boards with react-beautiful-dnd, WebSocket real-time collaboration, RBAC, rich-text descriptions, file attachments, time-tracking, and weekly digest emails via Nodemailer.",
   tags:["React","Node.js","MySQL","Socket.io","JWT"],cat:"web",icon:"📋",
   grad:"linear-gradient(135deg,#0c4a6e 0%,#0e7490 50%,#0891b2 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:63,forks:21},
  {id:3,title:"HealthTrack",sub:"Fitness Tracking Android App",
   desc:"Kotlin Android app for fitness tracking with step counter, calorie logging, workout plans and health dashboards.",
   long:"Native Android with Kotlin + Jetpack Compose. Integrates Google Fit API, custom workout builder, macro tracker with barcode scanner, MPAndroidChart visualisations, and offline-first Room DB.",
   tags:["Kotlin","Firebase","Room DB","Jetpack Compose"],cat:"mobile",icon:"💪",
   grad:"linear-gradient(135deg,#14532d 0%,#166534 50%,#15803d 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:34,forks:8},
  {id:4,title:"DevConnect",sub:"Developer Networking API",
   desc:"Spring Boot REST API for a developer network with JWT auth, profile management, post feed and real-time messaging.",
   long:"Spring Boot microservice with JWT + refresh-token auth, Redis caching, paginated feed, GitHub OAuth, Neo4j follower graph, Swagger/OpenAPI docs. Deployed on AWS ECS.",
   tags:["Spring Boot","MySQL","Redis","JWT","AWS"],cat:"fullstack",icon:"🔗",
   grad:"linear-gradient(135deg,#3b0764 0%,#6b21a8 50%,#7c3aed 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:57,forks:19},
  {id:5,title:"BudgetBuddy",sub:"Personal Finance Flutter App",
   desc:"Flutter personal finance app. Track expenses, set budgets, visualise spending with beautiful interactive charts.",
   long:"Flutter + BLoC with multi-currency support, recurring transactions, budget alerts, CSV export, biometric lock, and fl_chart breakdowns.",
   tags:["Flutter","BLoC","SQLite","fl_chart"],cat:"mobile",icon:"💰",
   grad:"linear-gradient(135deg,#78350f 0%,#b45309 50%,#d97706 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:29,forks:7},
  {id:6,title:"Portfolio CMS",sub:"Full-Stack Content Platform",
   desc:"Full-stack CMS with React frontend and Node.js backend for portfolio items, blog posts and media assets.",
   long:"Headless CMS with React admin panel, Node.js/Express REST API, MongoDB GridFS, Markdown editor, SEO meta management, role-based editors, Cloudinary CDN.",
   tags:["React","Node.js","MongoDB","Cloudinary"],cat:"fullstack",icon:"🌐",
   grad:"linear-gradient(135deg,#1e3a5f 0%,#1d4ed8 50%,#2563eb 100%)",
   github:"https://github.com/abdulaowalasif",demo:"#",stars:41,forks:14},
];

const EXPERIENCE:ExperienceItem[]=[
  {role:"Full-Stack Developer",org:"Tech Startup – Remote",date:"Jan 2023 – Present",type:"work",icon:"💼",color:"#818cf8",
   points:["Led React + Node.js SaaS platform serving 10,000+ users","Reduced page load by 40% via code-splitting and CDN","Shipped 3 major feature releases on schedule","Mentored 2 junior developers"]},
  {role:"Flutter Mobile Developer",org:"Digital Agency – Freelance",date:"Jun 2022 – Dec 2022",type:"work",icon:"📱",color:"#38bdf8",
   points:["Delivered 5+ Flutter apps for fintech, health and e-commerce","Integrated BLoC, Stripe, Firebase and REST APIs","Maintained 4.8★ average App Store rating","Collaborated with designers via Figma"]},
  {role:"Backend Developer Intern",org:"Software House, Dhaka",date:"Jan 2021 – May 2022",type:"work",icon:"🖥️",color:"#34d399",
   points:["Built RESTful APIs with Spring Boot and MySQL","Achieved 85% test coverage with unit + integration tests","Participated in agile standups and sprint planning","Documented all APIs with Swagger"]},
  {role:"B.Sc. Computer Science",org:"University – Bangladesh",date:"2018 – 2022",type:"edu",icon:"🎓",color:"#fb923c",
   points:["Graduated with First Class Honours","Major: Software Engineering","Final project: Cross-platform delivery tracking system","Dean's List – 3 consecutive semesters"]},
];

const STATS:StatItem[]=[
  {num:3,suf:"+",label:"Years Experience",icon:"⚡"},
  {num:20,suf:"+",label:"Projects Delivered",icon:"🚀"},
  {num:15,suf:"+",label:"Happy Clients",icon:"🤝"},
  {num:8,suf:"+",label:"Technologies",icon:"🛠️"},
];

const DARK:Theme={
  bg:"#0a0a12",bg2:"#0f0f1a",surface:"#13131f",surface2:"#1a1a2e",surface3:"#1f1f35",
  border:"rgba(255,255,255,0.07)",borderHover:"rgba(255,255,255,0.15)",
  text:"#f0f0fa",textSoft:"#c8c8e0",muted:"#6b6b8a",mutedLight:"#8888aa",
  accent:"#7c73ff",accentDark:"#5b52e8",accent2:"#b49dff",accent3:"#38bdf8",
  success:"#4ade80",warning:"#fb923c",
  glow:"rgba(124,115,255,0.3)",glow2:"rgba(56,189,248,0.2)",
  navBg:"rgba(10,10,18,0.92)",overlay:"rgba(5,5,12,0.95)",
  gridLine:"rgba(255,255,255,0.03)",inputBg:"#13131f",
};
const LIGHT:Theme={
  bg:"#fafafe",bg2:"#f4f4fd",surface:"#ffffff",surface2:"#f0f0fc",surface3:"#e8e8f8",
  border:"rgba(0,0,0,0.07)",borderHover:"rgba(0,0,0,0.18)",
  text:"#0d0d20",textSoft:"#2a2a40",muted:"#606080",mutedLight:"#7878a0",
  accent:"#5b52e8",accentDark:"#4840c8",accent2:"#7c6fd6",accent3:"#0284c7",
  success:"#16a34a",warning:"#d97706",
  glow:"rgba(91,82,232,0.2)",glow2:"rgba(2,132,199,0.15)",
  navBg:"rgba(250,250,254,0.94)",overlay:"rgba(250,250,254,0.97)",
  gridLine:"rgba(0,0,0,0.04)",inputBg:"#ffffff",
};

const G=`
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Syne:wght@700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
::-webkit-scrollbar{width:5px;}
.about-grid{display:grid;grid-template-columns:1.1fr 0.9fr;gap:3.5rem;align-items:start;}
.stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.2rem;}
.tech-row{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center;margin-top:3rem;}
.proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem;}
.proj-tags{display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.7rem;}
.proj-body{padding:1.4rem;display:flex;flex-direction:column;flex:1;}
.proj-card-inner{display:flex;flex-direction:column;height:100%;}
.proj-thumb{height:180px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.proj-bg{position:absolute;inset:0;transition:transform .4s ease;}
.proj-card:hover .proj-bg{transform:scale(1.06);}
.proj-icon{font-size:3.5rem;position:relative;z-index:1;filter:drop-shadow(0 4px 24px rgba(0,0,0,.4));transition:transform .3s;}
.proj-card:hover .proj-icon{transform:scale(1.1) translateY(-4px);}
.contact-grid{display:grid;grid-template-columns:1fr 1.3fr;gap:4rem;align-items:start;}
.social-links{display:flex;flex-direction:column;gap:.7rem;margin-top:1.8rem;}
.footer-socials{display:flex;gap:.7rem;}
.nav-right{display:flex;align-items:center;gap:.7rem;}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.4rem;}
.timeline{position:relative;padding-left:2.5rem;}
.timeline-item{position:relative;margin-bottom:2rem;}
.tl-top{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:.5rem;margin-bottom:.3rem;}
.contact-form{display:flex;flex-direction:column;gap:1.1rem;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.form-group{display:flex;flex-direction:column;gap:.35rem;}
.proj-tabs{display:flex;gap:.5rem;margin-bottom:2rem;flex-wrap:wrap;}
.orb-ring{position:absolute;border-radius:50%;animation:spinOrb linear infinite;}
.orb-ring:nth-child(1){width:300px;height:300px;animation-duration:22s;border:1px solid rgba(124,115,255,.18);}
.orb-ring:nth-child(2){width:220px;height:220px;animation-duration:16s;animation-direction:reverse;border:1px solid rgba(56,189,248,.15);}
.orb-ring:nth-child(3){width:150px;height:150px;animation-duration:11s;border:1px solid rgba(180,157,255,.18);}
.orb-dot{position:absolute;width:8px;height:8px;border-radius:50%;top:-4px;left:50%;transform:translateX(-50%);}
.orb-float{animation:orbFloat 4.5s ease-in-out infinite;}
.skill-fill{height:100%;border-radius:99px;transition:width 1.4s cubic-bezier(.4,0,.2,1);}
.hover-card{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;}
.hover-card:hover{transform:translateY(-4px);}
.nav-underline{position:relative;}
.nav-underline::after{content:'';position:absolute;bottom:-4px;left:0;right:0;height:2px;border-radius:99px;transform:scaleX(0);transform-origin:left;transition:transform .25s ease;}
.nav-underline.nav-active::after,.nav-underline:hover::after{transform:scaleX(1);}
.modal-enter{animation:modalIn .28s cubic-bezier(.34,1.3,.64,1) both;}
.fi{opacity:0;transform:translateY(20px);transition:opacity .55s ease,transform .55s ease;}
.fi.vis{opacity:1;transform:none;}
.d1{transition-delay:.08s;}.d2{transition-delay:.16s;}.d3{transition-delay:.24s;}.d4{transition-delay:.32s;}
@keyframes fadeUp{from{opacity:0;transform:translateY(32px);}to{opacity:1;transform:none;}}
@keyframes spinOrb{to{transform:rotate(360deg);}}
@keyframes orbFloat{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-14px) scale(1.02);}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes pulse{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(.6);opacity:.4;}}
@keyframes modalIn{from{opacity:0;transform:scale(.94) translateY(20px);}to{opacity:1;transform:none;}}
.a0{animation:fadeUp .5s .0s ease both;}
.a1{animation:fadeUp .5s .1s ease both;}
.a2{animation:fadeUp .5s .22s ease both;}
.a3{animation:fadeUp .5s .34s ease both;}
.a4{animation:fadeUp .6s .46s ease both;}

/* ── TABLET ── */
@media(max-width:960px){
  .orbs-section{display:none!important;}
  .about-grid,.contact-grid{grid-template-columns:1fr!important;}
  .desktop-nav{display:none!important;}
  .form-row{grid-template-columns:1fr!important;}
}
@media(min-width:961px){.ham-btn{display:none!important;}}

/* ── MOBILE ── */
@media(max-width:600px){
  .sp{padding:3.5rem 1.1rem!important;}
  .hero-section{padding:5.5rem 1.1rem 2.5rem!important;min-height:auto!important;}
  .hero-name{font-size:2.5rem!important;letter-spacing:-1.5px!important;line-height:1.08!important;}
  .hero-typed-row{font-size:.95rem!important;margin:1rem 0 1.4rem!important;}
  .hero-btns{flex-direction:column!important;align-items:stretch!important;gap:.7rem!important;}
  .hero-btns a,.hero-btns button{text-align:center!important;justify-content:center!important;}
  .hero-socials{gap:.8rem!important;margin-top:1.5rem!important;}
  .sec-h2{font-size:1.75rem!important;letter-spacing:-.8px!important;}
  .proj-grid{grid-template-columns:1fr!important;}
  .skills-grid{grid-template-columns:1fr!important;}
  .stats-grid{grid-template-columns:1fr 1fr!important;}
  .about-card{padding:1.3rem!important;}
  .timeline{padding-left:1.6rem!important;}
  .tl-card{padding:1.1rem!important;}
  .proj-thumb{height:155px!important;}
  .proj-body{padding:1rem!important;}
  .contact-card{padding:1.3rem!important;}
  .proj-tabs{gap:.35rem!important;}
  .proj-tab-btn{padding:.38rem .75rem!important;font-size:.75rem!important;}
  .tech-chip{min-width:64px!important;padding:.9rem 1rem!important;}
  .modal-box{border-radius:16px!important;}
  .modal-thumb-box{height:160px!important;border-radius:16px 16px 0 0!important;}
  .modal-content{padding:1.2rem!important;}
  .footer-wrap{flex-direction:column!important;align-items:center!important;text-align:center!important;gap:.8rem!important;}
  .nav-name{display:none!important;}
  .stat-box-inner{padding:1rem .7rem!important;}
  .stat-num-text{font-size:1.8rem!important;}
  .tl-top{flex-direction:column!important;gap:.4rem!important;}
  .tl-dates{align-items:flex-start!important;}
  .social-row-item{padding:.7rem .8rem!important;}
}
@media(max-width:380px){
  .hero-name{font-size:2rem!important;}
  .sp{padding:3rem .9rem!important;}
}
`;

function useInView(thr=0.1):[RefObject<HTMLDivElement|null>,boolean]{
  const ref=useRef<HTMLDivElement|null>(null);
  const [vis,setVis]=useState(false);
  useEffect(()=>{
    const el=ref.current;
    if(!el)return;
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setVis(true);o.disconnect();}},{threshold:thr});
    o.observe(el);
    return()=>o.disconnect();
  },[thr]);
  return[ref,vis];
}

function useScrollSpy():string{
  const [active,setActive]=useState("home");
  useEffect(()=>{
    const o=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);});},{threshold:.25,rootMargin:"-60px 0px -40% 0px"});
    NAV.map(l=>l.toLowerCase()).forEach(id=>{const el=document.getElementById(id);if(el)o.observe(el);});
    return()=>o.disconnect();
  },[]);
  return active;
}

function useTyped(words:string[],speed=75):string{
  const [txt,setTxt]=useState("");
  const [wi,setWi]=useState(0);
  const [ci,setCi]=useState(0);
  const [del,setDel]=useState(false);
  useEffect(()=>{
    const w=words[wi];
    const delay=del?40:ci===w.length?1600:speed;
    const timer=setTimeout(()=>{
      if(!del&&ci===w.length){setDel(true);return;}
      if(del&&ci===0){setDel(false);setWi(i=>(i+1)%words.length);return;}
      setCi(i=>i+(del?-1:1));
      setTxt(w.slice(0,ci+(del?-1:1)));
    },delay);
    return()=>clearTimeout(timer);
  },[ci,del,wi,words,speed]);
  return txt;
}

function useCounter(target:number,go:boolean):number{
  const [n,setN]=useState(0);
  useEffect(()=>{
    if(!go)return;
    let v=0;
    const step=Math.ceil(target/45);
    const timer=setInterval(()=>{v+=step;if(v>=target){setN(target);clearInterval(timer);}else setN(v);},35);
    return()=>clearInterval(timer);
  },[target,go]);
  return n;
}

const StatCard:FC<StatCardProps>=({num,suf,label,icon,go,t})=>{
  const n=useCounter(num,go);
  return(
    <div className="stat-box-inner" style={{background:t.surface2,border:`1px solid ${t.border}`,borderRadius:16,padding:"1.4rem 1rem",textAlign:"center"}}>
      <div style={{fontSize:"1.5rem",marginBottom:".35rem"}}>{icon}</div>
      <div className="stat-num-text" style={{fontFamily:"'Syne',sans-serif",fontSize:"2.1rem",fontWeight:800,color:t.accent,lineHeight:1}}>{n}{suf}</div>
      <div style={{fontSize:".72rem",color:t.muted,marginTop:".4rem",letterSpacing:".5px",textTransform:"uppercase",fontWeight:600}}>{label}</div>
    </div>
  );
};

const Modal:FC<ModalProps>=({p,onClose,t})=>{
  useEffect(()=>{
    const h=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose();};
    document.addEventListener("keydown",h);
    document.body.style.overflow="hidden";
    return()=>{document.removeEventListener("keydown",h);document.body.style.overflow="";};
  },[onClose]);
  return(
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}}
      style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.78)",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"}}>
      <div className="modal-box modal-enter" style={{background:t.surface,border:`1px solid ${t.border}`,borderRadius:24,maxWidth:600,width:"100%",maxHeight:"92vh",overflow:"auto",position:"relative",boxShadow:"0 32px 80px rgba(0,0,0,.45)"}}>
        <div className="modal-thumb-box" style={{height:200,background:p.grad,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",borderRadius:"24px 24px 0 0",overflow:"hidden",flexShrink:0}}>
          <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.22)"}}/>
          <span style={{fontSize:"4.5rem",position:"relative",zIndex:1,filter:"drop-shadow(0 8px 24px rgba(0,0,0,.5))"}}>{p.icon}</span>
          <button onClick={onClose} style={{position:"absolute",top:"1rem",right:"1rem",background:"rgba(255,255,255,.15)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.25)",color:"#fff",width:36,height:36,borderRadius:"50%",cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>✕</button>
        </div>
        <div className="modal-content" style={{padding:"1.8rem"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem",marginBottom:"1.2rem"}}>
            <div>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:"1.5rem",fontWeight:800,color:t.text,letterSpacing:"-.5px"}}>{p.title}</h3>
              <p style={{color:t.accent2,fontWeight:600,fontSize:".85rem",marginTop:".2rem"}}>{p.sub}</p>
            </div>
            <div style={{display:"flex",gap:".6rem",flexWrap:"wrap"}}>
              <a href={p.github} target="_blank" rel="noreferrer" style={{background:t.accent,color:"#fff",padding:".4rem .9rem",borderRadius:8,fontSize:".78rem",fontWeight:700,textDecoration:"none",display:"flex",alignItems:"center",gap:".3rem"}}>🐙 Code</a>
              <a href={p.demo} style={{background:t.surface2,color:t.text,padding:".4rem .9rem",borderRadius:8,fontSize:".78rem",fontWeight:700,textDecoration:"none",display:"flex",alignItems:"center",gap:".3rem",border:`1px solid ${t.border}`}}>🚀 Demo</a>
            </div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:".4rem",marginBottom:"1.2rem"}}>
            {p.tags.map(tg=><span key={tg} style={{fontSize:".68rem",fontWeight:700,letterSpacing:".5px",textTransform:"uppercase",color:t.accent3,background:`${t.accent3}1a`,borderRadius:6,padding:".22rem .55rem"}}>{tg}</span>)}
          </div>
          <p style={{color:t.textSoft,lineHeight:1.9,fontSize:".9rem",marginBottom:"1.4rem"}}>{p.long}</p>
          <div style={{display:"flex",gap:"2rem",paddingTop:"1rem",borderTop:`1px solid ${t.border}`}}>
            <span style={{fontSize:".8rem",color:t.muted,display:"flex",alignItems:"center",gap:".35rem"}}>⭐ <strong style={{color:t.text}}>{p.stars}</strong> stars</span>
            <span style={{fontSize:".8rem",color:t.muted,display:"flex",alignItems:"center",gap:".35rem"}}>🍴 <strong style={{color:t.text}}>{p.forks}</strong> forks</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Portfolio(){
  const [dark,setDark]=useState<boolean>(true);
  const [menu,setMenu]=useState<boolean>(false);
  const [tab,setTab]=useState<string>("all");
  const [modal,setModal]=useState<Project|null>(null);
  const [form,setForm]=useState<FormState>({name:"",email:"",msg:""});
  const [errs,setErrs]=useState<FormErrors>({});
  const [sending,setSending]=useState<boolean>(false);
  const [sent,setSent]=useState<boolean>(false);
  const [toast,setToast]=useState<boolean>(false);
  const [statsRef,statsVis]=useInView(.2);
  const [skillRef,skillVis]=useInView(.06);
  const active=useScrollSpy();
  const typed=useTyped(TYPED);
  const t:Theme=dark?DARK:LIGHT;

  useEffect(()=>{document.body.style.overflow=(menu||modal)?"hidden":"";},[menu,modal]);

  useEffect(()=>{
    const els=document.querySelectorAll<HTMLElement>(".fi");
    const o=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("vis");});},{threshold:.06});
    els.forEach(el=>o.observe(el));
    return()=>o.disconnect();
  },[tab]);

  const validate=():FormErrors=>{
    const e:FormErrors={};
    if(!form.name.trim())e.name="Name is required";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))e.email="Valid email required";
    if(form.msg.trim().length<10)e.msg="At least 10 characters";
    return e;
  };

  const handleSubmit=(e:React.FormEvent<HTMLFormElement>):void=>{
    e.preventDefault();
    const ev=validate();
    if(Object.keys(ev).length){setErrs(ev);return;}
    setErrs({});setSending(true);
    setTimeout(()=>{setSending(false);setSent(true);setForm({name:"",email:"",msg:""});setToast(true);setTimeout(()=>{setToast(false);setSent(false);},4000);},1400);
  };

  const filtered:Project[]=tab==="all"?PROJECTS:PROJECTS.filter(p=>p.cat===tab);

  /* dynamic theme CSS injected at runtime */
  const dynCSS=`
    ::-webkit-scrollbar-thumb{background:${t.accent};border-radius:99px;}
    ::-webkit-scrollbar-track{background:${t.bg};}
    .nav-underline::after{background:${t.accent};}
    .tl-line{background:linear-gradient(to bottom,${t.accent},${t.accent3},transparent);}
    .proj-card:hover{border-color:${t.borderHover}!important;box-shadow:0 16px 50px ${t.glow}!important;}
    .hover-card:hover{border-color:${t.borderHover}!important;}
    .tech-chip:hover{border-color:${t.accent}!important;transform:translateY(-3px);}
    .social-row-item:hover{border-color:${t.borderHover}!important;background:${t.surface2}!important;}
    input::placeholder,textarea::placeholder{color:${t.muted};}
    input,textarea{color:${t.text};background:${t.inputBg};}
  `;

  const pill=(ac:boolean):CSSProperties=>({padding:".42rem 1rem",borderRadius:99,fontSize:".8rem",fontWeight:600,cursor:"pointer",border:`1px solid ${ac?t.accent:t.border}`,background:ac?t.accent:"transparent",color:ac?"#fff":t.muted,transition:"all .2s",boxShadow:ac?`0 0 18px ${t.glow}`:"none",fontFamily:"'Plus Jakarta Sans',sans-serif"});
  const btnP:CSSProperties={background:t.accent,color:"#fff",padding:".78rem 1.6rem",borderRadius:10,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:".9rem",textDecoration:"none",border:"none",cursor:"pointer",boxShadow:`0 4px 18px ${t.glow}`,transition:"all .22s",display:"inline-flex",alignItems:"center",gap:".4rem"};
  const btnG:CSSProperties={background:t.surface2,color:t.text,padding:".78rem 1.6rem",borderRadius:10,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:".9rem",textDecoration:"none",border:`1px solid ${t.border}`,cursor:"pointer",transition:"all .22s",display:"inline-flex",alignItems:"center",gap:".4rem"};
  const card:CSSProperties={background:t.surface,border:`1px solid ${t.border}`,borderRadius:20,padding:"1.8rem",position:"relative",overflow:"hidden"};
  const inp=(err?:string):CSSProperties=>({background:t.inputBg,border:`1.5px solid ${err?"#f87171":t.border}`,borderRadius:10,padding:".8rem 1rem",color:t.text,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:".9rem",outline:"none",width:"100%",transition:"border-color .18s"});
  const lbl:CSSProperties={display:"flex",alignItems:"center",gap:".6rem",marginBottom:".7rem"};
  const h2:CSSProperties={fontFamily:"'Syne',sans-serif",fontSize:"clamp(1.8rem,4vw,2.8rem)",fontWeight:800,letterSpacing:"-1.2px",lineHeight:1.12,color:t.text,marginBottom:"1rem"};

  return(
    <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",background:t.bg,color:t.text,minHeight:"100vh",overflowX:"hidden",transition:"background .3s,color .3s"}}>
      <style>{G}</style>
      <style>{dynCSS}</style>

      {/* TOAST */}
      <div style={{position:"fixed",bottom:"1.5rem",right:"1.2rem",zIndex:600,background:t.accent,color:"#fff",padding:".85rem 1.4rem",borderRadius:12,fontWeight:700,fontSize:".85rem",boxShadow:`0 12px 40px ${t.glow}`,transform:toast?"translateY(0)":"translateY(140px)",opacity:toast?1:0,transition:"all .4s cubic-bezier(.4,0,.2,1)",display:"flex",alignItems:"center",gap:".5rem",pointerEvents:"none",maxWidth:"calc(100vw - 2.4rem)"}}>
        ✅ Message sent! I&apos;ll reply soon.
      </div>

      {/* MODAL */}
      {modal&&<Modal p={modal} onClose={()=>setModal(null)} t={t}/>}

      {/* MOBILE MENU */}
      <div style={{position:"fixed",inset:0,zIndex:300,background:t.overlay,backdropFilter:"blur(24px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"1.8rem",transform:menu?"translateX(0)":"translateX(100%)",transition:"transform .32s cubic-bezier(.4,0,.2,1)"}}>
        {NAV.map(l=>(
          <a key={l} href={`#${l.toLowerCase()}`}
            style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(1.6rem,7vw,2.2rem)",fontWeight:800,textDecoration:"none",color:active===l.toLowerCase()?t.accent:t.text,letterSpacing:"-1px",transition:"color .2s"}}
            onClick={()=>setMenu(false)}>{l}</a>
        ))}
        <div style={{display:"flex",gap:".7rem",marginTop:".8rem"}}>
          {([["🐙","https://github.com/abdulaowalasif"],["💼","#"],["📧","mailto:asif@example.com"]] as [string,string][]).map(([ic,h])=>(
            <a key={ic} href={h} style={{width:44,height:44,background:t.surface2,border:`1px solid ${t.border}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",textDecoration:"none"}}>{ic}</a>
          ))}
        </div>
      </div>

      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:200,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"1rem 5vw",backdropFilter:"blur(28px)",background:t.navBg,borderBottom:`1px solid ${t.border}`,transition:"background .3s"}}>
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{background:"none",border:"none",cursor:"pointer",padding:0,display:"flex",alignItems:"center",gap:".5rem"}}>
          <div style={{width:34,height:34,borderRadius:10,background:`linear-gradient(135deg,${t.accent},${t.accent3})`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".85rem",color:"#fff",flexShrink:0,boxShadow:`0 4px 14px ${t.glow}`}}>AA</div>
          <span className="nav-name" style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.05rem",color:t.text,letterSpacing:"-.3px"}}>
            Abdul <span style={{color:t.accent}}>Asif</span>
          </span>
        </button>
        <ul className="desktop-nav" style={{display:"flex",gap:"1.8rem",listStyle:"none",alignItems:"center"}}>
          {NAV.map(l=>(
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className={`nav-underline${active===l.toLowerCase()?" nav-active":""}`}
                style={{fontSize:".82rem",fontWeight:600,textDecoration:"none",color:active===l.toLowerCase()?t.accent:t.muted,letterSpacing:".3px",transition:"color .2s",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{l}</a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button style={{background:t.surface2,border:`1px solid ${t.border}`,color:t.text,width:38,height:38,borderRadius:10,cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s",flexShrink:0}} onClick={()=>setDark(d=>!d)} title="Toggle theme">{dark?"☀️":"🌙"}</button>
          <button className="ham-btn" onClick={()=>setMenu(m=>!m)} style={{background:"none",border:"none",cursor:"pointer",padding:6,display:"flex",flexDirection:"column",gap:5}}>
            {([0,1,2] as const).map(i=>(
              <span key={i} style={{width:22,height:2,background:t.text,borderRadius:99,display:"block",transition:"all .28s cubic-bezier(.4,0,.2,1)",transform:menu&&i===0?"rotate(45deg) translate(5px,5px)":menu&&i===2?"rotate(-45deg) translate(5px,-5px)":"none",opacity:menu&&i===1?0:1}}/>
            ))}
          </button>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section id="home" className="hero-section" style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"7rem 5vw 4rem",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,zIndex:0,background:`radial-gradient(ellipse 70% 70% at 65% 40%,${t.glow} 0%,transparent 65%),radial-gradient(ellipse 45% 45% at 15% 75%,${t.glow2} 0%,transparent 60%)`}}/>
        <div style={{position:"absolute",inset:0,zIndex:0,backgroundImage:`linear-gradient(${t.gridLine} 1px,transparent 1px),linear-gradient(90deg,${t.gridLine} 1px,transparent 1px)`,backgroundSize:"56px 56px",maskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 75%)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:680,width:"100%"}}>
          <div className="a0" style={{display:"inline-flex",alignItems:"center",gap:".5rem",background:t.surface2,border:`1px solid ${t.border}`,borderRadius:99,padding:".38rem .9rem .38rem .55rem",fontSize:".76rem",color:t.accent2,fontWeight:600,marginBottom:"1.6rem"}}>
            <span style={{width:8,height:8,borderRadius:"50%",background:t.success,display:"inline-block",boxShadow:`0 0 8px ${t.success}`,animation:"pulse 2.2s infinite"}}/>
            Available for new projects
          </div>
          <h1 className="a1 hero-name" style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(2.6rem,7.5vw,5.8rem)",fontWeight:800,lineHeight:1.04,letterSpacing:"-2.5px",color:t.text}}>
            Abdul Aowal<br/><span style={{color:t.accent}}>Asif</span>
          </h1>
          <p className="a2 hero-typed-row" style={{fontSize:"clamp(1rem,2.5vw,1.3rem)",color:t.muted,margin:"1.3rem 0 1.8rem",lineHeight:1.7,fontWeight:300}}>
            <span style={{color:t.accent3,fontWeight:600}}>{typed}</span>
            <span style={{display:"inline-block",width:2,height:"1.1em",background:t.accent3,marginLeft:3,verticalAlign:"middle",animation:"blink 1s infinite"}}/>
            <br/>Crafting high-performance mobile apps and scalable web platforms — Flutter · React · Node.js
          </p>
          <div className="a3 hero-btns" style={{display:"flex",gap:".9rem",flexWrap:"wrap",alignItems:"center"}}>
            <a href="#projects" style={btnP}>View Projects ↗</a>
            <a href="#contact" style={btnG}>Let&apos;s Talk</a>
            <a href="#" style={{...btnG}}>📄 Resume</a>
          </div>
          <div className="a4 hero-socials" style={{display:"flex",gap:"1.2rem",marginTop:"2.2rem",flexWrap:"wrap"}}>
            {([["🐙","GitHub","https://github.com/abdulaowalasif"],["💼","LinkedIn","#"],["📧","Email","mailto:asif@example.com"]] as [string,string,string][]).map(([ic,lbl,href])=>(
              <a key={lbl} href={href} style={{display:"flex",alignItems:"center",gap:".4rem",color:t.muted,textDecoration:"none",fontSize:".82rem",fontWeight:500,transition:"color .2s"}}
                onMouseEnter={e=>(e.currentTarget.style.color=t.accent)}
                onMouseLeave={e=>(e.currentTarget.style.color=t.muted)}>
                {ic} {lbl}
              </a>
            ))}
          </div>
        </div>
        {/* Orbs — hidden on mobile via CSS */}
        <div className="orbs-section" style={{position:"absolute",right:"5vw",top:"50%",transform:"translateY(-50%)",width:340,height:340,display:"flex",alignItems:"center",justifyContent:"center",zIndex:1,pointerEvents:"none"}}>
          <div className="orb-ring"><div className="orb-dot" style={{background:t.accent,boxShadow:`0 0 10px ${t.accent}`}}/></div>
          <div className="orb-ring"><div className="orb-dot" style={{background:t.accent3,boxShadow:`0 0 10px ${t.accent3}`}}/></div>
          <div className="orb-ring"><div className="orb-dot" style={{background:t.accent2,boxShadow:`0 0 10px ${t.accent2}`}}/></div>
          <div className="orb-float" style={{width:120,height:120,borderRadius:"50%",background:`linear-gradient(135deg,${t.accent},${t.accent3})`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontSize:"2.2rem",fontWeight:800,color:"#fff",boxShadow:`0 0 70px ${t.glow}`}}>AA</div>
        </div>
        <div style={{position:"absolute",bottom:"1.5rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:".3rem",color:t.muted,animation:"fadeUp .6s 1.2s ease both",opacity:0}}>
          <span style={{fontSize:".65rem",letterSpacing:"2.5px",textTransform:"uppercase",fontWeight:600}}>Scroll</span>
          <span style={{animation:"orbFloat 2s ease-in-out infinite"}}>↓</span>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" className="sp" style={{padding:"7rem 5vw",background:t.surface}}>
        <div style={lbl}><span style={{width:28,height:3,background:t.accent,borderRadius:99,display:"inline-block"}}/><span style={{fontSize:".72rem",letterSpacing:"3px",textTransform:"uppercase",color:t.accent,fontWeight:700}}>Who I Am</span></div>
        <div className="about-grid">
          <div className="fi">
            <h2 className="sec-h2" style={h2}>Building digital products<br/>that <span style={{color:t.accent}}>matter</span></h2>
            <div className="about-card" style={{...card,marginTop:"1.5rem"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${t.accent},${t.accent3})`}}/>
              <p style={{color:t.textSoft,lineHeight:1.9,fontSize:".94rem",marginBottom:"1rem"}}>Hey! I&apos;m <strong style={{color:t.text}}>Abdul Aowal Asif</strong>, a passionate full-stack and mobile developer <strong style={{color:t.accent3}}></strong>.</p>
              <p style={{color:t.muted,lineHeight:1.9,fontSize:".94rem",marginBottom:"1rem"}}>I specialise in <strong style={{color:t.text}}>Flutter </strong> for mobile, <strong style={{color:t.text}}>React</strong> for web, and <strong style={{color:t.text}}>Node.js </strong> for backend APIs.</p>
              <p style={{color:t.muted,lineHeight:1.9,fontSize:".94rem"}}>Outside of work I contribute to open-source, write technical articles, and keep up with the latest in AI and developer tooling.</p>
              <div className="chips">
                {["Flutter ","Kotlin","React","Node.js","MongoDB","MySQL","Spring Boot","Git","Firebase","REST APIs"].map(k=>(
                  <span key={k} style={{background:t.surface2,border:`1px solid ${t.border}`,borderRadius:99,padding:".3rem .8rem",fontSize:".76rem",color:t.muted,fontWeight:500}}>{k}</span>
                ))}
              </div>
              <div style={{display:"flex",gap:".8rem",marginTop:"1.6rem",flexWrap:"wrap"}}>
                <a href="#contact" style={btnP}>Hire Me →</a>
                <a href="#" style={btnG}>Download CV 📄</a>
              </div>
            </div>
          </div>
          <div className="fi d2" ref={statsRef}>
            <div className="stats-grid">
              {STATS.map(x=><StatCard key={x.label} {...x} go={statsVis} t={t}/>)}
            </div>
            <div style={{...card,marginTop:"1.2rem"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${t.accent3},${t.accent})`}}/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                {([["🌏","Bangladesh","Based in"],["🌐","Remote Work","Open to"],["💬","EN / বাংলা","Languages"],["⚡","Fast Delivery","Approach"]] as [string,string,string][]).map(([ic,val,lb])=>(
                  <div key={lb} style={{display:"flex",alignItems:"center",gap:".6rem"}}>
                    <span style={{fontSize:"1.3rem",width:36,height:36,background:t.surface2,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{ic}</span>
                    <div>
                      <div style={{fontSize:".68rem",color:t.muted,letterSpacing:".5px",textTransform:"uppercase",fontWeight:600}}>{lb}</div>
                      <div style={{fontSize:".86rem",color:t.text,fontWeight:600}}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SKILLS ══ */}
      <section id="skills" className="sp" style={{padding:"7rem 5vw"}} ref={skillRef}>
        <div style={lbl}><span style={{width:28,height:3,background:t.accent,borderRadius:99,display:"inline-block"}}/><span style={{fontSize:".72rem",letterSpacing:"3px",textTransform:"uppercase",color:t.accent,fontWeight:700}}>Expertise</span></div>
        <h2 className="fi sec-h2" style={h2}>Technical <span style={{color:t.accent}}>Skills</span></h2>
        <p className="fi d1" style={{color:t.muted,maxWidth:500,lineHeight:1.8,fontSize:".95rem",marginBottom:"2.5rem"}}>Technologies I work with daily across mobile, web, and backend development.</p>
        <div className="skills-grid">
          {SKILLS.map((sk,i)=>(
            <div key={sk.name} className={`hover-card fi d${Math.min(i%4+1,4)}`} style={{background:t.surface,border:`1px solid ${t.border}`,borderRadius:16,padding:"1.3rem 1.4rem",transition:"all .25s"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".5rem"}}>
                <span style={{fontWeight:700,fontSize:".92rem",color:t.text}}>{sk.name}</span>
                <span style={{fontSize:".78rem",color:sk.color,fontWeight:700,background:`${sk.color}18`,padding:".18rem .55rem",borderRadius:99}}>{sk.pct}%</span>
              </div>
              <div style={{height:7,background:t.surface2,borderRadius:99,overflow:"hidden",marginBottom:".45rem"}}>
                <div className="skill-fill" style={{width:skillVis?`${sk.pct}%`:"0%",height:"100%",background:`linear-gradient(90deg,${sk.color},${sk.color}aa)`}}/>
              </div>
              <span style={{fontSize:".66rem",color:t.muted,letterSpacing:"1px",textTransform:"uppercase",fontWeight:600}}>{sk.cat}</span>
            </div>
          ))}
        </div>
        <div className="tech-row">
          {TECH.map(ti=>(
            <div key={ti.label} className="tech-chip fi" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:".4rem",background:dark?t.surface:ti.bg,border:`1px solid ${t.border}`,borderRadius:14,padding:"1rem 1.2rem",transition:"all .22s",minWidth:72,cursor:"default"}}>
              <span style={{fontSize:"1.6rem"}}>{ti.icon}</span>
              <p style={{fontSize:".68rem",color:t.muted,fontWeight:600}}>{ti.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PROJECTS ══ */}
      <section id="projects" className="sp" style={{padding:"7rem 5vw",background:t.surface}}>
        <div style={lbl}><span style={{width:28,height:3,background:t.accent,borderRadius:99,display:"inline-block"}}/><span style={{fontSize:".72rem",letterSpacing:"3px",textTransform:"uppercase",color:t.accent,fontWeight:700}}>Portfolio</span></div>
        <h2 className="fi sec-h2" style={h2}>Featured <span style={{color:t.accent}}>Projects</span></h2>
        <p className="fi d1" style={{color:t.muted,maxWidth:460,lineHeight:1.8,fontSize:".95rem",marginBottom:"1.8rem"}}>Click a card to see full details, stack breakdown, and links.</p>
        <div className="proj-tabs">
          {([["all","✦ All"],["mobile","📱 Mobile"],["web","🌐 Web"],["fullstack","⚡ Full-Stack"]] as [string,string][]).map(([v,l])=>(
            <button key={v} className="proj-tab-btn" style={pill(tab===v)} onClick={()=>setTab(v)}>{l}</button>
          ))}
        </div>
        <div className="proj-grid">
          {filtered.map((p,i)=>(
            <div key={p.id} className={`proj-card hover-card fi d${Math.min(i%4+1,4)}`}
              style={{background:t.bg,border:`1px solid ${t.border}`,borderRadius:20,overflow:"hidden",cursor:"pointer",transition:"all .25s"}}
              onClick={()=>setModal(p)}>
              <div className="proj-card-inner">
                <div className="proj-thumb">
                  <div className="proj-bg" style={{background:p.grad,position:"absolute",inset:0}}/>
                  <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.18)"}}/>
                  <span className="proj-icon">{p.icon}</span>
                  <div style={{position:"absolute",top:".7rem",right:".7rem",background:"rgba(0,0,0,.48)",backdropFilter:"blur(6px)",borderRadius:6,padding:".18rem .55rem",fontSize:".64rem",color:"rgba(255,255,255,.9)",fontWeight:700,textTransform:"uppercase"}}>{p.cat}</div>
                </div>
                <div className="proj-body">
                  <div className="proj-tags">{p.tags.slice(0,3).map(tg=><span key={tg} style={{fontSize:".65rem",fontWeight:700,textTransform:"uppercase",color:t.accent3,background:`${t.accent3}18`,borderRadius:5,padding:".18rem .5rem"}}>{tg}</span>)}</div>
                  <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:"1.05rem",fontWeight:800,color:t.text,marginBottom:".2rem"}}>{p.title}</h3>
                  <p style={{fontSize:".76rem",color:t.accent2,fontWeight:600,marginBottom:".6rem"}}>{p.sub}</p>
                  <p style={{fontSize:".83rem",color:t.muted,lineHeight:1.7,marginBottom:"1rem",flex:1}}>{p.desc}</p>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:".8rem",borderTop:`1px solid ${t.border}`}}>
                    <div style={{display:"flex",gap:".9rem"}}>
                      <span style={{fontSize:".73rem",color:t.muted}}>⭐ <strong style={{color:t.textSoft}}>{p.stars}</strong></span>
                      <span style={{fontSize:".73rem",color:t.muted}}>🍴 <strong style={{color:t.textSoft}}>{p.forks}</strong></span>
                    </div>
                    <span style={{fontSize:".76rem",color:t.accent,fontWeight:600}}>View →</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ EXPERIENCE ══ */}
      <section id="experience" className="sp" style={{padding:"7rem 5vw"}}>
        <div style={lbl}><span style={{width:28,height:3,background:t.accent,borderRadius:99,display:"inline-block"}}/><span style={{fontSize:".72rem",letterSpacing:"3px",textTransform:"uppercase",color:t.accent,fontWeight:700}}>Journey</span></div>
        <h2 className="fi sec-h2" style={h2}>Experience & <span style={{color:t.accent}}>Education</span></h2>
        <p className="fi d1" style={{color:t.muted,maxWidth:460,lineHeight:1.8,fontSize:".95rem",marginBottom:"2.8rem"}}>My professional path and academic background.</p>
        <div className="timeline">
          <div className="tl-line" style={{position:"absolute",left:0,top:0,bottom:0,width:2,borderRadius:99}}/>
          {EXPERIENCE.map((ex,i)=>(
            <div key={ex.role} className={`timeline-item fi d${Math.min(i+1,4)}`}>
              <div style={{position:"absolute",left:"-2.55rem",top:".5rem",width:16,height:16,borderRadius:"50%",background:ex.color,border:`3px solid ${t.bg}`,boxShadow:`0 0 14px ${ex.color}88`,zIndex:1}}/>
              <div className="tl-card hover-card" style={{background:t.surface,border:`1px solid ${t.border}`,borderRadius:18,padding:"1.5rem",transition:"all .25s"}}>
                <div className="tl-top">
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem"}}>
                      <span style={{fontSize:"1.05rem"}}>{ex.icon}</span>
                      <span style={{fontFamily:"'Syne',sans-serif",fontSize:".98rem",fontWeight:800,color:t.text}}>{ex.role}</span>
                    </div>
                    <p style={{fontSize:".82rem",color:ex.color,fontWeight:600}}>{ex.org}</p>
                  </div>
                  <div className="tl-dates" style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:".4rem"}}>
                    <span style={{fontSize:".7rem",color:t.accent,background:`${t.accent}18`,padding:".18rem .7rem",borderRadius:99,fontWeight:600,whiteSpace:"nowrap"}}>{ex.date}</span>
                    <span style={{fontSize:".62rem",fontWeight:700,textTransform:"uppercase",color:ex.type==="work"?t.accent:t.accent3,background:ex.type==="work"?`${t.accent}15`:`${t.accent3}15`,padding:".12rem .55rem",borderRadius:4}}>{ex.type==="work"?"Work":"Education"}</span>
                  </div>
                </div>
                <ul style={{paddingLeft:0,listStyle:"none",marginTop:".8rem",display:"flex",flexDirection:"column",gap:".4rem"}}>
                  {ex.points.map((pt,pi)=>(
                    <li key={pi} style={{display:"flex",alignItems:"flex-start",gap:".5rem",fontSize:".84rem",color:t.muted,lineHeight:1.65}}>
                      <span style={{color:ex.color,flexShrink:0}}>▸</span><span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="sp" style={{padding:"7rem 5vw",background:t.surface}}>
        <div style={lbl}><span style={{width:28,height:3,background:t.accent,borderRadius:99,display:"inline-block"}}/><span style={{fontSize:".72rem",letterSpacing:"3px",textTransform:"uppercase",color:t.accent,fontWeight:700}}>Get In Touch</span></div>
        <div className="contact-grid">
          <div className="fi">
            <h2 className="sec-h2" style={h2}>Let&apos;s build something<br/><span style={{color:t.accent}}>great together</span></h2>
            <p style={{color:t.muted,lineHeight:1.85,fontSize:".94rem",marginTop:".8rem",marginBottom:"1.5rem"}}>Have a project, job opportunity, or just want to say hello? I&apos;d love to hear from you.</p>
            <div style={{...card,padding:"1.2rem",marginBottom:"1.3rem",background:t.surface2}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".5rem"}}>
                <div style={{display:"flex",alignItems:"center",gap:".6rem"}}>
                  <span style={{width:10,height:10,borderRadius:"50%",background:t.success,boxShadow:`0 0 10px ${t.success}`,display:"inline-block",animation:"pulse 2s infinite"}}/>
                  <span style={{color:t.text,fontSize:".9rem",fontWeight:600}}>Available for projects</span>
                </div>
                <span style={{fontSize:".7rem",color:t.muted,background:t.surface3,padding:".18rem .65rem",borderRadius:99,fontWeight:600}}>Open to work</span>
              </div>
            </div>
            <div className="social-links">
              {([["🐙","GitHub","github.com/abdulaowalasif","https://github.com/abdulaowalasif"],["💼","LinkedIn","linkedin.com/in/abdulaowalasif","#"],["📧","Email","asif@example.com","mailto:asif@example.com"]] as [string,string,string,string][]).map(([ic,lb,disp,href])=>(
                <a key={lb} className="social-row-item" href={href}
                  style={{display:"flex",alignItems:"center",gap:".8rem",textDecoration:"none",padding:".85rem .9rem",borderRadius:12,border:`1px solid ${t.border}`,background:t.bg,transition:"all .2s"}}>
                  <span style={{fontSize:"1.2rem",width:38,height:38,background:t.surface2,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{ic}</span>
                  <div>
                    <div style={{fontSize:".68rem",color:t.muted,fontWeight:600,textTransform:"uppercase"}}>{lb}</div>
                    <div style={{fontSize:".86rem",color:t.text,fontWeight:500,marginTop:".1rem"}}>{disp}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="fi d2">
            <div className="contact-card" style={card}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${t.accent},${t.accent3})`}}/>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.1rem",color:t.text,marginBottom:"1.5rem"}}>Send a Message</h3>
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label style={{fontSize:".76rem",color:t.muted,fontWeight:600,textTransform:"uppercase"}}>Your Name *</label>
                    <input style={inp(errs.name)} placeholder="Abdul Aowal Asif" value={form.name}
                      onChange={e=>{setForm({...form,name:e.target.value});if(errs.name)setErrs({...errs,name:undefined});}}
                      onFocus={e=>{e.target.style.borderColor=t.accent;e.target.style.boxShadow=`0 0 0 3px ${t.glow}`;}}
                      onBlur={e=>{e.target.style.borderColor=errs.name?"#f87171":t.border;e.target.style.boxShadow="none";}}/>
                    {errs.name&&<span style={{fontSize:".73rem",color:"#f87171"}}>{errs.name}</span>}
                  </div>
                  <div className="form-group">
                    <label style={{fontSize:".76rem",color:t.muted,fontWeight:600,textTransform:"uppercase"}}>Email *</label>
                    <input type="email" style={inp(errs.email)} placeholder="you@example.com" value={form.email}
                      onChange={e=>{setForm({...form,email:e.target.value});if(errs.email)setErrs({...errs,email:undefined});}}
                      onFocus={e=>{e.target.style.borderColor=t.accent;e.target.style.boxShadow=`0 0 0 3px ${t.glow}`;}}
                      onBlur={e=>{e.target.style.borderColor=errs.email?"#f87171":t.border;e.target.style.boxShadow="none";}}/>
                    {errs.email&&<span style={{fontSize:".73rem",color:"#f87171"}}>{errs.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label style={{fontSize:".76rem",color:t.muted,fontWeight:600,textTransform:"uppercase"}}>Message *</label>
                  <textarea rows={5} style={{...inp(errs.msg),resize:"none"}} placeholder="Tell me about your project..." value={form.msg}
                    onChange={e=>{setForm({...form,msg:e.target.value});if(errs.msg)setErrs({...errs,msg:undefined});}}
                    onFocus={e=>{e.target.style.borderColor=t.accent;e.target.style.boxShadow=`0 0 0 3px ${t.glow}`;}}
                    onBlur={e=>{e.target.style.borderColor=errs.msg?"#f87171":t.border;e.target.style.boxShadow="none";}}/>
                  {errs.msg&&<span style={{fontSize:".73rem",color:"#f87171"}}>{errs.msg}</span>}
                </div>
                <button type="submit" disabled={sending||sent} style={{...btnP,width:"100%",justifyContent:"center",padding:"1rem",opacity:(sending||sent)?.75:1,cursor:(sending||sent)?"not-allowed":"pointer"}}>
                  {sending?"⏳ Sending…":sent?"✅ Sent!":"Send Message →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="footer-wrap" style={{background:t.bg,borderTop:`1px solid ${t.border}`,padding:"2rem 5vw",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
          <div style={{width:32,height:32,borderRadius:8,background:`linear-gradient(135deg,${t.accent},${t.accent3})`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".8rem",color:"#fff",flexShrink:0}}>AA</div>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:".92rem",color:t.text}}>Abdul Aowal Asif</div>
            <p style={{color:t.muted,fontSize:".73rem"}}>© {new Date().getFullYear()} · Full-Stack & Mobile Developer</p>
          </div>
        </div>
        <div className="footer-socials">
          {([["🐙","https://github.com/abdulaowalasif"],["💼","#"],["📧","mailto:asif@example.com"]] as [string,string][]).map(([ic,href],i)=>(
            <a key={i} href={href} style={{width:36,height:36,borderRadius:9,background:t.surface,border:`1px solid ${t.border}`,display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none",fontSize:".88rem",transition:"all .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=t.accent;e.currentTarget.style.background=t.surface2;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=t.border;e.currentTarget.style.background=t.surface;}}>{ic}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}