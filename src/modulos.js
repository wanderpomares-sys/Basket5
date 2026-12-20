/* ================= módulos Técnico e Preparador físico ================= */
const TECSUB=[['painel','Painel'],['ele','Elenco'],['plano','Plano de treino'],['prancheta','Prancheta'],['arr','Arremesso'],['quint','Quintetos'],['passes','Passes'],['adv','Adversários']];
const FISSUB=[['painel','Painel'],['pront','Prontidão'],['carga','Carga'],['aval','Avaliações'],['les','Lesões'],['prev','Prevenção']];
const subnav=(tab,list)=>`<div class="chips scroll" style="flex-wrap:nowrap;margin:-4px 0 14px;padding-bottom:4px">${list.map(([k,n])=>`<button class="chip ${(V.sub||'painel')===k?'on':''}" data-go="${tab}:${k}" style="flex:none">${n}</button>`).join('')}</div>`;
const today7=()=>{const d=new Date();d.setDate(d.getDate()-6);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const injured=id=>S.inj.some(x=>x.pid===id&&x.status!=='liberado');

/* ---------- Técnico ---------- */
function viewTec(){const s=V.sub||'painel';
 if(s==='ele')return viewRoster();if(s==='arr')return viewArr();if(s==='shot')return viewShot();
 const head=band('tec',{painel:'Técnico',plano:'Plano de treino',prancheta:'Prancheta tática',quint:'Quintetos',passes:'Conexões de passe',adv:'Scout dos adversários'}[s]||'Técnico',
  {painel:'Tudo o que o técnico usa entre um jogo e outro: elenco, treino, jogadas e leitura do adversário.',plano:'Monte a sessão em blocos, com tempo de cada parte e jogos reduzidos.',prancheta:'Arraste os jogadores, desenhe as setas e guarde as jogadas do time.',quint:'Saldo de pontos de cada combinação de cinco em quadra.',passes:'Quem dá a bola para quem fazer cesta.',adv:'Anote como o adversário joga e monte o plano do próximo jogo.'}[s]||'',
  `<svg class="ill" viewBox="0 0 100 100" aria-hidden="true"><rect x="16" y="14" width="68" height="78" rx="8" fill="none" stroke="#C9B8F0" stroke-width="5"/><rect x="36" y="6" width="28" height="14" rx="4" fill="#C9B8F0"/><path d="M30 44l10 10 20-20M30 72h40" stroke="#C9B8F0" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`)+subnav('tec',TECSUB);
 return head+({painel:tecPainel,plano:tecPlano,prancheta:tecBoard,quint:tecQuint,passes:tecPasses,adv:tecAdv}[s]||tecPainel)()}
function lineups(){const m={};for(const g of S.games.filter(g=>g.st==='fim')){for(const e of g.ev){const v={'2c':2,'3c':3,'1c':1}[e.k];let d=0;if(v&&e.p)d=v;else if(/^a[123]$/.test(e.k))d=-(+e.k[1]);else continue;if(!e.on||e.on.length!==5)continue;const k=[...e.on].sort().join(',');const o=m[k]||(m[k]={ids:[...e.on],pf:0,pc:0,n:0});if(d>0)o.pf+=d;else o.pc-=d;o.n++}}
 return Object.values(m).filter(o=>o.n>=3).sort((a,b)=>(b.pf-b.pc)-(a.pf-a.pc))}
function passes(){const m={};for(const g of S.games)for(const e of g.ev)if(e.k==='as'&&e.to){const k=e.p+'>'+e.to;m[k]=(m[k]||0)+1}return Object.entries(m).map(([k,n])=>{const[a,b]=k.split('>');return{a,b,n}}).sort((x,y)=>y.n-x.n)}
const sn=id=>esc(P(id).num)+' '+esc(P(id).nome.split(' ')[0]);
function tecPainel(){const lq=lineups()[0],pa=passes()[0];const next=S.plans.filter(p=>!p.done).sort((a,b)=>a.data.localeCompare(b.data))[0];
 const ss=S.shots.slice(-3);const c=ss.reduce((a,x)=>a+x.z.reduce((b,z)=>b+z.c,0),0),t=ss.reduce((a,x)=>a+x.z.reduce((b,z)=>b+z.t,0),0);
 const card=(sub,title,body,btn)=>`<div class="card"><h3>${title}</h3><div class="mut sm">${body}</div><button class="btn full" data-go="tec:${sub}" style="margin-top:10px">${btn}</button></div>`;
 return`<div class="grid mini">${card('plano','Próximo treino',next?`${fdate(next.data)} · ${esc(next.nome)} · ${next.blocks.reduce((a,b)=>a+(+b.min||0),0)} min`:'Nenhum treino planejado.','Abrir plano de treino')}
${card('quint','Melhor quinteto',lq?`${lq.ids.map(id=>esc(P(id).num)).join(' · ')} · saldo ${lq.pf-lq.pc>0?'+':''}${lq.pf-lq.pc}`:'Aparece depois de jogos marcados.','Ver quintetos')}
${card('passes','Dupla que mais combina',pa?`${sn(pa.a)} → ${sn(pa.b)} · ${pa.n} cestas`:'Marque assistências no modo completo.','Ver passes')}
${card('arr','Arremesso no treino',t?`${pct(c,t)} nas últimas ${ss.length} séries`:'Nenhuma série ainda.','Abrir planilha')}
${card('prancheta','Jogadas guardadas',S.plays.length?S.plays.map(p=>esc(p.nome)).join(' · '):'Nenhuma jogada guardada.','Abrir prancheta')}
${card('adv','Próximo adversário',S.scout.length?esc(S.scout[S.scout.length-1].adv):'Nenhum adversário anotado.','Abrir scout')}</div>`}

/* plano de treino com jogos reduzidos */
const BT={aq:['Aquecimento','var(--m-fis)'],fu:['Fundamentos','var(--m-ele)'],jr:['Jogos reduzidos','var(--m-jog)'],ta:['Tática','var(--m-tec)'],ar:['Arremesso','var(--m-tre)'],co:['Coletivo 5x5','var(--m-num)'],vc:['Volta à calma','var(--m-mai)']};
const TPL={base:['Base (sub-13 e sub-15)',[['aq',15,'Aquecimento neuromuscular (ver Prevenção)'],['fu',20,'Drible, passe e bandeja com as duas mãos'],['jr',25,'2x2 e 3x3 em meia quadra, 3 min por rodada'],['ar',10,'Série de arremesso depois do esforço'],['co',15,'5x5 com regra: 3 passes antes do arremesso'],['vc',5,'Alongamento leve e conversa']]],
 comp:['Competitivo (sub-17 e adulto)',[['aq',15,'Aquecimento neuromuscular'],['ta',20,'Sistema ofensivo do time e leitura de defesa'],['jr',20,'3x3 e 4x4 com transição'],['ta',15,'Fim de jogo: posse final e faltas'],['co',20,'5x5 com placar e tempo'],['ar',10,'Lances livres cansado']]],
 vesp:['Véspera de jogo (leve)',[['aq',12,'Aquecimento curto'],['ta',20,'Revisar o plano contra o adversário'],['ar',15,'Arremesso nas zonas do jogo'],['vc',8,'Soltura e conversa']]]};
function tecPlano(){const ps=S.plans.slice().sort((a,b)=>b.data.localeCompare(a.data));const ed=V.plan;
 if(ed)return planEditor(ed);
 return`<div class="card" style="--c:var(--act)"><h3>Nova sessão a partir de um modelo</h3><div class="chips">${Object.entries(TPL).map(([k,[n]])=>`<button class="chip" data-tpl="${k}">${n}</button>`).join('')}<button class="chip" data-tpl="">Em branco</button></div>
<p class="note">Jogos reduzidos: numa revisão com meta-análise de 2025 (Li e colegas, Biology of Sport), formatos menores como 1x1 e 2x2 deram mais dribles, arremessos e rebotes por atleta; 3x3 e 4x4 deram mais passes que o 5x5.</p></div>
<div class="list" style="margin-top:12px">${ps.map(p=>{const tot=p.blocks.reduce((a,b)=>a+(+b.min||0),0);return`<div class="li"><div class="num" style="font-size:14px">${fdate(p.data).slice(0,5)}</div><div class="grow"><b>${esc(p.nome)}</b><div class="sm mut">${tot} min · ${p.blocks.length} blocos${p.done?' · ✓ feito':''}</div><div class="bar" style="display:flex;margin-top:6px;height:8px">${p.blocks.map(b=>`<i style="width:${tot?b.min/tot*100:0}%;background:${BT[b.t][1]};border-radius:0"></i>`).join('')}</div></div><button class="ib" data-edplan="${p.id}" aria-label="Abrir">${ic('edit')}</button></div>`}).join('')||'<p class="mut">Nenhuma sessão ainda.</p>'}</div>`}
function planEditor(p){const tot=p.blocks.reduce((a,b)=>a+(+b.min||0),0);
 return`<div class="card"><div class="fg"><label class="f">Nome<input id="plNome" value="${esc(p.nome)}" maxlength="50"></label><label class="f">Data<input id="plData" type="date" value="${p.data}"></label></div>
<div class="list" style="margin-top:12px">${p.blocks.map((b,i)=>`<div class="li" style="border-left:4px solid ${BT[b.t][1]}"><div class="grow"><select data-blt="${i}" style="margin-bottom:6px">${Object.entries(BT).map(([k,[n]])=>`<option value="${k}" ${b.t===k?'selected':''}>${n}</option>`).join('')}</select><input data-bld="${i}" value="${esc(b.desc)}" maxlength="90" placeholder="O que fazer"></div><input data-blm="${i}" type="number" min="1" max="120" value="${b.min}" style="width:76px" aria-label="Minutos"><button class="ib" data-bldel="${i}" aria-label="Tirar bloco">${ic('trash')}</button></div>`).join('')}</div>
<div class="row sb" style="margin-top:10px"><button class="btn" data-x="bladd">${ic('plus')}Bloco</button><b class="big" style="font-size:30px">${tot} min</b></div>
<div class="bar" style="display:flex;margin:10px 0;height:12px">${p.blocks.map(b=>`<i style="width:${tot?b.min/tot*100:0}%;background:${BT[b.t][1]};border-radius:0"></i>`).join('')}</div>
<div class="legend">${[...new Set(p.blocks.map(b=>b.t))].map(t=>`<span><i style="background:${BT[t][1]}"></i>${BT[t][0]}</span>`).join('')}</div>
<div class="row" style="margin-top:14px"><button class="btn pri" data-x="plsave">Salvar sessão</button><button class="btn" data-x="pldone">${p.done?'Marcar como não feito':'✓ Marcar como feito'}</button><button class="btn ghost" data-x="plclose">Voltar</button><button class="btn dang" data-x="pldel">${ic('trash')}Apagar</button></div></div>`}

/* prancheta tática */
const FORM={aberto:['5 abertos',{o1:[75,88],o2:[22,70],o3:[128,70],o4:[10,14],o5:[140,14]}],horns:['Horns',{o1:[75,88],o2:[10,14],o3:[140,14],o4:[56,58],o5:[94,58]}],q41:['4 fora e 1 dentro',{o1:[75,88],o2:[18,62],o3:[132,62],o4:[12,14],o5:[96,30]}],box:['Box',{o1:[75,88],o2:[52,22],o3:[98,22],o4:[52,58],o5:[98,58]}]};
const DEF0={d1:[75,74],d2:[34,60],d3:[116,60],d4:[52,30],d5:[98,30]};
function boardSVG(b){const pc=(k,[x,y])=>{const o=k[0]==='o';return`<g data-pk="${k}" style="cursor:grab">${o?`<circle cx="${x}" cy="${y}" r="5.5" fill="var(--act)" stroke="#141A26" stroke-width=".8"/><text x="${x}" y="${y+2.2}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#141A26" font-family="Barlow Condensed,sans-serif">${k[1]}</text>`:`<path d="M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8" stroke="var(--m-tec)" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="transparent"/>`}</g>`};
 const arrows=(b.arrows||[]).map(a=>`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#F3F1EC" stroke-width="1.2" marker-end="url(#ah)" stroke-dasharray="${a[4]?'3 2':'none'}"/>`).join('');
 const st=V.arrowStart?`<circle cx="${V.arrowStart[0]}" cy="${V.arrowStart[1]}" r="2.5" fill="#F3F1EC"/>`:'';
 return courtSVG([],{id:'board'}).replace('</svg>',`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#F3F1EC"/></marker></defs>${arrows}${st}${Object.entries(b.def).map(([k,v])=>pc(k,v)).join('')}${Object.entries(b.of).map(([k,v])=>pc(k,v)).join('')}</svg>`)}
function tecBoard(){V.board=V.board||{nome:'',of:JSON.parse(JSON.stringify(FORM.aberto[1])),def:JSON.parse(JSON.stringify(DEF0)),arrows:[]};V.bmode=V.bmode||'mover';const b=V.board;
 return`<div class="card"><div class="chips" style="margin-bottom:8px">${Object.entries(FORM).map(([k,[n]])=>`<button class="chip" data-form="${k}">${n}</button>`).join('')}</div>
<div style="max-width:460px;margin:0 auto">${boardSVG(b)}</div>
<div class="chips" style="margin-top:10px"><button class="chip ${V.bmode==='mover'?'on':''}" data-bmode="mover">Mover jogadores</button><button class="chip ${V.bmode==='passe'?'on':''}" data-bmode="passe">Seta de passe</button><button class="chip ${V.bmode==='corte'?'on':''}" data-bmode="corte">Seta de corte</button><button class="chip" data-x="bundo">Desfazer seta</button><button class="chip" data-x="bclear">Limpar setas</button></div>
<p class="note">${V.bmode==='mover'?'Arraste os jogadores. Laranja é o ataque, X é a defesa.':'Toque no ponto de saída e depois no de chegada. Passe fica tracejado, corte fica contínuo.'}</p>
<div class="row" style="margin-top:8px"><input id="bNome" placeholder="Nome da jogada, ex.: Horns flex" maxlength="40" value="${esc(b.nome||'')}" style="flex:1"><button class="btn pri" data-x="bsave">Guardar jogada</button></div></div>
<div class="list" style="margin-top:12px">${S.plays.map(p=>`<div class="li"><div class="grow"><b>${esc(p.nome)}</b><div class="sm mut">${(p.arrows||[]).length} setas</div></div><button class="btn" data-bload="${p.id}">Abrir</button><button class="ib" data-bdel="${p.id}" aria-label="Apagar jogada">${ic('trash')}</button></div>`).join('')}</div>`}

/* arremesso (planilha) */
function viewArr(){const ss=S.shots.slice().sort((a,b)=>a.data.localeCompare(b.data));
 const evo=ss.slice(-8).map(x=>{const c=x.z.reduce((a,z)=>a+z.c,0),t=x.z.reduce((a,z)=>a+z.t,0);return{l:fdate(x.data).slice(0,5),v:t?Math.round(c/t*100):0,c:x.fad?'var(--bad)':'var(--area)'}});
 const byZ=ZK.map(n=>{let c=0,t=0,cf=0,tf=0;for(const x of ss.slice(-6)){const z=x.z.find(q=>q.n===n);if(!z)continue;if(x.fad){cf+=z.c;tf+=z.t}else{c+=z.c;t+=z.t}}return{n,c,t,cf,tf}});
 return band('tec','Planilha de arremesso','Séries por zona, descansado e depois de esforço, como no jogo.')+subnav('tec',TECSUB)+`<div class="split">
<div class="card"><button class="btn pri full" data-go="tec:shot">${ic('plus')}Nova série de arremessos</button>
${evo.length?`<h3 style="margin-top:14px">Acerto geral por série</h3>${chart('line',evo,170)}<div class="legend"><span><i style="background:var(--m-tec)"></i>descansado</span><span><i style="background:var(--bad)"></i>em fadiga</span></div>`:''}</div>
<div class="card"><h3>Por zona (últimas séries)</h3>${byZ.map(z=>`<div style="margin:9px 0"><div class="row sb sm"><span>${z.n}</span><span><b>${pct(z.c,z.t)}</b> descansado · <b>${pct(z.cf,z.tf)}</b> cansado</span></div><div class="bar"><i style="width:${z.t?z.c/z.t*100:0}%"></i></div><div class="bar" style="margin-top:3px;--c:var(--bad)"><i style="width:${z.tf?z.cf/z.tf*100:0}%"></i></div></div>`).join('')}
<p class="note">Uma revisão de 2025 (Li e colegas, Frontiers in Physiology) mostrou que o cansaço forte derruba o acerto, mais na bola de 3.</p></div></div>`}

function tecQuint(){const L=lineups();return`<div class="card neutral" style="padding:8px"><div class="scroll"><table><thead><tr><th>Quinteto</th><th>A favor</th><th>Contra</th><th>Saldo</th><th>Lances</th></tr></thead><tbody>
${L.slice(0,10).map(o=>{const s=o.pf-o.pc;return`<tr><td>${o.ids.map(id=>esc(P(id).num)).sort((a,b)=>a-b).join(' · ')}</td><td>${o.pf}</td><td>${o.pc}</td><td style="color:${s>0?'var(--ok)':s<0?'var(--bad)':'inherit'}"><b>${s>0?'+':''}${s}</b></td><td>${o.n}</td></tr>`}).join('')||'<tr><td colspan="5">Ainda sem lances suficientes.</td></tr>'}</tbody></table></div></div>
<p class="note">Conta só lances marcados com os cinco em quadra e quintetos com pelo menos 3 lances. Use junto com os minutos: um quinteto que jogou pouco pode enganar.</p>`}
function tecPasses(){const L=passes();const mx=L[0]?L[0].n:1;const giv={},rec={};L.forEach(x=>{giv[x.a]=(giv[x.a]||0)+x.n;rec[x.b]=(rec[x.b]||0)+x.n});
 return`<div class="card"><h3>Duplas que mais viram cesta</h3>${L.slice(0,8).map(x=>`<div style="margin:9px 0"><div class="row sb sm"><span>${sn(x.a)} → ${sn(x.b)}</span><b>${x.n}</b></div><div class="bar"><i style="width:${x.n/mx*100}%"></i></div></div>`).join('')||'<p class="mut">Marque assistências no modo completo: depois de cada cesta o app pergunta quem passou.</p>'}</div>
<div class="split" style="margin-top:12px"><div class="card neutral"><h3>Mais assistências</h3>${Object.entries(giv).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,n])=>`<div class="row sb sm" style="margin:6px 0"><span>${sn(id)}</span><b>${n}</b></div>`).join('')}</div><div class="card neutral"><h3>Mais cestas assistidas</h3>${Object.entries(rec).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,n])=>`<div class="row sb sm" style="margin:6px 0"><span>${sn(id)}</span><b>${n}</b></div>`).join('')}</div></div>`}
function tecAdv(){const e=V.advEd;if(e)return`<form class="card" id="fAdv"><div class="fg"><label class="f">Adversário<input id="vAdv" required maxlength="40" value="${esc(e.adv)}"></label><label class="f">Data do jogo<input id="vData" type="date" value="${e.data}"></label>
<label class="f">Como defende<select id="vDef">${['Individual','Zona 2-3','Zona 3-2','Zona 1-3-1','Pressão quadra toda','Mista'].map(o=>`<option ${e.def===o?'selected':''}>${o}</option>`).join('')}</select></label>
<label class="f">Ritmo<select id="vRit">${['Rápido, muita transição','Médio','Lento, joga meia quadra'].map(o=>`<option ${e.rit===o?'selected':''}>${o}</option>`).join('')}</select></label></div>
<label class="f" style="margin-top:12px">Quem é perigoso<textarea id="vPer" maxlength="300" style="min-height:70px" placeholder="Ex.: camisa 7 arremessa bem do canto">${esc(e.per)}</textarea></label>
<label class="f" style="margin-top:12px">Plano do jogo (3 pontos)<textarea id="vPla" maxlength="400" style="min-height:90px" placeholder="1. Fechar o canto do 7&#10;2. Correr na transição&#10;3. Rebote com 4 jogadores">${esc(e.pla)}</textarea></label>
<div class="row" style="margin-top:12px"><button class="btn pri">Salvar</button><button type="button" class="btn ghost" data-x="advclose">Voltar</button>${e.id?`<button type="button" class="btn dang" data-x="advdel">${ic('trash')}Apagar</button>`:''}</div></form>`;
 return`<button class="btn pri full" data-x="advnew">${ic('plus')}Anotar adversário</button><div class="list" style="margin-top:12px">${S.scout.slice().reverse().map(x=>{const hist=S.games.filter(g=>g.st==='fim'&&g.adv.toLowerCase()===x.adv.toLowerCase()).map(g=>{const[a,b]=score(g);return(a>b?'✓ ':'✕ ')+a+'x'+b}).join(', ');return`<div class="li"><div class="grow"><b>${esc(x.adv)}</b><div class="sm mut">${fdate(x.data)} · ${esc(x.def)}${hist?' · já jogamos: '+esc(hist):''}</div><div class="sm" style="margin-top:4px;white-space:pre-line">${esc(x.pla)}</div></div><button class="ib" data-advedit="${x.id}" aria-label="Editar">${ic('edit')}</button></div>`}).join('')||'<p class="mut">Nenhum adversário anotado.</p>'}</div>`}

/* ---------- Preparador físico ---------- */
function viewFis(){const s=V.sub||'painel';
 const head=band('fis',{painel:'Preparador físico',pront:'Prontidão do dia',carga:'Carga do treino',aval:'Avaliações físicas',les:'Lesões e afastamentos',prev:'Prevenção'}[s]||'Preparador físico',
  {painel:'Prontidão, carga, testes, lesões e prevenção do time num lugar só.',pront:'Quatro perguntas rápidas por atleta antes do treino (Índice de Hooper).',carga:'Esforço percebido × minutos, semana a semana.',aval:'Salto, velocidade, agilidade e resistência, com a evolução de cada atleta.',les:'Quem está fora, desde quando e quando deve voltar.',prev:'Aquecimento neuromuscular de 15 minutos e quantas vezes o time fez.'}[s]||'',
  `<svg class="ill" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 86C20 66 10 48 10 34a18 18 0 0 1 40-8 18 18 0 0 1 40 8c0 14-10 32-40 52z" fill="none" stroke="#EFB0C9" stroke-width="5"/><path d="M22 48h14l6-12 8 22 6-10h22" fill="none" stroke="#EFB0C9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`)+subnav('fis',FISSUB);
 return head+({painel:fisPainel,pront:fisPront,carga:fisCarga,aval:fisAval,les:fisLes,prev:fisPrev}[s]||fisPainel)()}
const hooper=w=>w.sono+w.est+w.fad+w.dor;
function hStatus(w){const hist=S.well.filter(x=>x.pid===w.pid&&x.data<w.data).sort((a,b)=>b.data.localeCompare(a.data)).slice(0,14).map(hooper);const v=hooper(w);
 if(Math.max(w.sono,w.est,w.fad,w.dor)>=6)return['bad','Atenção: algum item em 6 ou 7'];
 if(hist.length>=4){const m=hist.reduce((a,b)=>a+b,0)/hist.length;const sd=Math.sqrt(hist.reduce((a,b)=>a+(b-m)**2,0)/hist.length)||1;if(v>m+sd)return['bad',`Acima do normal dele (média ${d1(m)})`]}
 return['ok','Normal']}
function weekChange(){const w=weeks();if(w.length<2)return null;const cur=w[w.length-1].carga;const prev=w.slice(-5,-1);const m=prev.reduce((a,b)=>a+b.carga,0)/prev.length;return m?Math.round((cur-m)/m*100):null}
function fisPainel(){const td=S.well.filter(w=>w.data===lastWellDay());const al=td.filter(w=>hStatus(w)[0]==='bad');const out=S.inj.filter(x=>x.status!=='liberado');const wc=weekChange();
 const prevN=S.prev.filter(d=>d>=today7()).length;
 const card=(sub,title,body,btn)=>`<div class="card"><h3>${title}</h3><div class="mut sm">${body}</div><button class="btn full" data-go="fis:${sub}" style="margin-top:10px">${btn}</button></div>`;
 return`<div class="kpis"><div class="kpi"><b style="color:${al.length?'var(--bad)':'var(--ok)'}">${al.length}</b><span>em atenção na prontidão</span></div><div class="kpi"><b>${out.length}</b><span>afastados agora</span></div><div class="kpi"><b>${wc==null?'–':(wc>0?'+':'')+wc+'%'}</b><span>carga da semana × média de 4</span></div><div class="kpi"><b>${prevN}</b><span>aquecimentos nos últimos 7 dias</span></div></div>
<div class="grid mini" style="margin-top:12px">${card('pront','Prontidão',al.length?al.map(w=>sn(w.pid)).join(', ')+' fora do normal':td.length?'Todos dentro do normal deles.':'Ninguém respondeu ainda.','Registrar prontidão')}
${card('les','Afastados',out.length?out.map(x=>sn(x.pid)+' · '+esc(x.parte)).join('<br>'):'Ninguém afastado.','Abrir lesões')}
${card('aval','Avaliações',S.tests.length?'Última bateria em '+fdate(S.tests.map(t=>t.data).sort().pop()):'Nenhum teste ainda.','Abrir avaliações')}
${card('prev','Prevenção','Aquecimento neuromuscular de 15 minutos, antes de todo treino.','Abrir prevenção')}</div>`}
const lastWellDay=()=>S.well.map(w=>w.data).sort().pop()||today();
function fisPront(){const day=V.wday||lastWellDay();const td=S.well.filter(w=>w.data===day);const miss=act().filter(p=>!td.some(w=>w.pid===p.id));
 let W=V.well;if(!W){const pid=miss[0]?miss[0].id:(act()[0]||{}).id;const ex=td.find(w=>w.pid===pid);W=ex?{pid,sono:ex.sono,est:ex.est,fad:ex.fad,dor:ex.dor}:{pid,sono:2,est:2,fad:2,dor:2};V.well=W}
 const row=(k,lab,low,high)=>`<div style="margin:10px 0"><div class="row sb sm"><b>${lab}</b><span class="mut">1 ${low} · 7 ${high}</span></div><div class="chips" style="margin-top:6px">${[1,2,3,4,5,6,7].map(n=>`<button class="chip ${W[k]===n?'on':''}" data-wk="${k}:${n}" style="min-width:40px">${n}</button>`).join('')}</div></div>`;
 return`<div class="card" style="--c:var(--act)"><div class="fg"><label class="f">Dia<input id="wDay" type="date" value="${day}"></label><label class="f">Atleta<select id="wPid">${act().map(p=>`<option value="${p.id}" ${W.pid===p.id?'selected':''}>${esc(p.num)} ${esc(p.nome)}${td.some(w=>w.pid===p.id)?' ✓':''}</option>`).join('')}</select></label></div>
${row('sono','Sono','muito bom','muito ruim')}${row('est','Estresse','nenhum','muito alto')}${row('fad','Cansaço','nenhum','muito alto')}${row('dor','Dor muscular','nenhuma','muito forte')}
<div class="row sb" style="margin-top:6px"><span class="mut">Total (4 a 28, menor é melhor)</span><b class="big" style="font-size:32px">${hooper(W)}</b></div>
<button class="btn pri full" data-x="wsave" style="margin-top:10px">Salvar resposta</button></div>
<h2 class="sec">${fdate(day)} · ${td.length} de ${act().length} responderam</h2>
<div class="list">${td.map(w=>{const[st,txt]=hStatus(w);return`<div class="li"><div class="num">${esc(P(w.pid).num)}</div><div class="grow"><b>${esc(P(w.pid).nome)}</b><div class="sm mut">Sono ${w.sono} · Estresse ${w.est} · Cansaço ${w.fad} · Dor ${w.dor}</div></div><span class="pill ${st}">${st==='ok'?'✓ ':'! '}${txt}</span></div>`}).join('')}</div>
${miss.length?`<p class="mut sm" style="margin-top:10px">Faltam: ${miss.map(p=>esc(p.num)).join(', ')}</p>`:''}
<p class="note">Índice de Hooper com a referência do próprio atleta: o alerta acende quando o total passa da média dele mais um desvio, como recomenda a revisão de Rebelo e colegas (Sports Medicine, 2026), que prefere o escore somado a perguntas soltas.</p>`}
function fisCarga(){const wk=weeks();const last=wk[wk.length-1]||{carga:0,mono:0};const wc=weekChange();
 return`<div class="split"><form class="card" id="fLoad"><h3>Registrar treino</h3><div class="fg"><label class="f">Data<input id="lData" type="date" value="${today()}"></label><label class="f">Duração (min)<input id="lMin" type="number" min="5" max="300" value="${V.loadMin||90}"></label>
<label class="f">Esforço percebido (0 a 10)<select id="lRpe">${['0 repouso','1 muito leve','2 leve','3 moderado','4 um pouco forte','5 forte','6 forte','7 muito forte','8 muito forte','9 quase máximo','10 máximo'].map((t,i)=>`<option value="${i}" ${i===6?'selected':''}>${t}</option>`).join('')}</select></label>
<label class="f">Foco<input id="lNota" maxlength="60" placeholder="Ex.: defesa e transição" value="${esc(V.loadNota||'')}"></label></div><button class="btn pri full" style="margin-top:12px">Salvar treino</button>
<p class="note">Carga = esforço percebido × minutos (método sRPE). Pergunte o esforço uns 30 minutos depois do treino.</p></form>
<div class="card"><h3>Semana a semana</h3><div class="kpis"><div class="kpi"><b>${last.carga}</b><span>carga da semana atual</span></div><div class="kpi"><b>${wc==null?'–':(wc>0?'+':'')+wc+'%'}</b><span>contra a média das 4 anteriores</span></div><div class="kpi"><b>${last.mono?d1(last.mono):'–'}</b><span>monotonia (média ÷ variação)</span></div><div class="kpi"><b>${last.mono?Math.round(last.carga*last.mono):'–'}</b><span>tensão (carga × monotonia)</span></div></div>
${chart('bars',wk.slice(-6).map(w=>({l:w.l,v:w.carga})),160)}
<p class="note">Diário do time, não diagnóstico: uma revisão de 2023 (Dudley e colegas, Sports Medicine) achou ligação fraca entre essa carga e lesões em adolescentes. Por isso o app compara com as semanas anteriores e não usa a razão aguda:crônica, hoje muito questionada.</p></div></div>
<div class="list" style="margin-top:10px">${S.loads.slice().sort((a,b)=>b.data.localeCompare(a.data)).slice(0,8).map(l=>`<div class="li"><div class="num">${l.rpe}</div><div class="grow"><b>${fdate(l.data)} · ${l.min} min</b><div class="sm mut">${esc(l.nota||'')}</div></div><b>${l.rpe*l.min}</b><button class="ib" data-delload="${l.id}" aria-label="Apagar treino">${ic('trash')}</button></div>`).join('')}</div>`}
const TST=[['salto','Salto vertical','cm',1],['sp20','Sprint 20 m','s',-1],['sp20b','Sprint 20 m com bola','s',-1],['tt','Agilidade (teste T)','s',-1],['yoyo','Yo-Yo IR1','m',1],['peso','Peso','kg',0],['alt','Altura','cm',0]];
function fisAval(){const pid=V.apid||(act()[0]||{}).id;const mine=S.tests.filter(t=>t.pid===pid).sort((a,b)=>a.data.localeCompare(b.data));const L=mine[mine.length-1],Pv=mine[mine.length-2];
 const teamAvg=k=>{const v=act().map(p=>{const t=S.tests.filter(x=>x.pid===p.id&&x[k]!=null&&x[k]!=='').sort((a,b)=>b.data.localeCompare(a.data))[0];return t?+t[k]:null}).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 return`<div class="card"><label class="f">Atleta<select id="aPid">${act().map(p=>`<option value="${p.id}" ${pid===p.id?'selected':''}>${esc(p.num)} ${esc(p.nome)}</option>`).join('')}</select></label>
<div class="scroll" style="margin-top:12px"><table><thead><tr><th>Teste</th><th>Agora</th><th>Mudou</th><th>Time</th></tr></thead><tbody>
${TST.map(([k,n,u,dir])=>{const a=L&&L[k]!==''&&L[k]!=null?+L[k]:null,b=Pv&&Pv[k]!==''&&Pv[k]!=null?+Pv[k]:null;const dc=u==='s'?2:0;const fm=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:dc,maximumFractionDigits:dc});const dlt=a!=null&&b!=null?+(a-b).toFixed(dc):null;const good=dlt==null||dir===0||dlt===0?null:dlt*dir>0;const tm=teamAvg(k);
 return`<tr><td>${n} <span class="mut">${u}</span></td><td><b>${a!=null?fm(a):'–'}</b></td><td style="color:${good==null?'var(--mut)':good?'var(--ok)':'var(--bad)'}">${dlt==null?'–':dlt===0?'igual':(dlt>0?'+':'')+fm(dlt)}</td><td>${tm!=null?fm(tm):'–'}</td></tr>`}).join('')}</tbody></table></div>
<p class="note">Verde é melhora: salto e Yo-Yo maiores, tempos menores. Time é a média do elenco. ${L?'Última bateria em '+fdate(L.data)+'.':''}</p></div>
<form class="card" id="fTest" style="margin-top:12px;--c:var(--act)"><h3>Nova bateria</h3><div class="fg"><label class="f">Data<input id="tData" type="date" value="${today()}"></label>${TST.map(([k,n,u])=>`<label class="f">${n} (${u})<input id="t_${k}" type="number" step="0.01" min="0" inputmode="decimal"></label>`).join('')}</div><button class="btn pri full" style="margin-top:12px">Salvar bateria</button>
<p class="note">Preencha só os testes que fez. Um estudo de 2025 com atletas de base (Calle e colegas) sugere usar um teste de salto e versões com bola para velocidade e agilidade, que se parecem mais com o jogo.</p></form>`}
const PARTES=['Tornozelo','Joelho','Coxa (posterior)','Coxa (anterior)','Lombar','Ombro','Mão ou dedo','Pé','Outra'];
function fisLes(){const act2=S.inj.filter(x=>x.status!=='liberado').sort((a,b)=>a.data.localeCompare(b.data)),old=S.inj.filter(x=>x.status==='liberado');
 const days=x=>{if(!x.volta)return'';const d=Math.round((new Date(x.volta+'T12:00')-new Date(today()+'T12:00'))/864e5);return d>0?`volta em ${d} dias`:d===0?'volta hoje':`previsão passou há ${-d} dias`};
 return`<form class="card" id="fInj" style="--c:var(--act)"><h3>Registrar afastamento</h3><div class="fg"><label class="f">Atleta<select id="iPid">${act().map(p=>`<option value="${p.id}">${esc(p.num)} ${esc(p.nome)}</option>`).join('')}</select></label><label class="f">Parte do corpo<select id="iParte">${PARTES.map(p=>`<option>${p}</option>`).join('')}</select></label><label class="f">Desde<input id="iData" type="date" value="${today()}"></label><label class="f">Previsão de volta<input id="iVolta" type="date"></label><label class="f">Observação<input id="iObs" maxlength="80" placeholder="Ex.: entorse leve, fazendo fisioterapia"></label></div><button class="btn pri full" style="margin-top:12px">Salvar</button>
<p class="note">Atleta afastado aparece marcado no elenco e na escolha dos titulares. Os dados ficam só neste aparelho.</p></form>
<h2 class="sec">Fora agora</h2><div class="list">${act2.map(x=>`<div class="li"><div class="num">${esc(P(x.pid).num)}</div><div class="grow"><b>${esc(P(x.pid).nome)} · ${esc(x.parte)}</b><div class="sm mut">desde ${fdate(x.data)}${x.volta?' · '+days(x):''}${x.obs?' · '+esc(x.obs):''}</div></div><select data-injst="${x.id}" aria-label="Situação" style="width:auto"><option value="afastado" ${x.status==='afastado'?'selected':''}>Afastado</option><option value="retorno" ${x.status==='retorno'?'selected':''}>Voltando aos poucos</option><option value="liberado">Liberado</option></select></div>`).join('')||'<p class="mut">Ninguém afastado.</p>'}</div>
${old.length?`<h2 class="sec">Histórico</h2><div class="list">${old.slice(-6).reverse().map(x=>`<div class="li"><div class="grow"><b>${sn(x.pid)} · ${esc(x.parte)}</b><div class="sm mut">${fdate(x.data)} · liberado</div></div></div>`).join('')}</div>`:''}`}
const PREV=[['Corrida leve e mobilidade de quadril e tornozelo',3],['Agachamento e afundo com controle do joelho',3],['Prancha e core (frente e lado)',2],['Equilíbrio numa perna e estabilidade de tornozelo',2],['Saltos com aterrissagem macia, joelho alinhado',3],['Mudanças de direção e deslocamento defensivo',2]];
function fisPrev(){const done=V.prevChk||[];const last28=S.prev.filter(d=>{const x=new Date();x.setDate(x.getDate()-27);return d>=x.toISOString().slice(0,10)}).length;const tr28=S.loads.filter(l=>{const x=new Date();x.setDate(x.getDate()-27);return l.data>=x.toISOString().slice(0,10)}).length;
 return`<div class="card" style="--c:var(--act)"><h3>Aquecimento neuromuscular · 15 min</h3><div class="list">${PREV.map(([n,m],i)=>`<button class="li" style="text-align:left;width:100%" data-pchk="${i}"><div class="num" style="background:${done.includes(i)?'var(--ok)':'var(--s2)'};color:${done.includes(i)?'var(--ink)':'inherit'}">${done.includes(i)?'✓':i+1}</div><div class="grow"><b>${n}</b><div class="sm mut">${m} min</div></div></button>`).join('')}</div>
<button class="btn pri full" data-x="prevsave" style="margin-top:12px">Marcar aquecimento feito hoje</button></div>
<div class="kpis" style="margin-top:12px"><div class="kpi"><b>${last28}</b><span>aquecimentos em 28 dias</span></div><div class="kpi"><b>${tr28?pct(Math.min(last28,tr28),tr28):'–'}</b><span>dos treinos tiveram aquecimento</span></div></div>
<div class="card neutral" style="margin-top:12px"><h3>O que a ciência mostra</h3><p class="sm mut" style="margin:0">A revisão sistemática de Antoranz e colegas (Journal of Clinical Medicine, 2024) apontou o treino neuromuscular (força, core, equilíbrio e agilidade) como a estratégia mais eficaz para lesões em geral e do joelho no basquete. Para entorse de tornozelo, tornozeleira de amarrar e exercícios de estabilidade tiveram o melhor resultado. O efeito depende de fazer sempre: por isso o app conta a adesão.</p></div>`}

/* ---------- comparar atletas ---------- */
function viewCompare(){const ids=act().map(p=>p.id);V.cmp=V.cmp||[ids[0],ids[1]];const{m}=seasonStats();
 const row=(lab,f,fmt)=>{const a=m[V.cmp[0]],b=m[V.cmp[1]];const va=a&&a.g?f(a):0,vb=b&&b.g?f(b):0;const mx=Math.max(va,vb)||1;return`<div style="margin:10px 0"><div class="row sb sm"><b style="color:var(--act)">${fmt(va)}</b><span class="mut">${lab}</span><b style="color:var(--m-num)">${fmt(vb)}</b></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div class="bar" style="direction:rtl;--c:var(--act)"><i style="width:${va/mx*100}%"></i></div><div class="bar"><i style="width:${vb/mx*100}%"></i></div></div></div>`};
 const sel=i=>`<select data-cmp="${i}">${act().map(p=>`<option value="${p.id}" ${V.cmp[i]===p.id?'selected':''}>${esc(p.num)} ${esc(p.nome)}</option>`).join('')}</select>`;
 return band('num','Comparar atletas','Médias por jogo na temporada, lado a lado.')+`<div class="card"><div class="fg">${sel(0)}${sel(1)}</div>
${row('Pontos',s=>s.pts/s.g,d1)}${row('Rebotes',s=>reb(s)/s.g,d1)}${row('Assistências',s=>s.as/s.g,d1)}${row('Roubos',s=>s.rb/s.g,d1)}${row('Aproveitamento real (TS%)',s=>ts(s)*100,v=>Math.round(v)+'%')}${row('De 3 pontos',s=>s.tpa?s.tpm/s.tpa*100:0,v=>Math.round(v)+'%')}${row('Eficiência',s=>eff(s)/s.g,d1)}${row('+/- total',s=>Math.max(0,s.pm),v=>Math.round(v))}</div>
<button class="btn" data-go="num" style="margin-top:12px">Voltar aos números</button>`}


/* ---------- vídeo do jogo: lances ligados ao YouTube ---------- */
const ytId=u=>{const m=/(?:youtu\.be\/|v=|\/live\/|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{11})/.exec(u||'');return m?m[1]:null};
const HL={'2c':'Cesta de 2','3c':'Cesta de 3','tc':'Toco','rb':'Roubo de bola'};
function highlights(g){if(!g.vidT0)return[];return g.ev.filter(e=>HL[e.k]&&e.w&&e.p).map(e=>({e,sec:Math.max(0,Math.round((e.w-g.vidT0)/1000)-6)}))}
const ytUrl=(id,sec)=>`https://www.youtube.com/watch?v=${id}&t=${sec}s`;
function vidCard(g){const hl=highlights(g);
 return`<div class="card" style="margin-top:12px;--c:var(--m-jog)"><h3>Vídeo do jogo e melhores lances</h3>
${!g.vidT0?`<p class="mut sm" style="margin:0">No jogo ao vivo, toque em "Começou a filmar" quando ligar a câmera ou a live do YouTube no celular. Depois cole o link aqui e cada cesta, toco e roubo vira um atalho para o momento certo do vídeo.</p>`
:`<form id="fVid" class="row" style="margin-bottom:10px"><input id="vidUrl" placeholder="Cole o link do YouTube do jogo" value="${g.vid?'https://youtu.be/'+esc(g.vid):''}" style="flex:1"><button class="btn area">Salvar link</button></form>
${g.vid?`<div class="list">${hl.slice(0,20).map(h=>`<a class="li" style="text-decoration:none;color:inherit" href="${ytUrl(g.vid,h.sec)}" target="_blank" rel="noopener"><div class="num" style="font-size:14px">▶</div><div class="grow"><b>${esc(HL[h.e.k])} · ${esc(P(h.e.p).num)} ${esc(P(h.e.p).nome.split(' ')[0])}</b><div class="sm mut">${h.e.q}º período · ${mmss(h.e.c)} no relógio</div></div></a>`).join('')||'<p class="mut">Nenhum lance marcado depois do início da filmagem.</p>'}</div>`:`<p class="mut sm" style="margin:0">${hl.length} lances já estão marcados no tempo do vídeo. Falta só colar o link.</p>`}`}
</div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-x="vidstart"]');if(!t)return;const g=curGame();if(!g)return;g.vidT0=Date.now();save();render();toast('Vídeo sincronizado. Os lances agora ficam marcados no tempo do vídeo')});
document.addEventListener('submit',e=>{if(e.target.id!=='fVid')return;e.preventDefault();const id=ytId($('#vidUrl').value);if(!id){toast('Esse link não parece do YouTube');return}const g=curGame();g.vid=id;save();render();toast('Link salvo')},true);

/* ---------- link do relatório para pais e atletas (sem servidor) ---------- */
function shareLink(g){const m=playerStats(g);const[a,b]=score(g);const ids=Object.keys(m).filter(id=>m[id].g).sort((x,y)=>m[y].pts-m[x].pts);
 const o={v:1,t:S.team.nome,a:g.adv,d:g.data,c:g.comp||'',s:[a,b],q:qScores(g),p:ids.map(id=>{const s=m[id];return[P(id).num,P(id).nome,Math.round(s.min/60),s.pts,s.fgm,s.fga,s.tpm,s.tpa,s.ftm,s.fta,reb(s),s.as,s.rb,s.tc,s.pe,s.fc,s.pm]}),r:recap(g),y:g.vid||'',h:g.vid?highlights(g).slice(0,12).map(h=>[HL[h.e.k]+' · '+P(h.e.p).num+' '+P(h.e.p).nome.split(' ')[0],h.sec]):[]};
 const b64=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 return location.origin+location.pathname+'#r='+b64}
function readShared(){const h=location.hash;if(!h.startsWith('#r='))return null;try{const s=h.slice(3).replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
function viewShared(o){document.body.dataset.area='jog';$('#nav').style.display='none';
 return band('jog',`${o.s[0]} x ${o.s[1]}`,`${esc(o.t)} x ${esc(o.a)} · ${fdate(o.d)}${o.c?' · '+esc(o.c):''}`)+`
<div class="card" style="--c:var(--act)"><h3>Resumo do jogo</h3><p style="margin:0">${esc(o.r)}</p></div>
<h2 class="sec">Box score</h2><div class="card neutral" style="padding:8px"><div class="scroll"><table><thead><tr><th>Atleta</th><th>Min</th><th>Pts</th><th>Arr.</th><th>3 pts</th><th>LL</th><th>Reb</th><th>Ast</th><th>Rou</th><th>Toc</th><th>Per</th><th>Flt</th><th>+/-</th></tr></thead><tbody>
${o.p.map(r=>`<tr><td>${esc(r[0])} ${esc(String(r[1]).split(' ')[0])}</td><td>${r[2]}</td><td><b>${r[3]}</b></td><td>${r[4]}/${r[5]}</td><td>${r[6]}/${r[7]}</td><td>${r[8]}/${r[9]}</td><td>${r[10]}</td><td>${r[11]}</td><td>${r[12]}</td><td>${r[13]}</td><td>${r[14]}</td><td>${r[15]}</td><td>${r[16]>0?'+':''}${r[16]}</td></tr>`).join('')}</tbody></table></div></div>
${o.y&&o.h&&o.h.length?`<h2 class="sec">Melhores lances</h2><div class="list">${o.h.map(h=>`<a class="li" style="text-decoration:none;color:inherit" href="${ytUrl(o.y,+h[1])}" target="_blank" rel="noopener"><div class="num" style="font-size:14px">▶</div><div class="grow"><b>${esc(h[0])}</b></div></a>`).join('')}</div>`:''}
<p class="note">Relatório compartilhado pelo técnico pelo Basket5. Só leitura.</p><a class="btn pri" href="${location.pathname}" style="text-decoration:none;margin-top:10px">Abrir o Basket5</a>`}

/* ---------- ações dos módulos ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.tpl!==undefined){const tp=TPL[d.tpl];V.plan={id:null,nome:tp?tp[0]:'Treino',data:today(),done:false,blocks:tp?tp[1].map(([t,min,desc])=>({t,min,desc})):[{t:'aq',min:15,desc:'Aquecimento neuromuscular'}]};render();return}
 if(d.edplan){V.plan=JSON.parse(JSON.stringify(S.plans.find(p=>p.id===d.edplan)));render();return}
 if(d.bldel!==undefined){planRead();V.plan.blocks.splice(+d.bldel,1);render();return}
 if(d.form){V.board.of=JSON.parse(JSON.stringify(FORM[d.form][1]));V.board.def=JSON.parse(JSON.stringify(DEF0));V.board.arrows=[];render();return}
 if(d.bmode){V.bmode=d.bmode;V.arrowStart=null;render();return}
 if(d.bload){const p=S.plays.find(x=>x.id===d.bload);V.board=JSON.parse(JSON.stringify(p));render();toast('Jogada aberta');return}
 if(d.bdel){S.plays=S.plays.filter(x=>x.id!==d.bdel);save();render();return}
 if(d.advedit){V.advEd=Object.assign({},S.scout.find(x=>x.id===d.advedit));render();return}
 if(d.wk){const[k,n]=d.wk.split(':');V.well=wRead();V.well[k]=+n;render();return}
 if(d.pchk!==undefined){V.prevChk=V.prevChk||[];const i=+d.pchk,j=V.prevChk.indexOf(i);if(j>=0)V.prevChk.splice(j,1);else V.prevChk.push(i);render();return}
 const x=d.x;if(!x)return;
 if(x==='bladd'){planRead();V.plan.blocks.push({t:'jr',min:10,desc:''});render();return}
 if(x==='plsave'||x==='pldone'){planRead();const p=V.plan;if(x==='pldone')p.done=!p.done;if(!p.id){p.id=uid();S.plans.push(p)}else S.plans[S.plans.findIndex(q=>q.id===p.id)]=p;save();
  if(x==='pldone'&&p.done){V.loadMin=p.blocks.reduce((a,b)=>a+(+b.min||0),0);V.loadNota=p.nome;V.plan=null;go('fis','carga');toast('Sessão feita. Registre o esforço do treino');return}
  V.plan=null;render();toast('Sessão salva');return}
 if(x==='plclose'){V.plan=null;render();return}
 if(x==='pldel'){const p=V.plan;confirmBox('Apagar esta sessão?','O plano some da lista.','Apagar',()=>{S.plans=S.plans.filter(q=>q.id!==p.id);V.plan=null;save();render()},true);return}
 if(x==='bundo'){V.board.arrows.pop();render();return}
 if(x==='bclear'){V.board.arrows=[];render();return}
 if(x==='bsave'){const n=($('#bNome').value||'').trim();if(!n){toast('Dê um nome à jogada');return}const b=JSON.parse(JSON.stringify(V.board));b.nome=n;if(b.id&&S.plays.some(p=>p.id===b.id))S.plays[S.plays.findIndex(p=>p.id===b.id)]=b;else{b.id=uid();S.plays.push(b)}V.board=b;save();render();toast('Jogada guardada');return}
 if(x==='advnew'){const nx=S.agenda.filter(a=>a.tipo==='Jogo'&&a.data>=today()).sort((a,b)=>a.data.localeCompare(b.data))[0];const m=nx&&/x (.+)$/.exec(nx.obs||'');V.advEd={adv:m?m[1]:'',data:nx?nx.data:today(),def:'Individual',rit:'Médio',per:'',pla:''};render();return}
 if(x==='advclose'){V.advEd=null;render();return}
 if(x==='advdel'){const id=V.advEd.id;S.scout=S.scout.filter(s=>s.id!==id);V.advEd=null;save();render();return}
 if(x==='wsave'){const w=wRead();w.data=$('#wDay').value||today();V.wday=w.data;S.well=S.well.filter(q=>!(q.pid===w.pid&&q.data===w.data));S.well.push(Object.assign({id:uid()},w));save();const nxt=act().find(p=>!S.well.some(q=>q.pid===p.id&&q.data===w.data));V.well=nxt?{pid:nxt.id,sono:2,est:2,fad:2,dor:2}:null;render();toast('Resposta salva'+(nxt?'. Próximo: '+P(nxt.id).num:''));return}
 if(x==='prevsave'){const d0=today();if(!S.prev.includes(d0))S.prev.push(d0);V.prevChk=[];save();render();toast('Aquecimento marcado');return}
 if(x==='pdf'){try{window.print()}catch(er){toast('Use o menu do navegador e escolha Imprimir ou Salvar como PDF')}return}
 if(x==='share'){const g=curGame();copy(`🏀 ${S.team.nome} ${score(g)[0]} x ${score(g)[1]} ${g.adv}\nVeja o relatório do jogo: ${shareLink(g)}`,'Link copiado. Cole no grupo dos pais e atletas');return}
});
function planRead(){const p=V.plan;if(!p)return;const n=$('#plNome');if(n)p.nome=n.value.trim()||p.nome;const dt=$('#plData');if(dt)p.data=dt.value||p.data;
 document.querySelectorAll('[data-blt]').forEach(s=>p.blocks[+s.dataset.blt].t=s.value);document.querySelectorAll('[data-bld]').forEach(s=>p.blocks[+s.dataset.bld].desc=s.value);document.querySelectorAll('[data-blm]').forEach(s=>p.blocks[+s.dataset.blm].min=Math.max(1,+s.value||1))}
function wRead(){const w=Object.assign({pid:(act()[0]||{}).id,sono:2,est:2,fad:2,dor:2},V.well||{});const s=$('#wPid');if(s)w.pid=s.value;return w}
document.addEventListener('change',e=>{const t=e.target;
 if(t.matches('[data-blt],[data-blm]')){planRead();render();return}
 if(t.id==='wPid'){const w=wRead();const ex=S.well.find(q=>q.pid===w.pid&&q.data===($('#wDay').value||today()));V.well=ex?{pid:ex.pid,sono:ex.sono,est:ex.est,fad:ex.fad,dor:ex.dor}:{pid:w.pid,sono:2,est:2,fad:2,dor:2};render();return}
 if(t.id==='wDay'){V.wday=t.value;V.well=null;render();return}
 if(t.id==='aPid'){V.apid=t.value;render();return}
 if(t.dataset.injst){const x=S.inj.find(q=>q.id===t.dataset.injst);x.status=t.value;save();render();toast(t.value==='liberado'?'Atleta liberado':'Situação atualizada');return}
 if(t.dataset.cmp!==undefined){V.cmp[+t.dataset.cmp]=t.value;render();return}});
document.addEventListener('submit',e=>{const f=e.target;
 if(f.id==='fAdv'){e.preventDefault();const o=Object.assign(V.advEd||{},{adv:$('#vAdv').value.trim(),data:$('#vData').value,def:$('#vDef').value,rit:$('#vRit').value,per:$('#vPer').value.trim(),pla:$('#vPla').value.trim()});if(!o.id){o.id=uid();S.scout.push(o)}else S.scout[S.scout.findIndex(s=>s.id===o.id)]=o;V.advEd=null;save();render();toast('Adversário salvo');return}
 if(f.id==='fTest'){e.preventDefault();const pid=V.apid||(act()[0]||{}).id;const o={id:uid(),pid,data:$('#tData').value||today()};let any=false;TST.forEach(([k])=>{const v=$('#t_'+k).value;o[k]=v===''?'':+v;if(v!=='')any=true});if(!any){toast('Preencha pelo menos um teste');return}S.tests.push(o);save();render();toast('Bateria salva');return}
 if(f.id==='fInj'){e.preventDefault();S.inj.push({id:uid(),pid:$('#iPid').value,parte:$('#iParte').value,data:$('#iData').value||today(),volta:$('#iVolta').value,obs:$('#iObs').value.trim(),status:'afastado'});save();render();toast('Afastamento registrado');return}},true);
/* prancheta: arrastar e setas */
let drag=null;
function svgPt(svg,e){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());return[Math.round(Math.max(3,Math.min(147,p.x))),Math.round(Math.max(3,Math.min(97,p.y)))]}
document.addEventListener('pointerdown',e=>{const svg=e.target.closest('#board');if(!svg||V.bmode!=='mover')return;const g=e.target.closest('[data-pk]');if(!g)return;e.preventDefault();drag={k:g.dataset.pk,svg};svg.setPointerCapture&&svg.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=svgPt(drag.svg,e);const set=drag.k[0]==='o'?V.board.of:V.board.def;set[drag.k]=[x,y];const g=drag.svg.querySelector(`[data-pk="${drag.k}"]`);if(g)g.outerHTML=boardSVG(V.board).match(new RegExp(`<g data-pk="${drag.k}"[\\s\\S]*?</g>`))[0]});
document.addEventListener('pointerup',e=>{if(drag){drag=null;render();return}const svg=e.target.closest('#board');if(!svg||V.bmode==='mover')return;const p=svgPt(svg,e);if(!V.arrowStart){V.arrowStart=p;render();return}V.board.arrows.push([...V.arrowStart,...p,V.bmode==='passe'?1:0]);V.arrowStart=null;render()});

