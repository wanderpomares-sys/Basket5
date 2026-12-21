/* Basket3 e Basket5 · perfis, conta Google, grupos com código e mural.
   Arquivo igual nos dois apps; cada um passa a sua configuração em window.BSK_CFG antes de carregar este. */
(function(){'use strict';
const C=window.BSK_CFG;if(!C)return;
const SBU='https://ibfghedgyxvyredykluq.supabase.co',SBK='sb_publishable_aYmNNwzu9n2yQLRIwsvbBg_QE56XdsK';
const K=s=>'bsk.'+C.app+'.'+s;
const LS={get:(k,d)=>{try{const v=localStorage.getItem(K(k));return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(K(k),JSON.stringify(v))}catch(e){}},del:k=>{try{localStorage.removeItem(K(k))}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(q,r=document)=>r.querySelector(q);
const IC={
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
whistle:'<path d="M3 10a6 6 0 1 0 12 0V8h6V5H9a6 6 0 0 0-6 5z"/><circle cx="9" cy="11" r="1.6"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',
store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5"/>',
heart:'<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
team:'<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-3.6 3-5.6 6.5-5.6s6.5 2 6.5 5.6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.4c3 .2 5 1.9 5 5"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/>',
mega:'<path d="M3 10v4h4l8 5V5L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
pin:'<path d="M9 4h6l-1 6 4 3H6l4-3zM12 13v8"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
wa:'<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.7-2.2-1-1 .9a5 5 0 0 1-2.7-2.7l.9-1-1-2.2z"/>',
send:'<path d="M4 12l16-8-6 17-3-7z"/><path d="M11 14l9-10"/>',
out:'<path d="M15 4h4v16h-4M10 16l-4-4 4-4M6 12h11"/>',
swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="M5 12l5 5 9-10"/>',
dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
place:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};
const ic=(k,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||''}</svg>`;
const GSVG='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

/* ---------- estilo (cada app passa as cores da área do mural em C.mur) ---------- */
const css=`
body[data-area=mur]{--bsk-c:${C.mur.c};--bsk-d:${C.mur.d};--bsk-x:${C.mur.x}}
.bsk-ov{position:fixed;inset:0;z-index:90;overflow:auto;background:radial-gradient(120% 80% at 50% 0%,${C.bg2} 0%,${C.bg} 70%);color:#F4F6FB;font-family:${C.fb}}
.bsk-ov[hidden]{display:none}
.bsk-in{max-width:880px;margin:0 auto;padding:28px 18px 60px}
.bsk-brand{display:flex;align-items:center;gap:10px;font:800 24px/1 ${C.fd}}
.bsk-brand img{width:44px;height:44px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.6))}
.bsk-brand b{color:${C.act}}
.bsk-h1{font:800 clamp(30px,5.4vw,46px)/1.02 ${C.fd};letter-spacing:.2px;margin:22px 0 6px}
.bsk-sub{color:#B7C0D3;margin:0 0 20px;max-width:56ch;line-height:1.45}
.bsk-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.bsk-pf{position:relative;text-align:left;border-radius:22px;padding:18px 16px 16px;min-height:132px;color:#F4F6FB;cursor:pointer;overflow:hidden;
 border:1px solid color-mix(in srgb,var(--pc) 55%,transparent);
 background:radial-gradient(110% 120% at 100% 0%,color-mix(in srgb,var(--pc) 42%,transparent),transparent 62%),linear-gradient(160deg,color-mix(in srgb,var(--pc) 20%,#141A28),#0D111B);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 18px 30px -22px var(--pc);transition:transform .15s}
.bsk-pf:active{transform:scale(.98)}
.bsk-pf .bi{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--pc);color:#0B0F18;box-shadow:0 8px 18px -8px var(--pc)}
.bsk-pf b{display:block;font:800 21px/1.1 ${C.fd};margin:12px 0 4px}
.bsk-pf span{display:block;color:#C9D1E2;font-size:14px;line-height:1.35}
.bsk-pf .tg{position:absolute;top:14px;right:14px;font:700 11px ${C.fb};letter-spacing:.4px;text-transform:uppercase;padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.1);color:#E6EAF3}
.bsk-pf[aria-pressed=true]{outline:3px solid var(--pc);outline-offset:2px}
.bsk-card{border-radius:22px;padding:18px;background:linear-gradient(160deg,#171E2E,#0F1420);border:1px solid rgba(255,255,255,.1);margin:0 0 12px}
.bsk-card h3{font:800 21px/1.1 ${C.fd};margin:0 0 6px}
.bsk-mut{color:#AEB8CC}.bsk-sm{font-size:13px}
.bsk-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 18px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#F4F6FB;font:700 15px ${C.fb};cursor:pointer;text-decoration:none}
.bsk-btn.pri{background:linear-gradient(180deg,${C.act2},${C.act});color:#1A0B00;border:0;box-shadow:0 12px 24px -12px ${C.act}}
.bsk-btn.g{background:#fff;color:#1F2430;border:0;font-weight:800}
.bsk-btn.wa{background:#25D366;color:#062B15;border:0}
.bsk-btn.ar{background:var(--bsk-c,${C.mur.c});color:#14060D;border:0;box-shadow:0 12px 24px -12px var(--bsk-c,${C.mur.c})}
.bsk-btn.full{width:100%}
.bsk-btn.ghost{background:transparent}
.bsk-btn.dang{color:#FF9A9A;border-color:rgba(255,120,120,.35)}
.bsk-btn:disabled{opacity:.5}
.bsk-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.bsk-fld{display:grid;gap:6px;margin:0 0 12px}
.bsk-fld label{font-weight:700;font-size:14px;color:#DDE3EE}
.bsk-fld input,.bsk-fld textarea,.bsk-fld select{width:100%;box-sizing:border-box;min-height:48px;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:#0B101A;color:#F4F6FB;padding:12px 14px;font:500 16px ${C.fb}}
.bsk-fld textarea{min-height:86px;resize:vertical}
.bsk-code{font:800 40px/1 ${C.fd};letter-spacing:8px;text-align:center;padding:16px;border-radius:18px;background:#0B101A;border:1px dashed var(--bsk-c,${C.mur.c});color:var(--bsk-c,${C.mur.c})}
.bsk-cin{font:800 30px/1 ${C.fd}!important;letter-spacing:10px;text-align:center;text-transform:uppercase}
.bsk-link{background:none;border:0;color:#C9D1E2;text-decoration:underline;font:600 15px ${C.fb};cursor:pointer;padding:12px 4px}
.bsk-back{background:none;border:0;color:#C9D1E2;font:700 14px ${C.fb};display:inline-flex;gap:6px;align-items:center;cursor:pointer;padding:8px 0}
.bsk-step{display:flex;gap:6px;margin:18px 0 0}.bsk-step i{height:4px;flex:1;border-radius:4px;background:rgba(255,255,255,.14)}.bsk-step i.on{background:${C.act}}
.bsk-two{display:grid;gap:12px}@media(min-width:760px){.bsk-two{grid-template-columns:1fr 1fr}}
.bsk-fn{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:6px 0 16px}
.bsk-fn button{min-height:52px;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:#0B101A;color:#F4F6FB;font:700 15px ${C.fb};cursor:pointer}
.bsk-fn button[aria-pressed=true]{background:var(--pc);color:#0B0F18;border-color:transparent}
.bsk-acct{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 10px 0 4px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;font:700 13px ${C.fb};cursor:pointer;margin-right:6px;max-width:46vw}
.bsk-acct .av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--pc,${C.act});color:#0B0F18;flex:none;overflow:hidden}
.bsk-acct .av img{width:100%;height:100%;object-fit:cover}
.bsk-acct span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:520px){.bsk-acct{padding:0 4px;max-width:none}.bsk-acct span:not(.av){display:none}}
/* mural */
.bsk-hero{position:relative;overflow:hidden;border-radius:24px;padding:20px 18px 18px;margin:0 0 14px;isolation:isolate;
 background:radial-gradient(100% 130% at 100% 0%,color-mix(in srgb,var(--bsk-c) 60%,transparent),transparent 60%),linear-gradient(150deg,var(--bsk-d),var(--bsk-x));
 border:1px solid color-mix(in srgb,var(--bsk-c) 55%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 24px 40px -26px var(--bsk-c)}
.bsk-hero:after{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(120deg,rgba(255,255,255,.05) 0 2px,transparent 2px 14px);mask:linear-gradient(90deg,transparent 40%,#000)}
.bsk-hero .tg{display:inline-flex;align-items:center;gap:6px;background:rgba(0,0,0,.28);color:#fff;font:700 12px ${C.fb};border-radius:999px;padding:5px 10px;letter-spacing:.3px}
.bsk-hero h2{font:800 clamp(28px,5vw,40px)/1.03 ${C.fd};margin:10px 0 4px;color:#fff}
.bsk-hero p{margin:0;color:rgba(255,255,255,.85)}
.bsk-chips{display:flex;gap:8px;overflow:auto;padding:2px 0 12px}
.bsk-chip{flex:none;border-radius:999px;padding:9px 14px;border:1px solid color-mix(in srgb,var(--bsk-c) 40%,transparent);background:transparent;color:#E6EAF3;font:700 14px ${C.fb};cursor:pointer}
.bsk-chip[aria-pressed=true]{background:var(--bsk-c);color:#14060D;border-color:transparent}
.bsk-seg{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}
.bsk-seg button{flex:1;min-width:96px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:#0B101A;color:#DDE3EE;font:700 14px ${C.fb};display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
.bsk-seg button[aria-pressed=true]{background:var(--sc);color:#0B0F18;border-color:transparent}
.bsk-post{position:relative;border-radius:18px;padding:14px 14px 12px;margin:0 0 10px;background:#121828;border:1px solid rgba(255,255,255,.08);border-left:4px solid var(--pc)}
.bsk-post.aviso{--pc:#FFC94D;background:linear-gradient(160deg,rgba(255,201,77,.12),#121828 60%)}
.bsk-post.convocacao{--pc:#3DDC97;background:linear-gradient(160deg,rgba(61,220,151,.13),#121828 60%)}
.bsk-post.msg{--pc:var(--bsk-c)}
.bsk-post.me{background:linear-gradient(160deg,color-mix(in srgb,var(--bsk-c) 14%,transparent),#121828 70%)}
.bsk-post .hd{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:13px;color:#AEB8CC;margin:0 0 6px;padding-right:116px}
.bsk-den{display:inline-block;font:800 11px ${C.fb};padding:3px 8px;border-radius:999px;background:rgba(255,107,107,.16);color:#FF8F8F}
.bsk-post .hd b{color:#F4F6FB;font-size:14px}
.bsk-post .ty{display:inline-flex;align-items:center;gap:4px;font:800 11px ${C.fb};letter-spacing:.4px;text-transform:uppercase;color:var(--pc)}
.bsk-post p{margin:0;white-space:pre-wrap;line-height:1.45;color:#EEF1F7;overflow-wrap:anywhere}
.bsk-post .when{display:flex;gap:14px;flex-wrap:wrap;margin:10px 0 0;font-weight:700;color:#DDE3EE}
.bsk-post .when span{display:inline-flex;gap:6px;align-items:center}
.bsk-post .ac{position:absolute;top:8px;right:8px;display:flex;gap:2px}
.bsk-post .ac button{width:36px;height:36px;border-radius:10px;border:0;background:transparent;color:#AEB8CC;cursor:pointer;display:grid;place-items:center}
.bsk-rsvp{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0 6px}
.bsk-rsvp button{min-height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:#0B101A;color:#E6EAF3;font:800 14px ${C.fb};cursor:pointer}
.bsk-rsvp button[data-r=vou][aria-pressed=true]{background:#3DDC97;color:#04210F;border-color:transparent}
.bsk-rsvp button[data-r=talvez][aria-pressed=true]{background:#FFC94D;color:#2A1A00;border-color:transparent}
.bsk-rsvp button[data-r=nao][aria-pressed=true]{background:#FF8A8A;color:#2A0606;border-color:transparent}
.bsk-who{font-size:13px;color:#AEB8CC;line-height:1.5}
.bsk-mem{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid rgba(255,255,255,.07)}
.bsk-mem:first-of-type{border-top:0}
.bsk-mem .av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--pc);color:#0B0F18;font:800 14px ${C.fd};flex:none}
.bsk-mem small{display:block;color:#AEB8CC}
.bsk-badge{display:inline-block;font:800 11px ${C.fb};padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.1);color:#E6EAF3}
.bsk-empty{text-align:center;color:#AEB8CC;padding:22px 8px}
.bsk-lay{display:grid;gap:14px}
@media(min-width:1000px){.bsk-lay{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:start}.bsk-side{position:sticky;top:90px}}
[data-bsk-dot]{position:relative}
[data-bsk-dot]:before{content:"";position:absolute;top:6px;right:calc(50% - 18px);width:9px;height:9px;border-radius:50%;background:#FF4D6D;box-shadow:0 0 0 2px #0B0F18;z-index:2}
/* instalar o app (celular e tablet) */
.bsk-ichip{flex:none;display:inline-flex;align-items:center;gap:5px;height:36px;padding:0 12px;border-radius:999px;border:0;background:linear-gradient(180deg,${C.act2},${C.act});color:#1A0B00;font:800 12px ${C.fb};cursor:pointer;margin-right:6px;white-space:nowrap;box-shadow:0 8px 18px -10px ${C.act}}
.bsk-ichip[hidden],.bsk-iwrap[hidden]{display:none}
.bsk-ibtn{margin:14px 0 0}
.bsk-icard{display:flex;gap:12px;align-items:center;border-radius:20px;padding:14px;margin:0 0 12px;color:#F4F6FB;border:1px solid color-mix(in srgb,${C.act} 55%,transparent);background:radial-gradient(110% 130% at 100% 0%,color-mix(in srgb,${C.act} 34%,transparent),transparent 62%),linear-gradient(160deg,#171E2E,#0D111B)}
.bsk-icard .bi{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:${C.act};color:#1A0B00}
.bsk-icard b{display:block;font:800 17px/1.15 ${C.fd}}.bsk-icard small{display:block;color:#C9D1E2;font-size:13px;margin-top:2px}
.bsk-icard .bsk-btn{flex:none;min-height:42px;padding:0 14px}
.bsk-mod{position:fixed;inset:0;z-index:110;display:grid;place-items:end center;background:rgba(3,6,12,.72);padding:12px}
.bsk-mod>div{width:100%;max-width:460px;border-radius:22px;padding:20px 18px 16px;background:linear-gradient(160deg,#171E2E,#0D111B);border:1px solid rgba(255,255,255,.14);color:#F4F6FB;font-family:${C.fb}}
.bsk-mod h3{font:800 22px/1.1 ${C.fd};margin:0 0 10px}.bsk-mod ol{margin:0 0 14px;padding-left:20px;line-height:1.8;color:#DDE3EE}
.bsk-mod .bsk-btn+.bsk-btn{margin-top:8px}
/* telas de celular: a escolha de perfil cabe numa tela só */
@media(max-width:560px){
.bsk-in{padding:16px 16px 24px}
.bsk-brand{font-size:20px}.bsk-brand img{width:36px;height:36px}
.bsk-step{margin-top:12px}
.bsk-h1{font-size:26px;margin:14px 0 4px}
.bsk-sub{font-size:14px;margin:0 0 12px;line-height:1.4}
.bsk-ibtn{margin-top:12px;min-height:46px}
.bsk-grid{gap:8px}
.bsk-pf{display:grid;grid-template-columns:42px 1fr;column-gap:12px;align-items:center;min-height:0;padding:10px 12px;border-radius:18px}
.bsk-pf .bi{grid-column:1;grid-row:1/span 3;width:42px;height:42px;border-radius:12px}
.bsk-pf .bi svg{width:21px;height:21px}
.bsk-pf .tg{position:static;grid-column:2;justify-self:start;font-size:9.5px;padding:2px 7px;margin:0 0 3px}
.bsk-pf b{grid-column:2;font-size:17px;margin:0 0 1px}
.bsk-pf .d{grid-column:2;font-size:13px;line-height:1.3}
.bsk-ov .bsk-link{padding:6px 4px;font-size:14px}
.bsk-icard{flex-wrap:wrap}.bsk-icard .bsk-btn{width:100%}
}
.bsk-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:120;background:#F4F6FB;color:#0B0F18;font:700 14px ${C.fb};border-radius:12px;padding:10px 16px;box-shadow:0 12px 30px -10px rgba(0,0,0,.6);max-width:90vw}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- estado ---------- */
const B={sb:null,user:null,grupos:[],gid:LS.get('gid',null),posts:[],pres:{},membros:[],loading:false,err:null,ready:false,timer:null,el:null,tipo:'msg',unread:0};
const perfil=()=>C.perfis.find(p=>p.k===LS.get('perfil',null))||null;
const funcao=()=>LS.get('funcao',null);
const online=()=>!!(B.sb&&navigator.onLine!==false);
const nomeUser=()=>{const m=B.user&&B.user.user_metadata||{};return m.full_name||m.name||(B.user&&B.user.email||'').split('@')[0]||'Eu'};
const foto=()=>{const m=B.user&&B.user.user_metadata||{};return m.avatar_url||m.picture||''};
const ini=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const grupo=()=>B.grupos.find(g=>g.id===B.gid)||B.grupos[0]||null;
const admin=()=>{const g=grupo();return !!(g&&g.admin)};
const linkDe=c=>location.origin+location.pathname+'?c='+encodeURIComponent(c);
const toast=t=>{let e=$('.bsk-toast');if(e)e.remove();e=document.createElement('div');e.className='bsk-toast';e.setAttribute('role','status');e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)};
const tipoNome=t=>(C.tipos[t]||t||'grupo');
const errTxt=e=>{const m=String(e&&e.message||e||'');if(/codigo nao encontrado/i.test(m))return'Código não encontrado. Confira as 6 letras e números';if(/entre na sua conta/i.test(m))return'Entre com o Google primeiro';if(/limite de grupos/i.test(m))return'Você já criou o máximo de grupos';if(/check constraint|violates/i.test(m))return'Confira o que foi preenchido';if(/Failed to fetch|NetworkError/i.test(m))return'Sem internet agora. Tente de novo';return'Não deu certo agora. Tente de novo'};
const ago=s=>{const d=(Date.now()-new Date(s))/1000;if(d<60)return'agora';if(d<3600)return Math.floor(d/60)+' min';if(d<86400)return Math.floor(d/3600)+' h';const t=new Date(s);return t.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})};
const quando=s=>{const t=new Date(s);return t.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'})+' às '+t.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})};

/* ---------- convite pelo link ---------- */
(function(){try{const q=new URLSearchParams(location.search);const c=(q.get('c')||'').trim().toUpperCase();if(/^[A-Z0-9]{6}$/.test(c)){LS.set('codigo',c);q.delete('c');const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash)}}catch(e){}})();

/* ---------- nuvem ---------- */
async function boot(){
  try{if(window.supabase&&window.supabase.createClient){B.sb=window.supabase.createClient(SBU,SBK);
    const {data}=await B.sb.auth.getSession();B.user=data.session&&data.session.user||null;
    B.sb.auth.onAuthStateChange((ev,ss)=>{const was=!!B.user;B.user=ss&&ss.user||null;if(!was&&B.user){afterLogin()}if(was&&!B.user){B.grupos=[];paint()}acct()});
    if(B.user)await loadGrupos()}}catch(e){console.warn(e)}
  B.ready=true;acct();
  const pend=LS.get('codigo',null);
  if(!perfil())openOv(pend?'perfil-convite':'perfil');
  else if(LS.get('passo',null)&&B.user)afterLogin();
  else if(pend&&B.user&&!B.grupos.some(g=>g.codigo===pend))openOv('codigo');
  else if(pend&&!B.user)openOv('login');
  if(C.rerender)try{C.rerender()}catch(e){}
  paint();setInterval(poll,60000);setTimeout(poll,1500)}
async function afterLogin(){await loadGrupos();const p=perfil();const pend=LS.get('codigo',null);LS.del('passo');
  if(pend&&!B.grupos.some(g=>g.codigo===pend)){openOv('codigo');return}
  if(p&&!B.grupos.length){openOv(p.cria?'criar':'codigo');return}
  closeOv();paint()}
async function loadGrupos(){if(!online()||!B.user)return;
  const m=await B.sb.from('bsk_membros').select('grupo_id,perfil,funcao,admin,bsk_grupos!inner(id,app,tipo,nome,cidade,codigo)').eq('user_id',B.user.id).eq('bsk_grupos.app',C.app).order('criado',{ascending:false});
  if(m.error){console.warn(m.error);return}
  B.grupos=(m.data||[]).map(r=>Object.assign({},r.bsk_grupos,{admin:r.admin,perfil:r.perfil,funcao:r.funcao}));
  if(!B.grupos.some(g=>g.id===B.gid)){B.gid=B.grupos[0]?B.grupos[0].id:null;LS.set('gid',B.gid)}
  const g=grupo();if(g&&C.onGroup)try{C.onGroup(g)}catch(e){}}
async function loadMural(){const g=grupo();if(!g||!online())return;B.loading=true;
  const [p,mb]=await Promise.all([B.sb.from('bsk_mural').select('*').eq('grupo_id',g.id).order('criado',{ascending:false}).limit(80),B.sb.from('bsk_membros').select('user_id,nome,perfil,funcao,admin').eq('grupo_id',g.id).order('admin',{ascending:false})]);
  B.loading=false;if(p.error||mb.error){B.err=errTxt(p.error||mb.error);return}
  B.err=null;B.posts=p.data||[];B.membros=mb.data||[];B.den={};B.minhaDen={};
  {const d=await B.sb.from('bsk_denuncias').select('mural_id,user_id').eq('grupo_id',g.id);if(!d.error)(d.data||[]).forEach(x=>{B.den[x.mural_id]=(B.den[x.mural_id]||0)+1;if(x.user_id===B.user.id)B.minhaDen[x.mural_id]=1})}
  const ids=B.posts.filter(x=>x.tipo==='convocacao').map(x=>x.id);B.pres={};
  if(ids.length){const r=await B.sb.from('bsk_presenca').select('mural_id,user_id,nome,resp').in('mural_id',ids);if(!r.error)(r.data||[]).forEach(x=>(B.pres[x.mural_id]=B.pres[x.mural_id]||[]).push(x))}
  const vis=LS.get('visto',{});vis[g.id]=new Date().toISOString();LS.set('visto',vis);B.unread=0;dot()}
async function poll(){if(!online()||!B.user||!B.grupos.length||document.hidden)return;
  if(B.el&&document.body.contains(B.el)){await loadMural();paint();return}
  const vis=LS.get('visto',{});let n=0;
  for(const g of B.grupos.slice(0,6)){const since=vis[g.id]||'1970-01-01';const r=await B.sb.from('bsk_mural').select('id',{count:'exact',head:true}).eq('grupo_id',g.id).neq('user_id',B.user.id).gt('criado',since);if(!r.error)n+=r.count||0}
  B.unread=n;dot()}
function dot(){document.querySelectorAll('[data-go=mur],[data-tab=mur]').forEach(b=>{if(B.unread>0)b.setAttribute('data-bsk-dot','');else b.removeAttribute('data-bsk-dot')})}
async function login(){if(!B.sb){toast('Sem conexão com a nuvem agora');return}
  LS.set('passo',1);
  const r=await B.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
  if(r.error){LS.del('passo');toast(errTxt(r.error))}}

/* ---------- instalar: só em celular e tablet, some depois de instalado (mesmo padrão do Volei6 e do Areia Scout) ---------- */
let deferredInst=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
try{if(standalone())LS.set('inst',1)}catch(e){}
const isMobDev=()=>/android|iphone|ipad|ipod|mobile|tablet|silk|kindle/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function jaInst(){if(standalone()||!isMobDev())return true;return LS.get('inst',0)===1}
function instRefresh(){acct();if(OV&&OV.indexOf('perfil')===0)drawOv();if(C.rerender)try{C.rerender()}catch(e){}}
try{if(navigator.getInstalledRelatedApps)navigator.getInstalledRelatedApps().then(a=>{if(a&&a.length){LS.set('inst',1);instRefresh()}else if(!standalone()&&LS.get('inst',0)===1&&!window.__bskai){LS.del('inst');instRefresh()}}).catch(()=>{})}catch(e){}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInst=e;instRefresh()});
window.addEventListener('appinstalled',()=>{window.__bskai=1;LS.set('inst',1);deferredInst=null;closeInstM();instRefresh();toast('App instalado!')});
function instModal(h){closeInstM();const m=document.createElement('div');m.className='bsk-mod';m.id='bskInstM';m.innerHTML=`<div role="dialog" aria-modal="true">${h}<button class="bsk-btn pri full" data-inst-ok="1">Já instalei</button><button class="bsk-btn full" data-inst-x="1">Fechar</button></div>`;document.body.appendChild(m)}
function closeInstM(){const m=$('#bskInstM');if(m)m.remove()}
async function instalar(){if(deferredInst){try{deferredInst.prompt();const r=await deferredInst.userChoice;deferredInst=null;if(r.outcome==='accepted'){toast('Instalando o '+C.nome+'...');instRefresh()}else toast('Tudo bem, você pode instalar depois');return}catch(e){deferredInst=null}}
  if(isIOS())return instModal(`<h3>Instalar no iPhone</h3><ol><li>Abra este app no <b>Safari</b></li><li>Toque em <b>Compartilhar</b> (quadrado com seta para cima)</li><li>Toque em <b>Adicionar à Tela de Início</b></li><li>Toque em <b>Adicionar</b></li></ol>`);
  instModal(`<h3>Instalar o app</h3><ol><li>Abra no <b>Chrome</b></li><li>Toque no menu <b>⋮</b> no canto de cima</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b></li></ol>`)}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-inst]')){e.preventDefault();instalar();return}
  if(t.closest('[data-inst-ok]')){LS.set('inst',1);closeInstM();instRefresh();return}
  if(t.closest('[data-inst-x]')||t.id==='bskInstM'){closeInstM()}});
const instCard=()=>jaInst()?'':`<div class="bsk-icard"><span class="bi">${ic('dl',22)}</span><div style="flex:1;min-width:0"><b>Instale o ${esc(C.nome)}</b><small>Abre pelo ícone na tela do celular, como um app.</small></div><button class="bsk-btn pri" data-inst="1">${ic('dl',18)}Instalar app</button></div>`;
/* ---------- conta no topo ---------- */
function acct(){let b=$('#bskAcct');const host=C.headerSlot&&$(C.headerSlot);if(!host)return;
  if(!b){b=document.createElement('button');b.id='bskAcct';b.className='bsk-acct';b.type='button';b.addEventListener('click',()=>openOv('conta'));host.parentNode.insertBefore(b,host)}
  const p=perfil();b.style.setProperty('--pc',p?p.c:C.act);
  b.setAttribute('aria-label',B.user?'Sua conta e perfil':'Escolher perfil e entrar');
  let ib=$('#bskInst');if(!ib){ib=document.createElement('button');ib.id='bskInst';ib.type='button';ib.className='bsk-ichip';ib.dataset.inst='1';ib.setAttribute('aria-label','Instalar o app');ib.innerHTML=ic('dl',16)+'Instalar';b.parentNode.insertBefore(ib,b)}ib.hidden=jaInst();
  const f=foto();b.innerHTML=`<span class="av">${B.user&&f?`<img src="${esc(f)}" alt="" referrerpolicy="no-referrer">`:ic(p?p.i:'user',18)}</span><span>${esc(p?p.curto||p.n:'Entrar')}</span>`}

/* ---------- tela cheia: perfil, login, criar, código, convite, conta ---------- */
let OV=null,pick=null;
function openOv(s){OV=s;let o=$('#bskOv');if(!o){o=document.createElement('div');o.id='bskOv';o.className='bsk-ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);o.addEventListener('click',onOv);o.addEventListener('submit',onOvSub)}
  o.hidden=false;document.documentElement.style.overflow='hidden';drawOv();o.scrollTop=0}
function closeOv(){const o=$('#bskOv');if(o)o.hidden=true;OV=null;document.documentElement.style.overflow='';acct();if(C.rerender)C.rerender()}
function steps(n){const p=perfil()||pick;const tot=p&&p.cria?3:3;return`<div class="bsk-step">${[1,2,3].slice(0,tot).map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`}
const brand=()=>`<div class="bsk-row" style="justify-content:space-between"><div class="bsk-brand"><img src="img/icon-192.png" alt=""><span>${C.nomeHtml}</span></div>${OV!=='perfil'&&OV!=='perfil-convite'&&perfil()?`<button class="bsk-back" data-o="fechar">${ic('x',18)}Fechar</button>`:''}</div>`;
function drawOv(){const o=$('#bskOv');if(!o)return;const p=perfil();const pend=LS.get('codigo',null);let h='';
  if(OV==='perfil'||OV==='perfil-convite'){
    h=`${brand()}${steps(1)}${jaInst()?'':`<button class="bsk-btn pri full bsk-ibtn" data-inst="1">${ic('dl',18)}Instalar o app no celular</button>`}<h1 class="bsk-h1">${pend?'Você recebeu um convite':'Como você vai usar o '+C.nome+'?'}</h1><p class="bsk-sub">${pend?'Escolha o seu perfil para entrar no grupo com o código <b>'+esc(pend)+'</b>.':'Cada perfil abre as telas certas para você. Dá para trocar depois.'}</p>
    <div class="bsk-grid">${C.perfis.map(x=>`<button class="bsk-pf" style="--pc:${x.c}" data-o="perfil" data-k="${x.k}" aria-pressed="${pick&&pick.k===x.k}"><span class="tg">${x.cria?'cria o grupo':'entra com código'}</span><span class="bi">${ic(x.i,24)}</span><b>${esc(x.n)}</b><span class="d">${esc(x.d)}</span></button>`).join('')}</div>
    ${pick&&pick.funcoes?`<div class="bsk-card" style="margin-top:14px;--pc:${pick.c}"><h3>Qual é a sua função?</h3><div class="bsk-fn">${pick.funcoes.map(([k,n])=>`<button data-o="fn" data-k="${k}" aria-pressed="${funcao()===k}">${esc(n)}</button>`).join('')}</div><button class="bsk-btn pri full" data-o="perfil-ok" ${funcao()?'':'disabled'}>Continuar</button></div>`:''}
    ${p?'':`<p style="text-align:center;margin-top:18px"><button class="bsk-link" data-o="testar">Só quero testar, sem conta</button></p>`}`}
  else if(OV==='login'){
    h=`${brand()}${steps(2)}<h1 class="bsk-h1">Entre com a sua conta Google</h1><p class="bsk-sub">${p&&p.cria?'Assim o seu '+tipoNome(p.cria)+' fica salvo na nuvem, você convida a galera por um link e manda avisos que chegam para todo mundo.':'Assim você entra no grupo, recebe os avisos e confirma presença. Ninguém vê o seu e-mail.'}</p>
    <div class="bsk-card"><button class="bsk-btn g full" data-o="google">${GSVG}Entrar com Google</button><p class="bsk-mut bsk-sm" style="margin:12px 0 0">Usamos só o seu nome e a foto da conta. Leia a <a href="privacidade.html" style="color:inherit">política de privacidade</a>.</p></div>
    <div class="bsk-row" style="justify-content:space-between"><button class="bsk-back" data-o="voltar-perfil">← Trocar perfil</button><button class="bsk-link" data-o="fechar">Agora não</button></div>`}
  else if(OV==='criar'||OV==='codigo'){const cri=OV==='criar';
    h=`${brand()}${steps(3)}<h1 class="bsk-h1">${cri?'Crie o seu '+tipoNome(p&&p.cria):'Digite o código do grupo'}</h1><p class="bsk-sub">${cri?'Depois o app gera um código e um link para você mandar no grupo do WhatsApp.':'Quem organiza o grupo tem um código de 6 letras e números. Se você abriu pelo link, ele já está aqui.'}</p>
    <div class="bsk-two"><form class="bsk-card" id="bskF" data-k="${cri?'criar':'entrar'}" style="--pc:${p?p.c:C.act}">
    ${cri?`<div class="bsk-fld"><label for="bskN">Nome do ${esc(tipoNome(p.cria))}</label><input id="bskN" required minlength="2" maxlength="60" placeholder="${esc(C.exemplo[p.cria]||'')}" autocomplete="off"></div><div class="bsk-fld"><label for="bskCid">Cidade ou bairro</label><input id="bskCid" maxlength="60" placeholder="Opcional"></div><button class="bsk-btn pri full">${ic('plus')}Criar e gerar o convite</button>`
    :`<div class="bsk-fld"><label for="bskC">Código</label><input id="bskC" class="bsk-cin" required pattern="[A-Za-z0-9]{6}" maxlength="6" autocomplete="off" autocapitalize="characters" value="${esc(pend||'')}"></div><button class="bsk-btn pri full">${ic('check')}Entrar no grupo</button>`}</form>
    <div class="bsk-card"><h3>${cri?'Já tem um código?':'Você organiza o grupo?'}</h3><p class="bsk-mut" style="margin:0 0 12px">${cri?'Se outra pessoa já criou o grupo, entre com o código dela.':'Volte e escolha um perfil que cria o grupo.'}</p><button class="bsk-btn full" data-o="${cri?'ir-codigo':'voltar-perfil'}">${cri?ic('key')+'Tenho um código':ic('swap')+'Trocar perfil'}</button></div></div>
    <p style="text-align:center"><button class="bsk-link" data-o="fechar">Fazer isso depois</button></p>`}
  else if(OV==='convite'){const g=grupo();
    h=`${brand()}<h1 class="bsk-h1">Pronto. Agora chame a galera</h1><p class="bsk-sub">Mande o link no grupo do WhatsApp. Quem tocar entra com o Google e já cai no <b>${esc(g?g.nome:'')}</b>.</p>${conviteCard(g)}<button class="bsk-btn pri full" data-o="fechar" style="margin-top:6px">Ir para o app</button>`}
  else if(OV==='conta'){const f=foto();
    h=`${brand()}<h1 class="bsk-h1">Sua conta</h1>
    <div class="bsk-card" style="--pc:${p?p.c:C.act}"><div class="bsk-row"><span class="bsk-acct" style="pointer-events:none;border:0;background:none;padding:0"><span class="av" style="width:52px;height:52px">${B.user&&f?`<img src="${esc(f)}" alt="" referrerpolicy="no-referrer">`:ic(p?p.i:'user',24)}</span></span><div><b style="font:800 20px ${C.fd}">${B.user?esc(nomeUser()):'Sem conta'}</b><div class="bsk-mut bsk-sm">${p?esc(p.n)+(funcao()&&p.funcoes?' · '+esc((p.funcoes.find(x=>x[0]===funcao())||[])[1]||''):''):'Nenhum perfil escolhido'}</div></div></div></div>
    <div class="bsk-grid">
    <button class="bsk-btn full" data-o="voltar-perfil">${ic('swap')}Trocar perfil</button>
    ${B.user?`<button class="bsk-btn full" data-o="ir-codigo">${ic('key')}Entrar em outro grupo</button>${p&&p.cria?`<button class="bsk-btn full" data-o="ir-criar">${ic('plus')}Criar outro ${esc(tipoNome(p.cria))}</button>`:''}<button class="bsk-btn full" data-o="sair">${ic('out')}Sair da conta</button>`:`<button class="bsk-btn g full" data-o="google">${GSVG}Entrar com Google</button>`}
    </div>
    ${Object.keys(LS.get('bloq',{})).length?`<div class="bsk-card" style="margin-top:14px"><h3>Pessoas bloqueadas</h3><p class="bsk-mut" style="margin:0 0 12px">${Object.values(LS.get('bloq',{})).map(esc).join(', ')}</p><button class="bsk-btn" data-o="desbloq">${ic('check')}Desbloquear todas</button></div>`:''}
    ${B.user?`<div class="bsk-card" style="margin-top:14px"><h3>Apagar meus dados</h3><p class="bsk-mut" style="margin:0 0 12px">Tira você de todos os grupos do ${esc(C.nome)} e apaga as suas mensagens. Grupos em que só você organiza são apagados junto.</p><button class="bsk-btn dang" data-o="apagar">${ic('trash')}${B.conf==='apagar'?'Toque de novo para confirmar':'Apagar meus dados'}</button></div>`:''}`}
  if(OV==='conta'&&C.legal)h+=`<p class="bsk-mut" style="text-align:center;margin:16px 0 0;font-size:13px"><a href="privacidade.html" style="color:inherit">Privacidade</a> · <a href="termos.html" style="color:inherit">Termos e regras do mural</a> · <a href="excluir-conta.html" style="color:inherit">Excluir conta</a></p>`;
  o.innerHTML=`<div class="bsk-in">${h}</div>`;
  const f=o.querySelector('input');if(f&&OV!=='conta')setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},60)}
function conviteCard(g){if(!g)return'';const l=linkDe(g.codigo);const msg=`🏀 Entra no *${g.nome}* pelo ${C.nome}: ${l}\nSe pedir, o código é *${g.codigo}*`;
  return`<div class="bsk-card"><h3>${ic('link')} Convite do ${esc(tipoNome(g.tipo))}</h3><div class="bsk-code" aria-label="Código ${esc(g.codigo)}">${esc(g.codigo)}</div><p class="bsk-mut bsk-sm" style="word-break:break-all;margin:10px 0 12px">${esc(l)}</p>
  <div class="bsk-row"><a class="bsk-btn wa" style="flex:1" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('wa')}WhatsApp</a><button class="bsk-btn" style="flex:1" data-o="copiar" data-v="${esc(l)}">${ic('copy')}Copiar link</button></div></div>`}
function setPerfil(k){LS.set('perfil',k);const p=perfil();if(!p.funcoes)LS.del('funcao');if(C.onPerfil)try{C.onPerfil(p)}catch(e){}}
async function onOv(e){const b=e.target.closest('[data-o]');if(!b)return;const o=b.dataset.o;
  if(o==='perfil'){pick=C.perfis.find(x=>x.k===b.dataset.k);if(pick.funcoes){if(!pick.funcoes.some(f=>f[0]===funcao()))LS.del('funcao');drawOv();setTimeout(()=>{const c=$('#bskOv .bsk-fn');c&&c.scrollIntoView({behavior:'smooth',block:'center'})},50);return}setPerfil(pick.k);pick=null;return next()}
  if(o==='fn'){LS.set('funcao',b.dataset.k);drawOv();return}
  if(o==='perfil-ok'){setPerfil(pick.k);pick=null;return next()}
  if(o==='testar'){setPerfil(C.perfis[0].k);if(C.perfis[0].funcoes)LS.set('funcao',C.perfis[0].funcoes[0][0]);LS.del('codigo');closeOv();toast('Modo de teste: tudo fica só neste aparelho');return}
  if(o==='voltar-perfil'){pick=perfil();openOv('perfil');return}
  if(o==='google'){b.disabled=true;await login();b.disabled=false;return}
  if(o==='fechar'){LS.del('codigo');closeOv();return}
  if(o==='ir-codigo'){openOv(B.user?'codigo':'login');return}
  if(o==='ir-criar'){openOv('criar');return}
  if(o==='copiar'){copiar(b.dataset.v);return}
  if(o==='sair'){await B.sb.auth.signOut();B.user=null;B.grupos=[];B.gid=null;LS.del('gid');closeOv();toast('Você saiu da conta');return}
  if(o==='desbloq'){LS.del('bloq');drawOv();toast('Desbloqueadas');return}
  if(o==='apagar'){if(B.conf!=='apagar'){B.conf='apagar';drawOv();return}B.conf=null;const r=await B.sb.rpc('bsk_apagar_meus_dados',{p_app:C.app});if(r.error){toast(errTxt(r.error));return}B.grupos=[];B.gid=null;LS.del('gid');closeOv();toast('Seus dados foram apagados');return}}
function next(){const p=perfil();acct();
  if(!B.sb){closeOv();toast('Perfil salvo. Sem internet, o app funciona só neste aparelho');return}
  if(!B.user){openOv('login');return}
  if(LS.get('codigo',null)){openOv('codigo');return}
  if(!B.grupos.length){openOv(p.cria?'criar':'codigo');return}
  closeOv()}
async function onOvSub(e){e.preventDefault();const f=e.target;const btn=f.querySelector('button');if(btn)btn.disabled=true;
  try{await submit(f.dataset.k,f)}finally{if(btn)btn.disabled=false}}
async function submit(k,f){const p=perfil();if(!B.user){openOv('login');return}
  if(k==='criar'){const n=f.querySelector('#bskN').value.trim(),c=(f.querySelector('#bskCid')||{}).value||'';if(n.length<2)return toast('Dê um nome com pelo menos 2 letras');
    const r=await B.sb.rpc('bsk_criar_grupo',{p_app:C.app,p_tipo:p.cria,p_nome:n,p_cidade:c.trim(),p_perfil:p.k,p_funcao:funcao(),p_membro:nomeUser()});
    if(r.error)return toast(errTxt(r.error));B.gid=r.data.id;LS.set('gid',B.gid);await loadGrupos();
    if(OV){openOv('convite')}else{toast('Grupo criado');paint()}return}
  if(k==='entrar'){const c=f.querySelector('#bskC').value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(c))return toast('O código tem 6 letras ou números');
    const r=await B.sb.rpc('bsk_entrar',{p_app:C.app,p_codigo:c,p_perfil:p?p.k:C.perfis[1].k,p_funcao:funcao(),p_membro:nomeUser()});
    if(r.error)return toast(errTxt(r.error));LS.del('codigo');B.gid=r.data.id;LS.set('gid',B.gid);await loadGrupos();if(OV)closeOv();toast('Você entrou em '+r.data.nome);goMural();return}
  if(k==='post'){const g=grupo();const t=f.querySelector('#bskT').value.trim();if(!t)return;const tipo=admin()?B.tipo:'msg';
    const row={grupo_id:g.id,user_id:B.user.id,autor:nomeUser(),tipo,texto:t};
    if(tipo==='convocacao'){const d=f.querySelector('#bskD').value,h=f.querySelector('#bskH').value;if(!d)return toast('Escolha o dia');row.quando=new Date(d+'T'+(h||'19:00')).toISOString();row.local=(f.querySelector('#bskL').value||'').trim()}
    const r=await B.sb.from('bsk_mural').insert(row);if(r.error)return toast(errTxt(r.error));B.draft='';await loadMural();paint();toast(tipo==='msg'?'Mensagem enviada':tipo==='aviso'?'Aviso publicado':'Convocação enviada');return}}
function copiar(v){(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Link copiado'),()=>{prompt('Copie o link',v)})}
function goMural(){if(C.go)C.go('mur')}

/* ---------- aba do mural ---------- */
function render(el){B.el=el;el.innerHTML=view();if(B.user&&grupo()&&!B.posts.length&&!B.loading&&!B._first){B._first=1;loadMural().then(paint)}}
function paint(){if(B.el&&document.body.contains(B.el)){const t=B.el.querySelector('#bskT');const v=t?t.value:null;const sy=scrollY;B.el.innerHTML=view();if(v!=null){const n=B.el.querySelector('#bskT');if(n)n.value=v}scrollTo(0,sy)}acct();dot()}
function view(){const p=perfil();const g=grupo();
  if(!B.user)return`<section class="bsk-hero"><span class="tg">${ic('chat',14)}Mural do grupo</span><h2>Avisos, convocação e conversa do grupo</h2><p>${p&&p.cria?'Crie o seu '+esc(tipoNome(p.cria))+', mande o link e fale com todo mundo num lugar só.':'Entre no grupo com o código que o organizador mandou e receba tudo aqui.'}</p></section>
    <div class="bsk-card"><h3>Entre para usar o mural</h3><p class="bsk-mut" style="margin:0 0 12px">${B.sb?'Com a conta Google, as mensagens chegam em qualquer aparelho.':'Sem internet agora. O mural volta quando a conexão voltar.'}</p>${B.sb?`<button class="bsk-btn g full" data-b="google">${GSVG}Entrar com Google</button>`:''}</div>`;
  if(!g)return`<section class="bsk-hero"><span class="tg">${ic('team',14)}${esc(p?p.n:'Grupo')}</span><h2>Você ainda não está em nenhum grupo</h2><p>${p&&p.cria?'Crie o seu e mande o convite.':'Peça o código para quem organiza.'}</p></section>
    <div class="bsk-two">${p&&p.cria?`<div class="bsk-card"><h3>Criar ${esc(tipoNome(p.cria))}</h3><p class="bsk-mut" style="margin:0 0 12px">Gera o código e o link para o WhatsApp.</p><button class="bsk-btn pri full" data-b="criar">${ic('plus')}Criar agora</button></div>`:''}<div class="bsk-card"><h3>Tenho um código</h3><p class="bsk-mut" style="margin:0 0 12px">6 letras e números que o organizador mandou.</p><button class="bsk-btn ar full" data-b="codigo">${ic('key')}Digitar o código</button></div></div>`;
  const bq=LS.get('bloq',{});const vis=B.posts.filter(x=>!(B.user&&x.user_id!==B.user.id&&(bq[x.user_id]||(!admin()&&B.minhaDen&&B.minhaDen[x.id]))));
  const conv=vis.filter(x=>x.tipo==='convocacao'&&new Date(x.quando||x.criado)>Date.now()-6*3600e3).sort((a,b)=>new Date(a.quando)-new Date(b.quando));
  const fix=vis.filter(x=>x.fixado&&x.tipo!=='convocacao');
  const rest=vis.filter(x=>!fix.includes(x)&&!conv.includes(x));
  const adm=admin();const tp=adm?B.tipo:'msg';
  const seg=adm?`<div class="bsk-seg" role="group" aria-label="Tipo de publicação">${[['msg','Mensagem','chat',C.mur.c],['aviso','Aviso','mega','#FFC94D'],['convocacao','Convocação','cal','#3DDC97']].map(([k,n,i,c])=>`<button type="button" style="--sc:${c}" data-b="tipo" data-k="${k}" aria-pressed="${tp===k}">${ic(i,18)}${n}</button>`).join('')}</div>`:'';
  const hoje=new Date();const dd=hoje.toISOString().slice(0,10);
  const comp=`<form class="bsk-card" id="bskP" data-k="post">${seg}<div class="bsk-fld"><label for="bskT">${tp==='aviso'?'Aviso para todos':tp==='convocacao'?'Convocação: o que é':'Mensagem para o grupo'}</label><textarea id="bskT" maxlength="2000" required placeholder="${tp==='aviso'?'Ex.: Mensalidade vence dia 10':tp==='convocacao'?C.exConv:'Escreva aqui'}"></textarea></div>
    ${tp==='convocacao'?`<div class="bsk-row" style="align-items:flex-start"><div class="bsk-fld" style="flex:1;min-width:140px"><label for="bskD">Dia</label><input id="bskD" type="date" min="${dd}" value="${dd}"></div><div class="bsk-fld" style="flex:1;min-width:110px"><label for="bskH">Hora</label><input id="bskH" type="time" value="19:00"></div></div><div class="bsk-fld"><label for="bskL">Local</label><input id="bskL" maxlength="80" placeholder="Opcional"></div>`:''}
    <button class="bsk-btn ${tp==='msg'?'ar':'pri'} full">${ic('send')}${tp==='msg'?'Enviar mensagem':tp==='aviso'?'Publicar aviso':'Enviar convocação'}</button></form>`;
  const meusG=B.grupos.length>1?`<div class="bsk-chips">${B.grupos.map(x=>`<button class="bsk-chip" data-b="grupo" data-k="${x.id}" aria-pressed="${x.id===g.id}">${esc(x.nome)}</button>`).join('')}</div>`:'';
  const membros=`<div class="bsk-card"><h3>${ic('team')} ${B.membros.length||''} no grupo</h3>${B.membros.slice(0,40).map(m=>{const pf=C.perfis.find(x=>x.k===m.perfil);const fn=pf&&pf.funcoes&&m.funcao?(pf.funcoes.find(x=>x[0]===m.funcao)||[])[1]:'';return`<div class="bsk-mem" style="--pc:${pf?pf.c:'#AEB8CC'}"><span class="av">${esc(ini(m.nome))}</span><div style="flex:1;min-width:0"><b>${esc(m.nome||'Sem nome')}</b><small>${esc(fn||(pf?pf.curto||pf.n:''))}</small></div>${m.admin?'<span class="bsk-badge">organiza</span>':''}</div>`}).join('')||'<p class="bsk-mut">Carregando…</p>'}</div>`;
  return`${meusG}<section class="bsk-hero"><span class="tg">${ic('chat',14)}${esc(tipoNome(g.tipo))}${g.cidade?' · '+esc(g.cidade):''}</span><h2>${esc(g.nome)}</h2><p>${adm?'Você organiza. Mande avisos e convocações, e a galera confirma presença aqui.':'Os avisos e convocações de quem organiza chegam aqui.'}</p></section>
  <div class="bsk-lay"><div>${comp}${B.err?`<div class="bsk-card"><p>${esc(B.err)}</p><button class="bsk-btn" data-b="recarregar">Tentar de novo</button></div>`:''}
  ${conv.map(post).join('')}${fix.map(post).join('')}${rest.map(post).join('')||(B.loading?'<p class="bsk-empty">Carregando…</p>':conv.length||fix.length?'':`<div class="bsk-card bsk-empty">${ic('chat',28)}<p>Nada por aqui ainda. ${adm?'Mande o primeiro aviso.':'Diga oi para o grupo.'}</p></div>`)}</div>
  <div class="bsk-side">${adm?conviteCard(g):''}${membros}<div class="bsk-row"><button class="bsk-btn ghost" data-b="conta">${ic('user')}Conta e perfil</button><button class="bsk-btn ghost dang" data-b="sairg">${ic('out')}${B.conf==='sairg'?'Toque de novo':'Sair do grupo'}</button></div></div></div>`}
function post(x){const me=B.user&&x.user_id===B.user.id;const adm=admin();const lab={aviso:['Aviso','mega'],convocacao:['Convocação','cal'],msg:['Mensagem','chat']}[x.tipo];
  let h=`<article class="bsk-post ${x.tipo}${me&&x.tipo==='msg'?' me':''}"><div class="hd"><span class="ty">${ic(lab[1],14)}${lab[0]}</span><b>${esc(x.autor||'Alguém')}</b><span>· ${ago(x.criado)}</span>${x.fixado?`<span style="color:#FFC94D">${ic('pin',14)}</span>`:''}${adm&&B.den&&B.den[x.id]?`<span class="bsk-den">${B.den[x.id]} ${B.den[x.id]>1?'denúncias':'denúncia'}</span>`:''}</div>
  <div class="ac">${adm&&x.tipo!=='convocacao'?`<button data-b="fixar" data-k="${x.id}" aria-label="${x.fixado?'Desafixar':'Fixar no topo'}">${ic('pin',18)}</button>`:''}${me||adm?`<button data-b="apagar" data-k="${x.id}" aria-label="Apagar">${B.conf==='p'+x.id?ic('check',18):ic('trash',18)}</button>`:''}${!me&&!adm?`<button data-b="denunciar" data-k="${x.id}" aria-label="Denunciar mensagem">${B.conf==='d'+x.id?ic('check',18):ic('flag',18)}</button>`:''}${!me&&B.user?`<button data-b="bloquear" data-k="${x.id}" aria-label="Bloquear quem publicou">${B.conf==='b'+x.id?ic('check',18):ic('ban',18)}</button>`:''}</div><p>${esc(x.texto)}</p>`;
  if(x.tipo==='convocacao'){const ps=B.pres[x.id]||[];const mine=ps.find(r=>B.user&&r.user_id===B.user.id);const cnt=k=>ps.filter(r=>r.resp===k);
    h+=`<div class="when">${x.quando?`<span>${ic('cal',16)}${esc(quando(x.quando))}</span>`:''}${x.local?`<span>${ic('place',16)}${esc(x.local)}</span>`:''}</div>
    <div class="bsk-rsvp" role="group" aria-label="Sua resposta">${[['vou','Vou'],['talvez','Talvez'],['nao','Não vou']].map(([k,n])=>`<button data-b="rsvp" data-k="${x.id}" data-r="${k}" aria-pressed="${mine&&mine.resp===k}">${n} · ${cnt(k).length}</button>`).join('')}</div>
    ${cnt('vou').length?`<div class="bsk-who"><b style="color:#3DDC97">Vão:</b> ${cnt('vou').map(r=>esc(r.nome)).join(', ')}</div>`:''}${cnt('talvez').length?`<div class="bsk-who"><b style="color:#FFC94D">Talvez:</b> ${cnt('talvez').map(r=>esc(r.nome)).join(', ')}</div>`:''}`}
  return h+'</article>'}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-b]');if(!b||!B.el||!B.el.contains(b))return;const k=b.dataset.k;
  switch(b.dataset.b){
  case'google':return login();
  case'criar':return openOv('criar');
  case'codigo':return openOv('codigo');
  case'conta':return openOv('conta');
  case'tipo':B.tipo=k;return paint();
  case'grupo':B.gid=k;LS.set('gid',k);B.posts=[];B.membros=[];paint();if(C.onGroup)try{C.onGroup(grupo())}catch(e){}await loadMural();return paint();
  case'recarregar':await loadMural();return paint();
  case'rsvp':{const r=await B.sb.from('bsk_presenca').upsert({mural_id:k,user_id:B.user.id,nome:nomeUser(),resp:b.dataset.r},{onConflict:'mural_id,user_id'});if(r.error)return toast(errTxt(r.error));await loadMural();return paint()}
  case'fixar':{const x=B.posts.find(p=>p.id===k);const r=await B.sb.from('bsk_mural').update({fixado:!x.fixado}).eq('id',k);if(r.error)return toast(errTxt(r.error));await loadMural();return paint()}
  case'apagar':{if(B.conf!=='p'+k){B.conf='p'+k;return paint()}B.conf=null;const r=await B.sb.from('bsk_mural').delete().eq('id',k);if(r.error)return toast(errTxt(r.error));await loadMural();return paint()}
  case'denunciar':{if(B.conf!=='d'+k){B.conf='d'+k;toast('Toque de novo para denunciar ao organizador');return paint()}B.conf=null;const r=await B.sb.from('bsk_denuncias').insert({mural_id:k,grupo_id:grupo().id,user_id:B.user.id});if(r.error&&!/duplicate|unique/i.test(r.error.message||''))return toast(errTxt(r.error));await loadMural();toast('Denúncia enviada. Quem organiza vai ver, e a mensagem sumiu para você');return paint()}
  case'bloquear':{const x=B.posts.find(p=>p.id===k);if(!x)return;if(B.conf!=='b'+k){B.conf='b'+k;toast('Toque de novo para não ver mais '+(x.autor||'essa pessoa'));return paint()}B.conf=null;const bq=LS.get('bloq',{});bq[x.user_id]=x.autor||'Alguém';LS.set('bloq',bq);toast('Você não vai mais ver mensagens de '+(x.autor||'essa pessoa'));return paint()}
  case'sairg':{if(B.conf!=='sairg'){B.conf='sairg';return paint()}B.conf=null;const g=grupo();const r=await B.sb.from('bsk_membros').delete().eq('grupo_id',g.id).eq('user_id',B.user.id);if(r.error)return toast(errTxt(r.error));await loadGrupos();B.posts=[];B._first=0;toast('Você saiu de '+g.nome);return paint()}}});
document.addEventListener('submit',e=>{const f=e.target;if(!B.el||!B.el.contains(f))return;e.preventDefault();const btn=f.querySelector('button:not([type=button])');if(btn)btn.disabled=true;submit(f.dataset.k,f).finally(()=>{if(btn)btn.disabled=false})});

/* ---------- API para o app ---------- */
window.BSK={perfil,funcao,render,open:openOv,instCard,jaInst,instalar,
  tabs:all=>{const p=perfil();if(!p||!p.tabs)return all;return p.tabs.filter(t=>all.includes(t))},
  logged:()=>!!B.user,grupo,
  first:()=>{const p=perfil();return p&&p.tabs?p.tabs[0]:null}};
acct();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
