"use strict";
/* =====================================================================
   re.lib – GEWINDE-AUSWAHL
   Normen: M (ISO 261/262), MF Feingewinde, UNC/UNF (ASME B1.1), BSW,
   G (ISO 228-1), R/Rp/Rc (ISO 7-1), NPT (ASME B1.20.1), Tr (DIN 103),
   PG (DIN 40430). Abmessungen aus den Grundprofil-Formeln der Normen,
   Kernlochbohrungen nach gängigen Tabellen bzw. Faustformel.
   ===================================================================== */
const GW_IN=25.4;
const gwFrac=s=>{s=String(s).trim();let v=0;s.split(" ").forEach(t=>{if(t.includes("/")){const[a,b]=t.split("/");v+=+a/+b}else v+=+t});return v};
const GW_UN_NR={"#0":0.060,"#1":0.073,"#2":0.086,"#3":0.099,"#4":0.112,"#5":0.125,"#6":0.138,"#8":0.164,"#10":0.190,"#12":0.216};
const gwUNd=s=>(GW_UN_NR[s]!=null?GW_UN_NR[s]:gwFrac(s))*GW_IN;

/* --- Grunddaten --- */
// Metrisch Regel: [d, P, SW Sechskant, SW Innensechskant, Durchgang fein, mittel, grob]
const GW_M=[[1,0.25],[1.2,0.25],[1.4,0.3],[1.6,0.35,3.2,1.5,1.7,1.8,2],[1.8,0.35],[2,0.4,4,1.5,2.2,2.4,2.6],[2.2,0.45],[2.5,0.45,5,2,2.7,2.9,3.1],[3,0.5,5.5,2.5,3.2,3.4,3.6],[3.5,0.6,6,null,3.7,3.9,4.2],
 [4,0.7,7,3,4.3,4.5,4.8],[5,0.8,8,4,5.3,5.5,5.8],[6,1,10,5,6.4,6.6,7],[7,1,11,null,7.4,7.6,8],[8,1.25,13,6,8.4,9,10],[10,1.5,16,8,10.5,11,12],[12,1.75,18,10,13,13.5,14.5],[14,2,21,12,15,15.5,16.5],
 [16,2,24,14,17,17.5,18.5],[18,2.5,27,14,19,20,21],[20,2.5,30,17,21,22,24],[22,2.5,34,17,23,24,26],[24,3,36,19,25,26,28],[27,3,41,19,28,30,32],[30,3.5,46,22,31,33,35],[33,3.5,50,24,34,36,38],
 [36,4,55,27,37,39,42],[39,4,60,null,40,42,45],[42,4.5,65,32,43,45,48],[45,4.5,70,null,46,48,52],[48,5,75,36,50,52,56],[52,5,80,null,54,56,62],[56,5.5,85,41,58,62,66],[60,5.5,90,null,62,66,70],[64,6,95,46,66,70,74],[68,6]];
// Metrisch Fein: [d, P]
const GW_MF=[[3,0.35],[4,0.5],[5,0.5],[6,0.75],[8,1],[8,0.75],[10,1.25],[10,1],[10,0.75],[12,1.5],[12,1.25],[12,1],[14,1.5],[14,1.25],[16,1.5],[16,1],[18,1.5],[18,2],[20,1.5],[20,2],[20,1],[22,1.5],[22,2],
 [24,2],[24,1.5],[27,2],[27,1.5],[30,2],[30,1.5],[33,2],[36,3],[36,2],[36,1.5],[39,3],[42,3],[42,2],[45,3],[48,3],[48,2],[52,3],[56,4],[56,2],[60,4],[64,4],[72,4],[80,4],[90,4],[100,4]];
