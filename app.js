// ═══════════ CATALOG & PRICES ═══════════
const CATALOG=[
  {cat:"1. Moteur et traction",items:["Machine de traction (treuil)","Moteur d\u2019ascenseur","Poulie de traction","C\u00e2bles de traction","Contrepoids","Frein d\u2019ascenseur"]},
  {cat:"2. Cabine",items:["Cabine d\u2019ascenseur","Ch\u00e2ssis cabine","Parois cabine","Plafond cabine","\u00c9clairage cabine","Ventilateur cabine","Main courante cabine","Afficheur de niveau"]},
  {cat:"3. Portes",items:["Porte cabine","Porte pali\u00e8re (porte \u00e9tage)","Moteur de porte","Serrure de porte","Contact de porte","Galets de porte","Ferme-porte","Seuil de porte"]},
  {cat:"4. Syst\u00e8me de guidage",items:["Rails de guidage","Patins de guidage","Coulisseaux","Galets de guidage"]},
  {cat:"5. Syst\u00e8me \u00e9lectrique",items:["Armoire de commande","Variateur de fr\u00e9quence (VVVF)","Cartes \u00e9lectroniques","Contacteurs","Relais","Fusibles","Transformateurs"]},
  {cat:"6. Commandes et signalisation",items:["Boutons d\u2019appel \u00e9tage","Boutons cabine","Bo\u00eete \u00e0 boutons (COP)","Indicateur de position","Gong / signal sonore","Afficheur digital"]},
  {cat:"7. S\u00e9curit\u00e9",items:["Parachute de s\u00e9curit\u00e9","Limiteur de vitesse","Capteurs de position","Barri\u00e8re infrarouge de porte","Alarme cabine","T\u00e9l\u00e9phone d\u2019urgence"]},
  {cat:"8. C\u00e2blage",items:["C\u00e2ble de voyage (travelling cable)","C\u00e2blage \u00e9lectrique cabine","Connecteurs"]},
];
const PRICES={"Machine de traction (treuil)":18000,"Moteur d\u2019ascenseur":22000,"Poulie de traction":4500,"C\u00e2bles de traction":6500,"Contrepoids":8000,"Frein d\u2019ascenseur":3200,"Cabine d\u2019ascenseur":35000,"Ch\u00e2ssis cabine":9500,"Parois cabine":7000,"Plafond cabine":4200,"\u00c9clairage cabine":1200,"Ventilateur cabine":900,"Main courante cabine":1500,"Afficheur de niveau":2800,"Porte cabine":8500,"Porte pali\u00e8re (porte \u00e9tage)":6000,"Moteur de porte":4500,"Serrure de porte":1800,"Contact de porte":600,"Galets de porte":450,"Ferme-porte":1100,"Seuil de porte":800,"Rails de guidage":5500,"Patins de guidage":1200,"Coulisseaux":900,"Galets de guidage":750,"Armoire de commande":25000,"Variateur de fr\u00e9quence (VVVF)":18000,"Cartes \u00e9lectroniques":3500,"Contacteurs":800,"Relais":350,"Fusibles":120,"Transformateurs":2200,"Boutons d\u2019appel \u00e9tage":550,"Boutons cabine":420,"Bo\u00eete \u00e0 boutons (COP)":3200,"Indicateur de position":1800,"Gong / signal sonore":650,"Afficheur digital":2400,"Parachute de s\u00e9curit\u00e9":12000,"Limiteur de vitesse":5500,"Capteurs de position":1200,"Barri\u00e8re infrarouge de porte":2800,"Alarme cabine":950,"T\u00e9l\u00e9phone d\u2019urgence":1500,"C\u00e2ble de voyage (travelling cable)":4800,"C\u00e2blage \u00e9lectrique cabine":3200,"Connecteurs":380};

// ═══════════ DATA LAYER ═══════════
const STORAGE_KEY='yourlift_data';
const INV_SC={Paid:{bg:"rgba(0,220,130,0.12)",text:"#00DC82",dot:"#00DC82",label:"Payée"},Pending:{bg:"rgba(255,180,0,0.12)",text:"#FFB400",dot:"#FFB400",label:"En attente"},Overdue:{bg:"rgba(255,70,70,0.12)",text:"#FF4646",dot:"#FF4646",label:"En retard"},Draft:{bg:"rgba(150,150,180,0.12)",text:"#9696B4",dot:"#9696B4",label:"Brouillon"}};
const DEV_SC={Draft:{bg:"rgba(150,150,180,0.12)",text:"#9696B4",dot:"#9696B4",label:"Brouillon"},Sent:{bg:"rgba(0,194,255,0.12)",text:"#00C2FF",dot:"#00C2FF",label:"Envoyé"},Accepted:{bg:"rgba(0,220,130,0.12)",text:"#00DC82",dot:"#00DC82",label:"Accepté"},Refused:{bg:"rgba(255,70,70,0.12)",text:"#FF4646",dot:"#FF4646",label:"Refusé"},Expired:{bg:"rgba(255,180,0,0.12)",text:"#FFB400",dot:"#FFB400",label:"Expiré"}};
const INV_FL={All:"Toutes",Paid:"Payées",Pending:"En attente",Overdue:"En retard",Draft:"Brouillons"};
const DEV_FL={All:"Tous",Draft:"Brouillons",Sent:"Envoyés",Accepted:"Acceptés",Refused:"Refusés"};
const fmt=n=>n.toLocaleString("fr-MA")+" "+((D&&D.params&&D.params.currency)||"MAD");
const today=()=>new Date().toISOString().split("T")[0];
const makeAv=name=>name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);

