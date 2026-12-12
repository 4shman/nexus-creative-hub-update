const $=s=>document.querySelector(s);
window.DICT={
 en:{title:"Atelier Library",search:"Search assets",none:"No assets found.",res:"Resolution",size:"File size",fmt:"Format",get:"Download SVG",close:"Close",fav:"Add to favorites",faved:"Remove from favorites",
  v_discover:"Discover",v_mine:"My assets",v_fav:"Favorites",v_brand:"Brand system",v_mobile:"Mobile app",v_campaign:"Campaign",
  p_all:"All",p_ui:"Interface",p_3d:"3D forms",p_vector:"Vector",k_ui:"Interface kit",k_3d:"3D form",k_vector:"Vector pattern"},
 id:{title:"Atelier Library",search:"Cari aset",none:"Aset tidak ditemukan.",res:"Resolusi",size:"Ukuran file",fmt:"Format",get:"Unduh SVG",close:"Tutup",fav:"Tambah ke favorit",faved:"Hapus dari favorit",
  v_discover:"Jelajahi",v_mine:"Aset saya",v_fav:"Favorit",v_brand:"Sistem brand",v_mobile:"Aplikasi mobile",v_campaign:"Kampanye",
  p_all:"Semua",p_ui:"Antarmuka",p_3d:"Bentuk 3D",p_vector:"Vektor",k_ui:"Kit antarmuka",k_3d:"Bentuk 3D",k_vector:"Pola vektor"}
};
const A=[
 {id:1,t:"Dashboard Interface Kit",cat:"ui",col:"mobile",mine:1,h:300},{id:2,t:"Orbit Study",cat:"3d",col:"brand",mine:0,h:400},
 {id:3,t:"Wireframe Library",cat:"ui",col:"",mine:0,h:360},{id:4,t:"Tideline Pattern",cat:"vector",col:"brand",mine:1,h:260},
 {id:5,t:"Sphere Cluster",cat:"3d",col:"campaign",mine:0,h:440},{id:6,t:"Checkout Flow Screens",cat:"ui",col:"mobile",mine:1,h:420},
 {id:7,t:"Swell Lines",cat:"vector",col:"brand",mine:0,h:300},{id:8,t:"Night Market Scene",cat:"3d",col:"campaign",mine:1,h:340},
 {id:9,t:"Settings Panel Concepts",cat:"ui",col:"",mine:0,h:280},{id:10,t:"Horizon Gradient",cat:"vector",col:"campaign",mine:0,h:380},
 {id:11,t:"Glass Forms",cat:"3d",col:"",mine:0,h:320},{id:12,t:"Onboarding Screens",cat:"ui",col:"mobile",mine:1,h:400}
];
const PAL=[["#0a2230","#e8912d","#cfe0e1"],["#1e3a48","#f4b24f","#eef3f2"],["#8f4e0b","#0a2230","#e0eae9"],["#3f6b8a","#e8912d","#eef3f2"],["#2b3a4a","#d8cfb8","#f4b24f"]];
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function art(a){
 const r=rng(a.id*7919),[c1,c2,c3]=PAL[a.id%PAL.length],w=400,h=a.h;let b=`<rect width="${w}" height="${h}" fill="${c1}"/>`;
 if(a.cat==="ui"){b+=`<rect x="24" y="24" width="${w-48}" height="40" rx="10" fill="${c3}" opacity=".9"/>`;const u=(h-110)/5;for(let i=0;i<5;i++)b+=`<rect x="24" y="${84+i*u}" width="${100+r()*230}" height="${u-14}" rx="8" fill="${i%2?c2:c3}" opacity="${(.5+r()*.5).toFixed(2)}"/>`}
 else if(a.cat==="3d"){for(let i=0;i<4;i++){const id=`g${a.id}_${i}`;b+=`<defs><radialGradient id="${id}" cx="35%" cy="30%"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${i%2?c2:c3}" stop-opacity=".25"/></radialGradient></defs><circle cx="${(r()*w).toFixed(0)}" cy="${(r()*h).toFixed(0)}" r="${(60+r()*110).toFixed(0)}" fill="url(#${id})"/>`}}
 else{for(let i=0;i<5;i++){const y=h*(.2+i*.15);b+=`<path d="M0 ${y} C ${w*.25} ${y-60*r()-20}, ${w*.6} ${y+60*r()+20}, ${w} ${y-30+r()*60} V${h} H0Z" fill="${i%2?c2:c3}" opacity="${(.35+r()*.4).toFixed(2)}"/>`}}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${b}</svg>`;
}
const VIEWS=["discover","mine","fav","brand","mobile","campaign"];
let view="discover",pill="all",q="",favs=new Set([2,5,12]),cur=null;
function nav(){$("#nav").innerHTML=VIEWS.map((v,i)=>(i===3?"<hr>":"")+`<button data-v="${v}" aria-pressed="${v===view}">${I.t("v_"+v)}</button>`).join("")}
function pills(){$("#pills").innerHTML=["all","ui","3d","vector"].map(p=>`<button data-p="${p}" aria-pressed="${p===pill}">${I.t("p_"+p)}</button>`).join("")}
function grid(){
 const list=A.filter(a=>(pill==="all"||a.cat===pill)&&a.t.toLowerCase().includes(q)&&(view==="discover"||(view==="mine"?a.mine:view==="fav"?favs.has(a.id):a.col===view)));
 $("#ttl").textContent=I.t("v_"+view);
 $("#grid").innerHTML=list.map(a=>`<div class="tile"><button class="open" data-o="${a.id}">${art(a)}<div class="cap"><b>${a.t}</b><span>${I.t("k_"+a.cat)}</span></div></button><button class="heart" data-h="${a.id}" aria-pressed="${favs.has(a.id)}" aria-label="${I.t("fav")}">♥</button></div>`).join("");
 $("#none").hidden=list.length>0;
}
function dlg(){const a=cur,s=art(a);$("#dart").innerHTML=s;$("#dt").textContent=a.t;$("#dc").textContent=I.t("k_"+a.cat);$("#dr").textContent=`${400*4} × ${a.h*4}`;$("#dz").textContent=(new Blob([s]).size/1024).toFixed(1)+" KB";$("#fav").textContent=I.t(favs.has(a.id)?"faved":"fav")}
function toggle(id){favs.has(id)?favs.delete(id):favs.add(id)}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.v){view=d.v;nav();grid()}else if(d.p){pill=d.p;pills();grid()}
 else if(d.h){toggle(+d.h);grid()}
 else if(d.o){cur=A.find(a=>a.id==d.o);dlg();$("#dlg").showModal()}
 else if(b.id==="fav"){toggle(cur.id);dlg();grid()}
 else if(b.id==="x")$("#dlg").close();
 else if(b.id==="get"){const u=URL.createObjectURL(new Blob([art(cur)],{type:"image/svg+xml"})),l=document.createElement("a");l.href=u;l.download=cur.t.toLowerCase().replace(/\s+/g,"-")+".svg";l.click();URL.revokeObjectURL(u)}
});
$("#dlg").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$("#q").oninput=e=>{q=e.target.value.toLowerCase().trim();grid()};
window.onLang=()=>{nav();pills();grid();if(cur)dlg()};