// UNC / UNF: [Bezeichnung, Gänge/Zoll]
const GW_UNC=[["#1",64],["#2",56],["#3",48],["#4",40],["#5",40],["#6",32],["#8",32],["#10",24],["#12",24],["1/4",20],["5/16",18],["3/8",16],["7/16",14],["1/2",13],["9/16",12],["5/8",11],["3/4",10],["7/8",9],
 ["1",8],["1 1/8",7],["1 1/4",7],["1 3/8",6],["1 1/2",6],["1 3/4",5],["2",4.5],["2 1/4",4.5],["2 1/2",4],["3",4]];
const GW_UNF=[["#0",80],["#1",72],["#2",64],["#3",56],["#4",48],["#5",44],["#6",40],["#8",36],["#10",32],["#12",28],["1/4",28],["5/16",24],["3/8",24],["7/16",20],["1/2",20],["9/16",18],["5/8",18],
 ["3/4",16],["7/8",14],["1",12],["1 1/8",12],["1 1/4",12],["1 3/8",12],["1 1/2",12]];
// BSW Whitworth grob: [Bezeichnung, Gänge/Zoll]
const GW_BSW=[["1/8",40],["3/16",24],["1/4",20],["5/16",18],["3/8",16],["7/16",14],["1/2",12],["5/8",11],["3/4",10],["7/8",9],["1",8],["1 1/8",7],["1 1/4",7],["1 1/2",6],["1 3/4",5],["2",4.5]];
// Rohrgewinde G / R: [Bezeichnung, Gänge/Zoll, Aussen-Ø mm, Kernloch G/Rp mm, Kernloch R-Kegel (Rc) mm]
const GW_G=[["1/16",28,7.723,6.8,6.6],["1/8",28,9.728,8.8,8.4],["1/4",19,13.157,11.8,11.2],["3/8",19,16.662,15.25,14.75],["1/2",14,20.955,19,18.25],["5/8",14,22.911,21],["3/4",14,26.441,24.5,23.75],
 ["7/8",14,30.201,28.25],["1",11,33.249,30.75,30],["1 1/8",11,37.897,35.5],["1 1/4",11,41.910,39.5,38.5],["1 1/2",11,47.803,45.25,44.5],["1 3/4",11,53.746,51],["2",11,59.614,57,56],["2 1/4",11,65.710,63],
 ["2 1/2",11,75.184,72.5,71.5],["2 3/4",11,81.534,79],["3",11,87.884,85.5,84.5],["3 1/2",11,100.330,98],["4",11,113.030,110.5,109.5],["5",11,138.430,136],["6",11,163.830,161]];
// NPT: [Bezeichnung, Gänge/Zoll, Rohr-Aussen-Ø Zoll, Kernloch mm]
const GW_NPT=[["1/16",27,0.3125,6.3],["1/8",27,0.405,8.7],["1/4",18,0.540,11.1],["3/8",18,0.675,14.5],["1/2",14,0.840,18.0],["3/4",14,1.050,23.0],["1",11.5,1.315,29.0],["1 1/4",11.5,1.660,38.0],
 ["1 1/2",11.5,1.900,44.0],["2",11.5,2.375,56.0],["2 1/2",8,2.875,67.5],["3",8,3.500,83.5],["4",8,4.500,108.5]];
// Trapez Tr (DIN 103): [d, P]
const GW_TR=[[8,1.5],[10,2],[10,1.5],[12,3],[12,2],[14,3],[14,2],[16,4],[16,2],[18,4],[18,2],[20,4],[20,2],[22,5],[22,3],[24,5],[24,3],[26,5],[28,5],[30,6],[30,3],[32,6],[36,6],[40,7],[44,7],[48,8],
 [50,8],[52,8],[60,9],[70,10],[80,10],[90,12],[100,12],[120,14],[140,14]];
// Panzerrohr PG (DIN 40430): [Bezeichnung, Aussen-Ø, Steigung mm, Kern-Ø, Kernloch]
const GW_PG=[["PG 7",12.5,1.27,11.28,11.4],["PG 9",15.2,1.41,13.86,13.9],["PG 11",18.6,1.41,17.26,17.25],["PG 13,5",20.4,1.41,19.06,19],["PG 16",22.5,1.41,21.16,21.25],["PG 21",28.3,1.588,26.78,27],
 ["PG 29",37,1.588,35.48,35.5],["PG 36",47,1.588,45.48,45.5],["PG 42",54,1.588,52.48,52.5],["PG 48",59.3,1.588,57.78,57.8]];