function defaultData(){return{
  invoices:[
    {id:"INV-2025-001",client:"Atlas Corp",email:"billing@atlascorp.ma",amount:29400,ht:24500,tva:4900,status:"Paid",date:"2025-03-01",due:"2025-03-15",notes:"",lines:[{name:"Machine de traction (treuil)",cat:"Moteur et traction",qty:1,pu:18000},{name:"Câbles de traction",cat:"Moteur et traction",qty:1,pu:6500}]},
    {id:"INV-2025-002",client:"Maroc Digital",email:"contact@marocdigital.ma",amount:81600,ht:68000,tva:13600,status:"Pending",date:"2025-03-05",due:"2025-03-20",notes:"",lines:[{name:"Armoire de commande",cat:"Système électrique",qty:1,pu:25000},{name:"Variateur de fréquence (VVVF)",cat:"Système électrique",qty:1,pu:18000},{name:"Cartes électroniques",cat:"Système électrique",qty:4,pu:3500}]},
    {id:"INV-2025-003",client:"Casablanca Invest",email:"finance@csinvest.ma",amount:112800,ht:94000,tva:18800,status:"Overdue",date:"2025-02-10",due:"2025-02-25",notes:"Urgent",lines:[{name:"Cabine d'ascenseur",cat:"Cabine",qty:1,pu:35000},{name:"Moteur d'ascenseur",cat:"Moteur et traction",qty:1,pu:22000},{name:"Armoire de commande",cat:"Système électrique",qty:1,pu:25000},{name:"Parachute de sécurité",cat:"Sécurité",qty:1,pu:12000}]},
    {id:"INV-2025-004",client:"TechWave Rabat",email:"admin@techwave.ma",amount:40800,ht:34000,tva:6800,status:"Paid",date:"2025-03-08",due:"2025-03-22",notes:"",lines:[{name:"Porte cabine",cat:"Portes",qty:4,pu:8500}]},
    {id:"INV-2025-005",client:"Sahara Logistics",email:"ops@sahara-log.ma",amount:75900,ht:63250,tva:12650,status:"Draft",date:"2025-03-10",due:"2025-03-25",notes:"",lines:[{name:"Rails de guidage",cat:"Système de guidage",qty:5,pu:5500},{name:"Câble de voyage (travelling cable)",cat:"Câblage",qty:3,pu:4800}]},
    {id:"INV-2025-006",client:"Fez Industries",email:"billing@fezind.ma",amount:26280,ht:21900,tva:4380,status:"Pending",date:"2025-03-07",due:"2025-03-21",notes:"",lines:[{name:"Limiteur de vitesse",cat:"Sécurité",qty:1,pu:5500},{name:"Capteurs de position",cat:"Sécurité",qty:4,pu:1200},{name:"Barrière infrarouge de porte",cat:"Sécurité",qty:4,pu:2800}]},
  ],
  devis:[
    {id:"DEV-2025-001",client:"Atlas Corp",email:"billing@atlascorp.ma",amount:48000,ht:40000,tva:8000,status:"Accepted",date:"2025-02-20",validity:30,notes:"Installation complète",lines:[{name:"Cabine d'ascenseur",cat:"Cabine",qty:1,pu:35000},{name:"Rails de guidage",cat:"Système de guidage",qty:1,pu:5500}]},
    {id:"DEV-2025-002",client:"Maroc Digital",email:"contact@marocdigital.ma",amount:36000,ht:30000,tva:6000,status:"Sent",date:"2025-03-12",validity:30,notes:"",lines:[{name:"Armoire de commande",cat:"Système électrique",qty:1,pu:25000},{name:"Limiteur de vitesse",cat:"Sécurité",qty:1,pu:5500}]},
    {id:"DEV-2025-003",client:"Rabat Construction",email:"info@rabat-const.ma",amount:64800,ht:54000,tva:10800,status:"Draft",date:"2025-03-15",validity:30,notes:"",lines:[{name:"Machine de traction (treuil)",cat:"Moteur et traction",qty:1,pu:18000},{name:"Cabine d'ascenseur",cat:"Cabine",qty:1,pu:35000}]},
  ],
  clients:[
    {id:"CLI-001",name:"Atlas Corp",email:"billing@atlascorp.ma",phone:"+212 622 111 222",address:"Casablanca, Maroc",ice:"001234567890123"},
    {id:"CLI-002",name:"Maroc Digital",email:"contact@marocdigital.ma",phone:"+212 661 333 444",address:"Rabat, Maroc",ice:"002345678901234"},
    {id:"CLI-003",name:"Casablanca Invest",email:"finance@csinvest.ma",phone:"+212 600 555 666",address:"Casablanca, Maroc",ice:"003456789012345"},
    {id:"CLI-004",name:"TechWave Rabat",email:"admin@techwave.ma",phone:"+212 670 777 888",address:"Rabat, Maroc",ice:""},
    {id:"CLI-005",name:"Sahara Logistics",email:"ops@sahara-log.ma",phone:"+212 655 999 000",address:"Marrakech, Maroc",ice:""},
    {id:"CLI-006",name:"Fez Industries",email:"billing@fezind.ma",phone:"+212 635 112 233",address:"Fès, Maroc",ice:"006789012345678"},
    {id:"CLI-007",name:"Rabat Construction",email:"info@rabat-const.ma",phone:"+212 677 445 566",address:"Rabat, Maroc",ice:""},
  ],
  params:{company:"YOURLIFT SARL",email:"contact@yourlift.ma",phone:"+212 622 000 111",address:"Casablanca, Maroc",ice:"009876543210000",tvaRate:20,currency:"MAD",bank:""},
  counters:{inv:6,dev:3,cli:7}
};}
let D;
function loadData(){const s=localStorage.getItem(STORAGE_KEY);D=s?JSON.parse(s):defaultData();if(!D.counters)D.counters={inv:D.invoices.length,dev:D.devis.length,cli:D.clients.length};}
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(D));}

// ═══════════ TOAST ═══════════
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500);}

// ═══════════ CONFIRM ═══════════
let confirmCb=null;
function showConfirm(title,msg,cb){document.getElementById('confirm-title').textContent=title;document.getElementById('confirm-msg').textContent=msg;confirmCb=cb;document.getElementById('confirm-bd').classList.add('open');}
function closeConfirm(){document.getElementById('confirm-bd').classList.remove('open');confirmCb=null;}
document.getElementById('confirm-ok').onclick=function(){if(confirmCb)confirmCb();closeConfirm();};

// ═══════════ SIDEBAR & NAV ═══════════
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');document.getElementById('overlay').classList.toggle('show');}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('overlay').classList.remove('show');}
let curPage='dashboard';
const pageTitles={dashboard:'Dashboard',factures:'Mes Factures',devis:'Mes Devis',clients:'Clients',params:'Paramètres'};
function goPage(p,btn){
  curPage=p;
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  document.getElementById('page-'+p).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(x=>x.classList.toggle('active',x.dataset.page===p));
  document.querySelectorAll('.bnav-btn').forEach(x=>x.classList.toggle('active',x.dataset.page===p));
  document.getElementById('page-title').textContent=pageTitles[p];
  document.getElementById('search-input').value='';
  document.getElementById('btn-main-new').style.display=(p==='params')?'none':'flex';
  closeSidebar();renderPage();
}
function mainNewAction(){
  if(curPage==='factures')openInvModal();
  else if(curPage==='devis')openDevModal();
  else if(curPage==='clients')openCliModal();
  else if(curPage==='dashboard')openInvModal();
}
function onSearch(){renderPage();}
function renderPage(){
  if(curPage==='dashboard')renderDashboard();
  else if(curPage==='factures')renderInvPage();
  else if(curPage==='devis')renderDevPage();
  else if(curPage==='clients')renderCliPage();
  else if(curPage==='params')renderParams();
  updateBadges();
}
function updateBadges(){
  document.getElementById('inv-badge').textContent=D.invoices.length;
  document.getElementById('dev-badge').textContent=D.devis.length;
}

// ═══════════ DASHBOARD ═══════════
function renderDashboard(){
  const totalInv=D.invoices.reduce((a,b)=>a+b.amount,0);
  const paid=D.invoices.filter(i=>i.status==='Paid').reduce((a,b)=>a+b.amount,0);
  const pend=D.invoices.filter(i=>i.status==='Pending').reduce((a,b)=>a+b.amount,0);
  const over=D.invoices.filter(i=>i.status==='Overdue').reduce((a,b)=>a+b.amount,0);
  const totalDev=D.devis.reduce((a,b)=>a+b.amount,0);
  const stats=[
    {label:"Total Factures",value:fmt(totalInv),sub:D.invoices.length+" factures",color:"#6C3EFF",icon:"&#9673;"},
    {label:"Payé",value:fmt(paid),sub:D.invoices.filter(i=>i.status==='Paid').length+" factures",color:"#00DC82",icon:"&#10003;"},
    {label:"En attente",value:fmt(pend),sub:D.invoices.filter(i=>i.status==='Pending').length+" factures",color:"#FFB400",icon:"&#9719;"},
    {label:"En retard",value:fmt(over),sub:over>0?"Action requise":"Aucune",color:"#FF4646",icon:"&#9888;"},
    {label:"Devis en cours",value:fmt(totalDev),sub:D.devis.length+" devis",color:"#00C2FF",icon:"&#9672;"},
    {label:"Clients",value:D.clients.length,sub:"actifs",color:"#B39DFF",icon:"&#9643;"},
  ];
  document.getElementById('dash-stats').innerHTML=stats.map(s=>`<div class='stat-card'><div class='stat-bar' style='background:linear-gradient(90deg,${s.color},transparent)'></div><div class='stat-top'><span class='stat-label'>${s.label.toUpperCase()}</span><div class='stat-ib' style='background:${s.color}18;color:${s.color}'>${s.icon}</div></div><div class='stat-value'>${s.value}</div><div class='stat-sub' style='color:${s.color}'>${s.sub}</div></div>`).join('');
  // Chart
  const months=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
  const mData=new Array(12).fill(0);
  D.invoices.filter(i=>i.status==='Paid').forEach(i=>{const m=new Date(i.date).getMonth();mData[m]+=i.amount;});
  const maxV=Math.max(...mData,1);
  document.getElementById('dash-chart').innerHTML=months.map((m,i)=>{const h=Math.max(4,mData[i]/maxV*140);return `<div class='chart-bar-wrap'><div class='chart-bar-val'>${mData[i]>0?(mData[i]/1000).toFixed(0)+'k':''}</div><div style='flex:1;display:flex;align-items:flex-end;width:100%'><div class='chart-bar' style='height:${h}px;background:linear-gradient(180deg,#6C3EFF,#00C2FF);width:100%'></div></div><div class='chart-bar-label'>${m}</div></div>`;}).join('');
  // Recent invoices
  document.getElementById('dash-recent-inv').innerHTML=D.invoices.slice(0,5).map(i=>{const sc=INV_SC[i.status];return `<div class='recent-item' onclick="goPage('factures')"><div class='doc-av inv'>${makeAv(i.client)}</div><div style='flex:1'><div style='font-size:13px;font-weight:600;color:#fff'>${i.client}</div><div style='font-size:10px;color:var(--text3)'>${i.id} · ${i.date}</div></div><div style='text-align:right'><div style='font-size:14px;font-weight:700;color:#fff'>${i.amount.toLocaleString('fr-MA')}</div><span class='status-badge' style='background:${sc.bg};color:${sc.text};font-size:9px;padding:2px 8px'><span class='status-dot' style='background:${sc.dot}'></span>${sc.label}</span></div></div>`;}).join('')||'<div class="empty-sub">Aucune facture</div>';
  // Recent devis
  document.getElementById('dash-recent-dev').innerHTML=D.devis.slice(0,5).map(d=>{const sc=DEV_SC[d.status];return `<div class='recent-item' onclick="goPage('devis')"><div class='doc-av dev'>${makeAv(d.client)}</div><div style='flex:1'><div style='font-size:13px;font-weight:600;color:#fff'>${d.client}</div><div style='font-size:10px;color:var(--text3)'>${d.id} · ${d.date}</div></div><div style='text-align:right'><div style='font-size:14px;font-weight:700;color:#fff'>${d.amount.toLocaleString('fr-MA')}</div><span class='status-badge' style='background:${sc.bg};color:${sc.text};font-size:9px;padding:2px 8px'><span class='status-dot' style='background:${sc.dot}'></span>${sc.label}</span></div></div>`;}).join('')||'<div class="empty-sub">Aucun devis</div>';
  // Recent clients
  document.getElementById('dash-recent-cli').innerHTML=D.clients.slice(0,5).map(c=>`<div class='recent-item' onclick="goPage('clients')"><div class='client-av' style='width:36px;height:36px;border-radius:10px;font-size:12px'>${makeAv(c.name)}</div><div style='flex:1'><div style='font-size:13px;font-weight:600;color:#fff'>${c.name}</div><div style='font-size:10px;color:var(--text3)'>${c.email}</div></div></div>`).join('')||'<div class="empty-sub">Aucun client</div>';
}

