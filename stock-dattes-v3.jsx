import { useState, useMemo } from "react";

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Epilogue:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0f0e0c;--bg2:#181612;--bg3:#211f1a;--bg4:#2a2720;
  --border:#2e2b24;--border2:#3d3830;
  --gold:#c9974a;--gold2:#e0b46a;--gold-dim:rgba(201,151,74,0.15);
  --sand:#f0e6d3;--sand2:#c8b99a;--muted:#7a7060;
  --green:#4caf82;--gbg:rgba(76,175,130,0.1);
  --red:#d9534f;--rbg:rgba(217,83,79,0.1);
  --blue:#5b9bd5;--bbg:rgba(91,155,213,0.1);
  --orange:#e09b4a;--obg:rgba(224,155,74,0.1);
}
body{font-family:'Epilogue',sans-serif;background:var(--bg);color:var(--sand);min-height:100vh}
.app{display:flex;min-height:100vh}

/* SIDEBAR */
.sidebar{width:230px;min-height:100vh;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;z-index:100}
.logo{padding:22px 18px 16px;border-bottom:1px solid var(--border)}
.logo h1{font-family:'Playfair Display',serif;font-size:19px;color:var(--gold2);letter-spacing:.02em}
.logo p{font-size:10px;color:var(--muted);margin-top:3px;letter-spacing:.1em;text-transform:uppercase}
.user-block{padding:12px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px}
.av{width:32px;height:32px;border-radius:8px;background:var(--gold-dim);border:1px solid var(--gold);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--gold2);flex-shrink:0}
.ui p{font-size:12px;font-weight:500;color:var(--sand);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:110px}
.ui span{font-size:10px;color:var(--muted)}
.rp{margin-left:auto;font-size:9px;padding:2px 7px;border-radius:20px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap}
.rp-admin{background:var(--gold-dim);color:var(--gold2);border:1px solid rgba(201,151,74,.3)}
.rp-gerant{background:var(--gbg);color:var(--green);border:1px solid rgba(76,175,130,.3)}
nav{flex:1;padding:8px 0;overflow-y:auto}
.ns{padding:10px 18px 4px;font-size:9px;color:var(--muted);letter-spacing:.12em;text-transform:uppercase}
.ni{display:flex;align-items:center;gap:9px;padding:8px 18px;cursor:pointer;font-size:12.5px;color:var(--muted);transition:all .15s;border-left:2px solid transparent}
.ni:hover{color:var(--sand);background:rgba(255,255,255,.03)}
.ni.on{color:var(--gold2);background:var(--gold-dim);border-left-color:var(--gold)}
.nb{margin-left:auto;background:var(--red);color:#fff;font-size:9px;font-weight:700;padding:1px 5px;border-radius:8px}
.sf{padding:10px 0;border-top:1px solid var(--border)}
.sw{display:flex;align-items:center;gap:9px;padding:7px 18px;cursor:pointer;font-size:11px;color:var(--gold);transition:all .15s}
.sw:hover{background:var(--gold-dim)}
.sw.cur{color:var(--sand);font-weight:600}

/* MAIN */
.main{margin-left:230px;flex:1;display:flex;flex-direction:column}
.topbar{height:52px;background:var(--bg2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 24px;gap:12px;position:sticky;top:0;z-index:50}
.tl{flex:1}
.tt{font-size:14px;font-weight:600;color:var(--sand)}
.ts{font-size:11px;color:var(--muted)}
.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:7px;font-size:12px;font-weight:500;cursor:pointer;border:none;transition:all .15s;font-family:'Epilogue',sans-serif}
.btn-gold{background:var(--gold);color:#0f0e0c}
.btn-gold:hover{background:var(--gold2)}
.btn-ol{background:transparent;color:var(--sand2);border:1px solid var(--border2)}
.btn-ol:hover{border-color:var(--gold);color:var(--gold2)}
.btn-sm{padding:5px 10px;font-size:11px}
.btn-red{background:var(--rbg);color:var(--red);border:1px solid rgba(217,83,79,.3)}
.btn-red:hover{background:var(--red);color:#fff}
.btn-ghost{background:transparent;color:var(--muted);border:none;padding:6px 8px}
.btn-ghost:hover{color:var(--sand)}
.page{padding:24px;flex:1}

/* STATS */
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:14px;margin-bottom:22px}
.sc{background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:18px;position:relative;overflow:hidden;transition:border-color .2s}
.sc:hover{border-color:var(--border2)}
.sc::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 60%,rgba(201,151,74,.04));pointer-events:none}
.si{font-size:18px;margin-bottom:10px}
.sl{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px}
.sv{font-family:'Playfair Display',serif;font-size:28px;color:var(--sand);line-height:1}
.su{font-size:12px;color:var(--muted);margin-left:3px}
.sd{font-size:10px;margin-top:6px;color:var(--muted)}
.up{color:var(--green)}.dn{color:var(--red)}

/* CARDS */
.card{background:var(--bg2);border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-bottom:18px}
.chd{padding:14px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px}
.ct{font-size:13px;font-weight:600;color:var(--sand);display:flex;align-items:center;gap:7px}
.cb{padding:18px}

/* FORM */
.fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.fgp{display:flex;flex-direction:column;gap:5px}
.fgp label{font-size:10px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.fc{padding:8px 11px;border-radius:7px;border:1px solid var(--border2);font-size:12.5px;font-family:'Epilogue',sans-serif;color:var(--sand);background:var(--bg3);transition:border-color .15s;outline:none;width:100%}
.fc:focus{border-color:var(--gold)}
.fc::placeholder{color:var(--muted)}
select.fc option{background:var(--bg3)}
.fa{display:flex;gap:8px;margin-top:16px}

/* TYPE TABS */
.tts{display:flex;gap:6px;margin-bottom:18px;flex-wrap:wrap}
.tt2{padding:6px 14px;border-radius:20px;font-size:11px;font-weight:500;cursor:pointer;border:1px solid var(--border2);color:var(--muted);transition:all .15s;display:flex;align-items:center;gap:5px}
.tt2:hover{border-color:var(--gold);color:var(--gold2)}
.te.on{background:var(--gbg);border-color:var(--green);color:var(--green)}
.ts2.on{background:var(--rbg);border-color:var(--red);color:var(--red)}
.ttr.on{background:var(--bbg);border-color:var(--blue);color:var(--blue)}
.ta.on{background:var(--obg);border-color:var(--orange);color:var(--orange)}

/* TABLE */
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:12.5px}
thead th{padding:9px 14px;text-align:left;font-size:10px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.07em;background:var(--bg3);border-bottom:1px solid var(--border);white-space:nowrap;cursor:default}
thead th.s{cursor:pointer}
thead th.s:hover{color:var(--gold2)}
tbody tr{border-bottom:1px solid var(--border);transition:background .1s}
tbody tr:hover{background:rgba(255,255,255,.02)}
tbody td{padding:9px 14px;color:var(--sand2)}
tbody td strong{color:var(--sand)}
.badge{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:20px;font-size:10px;font-weight:600;white-space:nowrap}
.be{background:var(--gbg);color:var(--green)}
.bs{background:var(--rbg);color:var(--red)}
.bt{background:var(--bbg);color:var(--blue)}
.baj{background:var(--obg);color:var(--orange)}
.bok{background:var(--gbg);color:var(--green)}
.blow{background:var(--rbg);color:var(--red)}
.bmid{background:var(--obg);color:var(--orange)}
.binf{background:var(--bbg);color:var(--blue)}
.bgold{background:var(--gold-dim);color:var(--gold2)}

/* SEARCH */
.sr{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;align-items:center}
.sw2{position:relative;flex:1;min-width:180px}
.sw2 input{padding-left:32px}
.si2{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:13px;pointer-events:none}

/* PAGINATION */
.pg{display:flex;align-items:center;justify-content:space-between;padding:10px 18px;border-top:1px solid var(--border);font-size:11px;color:var(--muted)}
.pgb{display:flex;gap:3px}
.pb{width:26px;height:26px;border-radius:5px;border:1px solid var(--border2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:11px;font-weight:500;transition:all .15s;background:transparent;color:var(--sand2)}
.pb:hover{border-color:var(--gold);color:var(--gold2)}
.pb.on{background:var(--gold);border-color:var(--gold);color:#0f0e0c}
.pb:disabled{opacity:.3;cursor:not-allowed}

/* NOTIFS */
.nl{display:flex;flex-direction:column;gap:8px}
.nf{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:8px;border-left:3px solid;cursor:pointer;transition:opacity .2s}
.nf.read{opacity:.5}
.nf.alerte{background:var(--rbg);border-color:var(--red)}
.nf.info{background:var(--bbg);border-color:var(--blue)}
.nf.success{background:var(--gbg);border-color:var(--green)}
.nf.warn{background:var(--obg);border-color:var(--orange)}
.nico{font-size:18px;flex-shrink:0}
.ntit{font-size:12px;font-weight:600;color:var(--sand)}
.ndsc{font-size:11px;color:var(--muted);margin-top:2px}
.ntm{font-size:10px;color:var(--muted);margin-left:auto;white-space:nowrap}
.ndot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--gold);margin-left:6px;vertical-align:middle}