/* --- Normen mit Berechnung je Grösse --- */
const r2=x=>Math.round(x*100)/100,r3=x=>Math.round(x*1000)/1000,drill=x=>Math.round(x*20)/20;
function gwISO(d,P){const d2=d-0.649519*P,d3=d-1.226869*P,D1=d-1.082532*P;return{d2,d3,D1,As:Math.PI/4*((d2+d3)/2)**2,kern:drill(d-P)}}
function gwWhit(d,P){return{d2:d-0.640327*P,d3:d-1.280654*P,D1:d-1.280654*P}}
const GW_NORMS={
 M:{n:"Metrisches ISO-Regelgewinde (ISO 261 / 262)",ang:60,list:GW_M.map(a=>({name:"M"+String(a[0]).replace(".",","),d:a[0],P:a[1],sw:a[2],isk:a[3],dl:a[4]!=null?[a[4],a[5],a[6]]:null}))},
 MF:{n:"Metrisches ISO-Feingewinde (ISO 261 / 262)",ang:60,list:GW_MF.map(a=>({name:"M"+String(a[0]).replace(".",",")+" × "+String(a[1]).replace(".",","),d:a[0],P:a[1]}))},
 UNC:{n:"UNC – Unified Coarse (ASME B1.1)",ang:60,list:GW_UNC.map(a=>({name:a[0]+"-"+a[1]+" UNC",d:gwUNd(a[0]),P:GW_IN/a[1],tpi:a[1]}))},
 UNF:{n:"UNF – Unified Fine (ASME B1.1)",ang:60,list:GW_UNF.map(a=>({name:a[0]+"-"+a[1]+" UNF",d:gwUNd(a[0]),P:GW_IN/a[1],tpi:a[1]}))},
 BSW:{n:"BSW – Whitworth-Gewinde (BS 84, 55°)",ang:55,list:GW_BSW.map(a=>({name:a[0]+"″ BSW",d:gwFrac(a[0])*GW_IN,P:GW_IN/a[1],tpi:a[1]}))},
 G:{n:"G – Rohrgewinde zylindrisch, nicht dichtend (ISO 228-1)",ang:55,list:GW_G.map(a=>({name:"G "+a[0],d:a[2],P:GW_IN/a[1],tpi:a[1],kern:a[3]}))},
 R:{n:"R / Rp / Rc – Rohrgewinde dichtend, Kegel 1:16 (ISO 7-1, EN 10226)",ang:55,taper:true,list:GW_G.filter(a=>a[4]).map(a=>({name:"R "+a[0]+" / Rp "+a[0]+" / Rc "+a[0],d:a[2],P:GW_IN/a[1],tpi:a[1],kern:a[3],kernC:a[4]}))},
 NPT:{n:"NPT – Rohrgewinde kegelig, 60° (ASME B1.20.1)",ang:60,taper:true,list:GW_NPT.map(a=>({name:a[0]+"″ NPT",d:a[2]*GW_IN,P:GW_IN/a[1],tpi:a[1],kern:a[3]}))},
 TR:{n:"Tr – Metrisches Trapezgewinde (DIN 103 / ISO 2904)",ang:30,list:GW_TR.map(a=>({name:"Tr "+a[0]+" × "+String(a[1]).replace(".",","),d:a[0],P:a[1]}))},
 PG:{n:"PG – Panzerrohrgewinde (DIN 40430, 80°)",ang:80,list:GW_PG.map(a=>({name:a[0],d:a[1],P:a[2],d3x:a[3],kern:a[4]}))}
};
// Kennwerte einer Grösse (alle Längen in mm)
function gwCalc(key,g){const N=GW_NORMS[key],o={norm:N.n,ang:N.ang,d:g.d,P:g.P,tpi:g.tpi||GW_IN/g.P,rows:[]};
  if(["M","MF","UNC","UNF"].includes(key)){const s=gwISO(g.d,g.P);Object.assign(o,s);if(key==="UNC"||key==="UNF"){o.kern=drill(g.d-g.P);o.As=Math.PI/4*(g.d-0.974279*g.P)**2}}
  else if(key==="BSW"||key==="G"||key==="R"){Object.assign(o,gwWhit(g.d,g.P));o.kern=g.kern||drill(o.D1+0.2*g.P);if(g.kernC)o.kernC=g.kernC}
  else if(key==="NPT"){const Din=g.d/GW_IN,n=g.tpi;o.E0=(Din-(0.05*Din+1.1)/n)*GW_IN;o.L2=(0.80*Din+6.8)/n*GW_IN;o.kern=g.kern;o.d2=o.E0}
  else if(key==="TR"){const P=g.P,ac=P<=1.5?0.15:P<=5?0.25:P<=12?0.5:1;o.ac=ac;o.d2=g.d-0.5*P;o.d3=g.d-2*(0.5*P+ac);o.D1=g.d-P;o.D4=g.d+2*ac;o.kern=o.D1;o.As=Math.PI/4*o.d3**2}
  else if(key==="PG"){o.d3=g.d3x;o.D1=g.kern;o.kern=g.kern;o.d2=(g.d+g.d3x)/2}
  if(g.sw)o.sw=g.sw;if(g.isk)o.isk=g.isk;if(g.dl)o.dl=g.dl;o.taper=!!N.taper;o.key=key;o.name=g.name;return o}