// ═══════════ FACTURES PAGE ═══════════
let invFilter='All',invExpId=null;
function renderInvPage(){
  const q=document.getElementById('search-input').value.toLowerCase();
  // Stats
  const t=D.invoices.reduce((a,b)=>a+b.amount,0),p=D.invoices.filter(i=>i.status==='Paid').reduce((a,b)=>a+b.amount,0),pe=D.invoices.filter(i=>i.status==='Pending').reduce((a,b)=>a+b.amount,0),o=D.invoices.filter(i=>i.status==='Overdue').reduce((a,b)=>a+b.amount,0);
  document.getElementById('inv-stats').innerHTML=[{l:"Total",v:fmt(t),c:"#6C3EFF",i:"&#9673;"},{l:"Payé",v:fmt(p),c:"#00DC82",i:"&#10003;"},{l:"En attente",v:fmt(pe),c:"#FFB400",i:"&#9719;"},{l:"En retard",v:fmt(o),c:"#FF4646",i:"&#9888;"}].map(s=>`<div class='stat-card'><div class='stat-bar' style='background:linear-gradient(90deg,${s.c},transparent)'></div><div class='stat-top'><span class='stat-label'>${s.l.toUpperCase()}</span><div class='stat-ib' style='background:${s.c}18;color:${s.c}'>${s.i}</div></div><div class='stat-value'>${s.v}</div></div>`).join('');
  // Filters
  document.getElementById('inv-filter-tabs').innerHTML=Object.keys(INV_FL).map(f=>{const c=f==='All'?D.invoices.length:D.invoices.filter(i=>i.status===f).length;return `<button class='filter-btn ${invFilter===f?"active":""}' onclick="invFilter='${f}';renderInvPage()">${INV_FL[f]} <span style='opacity:.6'>${c}</span></button>`;}).join('');
  const list=D.invoices.filter(i=>(invFilter==='All'||i.status===invFilter)&&(i.client.toLowerCase().includes(q)||i.id.toLowerCase().includes(q)));
  document.getElementById('inv-filter-count').textContent=list.length+' résultat'+(list.length!==1?'s':'');
  if(!list.length){document.getElementById('inv-list').innerHTML="<div class='empty'><div class='empty-icon'>&#9671;</div><div class='empty-text'>Aucune facture trouvée</div></div>";return;}
  document.getElementById('inv-list').innerHTML=list.map(inv=>renderDocCard(inv,'inv')).join('');
}

// ═══════════ DEVIS PAGE ═══════════
let devFilter='All',devExpId=null;
function renderDevPage(){
  const q=document.getElementById('search-input').value.toLowerCase();
  const t=D.devis.reduce((a,b)=>a+b.amount,0),acc=D.devis.filter(i=>i.status==='Accepted').reduce((a,b)=>a+b.amount,0),sent=D.devis.filter(i=>i.status==='Sent').reduce((a,b)=>a+b.amount,0);
  document.getElementById('dev-stats').innerHTML=[{l:"Total Devis",v:fmt(t),c:"#6C3EFF",i:"&#9672;"},{l:"Acceptés",v:fmt(acc),c:"#00DC82",i:"&#10003;"},{l:"Envoyés",v:fmt(sent),c:"#00C2FF",i:"&#9719;"},{l:"Nombre",v:D.devis.length,c:"#B39DFF",i:"&#9643;"}].map(s=>`<div class='stat-card'><div class='stat-bar' style='background:linear-gradient(90deg,${s.c},transparent)'></div><div class='stat-top'><span class='stat-label'>${s.l.toUpperCase()}</span><div class='stat-ib' style='background:${s.c}18;color:${s.c}'>${s.i}</div></div><div class='stat-value'>${s.v}</div></div>`).join('');
  document.getElementById('dev-filter-tabs').innerHTML=Object.keys(DEV_FL).map(f=>{const c=f==='All'?D.devis.length:D.devis.filter(i=>i.status===f).length;return `<button class='filter-btn ${devFilter===f?"active":""}' onclick="devFilter='${f}';renderDevPage()">${DEV_FL[f]} <span style='opacity:.6'>${c}</span></button>`;}).join('');
  const list=D.devis.filter(i=>(devFilter==='All'||i.status===devFilter)&&(i.client.toLowerCase().includes(q)||i.id.toLowerCase().includes(q)));
  document.getElementById('dev-filter-count').textContent=list.length+' résultat'+(list.length!==1?'s':'');
  if(!list.length){document.getElementById('dev-list').innerHTML="<div class='empty'><div class='empty-icon'>&#9672;</div><div class='empty-text'>Aucun devis trouvé</div></div>";return;}
  document.getElementById('dev-list').innerHTML=list.map(d=>renderDocCard(d,'dev')).join('');
}

