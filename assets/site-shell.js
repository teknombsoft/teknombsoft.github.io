(()=>{const SUPABASE_URL="https://ebzjskccvyzpvcgwugqg.supabase.co";const SUPABASE_KEY="sb_publishable_ga4wafqt2xF3BX8zKmWMTg_JExfurDB";let client=null,ready=false,profileMenuOpen=false;const top=()=>document.querySelector(".tm-topbar");function initShell(){
 const existingSide=document.querySelector(".tm-sidebar");
 const existingBar=document.querySelector(".tm-topbar");
 const existingOverlay=document.querySelector(".tm-overlay");
 if(!existingSide){
  const links=[["⌂","Ana Sayfa","/"],["▣","Hakkımızda","/hakkimizda.html"],["⌘","Yazılım ve Web Çözümleri","/yazilim.html"],["▣","Mobil Uygulamalar","/mobil-uygulamalar.html"],["✧","Yapay Zekâ","/yapay-zeka.html"],["✦","TeknoGPT","/tekno-gpt.html"],["▤","Dijital Merkez","/dijital-merkez.html"],["＋","Site Kurucu","/site-kurucu.html"],["⌖","TeknoMB Navi","/navigasyon.html"],["₺","Gelir-Gider Takibi","/gelir-gider.html"],["☾","Seheriz Namaz Vakti","/#seheriz"],["▣","MB Gazetesi","/gazete.html"],["♫","MB Radyo","/mb-radyo.html"],["▶","MB Kanal","/mb-kanal.html"],["✉","İletişim","/#iletisim"]];
  const side=document.createElement("aside");side.className="tm-sidebar";side.setAttribute("aria-label","Ana gezinme");
  side.innerHTML='<a class="tm-brand" href="/"><span class="tm-brand-mark">T</span><span><strong>TEKNOMB SOFT</strong><small>YAZILIM · TEKNOLOJİ</small></span></a><div class="tm-nav-label">ANA MENÜ</div><nav class="tm-nav">'+links.map(([ico,label,url])=>'<a href="'+url+'"'+(location.pathname===url?' class="tm-active"':'')+'><span class="tm-ico">'+ico+'</span>'+label+'</a>').join("")+'</nav><div class="tm-sidebar-foot">TeknoMB Soft<br>Yazılım • Teknoloji • Yapay Zekâ</div>';
  document.body.prepend(side);
 }
 if(!existingBar){
  const bar=document.createElement("header");bar.className="tm-topbar";
  bar.innerHTML='<button class="tm-menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false">☰</button><div class="tm-topbar-title"><strong>TEKNOMB SOFT</strong><small>Dijital hizmetler ve yazılım</small></div><div class="tm-top-actions"></div>';
  document.body.prepend(bar);
 }
 if(!existingOverlay){const overlay=document.createElement("div");overlay.className="tm-overlay";overlay.setAttribute("aria-hidden","true");document.body.prepend(overlay);}
 if(!document.documentElement.dataset.tmMenuEvents){
  document.addEventListener("click",event=>{
   const toggle=event.target.closest?.(".tm-menu-toggle");
   if(toggle){
    event.preventDefault();
    const open=!document.body.classList.contains("tm-menu-open");
    document.body.classList.toggle("tm-menu-open",open);
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Menüyü kapat":"Menüyü aç");
    return;
   }
   if(event.target.closest?.(".tm-overlay")||event.target.closest?.(".tm-sidebar a")){
    document.body.classList.remove("tm-menu-open");
    const button=document.querySelector(".tm-menu-toggle");
    if(button){button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Menüyü aç");}
   }
  },true);
  document.documentElement.dataset.tmMenuEvents="ready";
 }
}
function initials(user){const n=String(user?.user_metadata?.full_name||user?.user_metadata?.name||user?.email||"Ü").trim();return n.split(/[\s@._-]+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toLocaleUpperCase("tr-TR")||"Ü"}function paint(user){const host=top()?.querySelector(".tm-top-actions");if(!host)return;const name=String(user?.user_metadata?.full_name||user?.user_metadata?.name||"").trim();if(user){host.innerHTML='<a class="tm-admin" href="/admin.html">⚙ Yönetim</a><div class="tm-profile-wrap"><button class="tm-profile-button" type="button" aria-expanded="'+profileMenuOpen+'"><span class="tm-avatar">'+initials(user)+'</span><span class="tm-profile-copy"><strong>'+escapeText(name||"Hesabım")+'</strong><small>Oturum açık</small></span><span aria-hidden="true">⌄</span></button><div class="tm-profile-menu" '+(profileMenuOpen?'':'hidden')+'><div class="tm-profile-email">'+escapeText(user.email||"")+'</div><a href="/#uyelik">Profilimi aç</a><button type="button" class="tm-logout">Güvenli çıkış</button></div></div>';}else{host.innerHTML='<a class="tm-admin" href="/admin.html">⚙ Yönetim</a><a class="tm-account" href="/#uyelik"><span class="tm-avatar">T</span> Üye Girişi</a>';}const b=host.querySelector(".tm-profile-button");if(b)b.addEventListener("click",()=>{profileMenuOpen=!profileMenuOpen;paint(window.__tmCurrentUser||null)});const out=host.querySelector(".tm-logout");if(out)out.addEventListener("click",async()=>{out.disabled=true;out.textContent="Çıkış yapılıyor…";const {error}=await client.auth.signOut();if(error){out.disabled=false;out.textContent="Tekrar dene";alert("Çıkış yapılamadı: "+error.message)}else{profileMenuOpen=false;location.href="/";}});window.__tmCurrentUser=user||null;document.documentElement.dataset.tmAuth=user?"signed-in":"signed-out";}function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}function loadSdk(){return new Promise((resolve,reject)=>{if(window.supabase?.createClient)return resolve();const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";s.onload=resolve;s.onerror=()=>reject(new Error("Supabase kitaplığı yüklenemedi."));document.head.append(s)})}async function start(){try{initShell();await loadSdk();client=window.__tmSupabaseClient||window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);window.__tmSupabaseClient=client;const {data,error}=await client.auth.getSession();if(error)throw error;paint(data.session?.user||null);client.auth.onAuthStateChange((_event,session)=>{paint(session?.user||null)});ready=true;document.dispatchEvent(new CustomEvent("tm-auth-ready",{detail:{user:data.session?.user||null}}));}catch(e){console.error("Ortak profil doğrulaması:",e);const host=top()?.querySelector(".tm-top-actions");if(host)host.innerHTML='<a class="tm-account" href="/#uyelik">Üye Girişi</a>';document.documentElement.dataset.tmAuth="unavailable";}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();window.TeknoMBAuth={getClient:()=>client,getUser:()=>window.__tmCurrentUser||null,isReady:()=>ready,signOut:async()=>client?client.auth.signOut():({error:new Error("Oturum sistemi hazır değil.")})};})();