/* STOCK BAR */
.sbw{display:flex;align-items:center;gap:8px}
.sb{height:4px;width:80px;border-radius:2px;background:var(--border2);overflow:hidden}
.sbf{height:100%;border-radius:2px;transition:width .4s}

/* VILLE CARD */
.vg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.vc{background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:14px;cursor:pointer;transition:all .2s}
.vc:hover{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold-dim)}
.vn{font-weight:600;font-size:13px;color:var(--sand);margin-bottom:2px}
.vm{font-size:10px;color:var(--muted);margin-bottom:10px}
.vpr{display:flex;align-items:center;gap:6px;font-size:11px;margin-bottom:5px}
.vpn{color:var(--muted);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ALERT */
.ab{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:7px;font-size:12px;margin-bottom:16px}
.ab-ok{background:var(--gbg);border:1px solid rgba(76,175,130,.3);color:var(--green)}
.ab-warn{background:var(--obg);border:1px solid rgba(224,155,74,.3);color:var(--orange)}
.ab-err{background:var(--rbg);border:1px solid rgba(217,83,79,.3);color:var(--red)}

/* GEO CHAIN */
.gc{display:flex;align-items:center;gap:4px;font-size:10px;color:var(--muted);margin-top:4px}
.gc span{background:var(--bg3);border:1px solid var(--border);padding:1px 6px;border-radius:4px}
.gc i{color:var(--border2)}

/* SEP */
.sep{height:1px;background:var(--border);margin:14px 0}

/* PARAM TABS */
.ptabs{display:flex;gap:0;border-bottom:1px solid var(--border);margin-bottom:20px;overflow-x:auto}
.ptab{padding:10px 18px;font-size:12px;font-weight:500;cursor:pointer;color:var(--muted);border-bottom:2px solid transparent;white-space:nowrap;transition:all .15s}
.ptab:hover{color:var(--sand)}
.ptab.on{color:var(--gold2);border-bottom-color:var(--gold)}

/* MODAL */
.mo{position:fixed;inset:0;background:rgba(15,14,12,.7);z-index:200;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)}
.md{background:var(--bg2);border:1px solid var(--border2);border-radius:14px;padding:28px;width:480px;max-width:95vw;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.md-title{font-family:'Playfair Display',serif;font-size:20px;color:var(--sand);margin-bottom:20px}
.md-close{float:right;background:none;border:none;color:var(--muted);cursor:pointer;font-size:18px;line-height:1}
.md-close:hover{color:var(--sand)}

/* FOURNISSEURS */
.four-chip{display:inline-flex;align-items:center;gap:6px;background:var(--bg3);border:1px solid var(--border2);padding:4px 10px;border-radius:20px;font-size:11px;color:var(--sand2);margin:3px}

/* RESPONSIVE */
@media(max-width:768px){
  .sidebar{width:52px}
  .logo p,.logo h1,.ui,.rp,.ni span,.ns,.sw span{display:none}
  .main{margin-left:52px}
  .sg{grid-template-columns:1fr 1fr}
  .fg{grid-template-columns:1fr}
}
`;

// ─── DONNÉES — MAROC ──────────────────────────────────────────────────────────
const COUNTRIES = [{ id:1, name:"Maroc" }];

const CITIES = [
  {id:1,name:"Casablanca",country_id:1},{id:2,name:"Rabat",country_id:1},
  {id:3,name:"Marrakech",country_id:1},{id:4,name:"Fès",country_id:1},
  {id:5,name:"Meknès",country_id:1},{id:6,name:"Agadir",country_id:1},
  {id:7,name:"Tanger",country_id:1},{id:8,name:"Oujda",country_id:1},
  {id:9,name:"Errachidia",country_id:1},{id:10,name:"Zagora",country_id:1},
  {id:11,name:"Ouarzazate",country_id:1},{id:12,name:"Laâyoune",country_id:1},
];

const initFrigos = [
  {id:1,name:"Frigo Casa Ain Sebaâ",city_id:1},{id:2,name:"Frigo Rabat Agdal",city_id:2},
  {id:3,name:"Frigo Marrakech Guéliz",city_id:3},{id:4,name:"Frigo Fès Médina",city_id:4},
  {id:5,name:"Frigo Meknès Hamria",city_id:5},{id:6,name:"Frigo Agadir Talborjt",city_id:6},
  {id:7,name:"Frigo Tanger Port",city_id:7},{id:8,name:"Frigo Oujda Centre",city_id:8},
  {id:9,name:"Frigo Errachidia Tafilalet",city_id:9},{id:10,name:"Frigo Zagora Drâa",city_id:10},
  {id:11,name:"Frigo Ouarzazate",city_id:11},{id:12,name:"Frigo Laâyoune Sahara",city_id:12},
];

const initCategories = [{id:1,name:"Dattes"},{id:2,name:"Fruits secs"}];
const initProductTypes = [{id:1,name:"Premium"},{id:2,name:"Standard"},{id:3,name:"Export"}];

const initProducts = [
  {id:1,name:"Medjool Tadla",category_id:1,product_type_id:1,seuil_min:500},
  {id:2,name:"Boufeggouss",category_id:1,product_type_id:1,seuil_min:300},
  {id:3,name:"Jihel",category_id:1,product_type_id:2,seuil_min:400},
  {id:4,name:"Boufeggous Zagora",category_id:1,product_type_id:2,seuil_min:200},
  {id:5,name:"Amandes Tafraout",category_id:2,product_type_id:1,seuil_min:200},
  {id:6,name:"Figues sèches Tafilalet",category_id:2,product_type_id:2,seuil_min:150},
  {id:7,name:"Abricots secs Souss",category_id:2,product_type_id:2,seuil_min:100},
  {id:8,name:"Raisins secs Atlas",category_id:2,product_type_id:2,seuil_min:300},
  {id:9,name:"Noix Moyen Atlas",category_id:2,product_type_id:3,seuil_min:150},
  {id:10,name:"Pistaches Fès",category_id:2,product_type_id:3,seuil_min:100},
  {id:11,name:"Dattes Drâa",category_id:1,product_type_id:2,seuil_min:600},
  {id:12,name:"Dattes Tafilalet",category_id:1,product_type_id:1,seuil_min:800},
];

const initClients = [
  {id:1,name:"Carrefour Maroc",email:"carrefour@ma",phone:"0522-441122",address:"Casablanca"},
  {id:2,name:"Label'Vie Rabat",email:"labelvie@ma",phone:"0537-772233",address:"Rabat"},
  {id:3,name:"Marjane Marrakech",email:"marjane@ma",phone:"0524-883344",address:"Marrakech"},
  {id:4,name:"Export Dattes Maghreb",email:"export@ma",phone:"0520-994455",address:"Agadir"},
  {id:5,name:"Grossiste Benjelloun",email:"benjelloun@ma",phone:"0535-556677",address:"Fès"},
  {id:6,name:"Souk El Had Agadir",email:"souk@ma",phone:"0528-667788",address:"Agadir"},
  {id:7,name:"Epicerie Fine Tanger",email:"fine@ma",phone:"0539-778899",address:"Tanger"},
  {id:8,name:"Coopérative Errachidia",email:"coop@ma",phone:"0535-889900",address:"Errachidia"},
];

const initFournisseurs = [
  "Coopérative Tafilalet","Coopérative Tadla","Ferme Drâa Verte",
  "SARL Fruits Souss","Atlas Fruits Secs","Noix du Rif SARL",
  "Coop Amandes Tafraout","Kasbah Dattes Ouarzazate","El Ghaba Farm",
];

const initUsers = [
  {id:1,name:"Admin Central",email:"admin@stockdattes.ma",role:"admin",frigo_id:null,actif:true},
  {id:2,name:"Youssef El Mansouri",email:"youssef@errachidia.ma",role:"gerant",frigo_id:9,actif:true},
  {id:3,name:"Fatima Ezzahra",email:"fatima@casa.ma",role:"gerant",frigo_id:1,actif:true},
  {id:4,name:"Khalid Benali",email:"khalid@marrakech.ma",role:"gerant",frigo_id:3,actif:true},
  {id:5,name:"Aicha Tahiri",email:"aicha@fes.ma",role:"gerant",frigo_id:4,actif:true},
  {id:6,name:"Hassan Ouchen",email:"hassan@zagora.ma",role:"gerant",frigo_id:10,actif:true},
  {id:7,name:"Khadija Amrani",email:"khadija@agadir.ma",role:"gerant",frigo_id:6,actif:true},
  {id:8,name:"Mohammed Raji",email:"mohammed@tanger.ma",role:"gerant",frigo_id:7,actif:true},
  {id:9,name:"Nadia Chraibi",email:"nadia@rabat.ma",role:"gerant",frigo_id:2,actif:true},
  {id:10,name:"Omar Filali",email:"omar@ouarzazate.ma",role:"gerant",frigo_id:11,actif:false},
];

const MOVEMENTS = [
  {id:1,type:"entree",frigo_source_id:9,frigo_destination_id:null,product_id:12,quantity_kg:3500,user_id:2,client_id:null,fournisseur:"Coopérative Tafilalet",note:"Récolte printemps 2025",created_at:"2025-03-10"},
  {id:2,type:"sortie",frigo_source_id:1,frigo_destination_id:null,product_id:1,quantity_kg:900,user_id:3,client_id:1,fournisseur:null,note:"",created_at:"2025-03-10"},
  {id:3,type:"entree",frigo_source_id:6,frigo_destination_id:null,product_id:7,quantity_kg:800,user_id:7,client_id:null,fournisseur:"SARL Fruits Souss",note:"",created_at:"2025-03-09"},
  {id:4,type:"transfert",frigo_source_id:9,frigo_destination_id:1,product_id:12,quantity_kg:400,user_id:2,client_id:null,fournisseur:null,note:"Commande urgente Casa",created_at:"2025-03-09"},
  {id:5,type:"sortie",frigo_source_id:3,frigo_destination_id:null,product_id:6,quantity_kg:200,user_id:4,client_id:3,fournisseur:null,note:"",created_at:"2025-03-08"},
  {id:6,type:"ajustement",frigo_source_id:10,frigo_destination_id:null,product_id:4,quantity_kg:-120,user_id:6,client_id:null,fournisseur:null,note:"Perte humidité Zagora",created_at:"2025-03-08"},
  {id:7,type:"entree",frigo_source_id:4,frigo_destination_id:null,product_id:8,quantity_kg:1500,user_id:5,client_id:null,fournisseur:"Atlas Fruits Secs",note:"",created_at:"2025-03-07"},
  {id:8,type:"sortie",frigo_source_id:6,frigo_destination_id:null,product_id:10,quantity_kg:120,user_id:7,client_id:6,fournisseur:null,note:"",created_at:"2025-03-07"},
  {id:9,type:"entree",frigo_source_id:10,frigo_destination_id:null,product_id:11,quantity_kg:5000,user_id:6,client_id:null,fournisseur:"Ferme Drâa Verte",note:"Grande récolte Drâa",created_at:"2025-03-06"},
  {id:10,type:"sortie",frigo_source_id:1,frigo_destination_id:null,product_id:5,quantity_kg:250,user_id:3,client_id:4,fournisseur:null,note:"Export Europe",created_at:"2025-03-06"},
  {id:11,type:"transfert",frigo_source_id:10,frigo_destination_id:3,product_id:11,quantity_kg:600,user_id:6,client_id:null,fournisseur:null,note:"",created_at:"2025-03-05"},
  {id:12,type:"ajustement",frigo_source_id:9,frigo_destination_id:null,product_id:12,quantity_kg:80,user_id:2,client_id:null,fournisseur:null,note:"Recalibrage inventaire",created_at:"2025-03-05"},
  {id:13,type:"entree",frigo_source_id:9,frigo_destination_id:null,product_id:1,quantity_kg:1200,user_id:2,client_id:null,fournisseur:"Coopérative Tadla",note:"Medjool premium",created_at:"2025-03-04"},
  {id:14,type:"sortie",frigo_source_id:9,frigo_destination_id:null,product_id:1,quantity_kg:700,user_id:2,client_id:5,fournisseur:null,note:"",created_at:"2025-03-04"},
  {id:15,type:"entree",frigo_source_id:2,frigo_destination_id:null,product_id:9,quantity_kg:400,user_id:9,client_id:null,fournisseur:"Noix du Rif SARL",note:"",created_at:"2025-03-03"},
  {id:16,type:"sortie",frigo_source_id:2,frigo_destination_id:null,product_id:9,quantity_kg:180,user_id:9,client_id:2,fournisseur:null,note:"",created_at:"2025-03-03"},
  {id:17,type:"entree",frigo_source_id:7,frigo_destination_id:null,product_id:5,quantity_kg:900,user_id:8,client_id:null,fournisseur:"Coop Amandes Tafraout",note:"",created_at:"2025-03-02"},
  {id:18,type:"transfert",frigo_source_id:6,frigo_destination_id:1,product_id:7,quantity_kg:300,user_id:7,client_id:null,fournisseur:null,note:"Stock critique Casa",created_at:"2025-03-02"},
  {id:19,type:"sortie",frigo_source_id:7,frigo_destination_id:null,product_id:5,quantity_kg:350,user_id:8,client_id:7,fournisseur:null,note:"",created_at:"2025-03-01"},
  {id:20,type:"entree",frigo_source_id:11,frigo_destination_id:null,product_id:3,quantity_kg:2000,user_id:10,client_id:null,fournisseur:"Kasbah Dattes Ouarzazate",note:"",created_at:"2025-03-01"},
];

// ─── Stock calculé dynamiquement ─────────────────────────────────────────────
function computeStock(mvts) {
  const map = {};
  const k = (f,p) => `${f}-${p}`;
  mvts.forEach(m => {
    const ks = k(m.frigo_source_id, m.product_id);
    if (!map[ks]) map[ks] = 0;
    if (m.type==="entree")     map[ks] += m.quantity_kg;
    if (m.type==="sortie")     map[ks] -= m.quantity_kg;
    if (m.type==="ajustement") map[ks] += m.quantity_kg;
    if (m.type==="transfert") {
      map[ks] -= m.quantity_kg;
      const kd = k(m.frigo_destination_id, m.product_id);
      if (!map[kd]) map[kd] = 0;
      map[kd] += m.quantity_kg;
    }
  });
  return Object.entries(map).map(([key,qty])=>{
    const [fid,pid]=key.split("-").map(Number);
    return {frigo_id:fid,product_id:pid,quantity_kg:qty};
  });
}

// ─── Icônes ───────────────────────────────────────────────────────────────────
const Ic = ({n,s=15})=>{
  const d={
    dash:"M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
    plus:"M12 5v14M5 12h14",
    list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    box:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
    bell:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
    gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33H15a1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15H4.5A1.65 1.65 0 0 0 3 14.09V13a2 2 0 0 1 4 0v.09",
    users:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    out:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    ok:"M20 6L9 17l-5-5",
    edit:"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
    trash:"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
    fridge:"M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4zM5 10h14M10 6v2",
    city:"M3 21h18M3 7l9-4 9 4M4 21V7M20 21V7M9 21v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4",
    pkg:"M12 2l9 4.5V12M12 2L3 6.5V12M12 2v10M21 12l-9 4.5L3 12M21 12v7l-9 4.5M3 12v7l9 4.5",
    tag:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01",
    truck:"M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM18.5 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  };
  return <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d={d[n]}/></svg>;
};

// ─── Composants partagés ──────────────────────────────────────────────────────
const TBadge = ({type})=>{
  const m={entree:["be","📥","Entrée"],sortie:["bs","📤","Sortie"],transfert:["bt","🔄","Transfert"],ajustement:["baj","🔧","Ajustement"]};
  const [c,i,l]=m[type]||["binf","?","?"];
  return <span className={`badge ${c}`}>{i} {l}</span>;
};

const SBar = ({qty,seuil,max})=>{
  const M=max||seuil*10;
  const pct=Math.min(100,(qty/M)*100);
  const isLow=qty<seuil,isMid=qty<seuil*1.5;
  const col=isLow?"var(--red)":isMid?"var(--orange)":"var(--green)";
  const cls=isLow?"blow":isMid?"bmid":"bok";
  return <div className="sbw"><span className={`badge ${cls}`}>{qty.toLocaleString()} kg</span><div className="sb"><div className="sbf" style={{width:`${pct}%`,background:col}}/></div></div>;
};

const GC = ({frigo_id,frigos})=>{
  const f=frigos.find(x=>x.id===frigo_id);
  const c=CITIES.find(x=>x.id===f?.city_id);
  const co=COUNTRIES.find(x=>x.id===c?.country_id);
  return <div className="gc"><span>{co?.name}</span><i>›</i><span>{c?.name}</span><i>›</i><span>{f?.name}</span></div>;
};

// ─── MODAL générique ──────────────────────────────────────────────────────────
const Modal = ({title,onClose,children})=>(
  <div className="mo" onClick={e=>e.target.className==="mo"&&onClose()}>
    <div className="md">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div className="md-title" style={{margin:0}}>{title}</div>
        <button className="md-close" onClick={onClose}>✕</button>
      </div>
      {children}
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════════════════
// PAGE DASHBOARD
// ════════════════════════════════════════════════════════════════════════════
const PageDash = ({currentUser,frigos,products,users})=>{
  const STOCK=computeStock(MOVEMENTS);
  const myF=currentUser.frigo_id;
  const totalKg=STOCK.filter(s=>!myF||s.frigo_id===myF).reduce((a,s)=>a+s.quantity_kg,0);
  const alerts=STOCK.filter(s=>{
    if(myF&&s.frigo_id!==myF)return false;
    const p=products.find(x=>x.id===s.product_id);
    return p&&s.quantity_kg<p.seuil_min;
  });
  const todayMvts=MOVEMENTS.filter(m=>(!myF||m.frigo_source_id===myF)&&m.created_at==="2025-03-10");
  const frigoList=myF?frigos.filter(f=>f.id===myF):frigos;

  return(
    <div className="page">
      <div className="sg">
        <div className="sc"><div className="si">🏪</div><div className="sl">Stock total</div><div className="sv">{(totalKg/1000).toFixed(1)}<span className="su">t</span></div><div className="sd up">↑ +2.3% cette semaine</div></div>
        <div className="sc"><div className="si">❄️</div><div className="sl">Frigos actifs</div><div className="sv">{frigoList.length}</div><div className="sd" style={{color:"var(--muted)"}}>sur {frigos.length} total</div></div>
        <div className="sc"><div className="si">⚠️</div><div className="sl">Alertes stock</div><div className="sv" style={{color:alerts.length>0?"var(--red)":"var(--green)"}}>{alerts.length}</div><div className="sd dn">{alerts.length} produit(s) sous seuil</div></div>
        <div className="sc"><div className="si">📦</div><div className="sl">Mouvements aujourd'hui</div><div className="sv">{todayMvts.length}</div><div className="sd"><span className="up">{todayMvts.filter(m=>m.type==="entree").length} entrées</span>{" · "}<span className="dn">{todayMvts.filter(m=>m.type==="sortie").length} sorties</span></div></div>
      </div>

      {alerts.length>0&&<div className="ab ab-warn">⚠️ <strong>{alerts.length} stock(s) sous seuil minimum</strong></div>}

      <div className="card">
        <div className="chd"><span className="ct">📍 État par frigo</span></div>
        <div className="cb">
          <div className="vg">
            {frigoList.map(frigo=>{
              const city=CITIES.find(c=>c.id===frigo.city_id);
              const gérant=users.find(u=>u.frigo_id===frigo.id);
              const stocks=STOCK.filter(s=>s.frigo_id===frigo.id);
              return(
                <div className="vc" key={frigo.id}>
                  <div className="vn">❄️ {frigo.name}</div>
                  <div className="vm">{city?.name} · {gérant?.name||"Sans gérant"}</div>
                  {stocks.length===0&&<div style={{fontSize:11,color:"var(--muted)"}}>Aucun stock enregistré</div>}
                  {stocks.map(s=>{
                    const p=products.find(x=>x.id===s.product_id);
                    if(!p)return null;
                    return(
                      <div className="vpr" key={s.product_id}>
                        <span className="vpn">{p.name}</span>
                        <span className={`badge ${s.quantity_kg<p.seuil_min?"blow":"bok"}`}>{s.quantity_kg.toLocaleString()} kg</span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="chd"><span className="ct">🕐 Derniers mouvements</span></div>
        <div className="tw">
          <table>
            <thead><tr><th>Date</th><th>Type</th><th>Frigo</th><th>Produit</th><th>Qté (kg)</th><th>Saisi par</th></tr></thead>
            <tbody>
              {MOVEMENTS.slice(0,6).map(m=>{
                const p=products.find(x=>x.id===m.product_id);
                const u=users.find(x=>x.id===m.user_id);
                const f=frigos.find(x=>x.id===m.frigo_source_id);
                const fDest=m.frigo_destination_id?frigos.find(x=>x.id===m.frigo_destination_id):null;
                return(
                  <tr key={m.id}>
                    <td>{m.created_at}</td>
                    <td><TBadge type={m.type}/></td>
                    <td><div style={{fontSize:11}}>{f?.name}</div>{fDest&&<div style={{fontSize:10,color:"var(--blue)"}}>→ {fDest.name}</div>}</td>
                    <td><strong>{p?.name}</strong></td>
                    <td style={{color:m.type==="sortie"||m.quantity_kg<0?"var(--red)":"var(--green)",fontWeight:600}}>{m.quantity_kg>0&&m.type!=="sortie"?"+":""}{m.quantity_kg}</td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{u?.name}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE SAISIE
// ════════════════════════════════════════════════════════════════════════════
const PageSaisie = ({currentUser,frigos,products,clients,fournisseurs})=>{
  const STOCK=computeStock(MOVEMENTS);
  const [type,setType]=useState("entree");
  const [ok,setOk]=useState(false);
  const init={frigo_source_id:"",frigo_destination_id:"",product_id:"",quantity_kg:"",fournisseur:"",client_id:"",note:"",date:new Date().toISOString().slice(0,10)};
  const [form,setForm]=useState(init);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const frigoOpts=currentUser.role==="gerant"?frigos.filter(f=>f.id===currentUser.frigo_id):frigos;
  const destOpts=frigos.filter(f=>f.id!==Number(form.frigo_source_id));
  const frigoStock=form.frigo_source_id?STOCK.filter(s=>s.frigo_id===Number(form.frigo_source_id)):[];
  const initCategories=[{id:1,name:"Dattes"},{id:2,name:"Fruits secs"}];

  const handleSubmit=()=>{
    if(!form.frigo_source_id||!form.product_id||!form.quantity_kg){alert("Champs obligatoires manquants.");return;}
    setOk(true);setTimeout(()=>setOk(false),3000);setForm(init);
  };

  return(
    <div className="page">
      {ok&&<div className="ab ab-ok"><Ic n="ok" s={14}/> Mouvement enregistré avec succès !</div>}
      <div className="card">
        <div className="chd"><span className="ct">Nouveau mouvement</span></div>
        <div className="cb">
          <div className="tts">
            {[["entree","📥","Entrée","te"],["sortie","📤","Sortie","ts2"],["transfert","🔄","Transfert","ttr"],["ajustement","🔧","Ajustement","ta"]].map(([t,i,l,c])=>(
              <div key={t} className={`tt2 ${c} ${type===t?"on":""}`} onClick={()=>setType(t)}>{i} {l}</div>
            ))}
          </div>
          <div className="fg">
            <div className="fgp"><label>Date *</label><input type="date" className="fc" value={form.date} onChange={e=>set("date",e.target.value)}/></div>
            <div className="fgp">
              <label>{type==="transfert"?"Frigo source *":"Frigo *"}</label>
              <select className="fc" value={form.frigo_source_id} onChange={e=>set("frigo_source_id",e.target.value)} disabled={currentUser.role==="gerant"}>
                <option value="">— Sélectionner —</option>
                {frigoOpts.map(f=>{const c=CITIES.find(x=>x.id===f.city_id);return <option key={f.id} value={f.id}>{f.name} ({c?.name})</option>;})}
              </select>
              {form.frigo_source_id&&<GC frigo_id={Number(form.frigo_source_id)} frigos={frigos}/>}
            </div>
            {type==="transfert"&&(
              <div className="fgp">
                <label>Frigo destination *</label>
                <select className="fc" value={form.frigo_destination_id} onChange={e=>set("frigo_destination_id",e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {destOpts.map(f=>{const c=CITIES.find(x=>x.id===f.city_id);return <option key={f.id} value={f.id}>{f.name} ({c?.name})</option>;})}
                </select>
                {form.frigo_destination_id&&<GC frigo_id={Number(form.frigo_destination_id)} frigos={frigos}/>}
              </div>
            )}
            <div className="fgp">
              <label>Produit *</label>
              <select className="fc" value={form.product_id} onChange={e=>set("product_id",e.target.value)}>
                <option value="">— Sélectionner —</option>
                {initCategories.map(cat=>(
                  <optgroup key={cat.id} label={cat.name}>
                    {products.filter(p=>p.category_id===cat.id).map(p=><option key={p.id} value={p.id}>{p.name} (seuil: {p.seuil_min} kg)</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="fgp"><label>Quantité (kg) *</label><input type="number" className="fc" placeholder="ex: 500" value={form.quantity_kg} onChange={e=>set("quantity_kg",e.target.value)} min="1"/></div>
            {type==="entree"&&(
              <div className="fgp">
                <label>Fournisseur</label>
                <select className="fc" value={form.fournisseur} onChange={e=>set("fournisseur",e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {fournisseurs.map((f,i)=><option key={i} value={f}>{f}</option>)}
                </select>
              </div>
            )}
            {type==="sortie"&&(
              <div className="fgp">
                <label>Client</label>
                <select className="fc" value={form.client_id} onChange={e=>set("client_id",e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            )}
            <div className="fgp" style={{gridColumn:"1/-1"}}><label>Note / Observation</label><input type="text" className="fc" placeholder="Facultatif..." value={form.note} onChange={e=>set("note",e.target.value)}/></div>
          </div>
          <div className="fa">
            <button className="btn btn-gold" onClick={handleSubmit}><Ic n="ok" s={13}/> Enregistrer</button>
            <button className="btn btn-ol" onClick={()=>setForm(init)}>Réinitialiser</button>
          </div>
        </div>
      </div>
      {form.frigo_source_id&&(
        <div className="card">
          <div className="chd"><span className="ct">📊 Stock actuel — {frigos.find(f=>f.id===Number(form.frigo_source_id))?.name}</span></div>
          <div className="tw">
            <table>
              <thead><tr><th>Produit</th><th>Stock calculé</th><th>Seuil min.</th><th>Statut</th></tr></thead>
              <tbody>
                {frigoStock.length===0&&<tr><td colSpan={4} style={{textAlign:"center",padding:24,color:"var(--muted)"}}>Aucun stock</td></tr>}
                {frigoStock.map(s=>{const p=products.find(x=>x.id===s.product_id);if(!p)return null;return(
                  <tr key={s.product_id}><td><strong>{p.name}</strong></td><td><strong>{s.quantity_kg.toLocaleString()} kg</strong></td><td style={{color:"var(--muted)"}}>{p.seuil_min.toLocaleString()} kg</td><td><SBar qty={s.quantity_kg} seuil={p.seuil_min} max={p.seuil_min*8}/></td></tr>
                );})}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE HISTORIQUE
// ════════════════════════════════════════════════════════════════════════════
const PS=8;
const PageHisto = ({currentUser,frigos,products,clients})=>{
  const [q,setQ]=useState("");
  const [ft,setFt]=useState("");
  const [ff,setFf]=useState(currentUser.frigo_id?String(currentUser.frigo_id):"");
  const [fp,setFp]=useState("");
  const [page,setPage]=useState(1);
  const [sc,setSc]=useState("created_at");
  const [sd,setSd]=useState("desc");
  const filtered=useMemo(()=>{
    let d=[...MOVEMENTS];
    if(currentUser.frigo_id)d=d.filter(m=>m.frigo_source_id===currentUser.frigo_id||m.frigo_destination_id===currentUser.frigo_id);
    if(q){const lq=q.toLowerCase();d=d.filter(m=>products.find(x=>x.id===m.product_id)?.name.toLowerCase().includes(lq)||frigos.find(x=>x.id===m.frigo_source_id)?.name.toLowerCase().includes(lq)||(m.fournisseur||"").toLowerCase().includes(lq)||clients.find(x=>x.id===m.client_id)?.name.toLowerCase().includes(lq)||(m.note||"").toLowerCase().includes(lq));}
    if(ft)d=d.filter(m=>m.type===ft);
    if(ff)d=d.filter(m=>m.frigo_source_id===Number(ff)||m.frigo_destination_id===Number(ff));
    if(fp)d=d.filter(m=>m.product_id===Number(fp));
    d.sort((a,b)=>{let av=a[sc],bv=b[sc];if(sc==="quantity_kg"){av=Number(av);bv=Number(bv);}return sd==="asc"?(av<bv?-1:1):(av>bv?-1:1);});
    return d;
  },[q,ft,ff,fp,sc,sd,currentUser,frigos,products,clients]);
  const tp=Math.max(1,Math.ceil(filtered.length/PS));
  const rows=filtered.slice((page-1)*PS,page*PS);
  const sort=col=>{if(sc===col)setSd(d=>d==="asc"?"desc":"asc");else{setSc(col);setSd("asc");}setPage(1);};
  const SI=({col})=>sc===col?(sd==="asc"?" ↑":" ↓"):" ↕";
  return(
    <div className="page">
      <div className="card">
        <div className="chd"><span className="ct">Historique — stock_movements</span><span style={{fontSize:11,color:"var(--muted)"}}>{filtered.length} résultat(s)</span></div>
        <div className="cb" style={{paddingBottom:0}}>
          <div className="sr">
            <div className="sw2"><span className="si2">🔍</span><input className="fc" placeholder="Produit, frigo, fournisseur, client..." value={q} onChange={e=>{setQ(e.target.value);setPage(1);}}/></div>
            <select className="fc" style={{width:130}} value={ft} onChange={e=>{setFt(e.target.value);setPage(1);}}>
              <option value="">Tous types</option>
              <option value="entree">📥 Entrée</option><option value="sortie">📤 Sortie</option>
              <option value="transfert">🔄 Transfert</option><option value="ajustement">🔧 Ajustement</option>
            </select>
            {currentUser.role==="admin"&&(
              <select className="fc" style={{width:170}} value={ff} onChange={e=>{setFf(e.target.value);setPage(1);}}>
                <option value="">Tous frigos</option>
                {frigos.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}
              </select>
            )}
            <select className="fc" style={{width:160}} value={fp} onChange={e=>{setFp(e.target.value);setPage(1);}}>
              <option value="">Tous produits</option>
              {products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
        </div>
        <div className="tw">
          <table>
            <thead><tr>
              <th className="s" onClick={()=>sort("created_at")}>Date<SI col="created_at"/></th>
              <th className="s" onClick={()=>sort("type")}>Type<SI col="type"/></th>
              <th>Frigo source</th><th>→ Destination</th>
              <th className="s" onClick={()=>sort("product_id")}>Produit<SI col="product_id"/></th>
              <th className="s" onClick={()=>sort("quantity_kg")}>Qté (kg)<SI col="quantity_kg"/></th>
              <th>Tiers</th><th>Saisi par</th><th>Note</th>
            </tr></thead>
            <tbody>
              {rows.length===0&&<tr><td colSpan={9} style={{textAlign:"center",padding:32,color:"var(--muted)"}}>Aucun résultat</td></tr>}
              {rows.map(m=>{
                const p=products.find(x=>x.id===m.product_id);
                const u=initUsers.find(x=>x.id===m.user_id);
                const cl=clients.find(x=>x.id===m.client_id);
                const f=frigos.find(x=>x.id===m.frigo_source_id);
                const fd=m.frigo_destination_id?frigos.find(x=>x.id===m.frigo_destination_id):null;
                return(
                  <tr key={m.id}>
                    <td style={{fontVariantNumeric:"tabular-nums"}}>{m.created_at}</td>
                    <td><TBadge type={m.type}/></td>
                    <td><div style={{fontSize:11}}>{f?.name}</div><div style={{fontSize:10,color:"var(--muted)"}}>{CITIES.find(c=>c.id===f?.city_id)?.name}</div></td>
                    <td>{fd?<><div style={{fontSize:11,color:"var(--blue)"}}>{fd.name}</div><div style={{fontSize:10,color:"var(--muted)"}}>{CITIES.find(c=>c.id===fd?.city_id)?.name}</div></>:<span style={{color:"var(--muted)"}}>—</span>}</td>
                    <td><strong>{p?.name}</strong></td>
                    <td style={{color:m.type==="sortie"||m.quantity_kg<0?"var(--red)":"var(--green)",fontWeight:600}}>{m.quantity_kg>0&&m.type!=="sortie"?"+":""}{m.quantity_kg}</td>
                    <td style={{fontSize:11}}>{m.fournisseur&&<span style={{color:"var(--sand2)"}}>{m.fournisseur}</span>}{cl&&<span style={{color:"var(--gold2)"}}>{cl.name}</span>}{!m.fournisseur&&!cl&&<span style={{color:"var(--muted)"}}>—</span>}</td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{u?.name}</td>
                    <td style={{fontSize:11,color:"var(--muted)",maxWidth:110,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.note||"—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="pg">
          <span>{filtered.length===0?"Aucun résultat":`${(page-1)*PS+1}–${Math.min(page*PS,filtered.length)} / ${filtered.length}`}</span>
          <div className="pgb">
            <button className="pb" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>‹</button>
            {Array.from({length:tp},(_,i)=>i+1).map(p=><button key={p} className={`pb ${p===page?"on":""}`} onClick={()=>setPage(p)}>{p}</button>)}
            <button className="pb" onClick={()=>setPage(p=>Math.min(tp,p+1))} disabled={page===tp}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE STOCK
// ════════════════════════════════════════════════════════════════════════════
const PageStock = ({currentUser,frigos,products})=>{
  const STOCK=computeStock(MOVEMENTS);
  const [ff,setFf]=useState(currentUser.frigo_id?String(currentUser.frigo_id):"");
  const [fst,setFst]=useState("");
  const [fcat,setFcat]=useState("");
  const cats=[{id:1,name:"Dattes"},{id:2,name:"Fruits secs"}];
  const rows=useMemo(()=>STOCK.filter(s=>{
    if(currentUser.frigo_id&&s.frigo_id!==currentUser.frigo_id)return false;
    if(ff&&s.frigo_id!==Number(ff))return false;
    const p=products.find(x=>x.id===s.product_id);
    if(fcat&&p?.category_id!==Number(fcat))return false;
    if(fst==="low"&&s.quantity_kg>=(p?.seuil_min||0))return false;
    if(fst==="ok"&&s.quantity_kg<(p?.seuil_min||0))return false;
    return true;
  }),[ff,fst,fcat,currentUser,frigos,products]);
  return(
    <div className="page">
      <div className="card">
        <div className="chd"><span className="ct">État des stocks</span><span style={{fontSize:11,color:"var(--muted)"}}>{rows.length} ligne(s)</span></div>
        <div className="cb" style={{paddingBottom:0}}>
          <div className="sr">
            {currentUser.role==="admin"&&<select className="fc" style={{width:190}} value={ff} onChange={e=>setFf(e.target.value)}><option value="">Tous les frigos</option>{frigos.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select>}
            <select className="fc" style={{width:140}} value={fcat} onChange={e=>setFcat(e.target.value)}><option value="">Toutes catégories</option>{cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
            <select className="fc" style={{width:140}} value={fst} onChange={e=>setFst(e.target.value)}><option value="">Tous statuts</option><option value="low">⚠️ Stock faible</option><option value="ok">✅ Stock OK</option></select>
          </div>
        </div>
        <div className="tw">
          <table>
            <thead><tr><th>Frigo</th><th>Ville</th><th>Produit</th><th>Catégorie</th><th>Stock (kg)</th><th>Seuil min.</th><th>Statut</th></tr></thead>
            <tbody>
              {rows.length===0&&<tr><td colSpan={7} style={{textAlign:"center",padding:28,color:"var(--muted)"}}>Aucun résultat</td></tr>}
              {rows.map((s,i)=>{
                const p=products.find(x=>x.id===s.product_id);
                const f=frigos.find(x=>x.id===s.frigo_id);
                const city=CITIES.find(c=>c.id===f?.city_id);
                const cat=cats.find(c=>c.id===p?.category_id);
                const isLow=s.quantity_kg<(p?.seuil_min||0);
                return(
                  <tr key={i}>
                    <td><strong>{f?.name}</strong></td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{city?.name}</td>
                    <td><strong>{p?.name}</strong></td>
                    <td><span className="badge binf">{cat?.name}</span></td>
                    <td><SBar qty={s.quantity_kg} seuil={p?.seuil_min||0} max={(p?.seuil_min||100)*8}/></td>
                    <td style={{color:"var(--muted)",fontSize:12}}>{p?.seuil_min?.toLocaleString()} kg</td>
                    <td>{isLow?<span className="badge blow">⚠️ Faible</span>:<span className="badge bok">✅ OK</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE NOTIFICATIONS
// ════════════════════════════════════════════════════════════════════════════
const NOTIFS0=[
  {id:1,type:"alerte",ico:"⚠️",title:"Stock faible — Dattes Tafilalet / Frigo Errachidia",desc:"Stock critique, seuil minimum : 800 kg",time:"Il y a 1h",lu:false},
  {id:2,type:"alerte",ico:"⚠️",title:"Stock faible — Pistaches Fès / Frigo Fès Médina",desc:"Stock en dessous du seuil : 100 kg",time:"Il y a 3h",lu:false},
  {id:3,type:"alerte",ico:"⚠️",title:"Stock faible — Figues sèches / Frigo Marrakech",desc:"Seuil minimum 150 kg atteint",time:"Il y a 5h",lu:false},
  {id:4,type:"info",ico:"📥",title:"Entrée — Frigo Errachidia Tafilalet",desc:"3 500 kg Dattes Tafilalet (Coopérative Tafilalet)",time:"Hier 14:22",lu:true},
  {id:5,type:"success",ico:"🔄",title:"Transfert effectué",desc:"600 kg Dattes Drâa : Zagora → Marrakech Guéliz",time:"Hier 11:05",lu:true},
  {id:6,type:"info",ico:"📊",title:"Rapport hebdomadaire disponible",desc:"Semaine 03–09 mars 2025 — 12 frigos actifs",time:"Lun. 08:00",lu:true},
  {id:7,type:"warn",ico:"🔧",title:"Ajustement — Frigo Zagora Drâa",desc:"-120 kg Boufeggous Zagora (perte humidité) — Hassan Ouchen",time:"Dim. 16:40",lu:true},
  {id:8,type:"success",ico:"📤",title:"Sortie — Frigo Casa Ain Sebaâ",desc:"900 kg Medjool Tadla → Carrefour Maroc",time:"Dim. 09:15",lu:true},
];
const PageNotifs = ()=>{
  const [ns,setNs]=useState(NOTIFS0);
  const [f,setF]=useState("all");
  const unread=ns.filter(n=>!n.lu).length;
  const disp=f==="all"?ns:f==="unread"?ns.filter(n=>!n.lu):ns.filter(n=>n.type===f);
  return(
    <div className="page">
      <div className="card">
        <div className="chd">
          <span className="ct">🔔 Notifications {unread>0&&<span className="nb" style={{marginLeft:6}}>{unread}</span>}</span>
          {unread>0&&<button className="btn btn-ol btn-sm" onClick={()=>setNs(n=>n.map(x=>({...x,lu:true})))}>Tout marquer lu</button>}
        </div>
        <div className="cb">
          <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}>
            {[["all","Toutes"],["unread","Non lues"],["alerte","Alertes"],["info","Infos"],["success","Succès"],["warn","Avertissements"]].map(([k,l])=>(
              <button key={k} className={`btn btn-sm ${f===k?"btn-gold":"btn-ol"}`} onClick={()=>setF(k)}>{l}</button>
            ))}
          </div>
          <div className="nl">
            {disp.length===0&&<div style={{color:"var(--muted)",textAlign:"center",padding:28}}>Aucune notification</div>}
            {disp.map(n=>(
              <div key={n.id} className={`nf ${n.type} ${n.lu?"read":""}`} onClick={()=>setNs(xs=>xs.map(x=>x.id===n.id?{...x,lu:true}:x))}>
                <span className="nico">{n.ico}</span>
                <div style={{flex:1}}><div className="ntit">{n.title}{!n.lu&&<span className="ndot"/>}</div><div className="ndsc">{n.desc}</div></div>
                <span className="ntm">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE PARAMÈTRES — COMPLÈTE & INTERACTIVE
// ════════════════════════════════════════════════════════════════════════════
const PageParams = ({frigos,setFrigos,products,setProducts,clients,setClients,fournisseurs,setFournisseurs,categories,setCategories,productTypes,setProductTypes})=>{
  const [tab,setTab]=useState("frigos");
  const [modal,setModal]=useState(null); // {type, data}
  const [form,setForm]=useState({});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const closeModal=()=>{setModal(null);setForm({});};

  const openAdd=(type)=>{
    setForm({});
    setModal({type,mode:"add"});
  };
  const openEdit=(type,data)=>{
    setForm({...data});
    setModal({type,mode:"edit"});
  };
  const handleDelete=(type,id)=>{
    if(!window.confirm("Confirmer la suppression ?"))return;
    if(type==="frigo")setFrigos(f=>f.filter(x=>x.id!==id));
    if(type==="product")setProducts(p=>p.filter(x=>x.id!==id));
    if(type==="client")setClients(c=>c.filter(x=>x.id!==id));
    if(type==="category")setCategories(c=>c.filter(x=>x.id!==id));
    if(type==="productType")setProductTypes(t=>t.filter(x=>x.id!==id));
  };
  const handleSave=()=>{
    const t=modal.type,m=modal.mode;
    if(t==="frigo"){
      if(!form.name||!form.city_id){alert("Nom et ville obligatoires");return;}
      if(m==="add")setFrigos(f=>[...f,{...form,id:Date.now(),city_id:Number(form.city_id)}]);
      else setFrigos(f=>f.map(x=>x.id===form.id?{...form,city_id:Number(form.city_id)}:x));
    }
    if(t==="product"){
      if(!form.name||!form.category_id||!form.seuil_min){alert("Champs obligatoires");return;}
      if(m==="add")setProducts(f=>[...f,{...form,id:Date.now(),category_id:Number(form.category_id),product_type_id:Number(form.product_type_id)||1,seuil_min:Number(form.seuil_min)}]);
      else setProducts(f=>f.map(x=>x.id===form.id?{...form,category_id:Number(form.category_id),product_type_id:Number(form.product_type_id),seuil_min:Number(form.seuil_min)}:x));
    }
    if(t==="client"){
      if(!form.name){alert("Nom obligatoire");return;}
      if(m==="add")setClients(f=>[...f,{...form,id:Date.now()}]);
      else setClients(f=>f.map(x=>x.id===form.id?form:x));
    }
    if(t==="category"){
      if(!form.name){alert("Nom obligatoire");return;}
      if(m==="add")setCategories(f=>[...f,{name:form.name,id:Date.now()}]);
      else setCategories(f=>f.map(x=>x.id===form.id?form:x));
    }
    if(t==="productType"){
      if(!form.name){alert("Nom obligatoire");return;}
      if(m==="add")setProductTypes(f=>[...f,{name:form.name,id:Date.now()}]);
      else setProductTypes(f=>f.map(x=>x.id===form.id?form:x));
    }
    if(t==="fournisseur"){
      if(!form.name){alert("Nom obligatoire");return;}
      if(m==="add")setFournisseurs(f=>[...f,form.name]);
      else setFournisseurs(f=>f.map((x,i)=>i===form._idx?form.name:x));
    }
    closeModal();
  };

  const TABS=[
    {key:"frigos",lbl:"❄️ Frigos",ico:"fridge"},
    {key:"products",lbl:"📦 Produits",ico:"pkg"},
    {key:"clients",lbl:"👤 Clients",ico:"users"},
    {key:"fournisseurs",lbl:"🚚 Fournisseurs",ico:"truck"},
    {key:"categories",lbl:"🏷️ Catégories",ico:"tag"},
    {key:"types",lbl:"⭐ Types produit",ico:"tag"},
  ];

  return(
    <div className="page">
      {/* TABS */}
      <div className="ptabs">
        {TABS.map(t=>(
          <div key={t.key} className={`ptab ${tab===t.key?"on":""}`} onClick={()=>setTab(t.key)}>{t.lbl}</div>
        ))}
      </div>

      {/* ── FRIGOS ── */}
      {tab==="frigos"&&(
        <div className="card">
          <div className="chd">
            <span className="ct"><Ic n="fridge" s={14}/> Frigos ({frigos.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("frigo")}><Ic n="plus" s={12}/> Ajouter un frigo</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>#</th><th>Nom du frigo</th><th>Ville</th><th>Pays</th><th>Gérant</th><th>Actions</th></tr></thead>
              <tbody>
                {frigos.map(f=>{
                  const city=CITIES.find(c=>c.id===f.city_id);
                  const country=COUNTRIES.find(c=>c.id===city?.country_id);
                  const gérant=initUsers.find(u=>u.frigo_id===f.id);
                  return(
                    <tr key={f.id}>
                      <td style={{color:"var(--muted)",fontSize:11}}>{f.id}</td>
                      <td><strong>❄️ {f.name}</strong></td>
                      <td><span className="badge binf">{city?.name||"—"}</span></td>
                      <td style={{fontSize:11,color:"var(--muted)"}}>{country?.name||"—"}</td>
                      <td style={{fontSize:11,color:"var(--muted)"}}>{gérant?.name||<span style={{color:"var(--border2)"}}>Non assigné</span>}</td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button className="btn btn-ol btn-sm" onClick={()=>openEdit("frigo",f)}><Ic n="edit" s={11}/> Modifier</button>
                          <button className="btn btn-red btn-sm" onClick={()=>handleDelete("frigo",f.id)}><Ic n="trash" s={11}/></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── PRODUITS ── */}
      {tab==="products"&&(
        <div className="card">
          <div className="chd">
            <span className="ct"><Ic n="pkg" s={14}/> Produits ({products.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("product")}><Ic n="plus" s={12}/> Ajouter un produit</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Nom</th><th>Catégorie</th><th>Type</th><th>Seuil min. (kg)</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map(p=>{
                  const cat=categories.find(c=>c.id===p.category_id);
                  const pt=productTypes.find(t=>t.id===p.product_type_id);
                  return(
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td>
                      <td><span className="badge binf">{cat?.name||"—"}</span></td>
                      <td><span className="badge bgold">{pt?.name||"—"}</span></td>
                      <td>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <span style={{color:"var(--orange)",fontWeight:600}}>{p.seuil_min.toLocaleString()} kg</span>
                          <div className="sb"><div className="sbf" style={{width:`${Math.min(100,(p.seuil_min/1000)*100)}%`,background:"var(--orange)"}}/></div>
                        </div>
                      </td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button className="btn btn-ol btn-sm" onClick={()=>openEdit("product",p)}><Ic n="edit" s={11}/> Modifier</button>
                          <button className="btn btn-red btn-sm" onClick={()=>handleDelete("product",p.id)}><Ic n="trash" s={11}/></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── CLIENTS ── */}
      {tab==="clients"&&(
        <div className="card">
          <div className="chd">
            <span className="ct"><Ic n="users" s={14}/> Clients ({clients.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("client")}><Ic n="plus" s={12}/> Ajouter un client</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Nom</th><th>Email</th><th>Téléphone</th><th>Adresse</th><th>Actions</th></tr></thead>
              <tbody>
                {clients.map(c=>(
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{c.email}</td>
                    <td style={{fontSize:11}}>{c.phone}</td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{c.address}</td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <button className="btn btn-ol btn-sm" onClick={()=>openEdit("client",c)}><Ic n="edit" s={11}/> Modifier</button>
                        <button className="btn btn-red btn-sm" onClick={()=>handleDelete("client",c.id)}><Ic n="trash" s={11}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── FOURNISSEURS ── */}
      {tab==="fournisseurs"&&(
        <div className="card">
          <div className="chd">
            <span className="ct"><Ic n="truck" s={14}/> Fournisseurs ({fournisseurs.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("fournisseur")}><Ic n="plus" s={12}/> Ajouter</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>#</th><th>Nom du fournisseur</th><th>Actions</th></tr></thead>
              <tbody>
                {fournisseurs.map((f,i)=>(
                  <tr key={i}>
                    <td style={{color:"var(--muted)",fontSize:11,width:40}}>{i+1}</td>
                    <td><strong>🚚 {f}</strong></td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <button className="btn btn-ol btn-sm" onClick={()=>{setForm({name:f,_idx:i});setModal({type:"fournisseur",mode:"edit"});}}><Ic n="edit" s={11}/> Modifier</button>
                        <button className="btn btn-red btn-sm" onClick={()=>setFournisseurs(fs=>fs.filter((_,j)=>j!==i))}><Ic n="trash" s={11}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── CATÉGORIES ── */}
      {tab==="categories"&&(
        <div className="card">
          <div className="chd">
            <span className="ct"><Ic n="tag" s={14}/> Catégories ({categories.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("category")}><Ic n="plus" s={12}/> Ajouter</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Nom</th><th>Nb produits</th><th>Actions</th></tr></thead>
              <tbody>
                {categories.map(c=>(
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td><span className="badge binf">{products.filter(p=>p.category_id===c.id).length} produit(s)</span></td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <button className="btn btn-ol btn-sm" onClick={()=>openEdit("category",c)}><Ic n="edit" s={11}/> Modifier</button>
                        <button className="btn btn-red btn-sm" onClick={()=>handleDelete("category",c.id)}><Ic n="trash" s={11}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TYPES PRODUIT ── */}
      {tab==="types"&&(
        <div className="card">
          <div className="chd">
            <span className="ct">⭐ Types de produit ({productTypes.length})</span>
            <button className="btn btn-gold btn-sm" onClick={()=>openAdd("productType")}><Ic n="plus" s={12}/> Ajouter</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Nom</th><th>Nb produits</th><th>Actions</th></tr></thead>
              <tbody>
                {productTypes.map(t=>(
                  <tr key={t.id}>
                    <td><span className="badge bgold">⭐ {t.name}</span></td>
                    <td><span className="badge binf">{products.filter(p=>p.product_type_id===t.id).length} produit(s)</span></td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <button className="btn btn-ol btn-sm" onClick={()=>openEdit("productType",t)}><Ic n="edit" s={11}/> Modifier</button>
                        <button className="btn btn-red btn-sm" onClick={()=>handleDelete("productType",t.id)}><Ic n="trash" s={11}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── MODALS ── */}
      {modal&&(
        <Modal title={`${modal.mode==="add"?"Ajouter":"Modifier"} — ${modal.type==="frigo"?"Frigo":modal.type==="product"?"Produit":modal.type==="client"?"Client":modal.type==="fournisseur"?"Fournisseur":modal.type==="category"?"Catégorie":"Type produit"}`} onClose={closeModal}>
          <div className="fg" style={{gridTemplateColumns:"1fr"}}>
            {/* FRIGO */}
            {modal.type==="frigo"&&<>
              <div className="fgp"><label>Nom du frigo *</label><input className="fc" placeholder="ex: Frigo Casablanca Centre" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
              <div className="fgp"><label>Ville *</label>
                <select className="fc" value={form.city_id||""} onChange={e=>set("city_id",e.target.value)}>
                  <option value="">— Sélectionner une ville —</option>
                  {CITIES.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </>}
            {/* PRODUIT */}
            {modal.type==="product"&&<>
              <div className="fgp"><label>Nom du produit *</label><input className="fc" placeholder="ex: Medjool Extra" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
              <div className="fgp"><label>Catégorie *</label>
                <select className="fc" value={form.category_id||""} onChange={e=>set("category_id",e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="fgp"><label>Type de produit</label>
                <select className="fc" value={form.product_type_id||""} onChange={e=>set("product_type_id",e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {productTypes.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div className="fgp"><label>Seuil minimum (kg) *</label><input type="number" className="fc" placeholder="ex: 300" value={form.seuil_min||""} onChange={e=>set("seuil_min",e.target.value)} min="0"/></div>
            </>}
            {/* CLIENT */}
            {modal.type==="client"&&<>
              <div className="fgp"><label>Nom *</label><input className="fc" placeholder="Nom du client" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
              <div className="fgp"><label>Email</label><input className="fc" placeholder="email@exemple.ma" value={form.email||""} onChange={e=>set("email",e.target.value)}/></div>
              <div className="fgp"><label>Téléphone</label><input className="fc" placeholder="0522-xxxxxx" value={form.phone||""} onChange={e=>set("phone",e.target.value)}/></div>
              <div className="fgp"><label>Adresse</label><input className="fc" placeholder="Ville, adresse..." value={form.address||""} onChange={e=>set("address",e.target.value)}/></div>
            </>}
            {/* FOURNISSEUR */}
            {modal.type==="fournisseur"&&<>
              <div className="fgp"><label>Nom du fournisseur *</label><input className="fc" placeholder="ex: Coopérative Tafilalet" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
            </>}
            {/* CATEGORY */}
            {modal.type==="category"&&<>
              <div className="fgp"><label>Nom de la catégorie *</label><input className="fc" placeholder="ex: Épices" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
            </>}
            {/* PRODUCT TYPE */}
            {modal.type==="productType"&&<>
              <div className="fgp"><label>Nom du type *</label><input className="fc" placeholder="ex: Bio" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
            </>}
          </div>
          <div className="fa" style={{marginTop:20}}>
            <button className="btn btn-gold" onClick={handleSave}><Ic n="ok" s={13}/> {modal.mode==="add"?"Ajouter":"Enregistrer"}</button>
            <button className="btn btn-ol" onClick={closeModal}>Annuler</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// PAGE UTILISATEURS
// ════════════════════════════════════════════════════════════════════════════
const PageUsers = ({frigos})=>{
  const [users,setUsers]=useState(initUsers);
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const closeModal=()=>{setModal(null);setForm({});};
  const handleSave=()=>{
    if(!form.name||!form.email){alert("Nom et email obligatoires");return;}
    if(modal.mode==="add")setUsers(u=>[...u,{...form,id:Date.now(),actif:true,frigo_id:form.frigo_id?Number(form.frigo_id):null}]);
    else setUsers(u=>u.map(x=>x.id===form.id?{...form,frigo_id:form.frigo_id?Number(form.frigo_id):null}:x));
    closeModal();
  };
  return(
    <div className="page">
      <div className="card">
        <div className="chd">
          <span className="ct"><Ic n="users" s={14}/> Utilisateurs ({users.length})</span>
          <button className="btn btn-gold btn-sm" onClick={()=>{setForm({role:"gerant",actif:true});setModal({mode:"add"});}}><Ic n="plus" s={12}/> Ajouter</button>
        </div>
        <div className="tw">
          <table>
            <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Frigo assigné</th><th>Ville</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u=>{
                const f=u.frigo_id?frigos.find(x=>x.id===u.frigo_id):null;
                const city=f?CITIES.find(c=>c.id===f.city_id):null;
                return(
                  <tr key={u.id}>
                    <td><strong>{u.name}</strong></td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{u.email}</td>
                    <td><span className={`badge ${u.role==="admin"?"bt":"be"}`}>{u.role}</span></td>
                    <td style={{fontSize:12}}>{f?.name||<span style={{color:"var(--muted)"}}>Tous les frigos</span>}</td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{city?.name||"—"}</td>
                    <td>
                      <span className={`badge ${u.actif?"bok":"blow"}`} style={{cursor:"pointer"}} onClick={()=>setUsers(us=>us.map(x=>x.id===u.id?{...x,actif:!x.actif}:x))}>
                        {u.actif?"✅ Actif":"❌ Inactif"}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-ol btn-sm" onClick={()=>{setForm({...u,frigo_id:u.frigo_id||""});setModal({mode:"edit"});}}><Ic n="edit" s={11}/> Modifier</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {modal&&(
        <Modal title={`${modal.mode==="add"?"Ajouter":"Modifier"} un utilisateur`} onClose={closeModal}>
          <div className="fg" style={{gridTemplateColumns:"1fr"}}>
            <div className="fgp"><label>Nom complet *</label><input className="fc" placeholder="Prénom Nom" value={form.name||""} onChange={e=>set("name",e.target.value)}/></div>
            <div className="fgp"><label>Email *</label><input className="fc" placeholder="email@stockdattes.ma" value={form.email||""} onChange={e=>set("email",e.target.value)}/></div>
            <div className="fgp"><label>Rôle</label>
              <select className="fc" value={form.role||"gerant"} onChange={e=>set("role",e.target.value)}>
                <option value="admin">Admin</option>
                <option value="gerant">Gérant de frigo</option>
              </select>
            </div>
            <div className="fgp"><label>Frigo assigné</label>
              <select className="fc" value={form.frigo_id||""} onChange={e=>set("frigo_id",e.target.value)}>
                <option value="">— Tous (Admin) —</option>
                {frigos.map(f=>{const c=CITIES.find(x=>x.id===f.city_id);return<option key={f.id} value={f.id}>{f.name} ({c?.name})</option>;})}
              </select>
            </div>
          </div>
          <div className="fa" style={{marginTop:20}}>
            <button className="btn btn-gold" onClick={handleSave}><Ic n="ok" s={13}/> {modal.mode==="add"?"Ajouter":"Enregistrer"}</button>
            <button className="btn btn-ol" onClick={closeModal}>Annuler</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ════════════════════════════════════════════════════════════════════════════
export default function App(){
  const [page,setPage]=useState("dash");
  const [roleIdx,setRoleIdx]=useState(0);

  // État global partagé (simulant le backend)
  const [frigos,setFrigos]=useState(initFrigos);
  const [products,setProducts]=useState(initProducts);
  const [clients,setClients]=useState(initClients);
  const [fournisseurs,setFournisseurs]=useState(initFournisseurs);
  const [categories,setCategories]=useState(initCategories);
  const [productTypes,setProductTypes]=useState(initProductTypes);

  const currentUser=initUsers[roleIdx];
  const unread=NOTIFS0.filter(n=>!n.lu).length;
  const STOCK=computeStock(MOVEMENTS);
  const lowCount=STOCK.filter(s=>{const p=products.find(x=>x.id===s.product_id);return p&&s.quantity_kg<p.seuil_min;}).length;

  const navItems=[
    {key:"dash",lbl:"Tableau de bord",ico:"dash",sec:"Principal"},
    {key:"saisie",lbl:"Saisie mouvement",ico:"plus",sec:"Mouvements"},
    {key:"histo",lbl:"Historique",ico:"list",sec:"Mouvements"},
    {key:"stock",lbl:"État des stocks",ico:"box",badge:lowCount||null,sec:"Mouvements"},
    {key:"notifs",lbl:"Notifications",ico:"bell",badge:unread||null,sec:"Alertes"},
    ...(currentUser.role==="admin"?[
      {key:"params",lbl:"Paramètres",ico:"gear",sec:"Admin"},
      {key:"users",lbl:"Utilisateurs",ico:"users",sec:"Admin"},
    ]:[]),
  ];
  const secs=[...new Set(navItems.map(n=>n.sec))];
  const titles={dash:"Tableau de bord",saisie:"Saisie de mouvement",histo:"Historique des mouvements",stock:"État des stocks",notifs:"Notifications",params:"Paramètres",users:"Utilisateurs"};

  const myFrigo=currentUser.frigo_id?frigos.find(f=>f.id===currentUser.frigo_id):null;
  const myCity=myFrigo?CITIES.find(c=>c.id===myFrigo.city_id):null;

  return(
    <>
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="app">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="logo">
            <h1>🌴 StockDattes</h1>
            <p>Gestion de stock — Maroc</p>
          </div>
          <div className="user-block">
            <div className="av">{currentUser.name.slice(0,2).toUpperCase()}</div>
            <div className="ui">
              <p>{currentUser.name}</p>
              <span>{myFrigo?.name||"Tous les frigos"}</span>
            </div>
            <span className={`rp ${currentUser.role==="admin"?"rp-admin":"rp-gerant"}`}>{currentUser.role}</span>
          </div>
          <nav>
            {secs.map(sec=>(
              <div key={sec}>
                <div className="ns">{sec}</div>
                {navItems.filter(n=>n.sec===sec).map(item=>(
                  <div key={item.key} className={`ni ${page===item.key?"on":""}`} onClick={()=>setPage(item.key)}>
                    <Ic n={item.ico} s={14}/>
                    <span>{item.lbl}</span>
                    {item.badge&&<span className="nb">{item.badge}</span>}
                  </div>
                ))}
              </div>
            ))}
          </nav>
          <div className="sf">
            <div className="ns">Simuler un rôle</div>
            {initUsers.slice(0,4).map((u,i)=>(
              <div key={u.id} className={`sw ${roleIdx===i?"cur":""}`} onClick={()=>setRoleIdx(i)}>
                <span style={{fontSize:10,opacity:.7}}>→</span>
                <span style={{fontSize:10.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:130}}>{u.name} <span style={{opacity:.6}}>({u.role})</span></span>
              </div>
            ))}
            <div className="ni" style={{marginTop:4}}><Ic n="out" s={13}/><span>Déconnexion</span></div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="topbar">
            <div className="tl">
              <div className="tt">{titles[page]}</div>
              <div className="ts">{currentUser.role==="gerant"?`❄️ ${myFrigo?.name} · ${myCity?.name}`:`🇲🇦 Vue globale — ${frigos.length} frigos actifs`}</div>
            </div>
            {lowCount>0&&<span className="badge blow" style={{cursor:"pointer"}} onClick={()=>setPage("stock")}>⚠️ {lowCount} alerte(s)</span>}
            <button className="btn btn-ghost" onClick={()=>setPage("notifs")} style={{position:"relative"}}>
              <Ic n="bell" s={15}/>
              {unread>0&&<span style={{position:"absolute",top:2,right:2,width:7,height:7,borderRadius:"50%",background:"var(--red)"}}/>}
            </button>
          </div>

          {page==="dash"   &&<PageDash currentUser={currentUser} frigos={frigos} products={products} users={initUsers}/>}
          {page==="saisie" &&<PageSaisie currentUser={currentUser} frigos={frigos} products={products} clients={clients} fournisseurs={fournisseurs}/>}
          {page==="histo"  &&<PageHisto currentUser={currentUser} frigos={frigos} products={products} clients={clients}/>}
          {page==="stock"  &&<PageStock currentUser={currentUser} frigos={frigos} products={products}/>}
          {page==="notifs" &&<PageNotifs/>}
          {page==="params" &&<PageParams
            frigos={frigos} setFrigos={setFrigos}
            products={products} setProducts={setProducts}
            clients={clients} setClients={setClients}
            fournisseurs={fournisseurs} setFournisseurs={setFournisseurs}
            categories={categories} setCategories={setCategories}
            productTypes={productTypes} setProductTypes={setProductTypes}
          />}
          {page==="users"  &&<PageUsers frigos={frigos}/>}
        </main>
      </div>
    </>
  );
}