/* --- Profilskizze --- */
function gwFig(o){const W=260,H=110,n=4,pw=46,x0=38,yT=30,yB=74,ang=o.ang*Math.PI/180;let pts=[],flat=o.key==="TR"?0.37:o.key==="PG"?0.12:0.125;
  for(let i=0;i<n;i++){const x=x0+i*pw,ft=pw*flat,fb=pw*flat,fl=(pw-ft-fb)/2;pts.push([x,yB],[x+fl,yT],[x+fl+ft,yT],[x+2*fl+ft,yB],[x+pw,yB])}
  const path="M"+pts.map(p=>p.join(",")).join(" L");
  const tap=o.taper?`<line x1="${x0-6}" y1="${yT-8}" x2="${x0+n*pw+6}" y2="${yT}" class="dl"/>`+tx(x0+n*pw-18,yT-12,"1:16",1):"";
  return sv(`<path d="${path} L${x0+n*pw},${yB+18} L${x0},${yB+18} Z" class="lf"/>`+ln(x0-8,(yT+yB)/2,x0+n*pw+8,(yT+yB)/2,"cl")+dim(x0+pw*0,104,x0+pw,104,"",0,0)+tx(x0+pw/2,100,"P")+
    tx(228,40,o.ang+"°",1)+pa(`M${x0+2*pw+pw*0.12},${yB} l${(yB-yT)*Math.tan(ang/2)*0.6},${-(yB-yT)*0.6}`,"dm")+tap+tx(15,yT+4,"d")+tx(15,yB+4,"d₃"))}