// ═══════════ RENDER DOC CARD (shared) ═══════════
function renderDocCard(doc,type){
  const sc=type==='inv'?INV_SC[doc.status]:DEV_SC[doc.status];
  if(!sc)return '';
  const isExp=type==='inv'?invExpId===doc.id:devExpId===doc.id;
  const badge=`<span class='status-badge' style='background:${sc.bg};color:${sc.text}'><span class='status-dot' style='background:${sc.dot}'></span>${sc.label}</span>`;
  const dateLabel=type==='inv'?'Échéance':'Validité';
  const dateVal=type==='inv'?doc.due:(doc.validity||30)+'j';
  let linesHtml='';
  if(doc.lines&&doc.lines.length){
    linesHtml=`<div class='lines-table'><div class='lines-hd'><div>Désignation</div><div style='text-align:center'>Qté</div><div style='text-align:right'>P.U. HT</div><div style='text-align:right'>Total HT</div></div>${doc.lines.map(l=>`<div class='lines-row'><div><div class='ln'>${l.name}</div><div class='lc'>${l.cat||''}</div></div><div class='lq'>${l.qty}</div><div class='lp'>${l.pu.toLocaleString('fr-MA')} ${D.params.currency||'MAD'}</div><div class='lt'>${(l.qty*l.pu).toLocaleString('fr-MA')} ${D.params.currency||'MAD'}</div></div>`).join('')}</div>`;
  }
  const ht=doc.ht||Math.round(doc.amount/1.2);
  const tva=doc.tva||(doc.amount-ht);
  const detail=isExp?`<div class='doc-detail'>${linesHtml}<div class='doc-totals'><div class='det-box'><div class='det-label'>Sous-total HT</div><div class='det-val'>${fmt(ht)}</div></div><div class='det-box'><div class='det-label'>TVA (${D.params.tvaRate}%)</div><div class='det-val'>${fmt(tva)}</div></div><div class='det-box hl'><div class='det-label'>Total TTC</div><div class='det-val'>${fmt(doc.amount)}</div></div></div>${doc.notes?`<div style='padding:0 22px 16px;font-size:12px;color:var(--text2)'>Notes: ${doc.notes}</div>`:''}</div>`:'';
  const convertBtn=type==='dev'?`<button class='action-btn convert' title='Convertir en facture' onclick='event.stopPropagation();convertDevis("${doc.id}")'>&#10140;</button>`:'';
  const printBtn=`<button class='action-btn' title='Télécharger PDF' style='color:#00C2FF' onclick='event.stopPropagation();printDoc("${doc.id}","${type}")'>&#128438;</button>`;
  const actions=`<div class='doc-actions' onclick='event.stopPropagation()'>${convertBtn}${printBtn}<button class='action-btn' title='Modifier' onclick='edit${type==='inv'?'Invoice':'Devis'}("${doc.id}")'>&#9998;</button><button class='action-btn del' title='Supprimer' onclick='del${type==='inv'?'Invoice':'Devis'}("${doc.id}")'>&#x2715;</button></div>`;
  return `<div class='doc-card${isExp?" expanded":""}' onclick="${type==='inv'?'invExpId=invExpId==="'+doc.id+'"?null:"'+doc.id+'"':'devExpId=devExpId==="'+doc.id+'"?null:"'+doc.id+'"'};render${type==='inv'?'InvPage':'DevPage'}()"><div class='doc-row'><div class='doc-av ${type}'>${makeAv(doc.client)}</div><div class='doc-info'><div class='doc-top'><span class='doc-client'>${doc.client}</span><span class='doc-id'>${doc.id}</span></div><div class='doc-email'>${doc.email||''} · ${doc.lines?doc.lines.length:0} articles</div></div><div class='doc-col'><div class='doc-col-label'>Émise</div><div class='doc-col-val'>${doc.date}</div></div><div class='doc-col'><div class='doc-col-label'>${dateLabel}</div><div class='doc-col-val${doc.status==="Overdue"?" overdue":""}'>${dateVal}</div></div><div class='status-col'>${badge}</div><div class='doc-amount'><div class='doc-amount-val'>${doc.amount.toLocaleString('fr-MA')}</div><div class='doc-amount-cur'>${D.params.currency||'MAD'}</div></div>${actions}</div><div class='doc-row-mobile'><div style='display:flex;align-items:center;gap:12px'><div class='doc-av ${type}'>${makeAv(doc.client)}</div><div style='flex:1'><div class='doc-client'>${doc.client}</div><div class='doc-email'>${doc.id} · ${doc.lines?doc.lines.length:0} articles</div></div><div style='text-align:right'><div style='font-size:18px;font-weight:800;color:#fff'>${doc.amount.toLocaleString('fr-MA')}</div><div style='font-size:10px;color:var(--text3)'>${D.params.currency||'MAD'}</div></div></div><div style='display:flex;justify-content:space-between;align-items:center'><div>${badge}</div>${actions}</div></div>${detail}</div>`;
}

// ═══════════ CLIENTS PAGE ═══════════
function renderCliPage(){
  const q=document.getElementById('search-input').value.toLowerCase();
  const list=D.clients.filter(c=>c.name.toLowerCase().includes(q)||c.email.toLowerCase().includes(q));
  document.getElementById('cli-count').textContent=list.length+' client'+(list.length!==1?'s':'');
  if(!list.length){document.getElementById('cli-list').innerHTML="<div class='empty'><div class='empty-icon'>&#9643;</div><div class='empty-text'>Aucun client trouvé</div></div>";return;}
  document.getElementById('cli-list').innerHTML=list.map(c=>{
    const invC=D.invoices.filter(i=>i.client===c.name).length;
    const devC=D.devis.filter(d=>d.client===c.name).length;
    const total=D.invoices.filter(i=>i.client===c.name).reduce((a,b)=>a+b.amount,0);
    return `<div class='client-card' onclick='editClient("${c.id}")'><div class='client-av'>${makeAv(c.name)}</div><div class='client-info'><div class='client-name'>${c.name}</div><div class='client-email'>${c.email} · ${c.phone||''}</div></div><div class='client-stats'><div><div class='client-stat-label'>Factures</div><div class='client-stat-val'>${invC}</div></div><div><div class='client-stat-label'>Devis</div><div class='client-stat-val'>${devC}</div></div><div><div class='client-stat-label'>CA Total</div><div class='client-stat-val' style='color:#B39DFF'>${(total/1000).toFixed(0)}k</div></div></div><div class='doc-actions' onclick='event.stopPropagation()'><button class='action-btn del' onclick='delClient("${c.id}")'>&#x2715;</button></div></div>`;
  }).join('');
}

