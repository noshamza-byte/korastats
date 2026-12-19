(()=>{
const API="https://korastats-api.noshamzaff.workers.dev/matches";
let request=0;

function tr(ar,en,fr){
 return language==="ar"?ar:language==="fr"?fr:en;
}

function dateOf(d){
 const today=new Intl.DateTimeFormat("sv-SE",{
  timeZone:"Africa/Algiers"
 }).format(new Date());
 const x=new Date(today+"T12:00:00Z");
 x.setUTCDate(x.getUTCDate()+d);
 return x.toISOString().slice(0,10);
}

function el(tag,cls,text){
 const x=document.createElement(tag);
 x.className=cls;
 if(text!=null)x.textContent=text;
 return x;
}

function logo(url){
 const x=document.createElement("img");
 x.loading="lazy";
 x.width=25;
 x.height=25;
 x.alt="";
 x.style.objectFit="contain";
 if(url?.startsWith("https://media.api-sports.io/"))
  x.src=url;
 x.onerror=()=>x.remove();
 return x;
}

function team(t){
 const x=el("div","team");
 x.append(logo(t.logo),el("span","",t.name));
 return x;
}

function priority(l){
 if(l.country==="Algeria")return 0;
 if([1,2,3,4,6].includes(l.id))return 1;
 if([39,140,135,78,61].includes(l.id))return 2;
 if(["Egypt","Saudi-Arabia","Morocco","Tunisia","Qatar"].includes(l.country))return 3;
 return 4;
}

async function realGames(){
 const id=++request;
 const box=document.getElementById("games");
 if(!box)return;
 box.textContent=tr("جاري تحميل المباريات...","Loading matches...","Chargement...");

 try{
 const r=await fetch(API+"?date="+dateOf(day),{
  cache:"no-store"
 });
 if(!r.ok)throw Error();
 const data=await r.json();
 if(id!==request)return;
 box.replaceChildren();

 if(!data.available){
 box.textContent=tr(
 "البيانات غير متوفرة مؤقتاً",
 "Data temporarily unavailable",
 "Données temporairement indisponibles"
 );
 return;
 }

 const games=data.matches;
 if(!games.length){
 box.textContent=tr("لا توجد مباريات","No matches","Aucun match");
 return;
 }

 const groups=new Map();
 for(const m of games){
 const k=m.league.id;
 if(!groups.has(k))groups.set(k,[]);
 groups.get(k).push(m);
 }

 const sorted=[...groups.values()].sort((a,b)=>
 priority(a[0].league)-priority(b[0].league)
 );

 const count=el("p","",
 tr("عدد المباريات: ","Matches: ","Matchs : ")+games.length);
 count.style.cssText="color:#16c784;font-weight:bold;padding:10px";
 box.append(count);

 for(const group of sorted){
 const l=group[0].league;
 const title=el("div","league");
 title.style.cssText="display:flex;align-items:center;gap:10px;padding:14px;margin-top:12px;font-weight:bold;border-radius:12px;background:#16c78420";
 title.append(logo(l.logo),el("span","",l.country+" • "+l.name));
 box.append(title);

 group.sort((a,b)=>a.fixture.timestamp-b.fixture.timestamp);

 for(const m of group){
 const f=m.fixture;
 const s=f.status.short;
 const row=el("div","match");
 const 