/* --- Rechenkarte „Gewinde-Auswahl“ --- */
function gwCard(){
  const c=el("div",{class:"card wide"});c.dataset.s="gewinde metrisch feingewinde unc unf whitworth bsw rohrgewinde g r rp rc npt trapez tr pg panzerrohr kernloch steigung flankendurchmesser spannungsquerschnitt";
  c.append(el("div",{class:"grp"},"Verbindungselemente"),el("h3",{},"Gewinde-Auswahl (alle gängigen Normen)"));
  const fig=el("div",{class:"fig"});c.append(fig);const f=el("div",{class:"f"});c.append(f);
  const ns=el("select"),gs=el("select");Object.entries(GW_NORMS).forEach(([k,v])=>ns.append(el("option",{value:k},v.n)));
  const rN=el("div",{class:"row"},el("label",{},"Gewindenorm"),ns);ns.style.gridColumn="2 / 4";
  const rG=el("div",{class:"row"},el("label",{},"Grösse"),gs);gs.style.gridColumn="2 / 4";c.append(rN,rG);
  const us=el("select");["mm","in"].forEach(u=>us.append(el("option",{value:u},u==="mm"?"Ergebnisse in mm":"Ergebnisse in Zoll")));
  c.append(el("div",{class:"row"},el("label",{},"Einheit"),us));us.style.gridColumn="2 / 4";
  const out=el("div");c.append(out);const note=el("div",{class:"hint"});c.append(note);
  try{const s=localStorage.getItem("gw_norm");if(s&&GW_NORMS[s])ns.value=s}catch(e){}
  function fillSizes(){gs.innerHTML="";GW_NORMS[ns.value].list.forEach((g,i)=>gs.append(el("option",{value:i},g.name)));
    const def={M:"M10",MF:"M10 × 1",UNC:"1/4-20 UNC",UNF:"1/4-28 UNF",BSW:"1/2″ BSW",G:"G 1/2",NPT:"1/2″ NPT",TR:"Tr 20 × 4",PG:"PG 13,5"}[ns.value];
    const i=GW_NORMS[ns.value].list.findIndex(g=>g.name===def||g.name.startsWith("R 1/2"));if(i>=0)gs.value=i}
  function show(){const N=GW_NORMS[ns.value],g=N.list[+gs.value];if(!g)return;const o=gwCalc(ns.value,g),inch=us.value==="in";
    const L=x=>isFinite(x)?(inch?fmt(r3(x/GW_IN)):fmt(r2(x))):"–",Lu=inch?"in":"mm",A=x=>isFinite(x)?(inch?fmt(r3(x/GW_IN/GW_IN)):fmt(Math.round(x*10)/10)):"–",Au=inch?"in²":"mm²";
    fig.innerHTML=gwFig(o);
    f.textContent=o.norm+" · Flankenwinkel "+o.ang+"°"+(o.taper?" · Kegel 1:16":"")+"\n"+
      ({M:"d₂ = d − 0,6495·P   d₃ = d − 1,2269·P   D₁ = d − 1,0825·P   A_s = π/4·((d₂+d₃)/2)²",MF:"d₂ = d − 0,6495·P   d₃ = d − 1,2269·P   D₁ = d − 1,0825·P   A_s = π/4·((d₂+d₃)/2)²",
        UNC:"P = 25,4 / Gänge je Zoll · Profil wie ISO 60°",UNF:"P = 25,4 / Gänge je Zoll · Profil wie ISO 60°",BSW:"Whitworth: d₂ = d − 0,6403·P   d₁ = d − 1,2807·P",
        G:"Whitworth-Profil 55°: d₂ = d − 0,6403·P   d₁ = d − 1,2807·P (Masse im Prüfmass)",R:"Whitworth-Profil 55°, Masse im Prüfmass (Bezugsebene)",
        NPT:"E₀ = D − (0,05·D + 1,1)·p (Flanken-Ø am Rohrende, Zoll) · Kegel 1:16",TR:"d₂ = d − 0,5·P   d₃ = d − 2·(0,5·P + a_c)   D₁ = d − P   D₄ = d + 2·a_c",PG:"Panzerrohrgewinde, Flankenwinkel 80°, flache Spitzen"}[o.key]);
    const rows=[];const R=(l,v,u,b)=>rows.push([l,v,u,b]);
    R("Bezeichnung",o.name,"",1);
    R(o.key==="NPT"?"Rohr-Aussendurchmesser":o.key==="G"||o.key==="R"?"Aussendurchmesser (Prüfmass)":"Nenndurchmesser d",L(o.d),Lu,1);
    R("Steigung P",inch?fmt(r3(o.P/GW_IN)):fmt(r3(o.P)),Lu);R("Gänge je Zoll",fmt(Math.round(o.tpi*100)/100),"1/in");
    if(o.key==="NPT"){R("Flanken-Ø am Rohrende E₀",L(o.E0),Lu);R("Einschraublänge von Hand L₁ (ca.)",L(o.L2*0.6),Lu);R("Wirksame Gewindelänge L₂",L(o.L2),Lu)}
    else{R("Flankendurchmesser d₂",L(o.d2),Lu);R("Kerndurchmesser Bolzen d₃",L(o.d3),Lu);R("Kerndurchmesser Mutter D₁",L(o.D1),Lu);if(o.D4)R("Aussendurchmesser Mutter D₄",L(o.D4),Lu);
      R("Gewindetiefe Bolzen h₃",L((o.d-o.d3)/2),Lu)}
    R("Kernlochbohrung"+(o.key==="R"?" Rp (zylindrisch)":""),L(o.kern),Lu,1);if(o.kernC)R("Kernlochbohrung Rc (kegelig, vor Reiben)",L(o.kernC),Lu);
    if(o.As)R("Spannungsquerschnitt A_s"+(o.key==="TR"?" (Kernquerschnitt)":""),A(o.As),Au,1);
    if(o.dl){R("Durchgangsloch fein (ISO 273)",L(o.dl[0]),Lu);R("Durchgangsloch mittel",L(o.dl[1]),Lu);R("Durchgangsloch grob",L(o.dl[2]),Lu)}
    if(o.sw)R("Schlüsselweite Sechskant (ISO 4017 / 4032)",L(o.sw),Lu);if(o.isk)R("Schlüsselweite Innensechskant (ISO 4762)",L(o.isk),Lu);
    if(o.key==="TR")R("Spiel a_c",L(o.ac),Lu);
    out.innerHTML="";rows.forEach(([l,v,u,b])=>{const vv=el("div",{class:"v"},v);if(l==="Bezeichnung")vv.style.gridColumn="2 / 4";
      const rr=el("div",{class:"row out"},el("label",{},l),vv);if(l!=="Bezeichnung")rr.append(el("span",{},u));if(!b)rr.style.background="transparent";out.append(rr)});
    note.textContent={M:"Kernloch = d − P (Regelfall). Schlüsselweiten nach ISO; alte DIN-Werte: M10 = 17, M12 = 19, M14 = 22, M22 = 32.",
      MF:"Kernloch = d − P. Feingewinde: höhere Vorspannkraft und feinere Verstellung, aber empfindlicher gegen Beschädigung.",
      UNC:"Kernloch ≈ d − P, auf 0,05 mm gerundet (entspricht ca. 75 % Gewindetiefe). Nummerngrössen #0 … #12 = Zoll-Kleingewinde.",UNF:"Kernloch ≈ d − P, auf 0,05 mm gerundet (ca. 75 % Gewindetiefe).",
      BSW:"Whitworth ist veraltet, kommt aber bei älteren britischen Maschinen und Stativen (1/4″ BSW) noch vor.",
      G:"G = zylindrisches Rohrgewinde, dichtet NICHT im Gewinde (Dichtung über Flachdichtung / O-Ring). Kombination G-Aussen mit G-Innen.",
      R:"R = kegeliges Aussengewinde, Rp = zylindrisches Innengewinde, Rc = kegeliges Innengewinde; dichtet im Gewinde mit Dichtmittel. Kombination R/Rp oder R/Rc.",
      NPT:"NPT dichtet im Gewinde (mit Dichtmittel), 60° – nicht mit BSP/R kombinierbar. Kernloch für Kegelreibahle bzw. Gewindebohrer ohne Reiben (Richtwert).",
      TR:"Trapezgewinde für Bewegungen (Spindeln). Kernloch = D₁ = d − P. Zweigängige Ausführung: Tr d × Ph (P …).",
      PG:"PG wird zunehmend durch metrische Kabelverschraubungen M (EN 60423) ersetzt, z. B. PG 13,5 → M20 × 1,5."}[o.key]+" Werte sind Grundmasse ohne Toleranzen – für Fertigung die Norm bzw. Toleranzklasse (z. B. 6H/6g) beachten.";
    try{localStorage.setItem("gw_norm",ns.value)}catch(e){}}
  ns.addEventListener("change",()=>{fillSizes();show()});gs.addEventListener("change",show);us.addEventListener("change",show);
  fillSizes();show();return c;
}