// ═══════════ PARAMS ═══════════
function renderParams(){
  document.getElementById('p-company').value=D.params.company||'';
  document.getElementById('p-email').value=D.params.email||'';
  document.getElementById('p-phone').value=D.params.phone||'';
  document.getElementById('p-address').value=D.params.address||'';
  document.getElementById('p-ice').value=D.params.ice||'';
  document.getElementById('p-tva').value=D.params.tvaRate||20;
  if(document.getElementById('p-currency')) document.getElementById('p-currency').value=D.params.currency||'MAD';
  if(document.getElementById('p-bank')) document.getElementById('p-bank').value=D.params.bank||'';
  document.querySelectorAll('.tva-rate').forEach(el=>el.textContent=D.params.tvaRate||20);
  document.querySelectorAll('.sys-currency').forEach(el=>el.textContent=D.params.currency||'MAD');
}
function saveParams(){
  D.params.company=document.getElementById('p-company').value.trim();
  D.params.email=document.getElementById('p-email').value.trim();
  D.params.phone=document.getElementById('p-phone').value.trim();
  D.params.address=document.getElementById('p-address').value.trim();
  D.params.ice=document.getElementById('p-ice').value.trim();
  D.params.tvaRate=parseInt(document.getElementById('p-tva').value)||20;
  if(document.getElementById('p-currency')) D.params.currency=document.getElementById('p-currency').value.trim()||'MAD';
  if(document.getElementById('p-bank')) D.params.bank=document.getElementById('p-bank').value.trim();
  saveData();toast('Paramètres enregistrés !');renderParams();
}
function exportData(){
  const blob=new Blob([JSON.stringify(D,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='yourlift-data-'+today()+'.json';a.click();toast('Données exportées !');
}
function importData(e){
  const file=e.target.files[0];
  if(!file)return;
  const reader=new FileReader();
  reader.onload=function(e2){
    try{
      const parsed=JSON.parse(e2.target.result);
      if(parsed && parsed.invoices && parsed.clients){
        D=parsed; saveData(); renderPage(); toast('Données importées avec succès !');
      } else { toast('Fichier JSON invalide !'); }
    } catch(err){ toast('Erreur de lecture du fichier !'); }
  };
  reader.readAsText(file);
  e.target.value='';
}
function confirmReset(){showConfirm('Réinitialiser','Toutes les données seront supprimées. Continuer ?',()=>{localStorage.removeItem(STORAGE_KEY);D=defaultData();saveData();renderPage();toast('Données réinitialisées');});}

// ═══════════ PDF EXPORT (PRINT) ═══════════
function printDoc(id, type) {
  const doc = type==='inv' ? D.invoices.find(i=>i.id===id) : D.devis.find(d=>d.id===id);
  if(!doc) return;
  const cInfo = D.clients.find(c=>c.name===doc.client) || {address:'', phone:'', ice:''};
  const ht = doc.ht || Math.round(doc.amount/1.2);
  const tva = doc.tva || (doc.amount - ht);
  const label = type==='inv' ? 'FACTURE' : 'DEVIS';
  
  // Create print container
  const p = document.createElement('div');
  p.id = 'print-container';
  p.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;z-index:9999;color:#000;padding:40px;overflow-y:auto;font-family:sans-serif;';
  
  let linesHtml = doc.lines.map((l,index) => `<tr style="border-bottom:1px solid #E4E5EE;background:${index%2===0?'#ffffff':'#fafafd'}">
    <td style="padding:14px 16px;color:#1A1A24"><b>${l.name}</b><br><small style="color:#7D7D8F;font-size:11px">${l.cat||''}</small></td>
    <td style="padding:14px 16px;text-align:center;color:#4A4A59">${l.qty}</td>
    <td style="padding:14px 16px;text-align:right;color:#4A4A59">${l.pu.toLocaleString('fr-MA')} <span style="font-size:10px;color:#9696B4">${D.params.currency||'MAD'}</span></td>
    <td style="padding:14px 16px;text-align:right;color:#1A1A24;font-weight:700">${(l.qty*l.pu).toLocaleString('fr-MA')} <span style="font-size:10px;color:#9696B4">${D.params.currency||'MAD'}</span></td>
  </tr>`).join('');

  p.innerHTML = `
    <div style="max-width:800px;margin:0 auto;background:#fff;padding:20px;color:#1A1A24;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
      
      <!-- HEADER -->
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:40px">
        <div style="display:flex;align-items:center;gap:16px">
          <div style="width:56px;height:56px;background:linear-gradient(135deg,#6C3EFF,#00C2FF);border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:26px;font-weight:900;letter-spacing:-1px">Y</div>
          <div>
            <div style="font-size:24px;font-weight:900;letter-spacing:1px;color:#0A0A12">${D.params.company||'YOURLIFT'}</div>
            <div style="font-size:11px;color:#6C3EFF;font-weight:700;letter-spacing:2px;text-transform:uppercase">Ascenseurs & Élévateurs</div>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-size:36px;font-weight:900;letter-spacing:-1px;color:#1A1A24;line-height:1">${label}</div>
          <div style="font-size:14px;color:#6C3EFF;font-weight:700;margin-top:6px">N° ${doc.id}</div>
        </div>
      </div>

      <!-- INFO SECTION -->
      <div style="display:flex;justify-content:space-between;margin-bottom:40px;gap:30px">
        <!-- COMPANY INFO -->
        <div style="flex:1">
          <div style="font-size:11px;color:#7D7D8F;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">Émetteur</div>
          <div style="font-size:14px;font-weight:700;color:#1A1A24;margin-bottom:4px">${D.params.company||'YOURLIFT SARL'}</div>
          <div style="font-size:13px;color:#4A4A59;line-height:1.5">${D.params.address||'Adresse non renseignée'}</div>
          <div style="font-size:13px;color:#4A4A59;line-height:1.5">${D.params.email||''} ${D.params.phone?' | '+D.params.phone:''}</div>
          ${D.params.ice ? `<div style="font-size:13px;color:#4A4A59;line-height:1.5;margin-top:4px"><b>ICE:</b> ${D.params.ice}</div>` : ''}
        </div>

        <!-- CLIENT INFO -->
        <div style="flex:1;background:#F8F9FC;border-radius:12px;padding:20px;border-left:4px solid #6C3EFF">
          <div style="font-size:11px;color:#7D7D8F;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">${type==='inv'?'Facturé à':'Devis pour'}</div>
          <div style="font-size:16px;font-weight:800;color:#1A1A24;margin-bottom:6px">${doc.client}</div>
          ${cInfo.address ? `<div style="font-size:13px;color:#4A4A59;line-height:1.4">${cInfo.address}</div>` : ''}
          <div style="font-size:13px;color:#4A4A59;line-height:1.4">${doc.email||''} ${cInfo.phone?' | '+cInfo.phone:''}</div>
          ${cInfo.ice ? `<div style="font-size:13px;color:#4A4A59;line-height:1.4;margin-top:4px"><b>ICE:</b> ${cInfo.ice}</div>` : ''}
        </div>
      </div>

      <!-- DATES -->
      <div style="display:flex;gap:40px;margin-bottom:30px;padding-bottom:20px;border-bottom:2px solid #F0F1F7">
        <div>
          <div style="font-size:11px;color:#7D7D8F;font-weight:600;text-transform:uppercase;margin-bottom:4px">Date d'émission</div>
          <div style="font-size:14px;font-weight:700;color:#1A1A24">${doc.date}</div>
        </div>
        ${type==='inv'?`<div>
          <div style="font-size:11px;color:#7D7D8F;font-weight:600;text-transform:uppercase;margin-bottom:4px">Date d'échéance</div>
          <div style="font-size:14px;font-weight:700;color:#1A1A24">${doc.due}</div>
        </div>`: `<div>
          <div style="font-size:11px;color:#7D7D8F;font-weight:600;text-transform:uppercase;margin-bottom:4px">Validité</div>
          <div style="font-size:14px;font-weight:700;color:#1A1A24">${doc.validity||30} Jours</div>
        </div>`}
      </div>

      <!-- TABLE -->
      <table style="width:100%;border-collapse:collapse;margin-bottom:30px;font-size:13px">
        <thead>
          <tr style="background:#F4F2FF;border-radius:8px">
            <th style="text-align:left;padding:12px 16px;color:#4A2B99;font-weight:700;text-transform:uppercase;font-size:11px;letter-spacing:1px;border-top-left-radius:8px;border-bottom-left-radius:8px">Désignation</th>
            <th style="text-align:center;padding:12px 16px;color:#4A2B99;font-weight:700;text-transform:uppercase;font-size:11px;letter-spacing:1px">Qté</th>
            <th style="text-align:right;padding:12px 16px;color:#4A2B99;font-weight:700;text-transform:uppercase;font-size:11px;letter-spacing:1px">P.U. HT</th>
            <th style="text-align:right;padding:12px 16px;color:#4A2B99;font-weight:700;text-transform:uppercase;font-size:11px;letter-spacing:1px;border-top-right-radius:8px;border-bottom-right-radius:8px">Total HT</th>
          </tr>
        </thead>
        <tbody>${linesHtml}</tbody>
      </table>

      <!-- TOTALS -->
      <div style="display:flex;justify-content:flex-end;margin-bottom:40px">
        <div style="width:340px;background:#fff;border:1px solid #E4E5EE;border-radius:12px;overflow:hidden">
          <div style="display:flex;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #E4E5EE">
            <span style="color:#7D7D8F;font-weight:600">Sous-total HT</span>
            <span style="font-weight:700;color:#1A1A24">${fmt(ht)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #E4E5EE">
            <span style="color:#7D7D8F;font-weight:600">TVA (${D.params.tvaRate}%)</span>
            <span style="font-weight:700;color:#1A1A24">${fmt(tva)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding:20px;background:linear-gradient(135deg,#6C3EFF,#00C2FF);color:#fff">
            <span style="font-weight:600;font-size:16px">Total TTC</span>
            <span style="font-weight:900;font-size:22px">${fmt(doc.amount)}</span>
          </div>
        </div>
      </div>

      <!-- NOTES -->
      <div style="margin-top:20px; display:flex; gap:20px;">
        ${doc.notes ? `
        <div style="flex:1">
          <div style="font-size:11px;color:#7D7D8F;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">Conditions & Notes</div>
          <div style="padding:16px;background:#F8F9FC;border-radius:8px;font-size:13px;color:#4A4A59;line-height:1.6;white-space:pre-wrap;border-left:3px solid #00C2FF">${doc.notes}</div>
        </div>` : ''}
        ${D.params.bank ? `
        <div style="flex:1">
          <div style="font-size:11px;color:#7D7D8F;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">Coordonnées Bancaires</div>
          <div style="padding:16px;background:#F8F9FC;border-radius:8px;font-size:13px;color:#4A4A59;line-height:1.6;white-space:pre-wrap;border-left:3px solid #00DC82">${D.params.bank}</div>
        </div>` : ''}
      </div>
      
      <!-- FOOTER -->
      <div style="margin-top:60px;padding-top:20px;border-top:2px solid #F0F1F7;text-align:center">
        <div style="font-size:14px;font-weight:800;color:#1A1A24;margin-bottom:4px">Merci pour votre confiance</div>
        <div style="font-size:11px;color:#9696B4">Document généré le ${new Date().toLocaleDateString('fr-MA')} par YOURLIFT</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(p);
  
  // Hide all else
  const style = document.createElement('style');
  style.id = 'print-style-override';
  style.innerHTML = `@media print { body > *:not(#print-container) { display: none !important; } }`;
  document.head.appendChild(style);
  
  window.print();
  
  // Cleanup
  document.body.removeChild(p);
  document.head.removeChild(style);
}

// ═══════════ MODAL HELPERS ═══════════
const modalSel={inv:{},dev:{}};
const modalCatOpen={inv:false,dev:false};
const modalManualOpen={inv:false,dev:false};
let editingInvId=null,editingDevId=null,editingCliId=null;

function populateClientSelect(prefix){
  const sel=document.getElementById(prefix+'-client-sel');
  sel.innerHTML='<option value="">-- Sélectionner ou saisir --</option>'+D.clients.map(c=>`<option value="${c.name}">${c.name}</option>`).join('');
}
function onClientSelect(type){
  const prefix=type==='inv'?'fi':'fd';
  const name=document.getElementById(prefix+'-client-sel').value;
  if(!name)return;
  const c=D.clients.find(x=>x.name===name);
  document.getElementById(prefix+'-client').value=name;
  if(c)document.getElementById(prefix+'-email').value=c.email||'';
}
function resetModalLines(type){modalSel[type]={};modalCatOpen[type]=false;modalManualOpen[type]=false;}

function toggleCat(type){
  const prefix=type==='inv'?'fi':'fd';
  modalCatOpen[type]=!modalCatOpen[type];
  document.getElementById(prefix+'-cat-dd').style.display=modalCatOpen[type]?'block':'none';
  document.getElementById(prefix+'-cat-icon').textContent=modalCatOpen[type]?'-':'+';
  if(modalCatOpen[type]){document.getElementById(prefix+'-cat-s').focus();modalManualOpen[type]=false;document.getElementById(prefix+'-manual-dd').style.display='none';}
  renderCat(type);
}
function toggleManual(type){
  const prefix=type==='inv'?'fi':'fd';
  modalManualOpen[type]=!modalManualOpen[type];
  document.getElementById(prefix+'-manual-dd').style.display=modalManualOpen[type]?'block':'none';
  if(modalManualOpen[type]){modalCatOpen[type]=false;document.getElementById(prefix+'-cat-dd').style.display='none';document.getElementById(prefix+'-cat-icon').textContent='+';document.getElementById(prefix+'-m-name').focus();}
}
function renderCat(type){
  const prefix=type==='inv'?'fi':'fd';
  const q=document.getElementById(prefix+'-cat-s').value.toLowerCase();
  document.getElementById(prefix+'-cat-scroll').innerHTML=CATALOG.map((g,gi)=>{
    const items=q?g.items.filter(i=>i.toLowerCase().includes(q)):g.items;
    if(!items.length)return '';
    const open=q||gi<2;
    return `<div class='cat-group${open?" open":""}' id='${prefix}cg${gi}'><div class='cat-ghd' onclick="document.getElementById('${prefix}cg${gi}').classList.toggle('open')"><span class='cat-gname'>${g.cat} <span style='color:var(--purple);font-size:9px'>(${items.length})</span></span><span class='cat-garrow'>&#9660;</span></div><div class='cat-items'>${items.map(name=>{const a=!!modalSel[type][name];const pr=PRICES[name];return `<div class='cat-item${a?" added":""}' onclick="toggleItem('${type}','${name.replace(/'/g,"\\'")}','${g.cat.replace(/'/g,"\\'")}')"><span class='cat-iname'>${name}</span>${pr?`<span class='cat-iprice'>${pr.toLocaleString('fr-MA')} ${D.params.currency||'MAD'}</span>`:''}<button class='cat-ibtn' onclick="event.stopPropagation();toggleItem('${type}','${name.replace(/'/g,"\\'")}','${g.cat.replace(/'/g,"\\'")}')">${a?'&#10003;':'+'}</button></div>`;}).join('')}</div></div>`;
  }).join('');
}
function toggleItem(type,name,cat){
  if(modalSel[type][name])delete modalSel[type][name];
  else modalSel[type][name]={qty:1,pu:PRICES[name]||500,cat:cat};
  renderCat(type);renderSelLines(type);
}
function addManual(type){
  const prefix=type==='inv'?'fi':'fd';
  const name=document.getElementById(prefix+'-m-name').value.trim();
  if(!name){document.getElementById(prefix+'-m-name').style.borderColor='#FF4646';return;}
  document.getElementById(prefix+'-m-name').style.borderColor='';
  const qty=Math.max(1,parseInt(document.getElementById(prefix+'-m-qty').value)||1);
  const pu=Math.max(0,parseFloat(document.getElementById(prefix+'-m-pu').value)||0);
  let key=name;let i=2;while(modalSel[type][key])key=name+' ('+i+++')';
  modalSel[type][key]={qty,pu,cat:'Article libre'};
  document.getElementById(prefix+'-m-name').value='';document.getElementById(prefix+'-m-qty').value='1';document.getElementById(prefix+'-m-pu').value='0';
  renderSelLines(type);
}
function renderSelLines(type){
  const prefix=type==='inv'?'fi':'fd';
  const keys=Object.keys(modalSel[type]);
  document.getElementById(prefix+'-sel-count').textContent=keys.length?'('+keys.length+')':'';
  if(!keys.length){document.getElementById(prefix+'-sel-lines').innerHTML="<div class='sel-empty'>Aucun article — ajoutez depuis le catalogue ou manuellement</div>";updateSum(type);return;}
  document.getElementById(prefix+'-sel-lines').innerHTML=keys.map(name=>{
    const l=modalSel[type][name];
    return `<div class='sel-line'><div class='sel-li'><div class='sel-ln'>${name}</div><div class='sel-lc'>${l.cat}</div></div><input class='sel-qty' type='number' min='1' value='${l.qty}' oninput="modalSel['${type}']['${name.replace(/'/g,"\\'")}'].qty=Math.max(1,parseInt(this.value)||1);renderSelLines('${type}')" title='Qté'/><input class='sel-pu' type='number' min='0' value='${l.pu}' oninput="modalSel['${type}']['${name.replace(/'/g,"\\'")}'].pu=Math.max(0,parseFloat(this.value)||0);renderSelLines('${type}')" title='P.U. HT'/><div class='sel-ttl'>${(l.qty*l.pu).toLocaleString('fr-MA')} ${D.params.currency||'MAD'}</div><button class='sel-rm' onclick="delete modalSel['${type}']['${name.replace(/'/g,"\\'")}'];renderCat('${type}');renderSelLines('${type}')">&#x2715;</button></div>`;
  }).join('');
  updateSum(type);
}
function updateSum(type){
  const prefix=type==='inv'?'fi':'fd';
  const ht=Object.values(modalSel[type]).reduce((a,l)=>a+l.qty*l.pu,0);
  const tva=Math.round(ht*((D&&D.params&&D.params.tvaRate!==undefined?D.params.tvaRate:20)/100));
  document.getElementById(prefix+'-s-ht').innerHTML=fmt(Math.round(ht));
  document.getElementById(prefix+'-s-tva').innerHTML=fmt(tva);
  document.getElementById(prefix+'-s-ttc').innerHTML=fmt(Math.round(ht)+tva);
}

// ═══════════ INVOICE MODAL ═══════════
function openInvModal(inv){
  editingInvId=inv?inv.id:null;
  resetModalLines('inv');
  populateClientSelect('fi');
  document.getElementById('fi-client').value=inv?inv.client:'';
  document.getElementById('fi-email').value=inv?inv.email:'';
  document.getElementById('fi-date').value=inv?inv.date:today();
  document.getElementById('fi-due').value=inv?inv.due:new Date(Date.now()+15*864e5).toISOString().split('T')[0];
  document.getElementById('fi-status').value=inv?inv.status:'Pending';
  document.getElementById('fi-notes').value=inv?inv.notes||'':'';
  document.getElementById('fi-cat-dd').style.display='none';
  document.getElementById('fi-manual-dd').style.display='none';
  document.getElementById('fi-cat-icon').textContent='+';
  document.getElementById('inv-modal-title').textContent=inv?'Modifier Facture':'Nouvelle Facture';
  if(inv&&inv.lines)inv.lines.forEach(l=>{modalSel.inv[l.name]={qty:l.qty,pu:l.pu,cat:l.cat||''};});
  renderCat('inv');renderSelLines('inv');
  document.getElementById('inv-modal').classList.add('open');document.body.style.overflow='hidden';
}
function closeInvModal(){document.getElementById('inv-modal').classList.remove('open');document.body.style.overflow='';editingInvId=null;}
function saveInvoice(){
  const client=document.getElementById('fi-client').value.trim();
  if(!client){document.getElementById('fi-client').style.borderColor='#FF4646';document.getElementById('fi-client').focus();return;}
  document.getElementById('fi-client').style.borderColor='';
  if(document.getElementById('fi-m-name') && document.getElementById('fi-m-name').value.trim()) addManual('inv');
  const lines=Object.entries(modalSel.inv).map(([name,l])=>({name,cat:l.cat,qty:l.qty,pu:l.pu}));
  if(!lines.length){toast('Ajoutez au moins une ligne !');return;}
  const ht=lines.reduce((a,l)=>a+l.qty*l.pu,0);
  const tva=Math.round(ht*((D&&D.params&&D.params.tvaRate!==undefined?D.params.tvaRate:20)/100));
  const email=document.getElementById('fi-email').value||'billing@'+client.toLowerCase().replace(/\s+/g,'')+'.ma';
  let savedId = '';
  if(editingInvId){
    const inv=D.invoices.find(i=>i.id===editingInvId);
    if(inv){Object.assign(inv,{client,email,ht:Math.round(ht),tva,amount:Math.round(ht)+tva,status:document.getElementById('fi-status').value,date:document.getElementById('fi-date').value,due:document.getElementById('fi-due').value,notes:document.getElementById('fi-notes').value,lines});}
    toast('Facture modifiée !');
    savedId = editingInvId;
  } else {
    D.counters.inv++;
    const id='INV-2025-'+String(D.counters.inv).padStart(3,'0');
    D.invoices.unshift({id,client,email,ht:Math.round(ht),tva,amount:Math.round(ht)+tva,status:document.getElementById('fi-status').value,date:document.getElementById('fi-date').value,due:document.getElementById('fi-due').value,notes:document.getElementById('fi-notes').value,lines});
    toast('Facture créée !');
    savedId = id;
  }
  autoAddClient(client,email);
  closeInvModal();saveData();renderPage();
  setTimeout(()=>printDoc(savedId, 'inv'), 300);
}
function editInvoice(id){const inv=D.invoices.find(i=>i.id===id);if(inv)openInvModal(inv);}
function delInvoice(id){showConfirm('Supprimer','Supprimer cette facture ?',()=>{D.invoices=D.invoices.filter(i=>i.id!==id);saveData();renderPage();toast('Facture supprimée');});}

// ═══════════ DEVIS MODAL ═══════════
function openDevModal(dev){
  editingDevId=dev?dev.id:null;
  resetModalLines('dev');
  populateClientSelect('fd');
  document.getElementById('fd-client').value=dev?dev.client:'';
  document.getElementById('fd-email').value=dev?dev.email:'';
  document.getElementById('fd-date').value=dev?dev.date:today();
  document.getElementById('fd-validity').value=dev?dev.validity||30:30;
  document.getElementById('fd-status').value=dev?dev.status:'Sent';
  document.getElementById('fd-notes').value=dev?dev.notes||'':'';
  document.getElementById('fd-cat-dd').style.display='none';
  document.getElementById('fd-manual-dd').style.display='none';
  document.getElementById('fd-cat-icon').textContent='+';
  document.getElementById('dev-modal-title').textContent=dev?'Modifier Devis':'Nouveau Devis';
  if(dev&&dev.lines)dev.lines.forEach(l=>{modalSel.dev[l.name]={qty:l.qty,pu:l.pu,cat:l.cat||''};});
  renderCat('dev');renderSelLines('dev');
  document.getElementById('dev-modal').classList.add('open');document.body.style.overflow='hidden';
}
function closeDevModal(){document.getElementById('dev-modal').classList.remove('open');document.body.style.overflow='';editingDevId=null;}
function saveDevis(){
  const client=document.getElementById('fd-client').value.trim();
  if(!client){document.getElementById('fd-client').style.borderColor='#FF4646';document.getElementById('fd-client').focus();return;}
  document.getElementById('fd-client').style.borderColor='';
  if(document.getElementById('fd-m-name') && document.getElementById('fd-m-name').value.trim()) addManual('dev');
  const lines=Object.entries(modalSel.dev).map(([name,l])=>({name,cat:l.cat,qty:l.qty,pu:l.pu}));
  if(!lines.length){toast('Ajoutez au moins une ligne !');return;}
  const ht=lines.reduce((a,l)=>a+l.qty*l.pu,0);
  const tva=Math.round(ht*((D&&D.params&&D.params.tvaRate!==undefined?D.params.tvaRate:20)/100));
  const email=document.getElementById('fd-email').value||'contact@'+client.toLowerCase().replace(/\s+/g,'')+'.ma';
  let savedId = '';
  if(editingDevId){
    const dev=D.devis.find(d=>d.id===editingDevId);
    if(dev){Object.assign(dev,{client,email,ht:Math.round(ht),tva,amount:Math.round(ht)+tva,status:document.getElementById('fd-status').value,date:document.getElementById('fd-date').value,validity:parseInt(document.getElementById('fd-validity').value)||30,notes:document.getElementById('fd-notes').value,lines});}
    toast('Devis modifié !');
    savedId = editingDevId;
  } else {
    D.counters.dev++;
    const id='DEV-2025-'+String(D.counters.dev).padStart(3,'0');
    D.devis.unshift({id,client,email,ht:Math.round(ht),tva,amount:Math.round(ht)+tva,status:document.getElementById('fd-status').value,date:document.getElementById('fd-date').value,validity:parseInt(document.getElementById('fd-validity').value)||30,notes:document.getElementById('fd-notes').value,lines});
    toast('Devis créé !');
    savedId = id;
  }
  autoAddClient(client,email);
  closeDevModal();saveData();renderPage();
  setTimeout(()=>printDoc(savedId, 'dev'), 300);
}
function editDevis(id){const dev=D.devis.find(d=>d.id===id);if(dev)openDevModal(dev);}
function delDevis(id){showConfirm('Supprimer','Supprimer ce devis ?',()=>{D.devis=D.devis.filter(d=>d.id!==id);saveData();renderPage();toast('Devis supprimé');});}
function convertDevis(id){
  showConfirm('Convertir en facture','Ce devis sera converti en facture. Continuer ?',()=>{
    const dev=D.devis.find(d=>d.id===id);if(!dev)return;
    D.counters.inv++;
    const invId='INV-2025-'+String(D.counters.inv).padStart(3,'0');
    D.invoices.unshift({id:invId,client:dev.client,email:dev.email,ht:dev.ht,tva:dev.tva,amount:dev.amount,status:'Pending',date:today(),due:new Date(Date.now()+15*864e5).toISOString().split('T')[0],notes:'Converti depuis '+dev.id,lines:JSON.parse(JSON.stringify(dev.lines))});
    dev.status='Accepted';
    saveData();renderPage();toast('Devis converti en facture !');
  });
}

// ═══════════ CLIENT MODAL ═══════════
function openCliModal(cli){
  editingCliId=cli?cli.id:null;
  document.getElementById('fc-name').value=cli?cli.name:'';
  document.getElementById('fc-email').value=cli?cli.email:'';
  document.getElementById('fc-phone').value=cli?cli.phone:'';
  document.getElementById('fc-address').value=cli?cli.address:'';
  document.getElementById('fc-ice').value=cli?cli.ice:'';
  document.getElementById('cli-modal-title').textContent=cli?'Modifier Client':'Nouveau Client';
  document.getElementById('cli-modal').classList.add('open');document.body.style.overflow='hidden';
}
function closeCliModal(){document.getElementById('cli-modal').classList.remove('open');document.body.style.overflow='';editingCliId=null;}
function saveClient(){
  const name=document.getElementById('fc-name').value.trim();
  if(!name){document.getElementById('fc-name').style.borderColor='#FF4646';document.getElementById('fc-name').focus();return;}
  document.getElementById('fc-name').style.borderColor='';
  const data={name,email:document.getElementById('fc-email').value.trim(),phone:document.getElementById('fc-phone').value.trim(),address:document.getElementById('fc-address').value.trim(),ice:document.getElementById('fc-ice').value.trim()};
  if(editingCliId){
    const cli=D.clients.find(c=>c.id===editingCliId);
    if(cli)Object.assign(cli,data);
    toast('Client modifié !');
  } else {
    D.counters.cli++;
    data.id='CLI-'+String(D.counters.cli).padStart(3,'0');
    D.clients.unshift(data);
    toast('Client ajouté !');
  }
  closeCliModal();saveData();renderPage();
}
function editClient(id){const cli=D.clients.find(c=>c.id===id);if(cli)openCliModal(cli);}
function delClient(id){showConfirm('Supprimer','Supprimer ce client ?',()=>{D.clients=D.clients.filter(c=>c.id!==id);saveData();renderPage();toast('Client supprimé');});}
function autoAddClient(name,email){
  if(!D.clients.find(c=>c.name.toLowerCase()===name.toLowerCase())){
    D.counters.cli++;D.clients.push({id:'CLI-'+String(D.counters.cli).padStart(3,'0'),name,email,phone:'',address:'',ice:''});
  }
}

// ═══════════ AUTOCOMPLETE ═══════════
// Build flat list of all catalog items with their categories
const ALL_ITEMS=[];
CATALOG.forEach(g=>{g.items.forEach(name=>{ALL_ITEMS.push({name,cat:g.cat,price:PRICES[name]||0});});});

let acActiveIdx={inv:-1,dev:-1};

function onAcInput(type){
  const prefix=type==='inv'?'fi':'fd';
  const q=document.getElementById(prefix+'-m-name').value.trim().toLowerCase();
  const listEl=document.getElementById(prefix+'-ac-list');
  acActiveIdx[type]=-1;
  if(q.length<1){listEl.classList.remove('show');listEl.innerHTML='';return;}
  const matches=ALL_ITEMS.filter(item=>item.name.toLowerCase().includes(q)).slice(0,12);
  if(!matches.length){
    listEl.innerHTML="<div class='ac-hint'>Aucun article trouvé — sera ajouté comme article libre</div>";
    listEl.classList.add('show');return;
  }
  listEl.innerHTML=matches.map((item,i)=>`<div class='ac-item' data-idx='${i}' onmousedown="selectAcItem('${type}',${i})" onmouseenter="acActiveIdx['${type}']=${i};highlightAc('${type}')"><span><span class='ac-item-name'>${highlightMatch(item.name,q)}</span><span class='ac-item-cat'>${item.cat}</span></span><span class='ac-item-price'>${item.price?item.price.toLocaleString('fr-MA')+' '+(D.params.currency||'MAD'):''}</span></div>`).join('');
  listEl.classList.add('show');
}

function highlightMatch(text,q){
  const idx=text.toLowerCase().indexOf(q);
  if(idx<0)return text;
  return text.slice(0,idx)+'<b style="color:#B39DFF">'+text.slice(idx,idx+q.length)+'</b>'+text.slice(idx+q.length);
}

function onAcKey(e,type){
  const prefix=type==='inv'?'fi':'fd';
  const listEl=document.getElementById(prefix+'-ac-list');
  const items=listEl.querySelectorAll('.ac-item');
  if(!items.length||!listEl.classList.contains('show'))return;
  if(e.key==='ArrowDown'){
    e.preventDefault();
    acActiveIdx[type]=Math.min(acActiveIdx[type]+1,items.length-1);
    highlightAc(type);
  } else if(e.key==='ArrowUp'){
    e.preventDefault();
    acActiveIdx[type]=Math.max(acActiveIdx[type]-1,0);
    highlightAc(type);
  } else if(e.key==='Enter'){
    e.preventDefault();
    if(acActiveIdx[type]>=0)selectAcItem(type,acActiveIdx[type]);
    else addManual(type);
  } else if(e.key==='Escape'){
    listEl.classList.remove('show');
  }
}

function highlightAc(type){
  const prefix=type==='inv'?'fi':'fd';
  const items=document.getElementById(prefix+'-ac-list').querySelectorAll('.ac-item');
  items.forEach((el,i)=>el.classList.toggle('ac-active',i===acActiveIdx[type]));
  if(acActiveIdx[type]>=0&&items[acActiveIdx[type]])items[acActiveIdx[type]].scrollIntoView({block:'nearest'});
}

function selectAcItem(type,idx){
  const prefix=type==='inv'?'fi':'fd';
  const q=document.getElementById(prefix+'-m-name').value.trim().toLowerCase();
  const matches=ALL_ITEMS.filter(item=>item.name.toLowerCase().includes(q)).slice(0,12);
  if(idx>=matches.length)return;
  const item=matches[idx];
  document.getElementById(prefix+'-m-name').value=item.name;
  document.getElementById(prefix+'-m-pu').value=item.price||0;
  document.getElementById(prefix+'-ac-list').classList.remove('show');
  acActiveIdx[type]=-1;
  // Focus the qty field so user can adjust and press Enter
  document.getElementById(prefix+'-m-qty').focus();
  document.getElementById(prefix+'-m-qty').select();
}

// Close autocomplete when clicking outside
document.addEventListener('click',function(e){
  ['fi','fd'].forEach(prefix=>{
    const wrap=document.querySelector('#'+prefix+'-manual-dd .ac-wrap');
    if(wrap&&!wrap.contains(e.target)){
      document.getElementById(prefix+'-ac-list').classList.remove('show');
    }
  });
});

// Override addManual to also close autocomplete
const _origAddManual=addManual;
addManual=function(type){
  const prefix=type==='inv'?'fi':'fd';
  document.getElementById(prefix+'-ac-list').classList.remove('show');
  // Check if the name matches a catalog item to auto-fill cat
  const name=document.getElementById(prefix+'-m-name').value.trim();
  const found=ALL_ITEMS.find(item=>item.name===name);
  if(found){
    const qty=Math.max(1,parseInt(document.getElementById(prefix+'-m-qty').value)||1);
    const pu=Math.max(0,parseFloat(document.getElementById(prefix+'-m-pu').value)||0);
    let key=name;let i=2;while(modalSel[type][key])key=name+' ('+i+++')';
    modalSel[type][key]={qty,pu,cat:found.cat};
    document.getElementById(prefix+'-m-name').value='';document.getElementById(prefix+'-m-qty').value='1';document.getElementById(prefix+'-m-pu').value='0';
    renderSelLines(type);
  } else {
    _origAddManual(type);
  }
};

// ═══════════ INIT ═══════════
document.getElementById('header-date').textContent=new Date().toLocaleDateString('fr-MA',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
loadData();renderPage();

// ═══════════ SERVICE WORKER (PWA) ═══════════
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      console.log('SW registered!', reg);
    }).catch(err => console.log('SW failed', err));
  });
}