/* --- Gesamttabelle für den Reiter „Tabellen“ --- */
function gwTableSection(){
  const box=el("div");const ns=el("select",{style:"max-width:520px;margin:0 0 8px"});Object.entries(GW_NORMS).forEach(([k,v])=>ns.append(el("option",{value:k},v.n)));
  const tw=el("div");box.append(el("h2",{},"Gewindetabellen"),ns,tw);
  function draw(){const k=ns.value,N=GW_NORMS[k];const rows=N.list.map(g=>gwCalc(k,g));let head,data;const f=x=>isFinite(x)?r2(x):"–";
    if(k==="M")head=["Gewinde","P [mm]","d₂","d₃","D₁","Kernloch","A_s [mm²]","Durchgang m.","SW","SW ISK"],data=rows.map(o=>[o.name,o.P,f(o.d2),f(o.d3),f(o.D1),o.kern,Math.round(o.As*10)/10,o.dl?o.dl[1]:"–",o.sw||"–",o.isk||"–"]);
    else if(k==="MF")head=["Gewinde","P [mm]","d₂","d₃","D₁","Kernloch","A_s [mm²]"],data=rows.map(o=>[o.name,o.P,f(o.d2),f(o.d3),f(o.D1),o.kern,Math.round(o.As*10)/10]);
    else if(k==="UNC"||k==="UNF")head=["Gewinde","d [mm]","Gänge/Zoll","P [mm]","d₂","d₃","D₁","Kernloch","A_s [mm²]"],data=rows.map(o=>[o.name,f(o.d),o.tpi,r3(o.P),f(o.d2),f(o.d3),f(o.D1),o.kern,Math.round(o.As*10)/10]);
    else if(k==="NPT")head=["Gewinde","Rohr-Ø [mm]","Gänge/Zoll","P [mm]","E₀ [mm]","L₂ [mm]","Kernloch"],data=rows.map(o=>[o.name,f(o.d),o.tpi,r3(o.P),f(o.E0),f(o.L2),o.kern]);
    else if(k==="TR")head=["Gewinde","P [mm]","d₂","d₃","D₁ = Kernloch","D₄","A₃ [mm²]"],data=rows.map(o=>[o.name,o.P,f(o.d2),f(o.d3),f(o.D1),f(o.D4),Math.round(o.As)]);
    else if(k==="R")head=["Gewinde","Aussen-Ø [mm]","Gänge/Zoll","P [mm]","d₂","d₁","Kernloch Rp","Kernloch Rc"],data=rows.map(o=>[o.name,f(o.d),o.tpi,r3(o.P),f(o.d2),f(o.d3),o.kern,o.kernC]);
    else head=["Gewinde","Aussen-Ø [mm]","Gänge/Zoll","P [mm]","d₂","Kern-Ø","Kernloch"],data=rows.map(o=>[o.name,f(o.d),Math.round(o.tpi*100)/100,r3(o.P),f(o.d2),f(o.d3),o.kern]);
    tw.innerHTML="";tw.append(tbl(head,data),el("div",{class:"hint"},N.n+". Grundmasse in mm ohne Toleranzen; Kernlochbohrungen als Richtwerte."))}
  ns.addEventListener("change",draw);draw();return box;
}
