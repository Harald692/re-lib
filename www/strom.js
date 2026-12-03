"use strict";
/* =====================================================================
   re.lib – Reiter „Strömungslehre“ (Lernkarten + Rechner) und
   Reiter „Schweisstechnik“ (eigene Zusammenfassung des Seminars 2025,
   Normwerte nach ISO 13920, ISO 5817, ISO 4063, ISO 6947, EN 1011-2, DIN 18800)
   ===================================================================== */

/* ---------------- Lernkarten Strömungslehre ---------------- */
const LERN=[
 {t:"Dichte",erk:"Die Dichte sagt, wie viel Masse in einem bestimmten Volumen steckt. Ein Liter Wasser ist schwerer als ein Liter Luft, aber leichter als ein Liter Stahl – genau das beschreibt die Dichte.",
  formel:"ρ = m / V",vars:[["ρ (rho)","Dichte in kg/m³"],["m","Masse in kg"],["V","Volumen in m³ (1 m³ = 1000 Liter)"]],
  praxis:"Ein Liter Wasser wiegt rund 1 kg, daher ρ ≈ 1000 kg/m³. Luft hat nur etwa 1,2 kg/m³ – ein Kubikmeter Luft wiegt also etwa so viel wie eine grosse Wasserflasche.",
  rech:"Ein Stahlklotz hat 2 dm³ (= 0,002 m³) und wiegt 15,7 kg.\nρ = 15,7 kg / 0,002 m³ = 7850 kg/m³ → typischer Wert für Stahl.",
  frage:"20 Liter Diesel wiegen 16,8 kg (ohne Kanister). Wie gross ist die Dichte?",
  loes:"V = 20 l = 0,02 m³\nρ = 16,8 kg / 0,02 m³ = 840 kg/m³\nDiesel ist also leichter als Wasser und schwimmt oben.",
  merk:"Dichte = wie viel Masse in einem Kubikmeter steckt."},
 {t:"Druck",erk:"Druck entsteht, wenn eine Kraft auf eine Fläche drückt. Je kleiner die Fläche, desto grösser der Druck bei gleicher Kraft. In Flüssigkeiten und Gasen wirkt der Druck in alle Richtungen gleich.",
  formel:"p = F / A        1 bar = 100 000 Pa = 0,1 N/mm²",vars:[["p","Druck in Pa (Pascal = N/m²) oder bar"],["F","Kraft in N"],["A","Fläche in m², auf die die Kraft wirkt"]],
  praxis:"Mit Schneeschuhen sinkt man nicht ein: Das Körpergewicht verteilt sich auf eine viel grössere Fläche, der Druck auf den Schnee wird kleiner. Umgekehrt dringt ein Nagel mit seiner kleinen Spitze leicht ins Holz.",
  rech:"Person 80 kg → F = 80 · 9,81 = 785 N\nSchuhe: 2 × 150 cm² = 0,03 m²  → p = 785 / 0,03 = 26 160 Pa ≈ 0,26 bar\nSchneeschuhe: 2 × 1500 cm² = 0,3 m² → p = 2 616 Pa – zehnmal weniger.",
  frage:"Ein Pneumatikzylinder hat einen Kolben-Ø von 50 mm und wird mit 6 bar betrieben. Welche Kraft erzeugt er (ohne Reibung)?",
  loes:"A = π · 0,05² / 4 = 0,001963 m²\np = 6 bar = 600 000 Pa\nF = p · A = 600 000 · 0,001963 = 1178 N ≈ 1,2 kN",
  merk:"Gleiche Kraft auf grosse Fläche = kleiner Druck."},
 {t:"Hydrostatischer Druck",erk:"In einer ruhenden Flüssigkeit drückt das Gewicht der darüberliegenden Flüssigkeit nach unten. Je tiefer man geht, desto mehr Flüssigkeit liegt darüber – der Druck steigt. Die Form des Gefässes spielt dabei keine Rolle, nur die Höhe zählt.",
  formel:"p = ρ · g · h",vars:[["p","Druck durch die Flüssigkeitssäule in Pa (Überdruck)"],["ρ","Dichte der Flüssigkeit in kg/m³"],["g","Erdbeschleunigung 9,81 m/s²"],["h","Tiefe bzw. Höhe der Flüssigkeitssäule in m"]],
  praxis:"Beim Tauchen spürt man den Druck auf den Ohren schon nach wenigen Metern. Ein Wasserturm erzeugt den Leitungsdruck im Dorf nur durch seine Höhe.",
  rech:"Taucher in 10 m Tiefe:\np = 1000 · 9,81 · 10 = 98 100 Pa ≈ 0,98 bar Überdruck\nDazu kommt der Luftdruck (≈ 1 bar) → absolut ≈ 2 bar.",
  frage:"Der Wasserspiegel eines Reservoirs liegt 35 m über einem Wasserhahn. Welcher Druck herrscht am geschlossenen Hahn?",
  loes:"p = 1000 · 9,81 · 35 = 343 350 Pa ≈ 3,4 bar Überdruck",
  merk:"Alle 10 m Wassertiefe ≈ 1 bar mehr."},
 {t:"Volumenstrom",erk:"Der Volumenstrom sagt, wie viel Flüssigkeit oder Gas pro Zeit durch ein Rohr fliesst. Man stellt sich vor: Wie viele Liter kommen pro Sekunde aus dem Rohr?",
  formel:"V̇ = A · v     (im Lehrtext oft Q = A · v)",vars:[["V̇ bzw. Q","Volumenstrom in m³/s (oder l/s, m³/h)"],["A","Querschnittsfläche des Rohres in m², A = π · d² / 4"],["v","mittlere Strömungsgeschwindigkeit in m/s"]],
  praxis:"Dreht man den Wasserhahn weiter auf, fliesst das Wasser schneller – bei gleichem Rohr steigt der Volumenstrom und der Eimer ist schneller voll.",
  rech:"Rohr mit Innen-Ø 25 mm, v = 1,5 m/s\nA = π · 0,025² / 4 = 0,000491 m²\nV̇ = 0,000491 · 1,5 = 0,000736 m³/s = 0,74 l/s = 2,65 m³/h",
  frage:"Ein Gartenschlauch (Innen-Ø 13 mm) liefert Wasser mit 2 m/s. Wie lange dauert es, eine 200-Liter-Regentonne zu füllen?",
  loes:"A = π · 0,013² / 4 = 0,000133 m²\nV̇ = 0,000133 · 2 = 0,000265 m³/s = 0,265 l/s\nt = 200 l / 0,265 l/s ≈ 755 s ≈ 12,6 Minuten",
  merk:"Volumenstrom = Fläche × Geschwindigkeit."},
 {t:"Kontinuitätsgleichung",erk:"Was vorne in ein Rohr hineinfliesst, muss hinten wieder herauskommen – es geht nichts verloren. Wird das Rohr enger, muss die Flüssigkeit deshalb schneller fliessen, damit gleich viel durchkommt.",
  formel:"A₁ · v₁ = A₂ · v₂     →   v₂ = v₁ · (d₁ / d₂)²",vars:[["A₁, A₂","Querschnittsflächen vor und nach der Verengung in m²"],["v₁, v₂","Geschwindigkeiten an diesen Stellen in m/s"],["d₁, d₂","Durchmesser (die Fläche wächst mit dem Quadrat!)"]],
  praxis:"Hält man den Daumen auf den Gartenschlauch oder dreht die Düse enger, spritzt das Wasser viel schneller und weiter.",
  rech:"d₁ = 50 mm, v₁ = 1 m/s, Reduktion auf d₂ = 25 mm\nv₂ = 1 · (50 / 25)² = 1 · 4 = 4 m/s",
  frage:"Eine Schlauchdüse verengt von 13 mm auf 4 mm. Im Schlauch fliesst das Wasser mit 2 m/s. Wie schnell tritt es aus?",
  loes:"v₂ = 2 · (13 / 4)² = 2 · 10,56 ≈ 21 m/s",
  merk:"Halber Durchmesser = vierfache Geschwindigkeit."},
 {t:"Bernoulli-Gleichung",erk:"In einer Strömung teilt sich die Energie auf in Druck, Geschwindigkeit und Höhe. Die Summe bleibt (ohne Verluste) gleich. Wird die Strömung schneller, braucht sie dafür Energie – die nimmt sie vom Druck: Der Druck sinkt.",
  formel:"p + ½ · ρ · v² + ρ · g · h = konstant",vars:[["p","statischer Druck in Pa"],["½ · ρ · v²","dynamischer Druck (Staudruck) – Energie der Bewegung"],["ρ · g · h","Druck aus der Höhenlage"],["ρ, v, g, h","Dichte, Geschwindigkeit, 9,81 m/s², Höhe"]],
  praxis:"Flugzeugflügel: Oben strömt die Luft schneller, dort ist der Druck tiefer – der Flügel wird nach oben gezogen. Ebenso funktionieren Zerstäuber, Venturi-Düsen und der Abtrieb bei Rennwagen.",
  rech:"Waagrechtes Wasserrohr: p₁ = 3 bar, v₁ = 1 m/s, nach Verengung v₂ = 4 m/s\np₂ = p₁ + ½ · ρ · (v₁² − v₂²) = 300 000 + 500 · (1 − 16) = 292 500 Pa ≈ 2,93 bar",
  frage:"In einem Venturi-Rohr steigt die Luftgeschwindigkeit von 10 m/s auf 40 m/s (ρ = 1,2 kg/m³). Um wie viel sinkt der Druck?",
  loes:"Δp = ½ · 1,2 · (40² − 10²) = 0,6 · 1500 = 900 Pa = 9 mbar",
  merk:"Schnelle Strömung = niedriger Druck."},
 {t:"Reynolds-Zahl: laminar oder turbulent",erk:"Die Reynolds-Zahl vergleicht die Trägheit einer Strömung (will geradeaus weiter) mit der Zähigkeit (bremst und ordnet). Ist sie klein, fliesst alles brav in Schichten (laminar). Ist sie gross, entstehen Wirbel (turbulent).",
  formel:"Re = ρ · v · d / η  = v · d / ν",vars:[["Re","Reynolds-Zahl, ohne Einheit"],["ρ","Dichte in kg/m³"],["v","Geschwindigkeit in m/s"],["d","Rohrinnendurchmesser in m"],["η (auch μ)","dynamische Viskosität in Pa·s (Wasser 20 °C ≈ 0,001 Pa·s)"],["ν","kinematische Viskosität = η / ρ in m²/s"]],
  praxis:"Honig fliesst langsam und geordnet aus dem Glas → laminar, geringe Verluste. Ein Gebirgsbach wirbelt und schäumt → turbulent, starke Durchmischung, höhere Verluste. Grenze im Rohr: Re ≈ 2300.",
  rech:"Wasser 20 °C (ρ = 998 kg/m³, η = 0,001 Pa·s), v = 1 m/s, d = 25 mm\nRe = 998 · 1 · 0,025 / 0,001 ≈ 24 950 → turbulent",
  frage:"Hydrauliköl (ρ = 870 kg/m³, η = 40 mPa·s) strömt mit 1 m/s durch eine Leitung mit 20 mm Innen-Ø. Laminar oder turbulent?",
  loes:"Re = 870 · 1 · 0,02 / 0,04 = 435\n435 < 2300 → laminar",
  merk:"Unter 2300 geordnet (laminar), darüber wild (turbulent)."},
 {t:"Rohrströmung und Druckverluste",erk:"Auf dem Weg durch ein Rohr verliert eine Strömung Druck: durch Reibung an der Rohrwand und durch jedes Hindernis wie Bögen, Ventile, Abzweige oder raue Wände. Diesen Verlust muss eine Pumpe oder ein Ventilator wieder ausgleichen.",
  formel:"Δp = (λ · L / d + Σζ) · ρ · v² / 2",vars:[["Δp","Druckverlust in Pa"],["λ","Rohrreibungszahl (laminar: 64/Re, turbulent ca. 0,015–0,04)"],["L, d","Rohrlänge und Innendurchmesser in m"],["Σζ","Summe der Widerstandsbeiwerte von Bögen, Ventilen usw."],["ρ · v² / 2","dynamischer Druck"]],
  praxis:"Eine lange, dünne Gartenschlauchleitung mit vielen Knicken liefert vorne kaum noch Druck. In Heizungen und Wasserleitungen muss die Pumpe genau diese Verluste überwinden.",
  rech:"Wasser, d = 25 mm, L = 20 m, v = 1,5 m/s, λ = 0,025, 4 Bögen mit ζ = 0,3\nρ · v² / 2 = 1000 · 1,5² / 2 = 1125 Pa\nRohr: 0,025 · 20 / 0,025 = 20 → 20 · 1125 = 22 500 Pa\nBögen: 1,2 · 1125 = 1350 Pa\nΔp = 23 850 Pa ≈ 0,24 bar",
  frage:"Was passiert mit dem Druckverlust, wenn die Geschwindigkeit verdoppelt wird?",
  loes:"Δp wächst mit v². Doppelte Geschwindigkeit → rund vierfacher Druckverlust (bei turbulenter Strömung). Deshalb lohnt es sich, Rohre nicht zu klein zu wählen.",
  merk:"Doppelte Geschwindigkeit = vierfacher Druckverlust."},
 {t:"Pumpen",erk:"Eine Pumpe gibt der Flüssigkeit Energie: Sie erhöht den Druck bzw. die Förderhöhe, damit die Flüssigkeit fliesst. Kreiselpumpen schleudern die Flüssigkeit mit einem Laufrad nach aussen (viel Menge, mässiger Druck). Kolbenpumpen schieben sie mit einem Kolben (wenig Menge, sehr hoher Druck).",
  formel:"P_hyd = ρ · g · H · V̇ = Δp · V̇        P_Welle = P_hyd / η",vars:[["P_hyd","hydraulische (nutzbare) Leistung in W"],["H","Förderhöhe in m (Δp = ρ · g · H)"],["V̇","Volumenstrom in m³/s"],["η","Wirkungsgrad der Pumpe (0,3 … 0,85)"],["P_Welle","nötige Antriebsleistung in W"]],
  praxis:"Kreiselpumpen: Heizungen, Wasserversorgung, Industrie. Kolbenpumpen: Hochdruckreiniger, Hydraulikaggregate. Merke: Eine Kreiselpumpe läuft immer im Schnittpunkt ihrer Kennlinie mit der Anlagenkennlinie.",
  rech:"V̇ = 10 m³/h = 0,00278 m³/s, H = 20 m, η = 0,6\nP_hyd = 1000 · 9,81 · 20 · 0,00278 = 545 W\nP_Welle = 545 / 0,6 = 908 W → Motor ca. 1,1 kW",
  frage:"Eine Heizungspumpe fördert 2 m³/h gegen 0,4 bar. Der Wirkungsgrad beträgt 30 %. Welche Leistung nimmt sie auf?",
  loes:"V̇ = 2 / 3600 = 0,000556 m³/s, Δp = 40 000 Pa\nP_hyd = 40 000 · 0,000556 = 22 W\nP_Welle = 22 / 0,3 ≈ 74 W",
  merk:"Pumpenleistung = Druck × Volumenstrom ÷ Wirkungsgrad."},
 {t:"Auftrieb (Archimedes)",erk:"Ein Körper im Wasser verdrängt Wasser. Das verdrängte Wasser drückt mit seinem Gewicht nach oben – das ist der Auftrieb. Ist der Auftrieb grösser als das Gewicht des Körpers, schwimmt er.",
  formel:"F_A = ρ_Fl · g · V_verdrängt",vars:[["F_A","Auftriebskraft in N"],["ρ_Fl","Dichte der Flüssigkeit in kg/m³"],["g","9,81 m/s²"],["V","eingetauchtes (verdrängtes) Volumen in m³"]],
  praxis:"Ein Stahlschiff schwimmt, weil sein hohler Rumpf sehr viel Wasser verdrängt. Ein Stahlklotz gleicher Masse geht unter, weil er nur wenig verdrängt.",
  rech:"Holzbalken 0,1 m³, ρ = 600 kg/m³ → Gewicht 60 · 9,81 = 589 N\nAuftrieb ganz eingetaucht: 1000 · 9,81 · 0,1 = 981 N > 589 N → schwimmt (taucht zu 60 % ein)",
  frage:"Eine Stahlkugel mit 1 dm³ Volumen (7,85 kg) hängt an einer Federwaage im Wasser. Was zeigt die Waage an?",
  loes:"Gewicht: 7,85 · 9,81 = 77,0 N\nAuftrieb: 1000 · 9,81 · 0,001 = 9,8 N\nAnzeige: 77,0 − 9,8 = 67,2 N – die Kugel sinkt, wirkt aber leichter.",
  merk:"Leichter als das verdrängte Wasser = schwimmt."}
];
function lernCard(L){
  const c=el("div",{class:"card lern"});c.dataset.g="Lernkarten";c.dataset.s=("lernkarte "+L.t+" "+L.erk+" "+L.formel+" "+L.merk).toLowerCase();
  c.append(el("div",{class:"grp"},"Lernkarte"),el("h3",{},L.t));
  const sec=(h,...x)=>{const d=el("div",{class:"ls"},el("div",{class:"lh"},h));x.forEach(y=>d.append(y));c.append(d)};
  sec("Erklärung",el("p",{},L.erk));
  sec("Formel",el("div",{class:"lf"},L.formel));
  const tb=el("table",{class:"lv"});L.vars.forEach(([a,b])=>tb.append(el("tr",{},el("td",{},a),el("td",{},b))));sec("Bedeutung der Variablen",tb);
  sec("Praxisbeispiel",el("p",{},L.praxis));
  sec("Rechenbeispiel",el("pre",{},L.rech));
  sec("Typische Prüfungsfrage",el("p",{},L.frage),el("details",{},el("summary",{},"Lösung anzeigen"),el("pre",{},L.loes)));
  c.append(el("div",{class:"merk"},"💡 Merksatz: "+L.merk));
  return c}

/* ---------------- Rechner Strömungslehre ---------------- */
const FLUIDS=[["Wasser 10 °C",999.7,1.307],["Wasser 20 °C",998.2,1.002],["Wasser 40 °C",992.2,0.653],["Wasser 60 °C",983.2,0.467],["Wasser 80 °C",971.8,0.355],["Luft 20 °C, 1013 hPa",1.204,0.0182],["Hydrauliköl HLP 46 bei 40 °C",870,40],["Hydrauliköl HLP 46 bei 20 °C",875,120],["Ethylenglykol 30 % bei 0 °C",1045,3.5],["Propylenglykol 30 % bei 0 °C",1030,5],["Diesel 20 °C",840,3.5]];
const FS=[
 {g:"Grundlagen",t:"Dichte, Masse, Volumen",f:"ρ = m / V",in:[["m","Masse m","mass","kg",16.8],["V","Volumen V","vol","l",20]],out:[["Dichte ρ","dens","kg/m³",v=>v.m/v.V],["Spez. Volumen 1/ρ","vol","l",v=>v.V/v.m]]},
 {g:"Grundlagen",t:"Druck aus Kraft und Fläche",f:"p = F / A",in:[["F","Kraft F","force","N",785],["A","Fläche A","area","cm²",300]],out:[["Druck p","press","Pa",v=>v.F/v.A]]},
 {g:"Grundlagen",t:"Massenstrom ↔ Volumenstrom",f:"ṁ = ρ · V̇     V̇ = A · v",in:[["V","Volumenstrom V̇","vflow","m³/h",2.65],["r","Dichte ρ","dens","kg/m³",998]],out:[["Massenstrom ṁ","mflow","kg/h",v=>v.V*v.r]]},
 {g:"Pumpen",t:"Pumpenleistung",f:"P_hyd = ρ·g·H·V̇ = Δp·V̇     P_Welle = P_hyd / η",in:[["V","Volumenstrom V̇","vflow","m³/h",10],["H","Förderhöhe H","len","m",20],["r","Dichte ρ","dens","kg/m³",1000],["eta","Pumpenwirkungsgrad η","pct","%",60]],
  out:[["Druckerhöhung Δp","press","bar",v=>v.r*9.80665*v.H],["Hydraulische Leistung","power","W",v=>v.r*9.80665*v.H*v.V],["Wellenleistung","power","kW",v=>v.r*9.80665*v.H*v.V/v.eta]]},
 {g:"Pumpen",t:"Förderhöhe ↔ Druck",f:"H = Δp / (ρ · g)",in:[["p","Druckdifferenz Δp","press","bar",1],["r","Dichte ρ","dens","kg/m³",1000]],out:[["Förderhöhe H","len","m",v=>v.p/(v.r*9.80665)]]},
 {g:"Hydrodynamik",t:"Prandtl-Rohr / Staudruckmessung",f:"v = √(2 · p_dyn / ρ)",in:[["p","Dynamischer Druck p_dyn","press","Pa",60],["r","Dichte ρ","dens","kg/m³",1.204]],out:[["Geschwindigkeit v","vel","m/s",v=>Math.sqrt(2*v.p/v.r)]]},
 {g:"Hydrodynamik",t:"Strömungswiderstand (c_w-Wert)",f:"F_W = c_w · A · ρ · v² / 2     P = F_W · v",in:[["cw","Widerstandsbeiwert c_w","num","–",0.3],["A","Stirnfläche A","area","m²",2.2],["v","Geschwindigkeit v","vel","km/h",120],["r","Dichte ρ","dens","kg/m³",1.204]],
  out:[["Widerstandskraft F_W","force","N",v=>v.cw*v.A*v.r*v.v**2/2],["Leistungsbedarf","power","kW",v=>v.cw*v.A*v.r*v.v**3/2]]}
];
function reCard(){
  const c=el("div",{class:"card"});c.dataset.g="Rohrströmung";c.dataset.s="reynolds zahl laminar turbulent viskosität rohrreibungszahl lambda strömungsart";
  c.append(el("div",{class:"grp"},"Rohrströmung"),el("h3",{},"Reynolds-Zahl & Strömungsart"),el("div",{class:"f"},"Re = ρ · v · d / η    laminar Re < 2300 · Übergang 2300 … 4000 · turbulent > 4000\nλ laminar = 64/Re   λ glatt turbulent (Blasius) = 0,316 / Re^0,25"));
  const pre=el("select");pre.append(el("option",{value:""},"Medium wählen …"));FLUIDS.forEach((f,i)=>pre.append(el("option",{value:i},f[0])));c.append(el("div",{class:"preset"},el("span"),pre));
  const num=(lab,v,u)=>{const i=el("input",{inputmode:"decimal",value:v});c.append(el("div",{class:"row"},el("label",{},lab),i,el("span",{},u)));return i};
  const r=num("Dichte ρ","998,2","kg/m³"),eta=num("Dyn. Viskosität η","1,002","mPa·s"),v=num("Geschwindigkeit v","1","m/s"),d=num("Innendurchmesser d","25","mm");
  const O=bxOut(c);O.add("re","Reynolds-Zahl Re","–");O.add("art","Strömungsart","");O.add("nu","Kin. Viskosität ν","mm²/s");O.add("la","Rohrreibungszahl λ (glattes Rohr)","–");
  const hint=el("div",{class:"hint"});c.append(hint);
  pre.addEventListener("change",()=>{if(pre.value==="")return;const f=FLUIDS[+pre.value];r.value=fmt(f[1]);eta.value=fmt(f[2]);calc()});
  function calc(){const R=parse(r.value),E=parse(eta.value)/1000,V=parse(v.value),D=parse(d.value)/1000;const Re=R*V*D/E;
    if(!isFinite(Re)){Object.values(O.o).forEach(x=>x.textContent="–");return}
    O.o.re.textContent=fmt(Math.round(Re));O.o.art.textContent=Re<2300?"laminar":Re<4000?"Übergangsbereich":"turbulent";O.o.nu.textContent=fmt(Math.round(E/R*1e8)/100);
    O.o.la.textContent=fmt(Math.round((Re<2300?64/Re:0.3164/Math.pow(Re,0.25))*10000)/10000);
    hint.textContent=Re<2300?"Geordnete Schichtströmung – Druckverlust steigt nur linear mit v.":Re<4000?"Unsicherer Bereich – für Auslegung besser als turbulent rechnen.":"Wirbelströmung – Druckverlust steigt etwa mit v². Für raue Rohre λ mit dem Druckverlust-Rechner (Colebrook) bestimmen."}
  [r,eta,v,d].forEach(e=>e.addEventListener("input",calc));calc();return c}
function stromTables(){const b=el("div");
  b.append(el("h2",{},"Stoffwerte Wasser (bei 1 bar)"),tbl(["t (°C)","ρ (kg/m³)","η (mPa·s)","ν (mm²/s)"],[[0,999.8,1.792,1.792],[10,999.7,1.307,1.307],[20,998.2,1.002,1.004],[30,995.7,0.798,0.801],[40,992.2,0.653,0.658],[50,988.0,0.547,0.554],[60,983.2,0.467,0.475],[80,971.8,0.355,0.365],[100,958.4,0.282,0.294]]));
  b.append(el("h2",{},"Stoffwerte Luft (trocken, 1013 hPa)"),tbl(["t (°C)","ρ (kg/m³)","η (µPa·s)","ν (mm²/s)"],[[-20,1.395,16.3,11.7],[0,1.293,17.2,13.3],[20,1.204,18.2,15.1],[40,1.127,19.1,17.0],[60,1.060,20.0,18.9],[100,0.946,21.8,23.0]]));
  b.append(el("h2",{},"Übliche Strömungsgeschwindigkeiten (Richtwerte)"),tbl(["Anwendung","v (m/s)"],[["Wasser Saugleitung Pumpe","0,5 – 1,0"],["Wasser Druckleitung","1,0 – 2,5"],["Heizung / Kaltwasser Verteilung","0,3 – 1,5"],["Hydraulik Saugleitung","0,5 – 1,5"],["Hydraulik Druckleitung","3 – 6"],["Hydraulik Rücklauf","2 – 4"],["Druckluft Verteilleitung","6 – 10"],["Lüftung Hauptkanal","4 – 8"],["Lüftung Zuluftauslass Raum","1 – 3"],["Absaugung Späne/Staub (Förderung)","18 – 25"]]));
  b.append(el("h2",{},"Widerstandsbeiwerte ζ (Richtwerte)"),tbl(["Formstück","ζ"],[["Bogen 90°, r/d = 1,5","0,3 – 0,4"],["Knie 90° scharfkantig","1,1 – 1,3"],["T-Stück Durchgang","0,3"],["T-Stück Abzweig","1,0 – 1,5"],["Kugelhahn offen","0,1"],["Absperrschieber offen","0,2 – 0,3"],["Ventil (Geradsitz) offen","3 – 6"],["Rückschlagklappe","1 – 2"],["Eintritt scharfkantig","0,5"],["Austritt ins Freie","1,0"]]));
  return b}

/* ---------------- Schweisstechnik: Rechner ---------------- */
const SIGW=[["S235 (DIN 18800: 0,95·240/1,1 ≈ 207)",207e6],["S355 (DIN 18800: 0,80·360/1,1 ≈ 262)",262e6],["S235 Maschinenbau statisch, vorsichtig (≈ 110)",110e6],["S355 Maschinenbau statisch, vorsichtig (≈ 170)",170e6]];
const KPROC=[["111 Lichtbogenhand (k = 0,8)",0.8],["131/135/136 MIG/MAG (k = 0,8)",0.8],["141 WIG (k = 0,6)",0.6],["15 Plasma (k = 0,6)",0.6],["12 Unterpulver (k = 1,0)",1]];
let FSW;function fswMake(){return[
 {g:"Berechnung",t:"Kehlnaht: Grobauslegung a-Mass",f:"a_min ≈ √t_max − 0,5   (Aufhärtung, mind. 2–3 mm)\na_max ≈ 0,7 · t_min einseitig  /  0,5 · t_min doppelseitig   (Verzug)",in:[["tmin","Dünneres Blech t_min","len","mm",10],["tmax","Dickeres Blech t_max","len","mm",20]],
  out:[["a_min","len","mm",v=>Math.max(0.002,Math.sqrt(v.tmax*1000)/1000-0.0005)],["a_max einseitig","len","mm",v=>0.7*v.tmin],["a_max doppelseitig","len","mm",v=>0.5*v.tmin]]},
 {g:"Berechnung",t:"Rechnerische Nahtlänge",f:"l_w = l − 2·a   (ohne Auslaufbleche, Endkrater)",in:[["l","Geschweisste Länge l","len","mm",100],["a","Nahtdicke a","len","mm",4]],out:[["Rechnerische Länge l_w","len","mm",v=>v.l-2*v.a]]},
 {g:"Berechnung",t:"Nahtquerschnitt & Zusatzwerkstoff Kehlnaht",f:"A ≈ a² · (1 + Überhöhung)    m = A · L · ρ    t = m / Abschmelzleistung",in:[["a","Nahtdicke a","len","mm",4],["L","Nahtlänge L","len","m",10],["u","Zuschlag Überhöhung/Spritzer","pct","%",15],["r","Dichte Schweissgut","dens","kg/m³",7850,MAT_RHO],["ab","Abschmelzleistung","mflow","kg/h",3]],
  out:[["Nahtquerschnitt A","area","mm²",v=>v.a**2*(1+v.u)],["Masse Schweissgut","mass","kg",v=>v.a**2*(1+v.u)*v.L*v.r],["Reine Lichtbogenzeit","time","min",v=>v.a**2*(1+v.u)*v.L*v.r/v.ab]]},
 {g:"Berechnung",t:"Nahtquerschnitt V-Naht",f:"A ≈ t² · tan(α/2) + b · t   (+ Decklagenüberhöhung)",in:[["t","Blechdicke t","len","mm",12],["a","Öffnungswinkel α","angle","°",60],["b","Stegabstand b","len","mm",2],["u","Zuschlag Überhöhung","pct","%",15],["L","Nahtlänge L","len","m",1],["r","Dichte Schweissgut","dens","kg/m³",7850,MAT_RHO]],
  out:[["Nahtquerschnitt A","area","mm²",v=>(v.t**2*Math.tan(v.a/2)+v.b*v.t)*(1+v.u)],["Masse Schweissgut","mass","kg",v=>(v.t**2*Math.tan(v.a/2)+v.b*v.t)*(1+v.u)*v.L*v.r],["Vergleich DV-Naht (Fläche halbiert)","area","mm²",v=>((v.t/2)**2*Math.tan(v.a/2)*2+v.b*v.t)*(1+v.u)]]},
 {g:"Werkstoff & Wärme",t:"Streckenenergie / Wärmeeinbringung",f:"E = U · I / v    Q = k · E   (EN 1011-1)",in:[["U","Spannung U","volt","V",24],["I","Strom I","amp","A",220],["v","Schweissgeschwindigkeit v","vel","mm/min",300],["k","Wirkungsgrad k","num","–",0.8,KPROC]],
  out:[["Streckenenergie E","linen","kJ/mm",v=>v.U*v.I/v.v],["Wärmeeinbringung Q","linen","kJ/mm",v=>v.k*v.U*v.I/v.v]]},
 {g:"Werkstoff & Wärme",t:"Längsschrumpfung (Abschätzung)",f:"ΔL ≈ 0,1 … 0,3 mm je m Nahtlänge",in:[["L","Nahtlänge L","len","m",3]],out:[["ΔL min","len","mm",v=>v.L*1e-4],["ΔL max","len","mm",v=>v.L*3e-4]]}
]}
function kehlCard(){
  const c=el("div",{class:"card"});c.dataset.g="Berechnung";c.dataset.s="kehlnaht spannungsnachweis nahtspannung tragfähigkeit schweissnaht festigkeit sigma tau din 18800 eurocode auslastung";
  c.append(el("div",{class:"grp"},"Berechnung"),el("h3",{},"Kehlnaht: Spannungsnachweis (Nennspannung)"));
  const fg=el("div",{class:"fig"});fg.innerHTML=sv(rc(30,60,200,14,"lf")+rc(118,14,24,46,"lf")+pa("M118,60 l-12,0 l12,-12z","af")+pa("M142,60 l12,0 l-12,-12z","af")+ln(112,54,104,46,"dm")+tx(98,44,"a")+fa(130,4,130,14,"F⊥",150,10)+fa(80,30,110,30,"F∥",80,24));c.append(fg);
  c.append(el("div",{class:"f"},"σ⊥ = F⊥ / Σ(a·l_w)   τ∥ = F∥ / Σ(a·l_w)   σ_w = √(σ⊥² + τ∥²) ≤ σ_w,zul"));
  const num=(lab,v,u)=>{const i=el("input",{inputmode:"decimal",value:v});c.append(el("div",{class:"row"},el("label",{},lab),i,el("span",{},u)));return i};
  const Fq=num("Kraft quer zur Naht F⊥","50","kN"),Fl=num("Kraft längs zur Naht F∥","0","kN"),a=num("Nahtdicke a","4","mm"),l=num("Nahtlänge je Naht l","100","mm"),n=num("Anzahl Nähte","2","–");
  const kr=el("select");[["Endkrater abziehen (l_w = l − 2a)",1],["Auslaufbleche / umlaufend (l_w = l)",0]].forEach(([t,v])=>kr.append(el("option",{value:v},t)));c.append(bxRow("Rechnerische Länge",kr,1));
  const ps=el("select");SIGW.forEach(([t,v])=>ps.append(el("option",{value:v},t)));c.append(bxRow("Grenzspannung σ_w,zul",ps,1));
  const O=bxOut(c);O.add("lw","Rechnerische Länge l_w","mm");O.add("A","Nahtfläche Σ(a·l_w)","mm²");O.add("s","σ⊥","N/mm²");O.add("t","τ∥","N/mm²");O.add("v","Vergleichswert σ_w","N/mm²");O.add("u","Auslastung","%");
  const h=el("div",{class:"hint"},"Nennspannungskonzept für statische Last. Grenzwerte nach DIN 18800-1 (Bemessungswert mit γ_M = 1,1) bzw. vorsichtige Maschinenbau-Richtwerte. Für Ermüdung FKM-Richtlinie, EN 1993-1-9 oder DVS 1612 verwenden.");c.append(h);
  function calc(){const A_=parse(a.value),L=parse(l.value),N=parse(n.value),lw=+kr.value?L-2*A_:L,Aw=N*A_*lw;const s=parse(Fq.value)*1000/Aw,t=parse(Fl.value)*1000/Aw,sv_=Math.sqrt(s*s+t*t),zul=+ps.value/1e6;
    O.o.lw.textContent=fmt(lw);O.o.A.textContent=fmt(Aw);O.o.s.textContent=fmt(Math.round(s*10)/10);O.o.t.textContent=fmt(Math.round(t*10)/10);O.o.v.textContent=fmt(Math.round(sv_*10)/10);
    const u=sv_/zul*100;O.o.u.textContent=isFinite(u)?fmt(Math.round(u))+(u>100?" ⚠":" ✓"):"–"}
  [Fq,Fl,a,l,n,kr,ps].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}
function iso5817Card(){
  const c=el("div",{class:"card"});c.dataset.g="Qualität & Prüfung";c.dataset.s="iso 5817 bewertungsgruppe kehlnahtdicke zu klein zu gross b c d grenzwert unregelmässigkeit 5213 5214";
  c.append(el("div",{class:"grp"},"Qualität & Prüfung"),el("h3",{},"ISO 5817: zulässige Kehlnahtdicke"),el("div",{class:"f"},"Zu kleine a (5213, nur kurze Unregelmässigkeit): C: h ≤ 0,3 + 0,1·a (max. 1 mm) · D: h ≤ 0,3 + 0,1·a (max. 2 mm) · B: nicht zulässig\nZu grosse a (5214): B: h ≤ 1 + 0,15·a (max. 3 mm) · C: h ≤ 1 + 0,2·a (max. 4 mm) · D: h ≤ 1 + 0,3·a (max. 5 mm)"));
  const a=el("input",{inputmode:"decimal",value:"3"}),g=el("select");["B","C","D"].forEach(x=>g.append(el("option",{value:x},"Bewertungsgruppe "+x)));g.value="C";
  c.append(el("div",{class:"row"},el("label",{},"Nenn-Nahtdicke a"),a,el("span",{},"mm")),bxRow("Bewertungsgruppe",g,1));
  const O=bxOut(c);O.add("min","Kleinste a (kurze Stelle)","mm");O.add("max","Grösste a (durchgehend)","mm");
  c.append(el("div",{class:"hint"},"Werte gelten für t > 3 mm. Die Untergrenze darf nur auf kurzer Länge auftreten – für die Festigkeitsrechnung die Nenn-Nahtdicke a verwenden. Normtext ISO 5817 (Tabelle 1) massgebend."));
  function calc(){const A_=parse(a.value),G=g.value;const lo=G==="B"?0:Math.min(0.3+0.1*A_,G==="C"?1:2),hi=Math.min(1+({B:0.15,C:0.2,D:0.3})[G]*A_,({B:3,C:4,D:5})[G]);
    O.o.min.textContent=fmt(Math.round((A_-lo)*100)/100)+(G==="B"?" (keine Unterschreitung)":"");O.o.max.textContent=fmt(Math.round((A_+hi)*100)/100)}
  [a,g].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}
function iso13920Card(){
  const c=el("div",{class:"card"});c.dataset.g="Toleranzen";c.dataset.s="iso 13920 allgemeintoleranz schweisskonstruktion abcd efgh geradheit ebenheit parallelität winkel länge bf";
  c.append(el("div",{class:"grp"},"Toleranzen"),el("h3",{},"Allgemeintoleranzen Schweisskonstruktion ISO 13920"),el("div",{class:"f"},"Zeichnungseintrag z. B. „ISO 13920 – BF“: B = Längen/Winkel mittel, F = Geradheit/Ebenheit/Parallelität mittel"));
  const N=el("input",{inputmode:"decimal",value:"3415"}),S=el("input",{inputmode:"decimal",value:"350"}),K=el("select"),G=el("select");
  [["A","A – fein"],["B","B – mittel"],["C","C – grob"],["D","D – sehr grob"]].forEach(([v,t])=>K.append(el("option",{value:v},t)));K.value="B";
  [["E","E – fein"],["F","F – mittel"],["G","G – grob"],["H","H – sehr grob"]].forEach(([v,t])=>G.append(el("option",{value:v},t)));G.value="F";
  c.append(el("div",{class:"row"},el("label",{},"Nennmass (Länge bzw. Bezugslänge)"),N,el("span",{},"mm")),el("div",{class:"row"},el("label",{},"Kürzerer Winkelschenkel"),S,el("span",{},"mm")),bxRow("Klasse Längen/Winkel",K,1),bxRow("Klasse Form/Lage",G,1));
  const O=bxOut(c);O.add("l","Längenmass","mm");O.add("w","Winkel","");O.add("wm","Winkel als Abweichung","mm/m");O.add("g","Geradheit/Ebenheit/Parallelität","mm");
  const LB=[2,30,120,400,1000,2000,4000,8000,12000,16000,20000,1e12];
  const LT={A:[1,1,1,2,3,4,5,6,7,8,9],B:[1,2,2,3,4,6,8,10,12,14,16],C:[1,3,4,6,8,11,14,18,21,24,27],D:[1,4,7,9,12,16,21,27,32,36,40]};
  const WT={A:["±20′","±15′","±10′",6,4.5,3],B:["±45′","±30′","±20′",13,9,6],C:["±1°","±45′","±30′",18,13,9],D:["±1°30′","±1°15′","±1°",26,22,18]};
  const GB=[30,120,400,1000,2000,4000,8000,12000,16000,20000,1e12],GT={E:[0.5,1,1.5,2,3,4,5,6,7,8],F:[1,1.5,3,4.5,6,8,10,12,14,16],G:[1.5,3,5.5,9,11,16,20,22,25,25],H:[2.5,5,9,14,18,26,32,36,40,40]};
  function calc(){const n=parse(N.value),s=parse(S.value);let i=LB.findIndex((x,j)=>j>0&&n<=x)-1;O.o.l.textContent=(n>=2&&i>=0)?"± "+LT[K.value][Math.min(i,10)]:"–";
    const wi=s<=400?0:s<=1000?1:2,w=WT[K.value];O.o.w.textContent=isFinite(s)?w[wi]:"–";O.o.wm.textContent=isFinite(s)?"± "+fmt(w[3+wi]):"–";
    const gi=GB.findIndex((x,j)=>j>0&&n<=x)-1;O.o.g.textContent=n>30&&gi>=0?fmt(GT[G.value][gi]):"–"}
  [N,S,K,G].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}
function cevCard(){
  const c=el("div",{class:"card"});c.dataset.g="Werkstoff & Wärme";c.dataset.s="kohlenstoffäquivalent cev cet vorwärmen vorwärmtemperatur en 1011-2 schweisseignung kaltriss wasserstoff";
  c.append(el("div",{class:"grp"},"Werkstoff & Wärme"),el("h3",{},"Kohlenstoffäquivalent & Vorwärmtemperatur"),el("div",{class:"f"},"CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15\nCET = C + (Mn+Mo)/10 + (Cr+Cu)/20 + Ni/40\nT_p = 697·CET + 160·tanh(d/35) + 62·HD^0,35 + (53·CET − 32)·Q − 328   (EN 1011-2, Verfahren B)"));
  const PRE=[["S235JR (typ.)",[0.12,0.6,0.05,0.02,0,0.05,0.1]],["S355J2 (typ.)",[0.16,1.4,0.05,0.02,0,0.05,0.1]],["C45 (typ.)",[0.45,0.65,0.2,0,0,0.1,0.1]],["42CrMo4 (typ.)",[0.42,0.75,1.05,0.22,0,0,0]],["P265GH (typ.)",[0.18,1.2,0.1,0.05,0,0.1,0.1]]];
  const ps=el("select");ps.append(el("option",{value:""},"Stahl wählen (Richtwerte) …"));PRE.forEach((p,i)=>ps.append(el("option",{value:i},p[0])));c.append(el("div",{class:"preset"},el("span"),ps));
  const num=(lab,v,u)=>{const i=el("input",{inputmode:"decimal",value:v});c.append(el("div",{class:"row"},el("label",{},lab),i,el("span",{},u)));return i};
  const E=[num("C","0,16","%"),num("Mn","1,4","%"),num("Cr","0,05","%"),num("Mo","0,02","%"),num("V","0","%"),num("Ni","0,05","%"),num("Cu","0,1","%")];
  const d=num("Blechdicke d","30","mm"),hd=num("Wasserstoffgehalt HD (ml/100 g)","5","–"),q=num("Wärmeeinbringung Q","1,2","kJ/mm");
  const O=bxOut(c);O.add("cev","CEV (IIW)","");O.add("cet","CET","");O.add("tp","Vorwärmtemperatur T_p","°C");O.add("b","Bewertung","");
  const h=el("div",{class:"hint"},"Gültig für CET 0,2–0,5, d 10–90 mm, HD 1–20, Q 0,5–4 kJ/mm. HD: basische Elektrode/Fülldraht trocken ≈ 5, Massivdraht MAG ≈ 2–5, rutil ≈ 10–15. Werte der Analyse aus dem Abnahmeprüfzeugnis (3.1) verwenden.");c.append(h);
  ps.addEventListener("change",()=>{if(ps.value==="")return;PRE[+ps.value][1].forEach((x,i)=>E[i].value=fmt(x));calc()});
  function calc(){const[C,Mn,Cr,Mo,V,Ni,Cu]=E.map(e=>parse(e.value));const cev=C+Mn/6+(Cr+Mo+V)/5+(Ni+Cu)/15,cet=C+(Mn+Mo)/10+(Cr+Cu)/20+Ni/40;
    const D=parse(d.value),H=parse(hd.value),Q_=parse(q.value);const tp=697*cet+160*Math.tanh(D/35)+62*Math.pow(H,0.35)+(53*cet-32)*Q_-328;
    O.o.cev.textContent=fmt(Math.round(cev*1000)/1000);O.o.cet.textContent=fmt(Math.round(cet*1000)/1000);O.o.tp.textContent=tp<=20?"keine nötig ("+fmt(Math.round(tp))+")":fmt(Math.round(tp/5)*5);
    O.o.b.textContent=cev<0.4?"gut schweissgeeignet":cev<=0.45?"bedingt – dicke Bleche vorwärmen":"Vorwärmen erforderlich"}
  [...E,d,hd,q].forEach(e=>e.addEventListener("input",calc));calc();return c}

/* ---------------- Schweisstechnik: Wissenskarten ---------------- */
const ul=a=>{const u=el("ul");a.forEach(x=>u.append(el("li",{},x)));return u};
function wisCard(g,t,s,...body){const c=el("div",{class:"card wide wis"});c.dataset.g=g;c.dataset.s=(g+" "+t+" "+s).toLowerCase();c.append(el("div",{class:"grp"},g),el("h3",{},t));body.forEach(b=>c.append(b));return c}
const SYM=(p)=>`<svg viewBox="0 0 40 24" width="40" height="24" class="sym">${p}</svg>`;
function symCell(p){const d=el("div");d.innerHTML=SYM(p);return d}
function schwWissen(){
  const W=[];
  W.push(wisCard("Prozesse","Schweissprozesse und Ordnungsnummern (ISO 4063)","autogen gas e-hand elektrode wig tig mag mig unterpulver plasma laser punktschweissen bolzen 111 135 141",
    tbl(["Prozess","Nr.","Typische Dicke","Wofür / Merkmale"],[["Gasschweissen (Autogen)","311","0,8 – 6 mm","Rohre, dünne Bleche, Reparatur, Flammrichten"],["Lichtbogenhand (E-Hand)","111","1,5 – 20 mm","einfache Geräte, alle Positionen, Montage und im Freien"],["WIG (TIG)","141","0,2 – 6 mm (meist 1–4)","fast alle Metalle, Qualitätsnähte, Rohr- und Behälterbau"],["MAG (Aktivgas)","135","ab 0,5 mm","un-, niedrig-, hochlegierter Stahl – meistgenutztes Verfahren"],["MIG (Inertgas)","131","ab 0,5 mm","Aluminium und andere NE-Metalle"],["Fülldraht MAG","136","ab ca. 3 mm","hohe Abschmelzleistung, Zwangslagen"],["Unterpulver (UP)","12","ab 3 mm","sehr hohe Leistung, Vorfertigung Schiff-, Stahl-, Behälterbau"],["Plasma","15","0,1 – 10 mm","wie WIG, aber konzentrierter, meist mechanisiert"],["Laserstrahl","52 (Hand 521)","µm – 100 mm (Hand ≈ 2–3 mm)","wenig Verzug, schnell, Spalt max. 0,15–0,2 mm"],["Widerstandspunkt","21","Dünnblech","Massenfertigung, Autoindustrie"],["Pressstumpf / Abbrennstumpf","25 / 24","bis 1 000 / 100 000 mm²","Drähte, Stäbe, Schienen"],["Bolzenschweissen","78","Blech ab ca. 1 mm","Bolzen ohne Bohrung, kurze Zeit, wenig Wärme"]]),
    el("div",{class:"hint"},"Erste Ziffer 1 = Lichtbogenverfahren, 13 = Metall-Schutzgas. Mechanisierungsgrad: WIG meist Handschweissen, MAG teilmechanisch (Draht wird automatisch gefördert). Auswahl nach Werkstoff, Dicke, Position, Stückzahl, Zugänglichkeit, Anforderungen und Wirtschaftlichkeit.")));
  W.push(wisCard("Prozesse","Praxistipps WIG / MAG / Laser","anlauffarben formieren beizen brenneranstellung kontaktrohrabstand schweissgeschwindigkeit",ul([
    "CrNi-Stahl: Anlauffarben immer entfernen (bürsten, beizen, glasperlstrahlen), sonst bildet sich keine Passivschicht – die Naht rostet trotzdem.","Beizreste vollständig abspülen, sie verursachen sonst ebenfalls Rost.","Formieren (Schutzgas auf der Wurzelseite) verhindert Oxidation bei hochlegierten Stählen.",
    "MAG von Hand: ca. 40–60 cm/min, mechanisiert 1–1,5 m/min (Kehlnaht). Langsamer = tieferer Einbrand, bis das Schmelzbad vorläuft.","Brenneranstellung stechend/neutral/schleppend verändert Einbrand und Nahtform.","Kontaktrohrabstand: kleiner Strom 10–15 mm, grosser Strom 15–20 mm.",
    "Laser-Handschweissen: Bauteil muss lasergerecht konstruiert sein (technischer Nullspalt), Laserschutzklasse 4, Schutzkabine und Laserschutzbeauftragter nötig."])));
  W.push(wisCard("Nahtarten & Symbole","Stossarten und Nahtarten","stumpfstoss t-stoss eckstoss überlappstoss kreuzstoss schrägstoss stumpfnaht kehlnaht flachkehlnaht wölbkehlnaht hohlkehlnaht",
    tbl(["Stossart","Beschreibung"],[["Stumpfstoss","Teile liegen in einer Ebene stirnseitig gegeneinander"],["T-Stoss","ein Teil steht rechtwinklig auf dem anderen"],["Kreuzstoss","zwei Teile stehen sich auf einem dritten gegenüber"],["Eckstoss","zwei Teile bilden eine Ecke"],["Überlappstoss","Teile liegen parallel übereinander"],["Schrägstoss","ein Teil steht schräg auf dem anderen"]]),
    tbl(["Nahtart","Winkel der Teile","Hinweis"],[["Stumpfnaht","135° – 180°","bester Kraftfluss, durchgeschweisst a = t"],["Kehlnaht","30° – 135°","einfach, aber Kerbe an der Wurzel"]]),
    tbl(["Kehlnahtform","Zusatzwerkstoff","Kerbwirkung"],[["Flachkehlnaht","optimal","gering – Standard"],["Wölbkehlnaht (konvex)","hoch","stark am Nahtübergang – vermeiden"],["Hohlkehlnaht (konkav)","mittel","sehr gering – ideal bei Ermüdung"]]),
    el("div",{class:"hint"},"a-Mass = Höhe des einbeschriebenen gleichschenkligen Dreiecks, vom Wurzelpunkt gemessen. MAG bis ca. a6 einlagig, ab a7 mehrlagig (3 Raupen). Eine DV-Naht braucht nur ca. die Hälfte des Nahtvolumens einer V-Naht.")));
  W.push(wisCard("Nahtarten & Symbole","Schweisspositionen (ISO 6947)","pa pb pc pd pe pf pg wannenlage horizontal quer überkopf steigend fallend zwangslage",
    tbl(["Kurzzeichen","Position","Hinweis"],[["PA","Wannenlage","höchster Strom möglich – am wirtschaftlichsten"],["PB","Horizontal (Kehlnaht)","sehr häufig für Kehlnähte"],["PC","Querposition","Naht waagrecht an senkrechter Wand"],["PD","Horizontal-Überkopf","Kehlnaht über Kopf"],["PE","Überkopf","schwierig"],["PF","Steigend","von unten nach oben"],["PG","Fallend","von oben nach unten – Fallnaht"],["H-L045 / J-L045","Rohr 45° steigend / fallend","Rohrprüfungen"]]),
    el("div",{class:"hint"},"Alles ausser PA/PB gilt als Zwangslage: geringerer Strom, langsamer, teurer. Bauteile möglichst so konstruieren, dass in Wannenlage geschweisst werden kann.")));
  const S=[["I-Naht",'<line x1="16" y1="4" x2="16" y2="20"/><line x1="24" y1="4" x2="24" y2="20"/>'],["V-Naht",'<polyline points="10,4 20,20 30,4"/>'],["HV-Naht",'<line x1="16" y1="4" x2="16" y2="20"/><line x1="16" y1="20" x2="28" y2="4"/>'],["Y-Naht",'<polyline points="10,4 20,14 30,4"/><line x1="20" y1="14" x2="20" y2="20"/>'],
    ["HY-Naht",'<line x1="16" y1="4" x2="16" y2="20"/><line x1="16" y1="14" x2="28" y2="4"/>'],["U-Naht",'<path d="M10,4 Q10,18 20,18 Q30,18 30,4"/><line x1="20" y1="18" x2="20" y2="21"/>'],["Kehlnaht",'<polyline points="14,4 14,20 30,20 14,4"/>'],["Gegenlage",'<path d="M10,18 Q20,4 30,18"/>'],
    ["Lochnaht",'<rect x="12" y="6" width="16" height="12"/>'],["Punktnaht",'<circle cx="20" cy="12" r="6"/>'],["Liniennaht",'<circle cx="20" cy="12" r="6"/><line x1="8" y1="9" x2="32" y2="9"/><line x1="8" y1="15" x2="32" y2="15"/>'],["Steilflankennaht",'<line x1="14" y1="4" x2="16" y2="20"/><line x1="26" y1="4" x2="24" y2="20"/>']];
  const ZS=[["flach (eben)",'<line x1="8" y1="12" x2="32" y2="12"/>'],["konvex (gewölbt)",'<path d="M8,16 Q20,2 32,16"/>'],["konkav (hohl)",'<path d="M8,6 Q20,20 32,6"/>'],["Nahtübergänge kerbfrei",'<path d="M6,16 Q12,6 20,10 Q28,6 34,16"/>'],["ringsum geschweisst",'<circle cx="20" cy="12" r="7"/>'],["Montagenaht (Baustelle)",'<line x1="14" y1="22" x2="14" y2="2"/><polygon points="14,2 30,7 14,12"/>'],["Schweissbadsicherung bleibt",'<rect x="10" y="6" width="20" height="12"/><text x="20" y="16" font-size="9" text-anchor="middle" stroke="none" fill="currentColor">M</text>'],["Schweissbadsicherung entfernt",'<rect x="8" y="6" width="24" height="12"/><text x="20" y="16" font-size="9" text-anchor="middle" stroke="none" fill="currentColor">MR</text>']];
  const st=el("table");st.append(el("tr",{},el("th",{},"Grundsymbol"),el("th",{},"Bezeichnung"),el("th",{},"Zusatzsymbol"),el("th",{},"Bedeutung")));
  for(let i=0;i<S.length;i++){const z=ZS[i];st.append(el("tr",{},el("td",{},symCell(S[i][1])),el("td",{},S[i][0]),el("td",{},z?symCell(z[1]):""),el("td",{},z?z[0]:"")))}
  W.push(wisCard("Nahtarten & Symbole","Schweisssymbole (ISO 2553, System A)","iso 2553 grundsymbol zusatzsymbol bezugslinie pfeillinie strichlinie gabel bemassung pfeilseite gegenseite",st,
    el("h4",{},"So wird gelesen"),ul(["Doppelte Bezugslinie: Volllinie + Strichlinie. Symbol auf der Volllinie = Naht auf der Pfeilseite, auf der Strichlinie = Gegenseite.","Symmetrische beidseitige Nähte: Strichlinie weglassen.","Querschnittsmass (a, s, z) links vom Symbol, Nahtlänge rechts. Keine Länge = durchgehend über den ganzen Stoss.","Kehlnaht: „a5“ = Nahtdicke 5 mm, „z7“ = Schenkellänge 7 mm – immer den Buchstaben schreiben.","Unterbrochene Naht: n × l (e) – Anzahl × Länge (Abstand), versetzt mit Z-Zeichen.","Pfeillinie abknicken und zum vorzubereitenden Teil zeigen, wenn nur ein Teil angefast wird (HV, HY).","Fähnchen = Montagenaht, Kreis = ringsum."]),
    el("h4",{},"Gabel am Ende der Bezugslinie"),ul(["Schweissprozess (z. B. 135)","Bewertungsgruppe nach ISO 5817 (B, C, D)","Schweissposition (z. B. PB)","Schweisszusatz (z. B. ISO 14341-A G 42 4 M21 3Si1)","Geschlossene Gabel: Verweis auf eine Anweisung, z. B. WPS-Nr."]),
    el("div",{class:"hint"},"Beispiel: V-Naht s5, 4 × 60 (40), Gabel 111 / B / PA / E 51 32 RR 8 → gewölbte V-Naht 5 mm, 4 Abschnitte à 60 mm mit 40 mm Lücke, E-Hand, Bewertungsgruppe B, Wannenlage.")));
  W.push(wisCard("Qualität & Prüfung","Bewertungsgruppen ISO 5817","bewertungsgruppe b c d qualität unregelmässigkeit iso 5817",
    tbl(["Gruppe","Anforderung","Typische Anwendung"],[["B","hoch","dynamisch hoch beanspruchte Teile, Schweisserprüfung (immer B)"],["C","mittel","häufigste Wahl im Maschinen- und Stahlbau"],["D","niedrig","untergeordnete, gering beanspruchte Teile"]]),
    el("div",{class:"hint"},"Die Gruppe kann für eine einzelne Naht oder die ganze Baugruppe gelten (Zeichnung, Schriftfeld oder Nahtliste). Höhere Gruppe = höhere Kosten (Zeit, Prüfung). Erst wenn eine Unregelmässigkeit die Grenze der Gruppe überschreitet, ist sie ein Fehler.")));
  W.push(wisCard("Qualität & Prüfung","Unregelmässigkeiten (ISO 6520-1)","risse poren bindefehler einbrandkerbe schlacke wurzelkerbe nahtüberhöhung spritzer zündstelle endkrater",
    tbl(["Gruppe","Art","Beispiele"],[["1","Risse","Längs-, Quer-, Endkraterrisse"],["2","Hohlräume","Poren, Porennester, Gaskanäle, Lunker"],["3","Feste Einschlüsse","Schlacke, Oxide, Fremdmetall (Wolfram)"],["4","Bindefehler / ungenügende Durchschweissung","Flanken-, Lagen-, Wurzelbindefehler"],["5","Form- und Massabweichungen","Einbrandkerbe, Nahtüberhöhung, Wurzelüberhöhung, Kantenversatz, zu kleines/grosses a"],["6","Sonstige","Zündstellen, Spritzer, Anlauffarben"]]),
    el("div",{class:"hint"},"Innere Fehler (Bindefehler, Poren, Schlacken) wirken wie innere Kerben; äussere Kerben entstehen am Nahtübergang. Eine Stumpfnaht mit Kerben kann die Spannung lokal etwa verdoppeln – Überschleifen entfernt die äussere Kerbe.")));
  W.push(wisCard("Qualität & Prüfung","Zerstörungsfreie Prüfung (ZfP)","zfp sichtprüfung vt eindringprüfung pt magnetpulver mt wirbelstrom et durchstrahlung rt ultraschall ut ct iso 17637",
    tbl(["Verfahren","Kürzel","Findet","Hinweis"],[["Sichtprüfung","VT","Oberflächenfehler, Form, Kerben, Spritzer","immer zuerst, ISO 17637, ≥ 500 lx, ausgebildeter Prüfer"],["Eindringprüfung","PT","offene Oberflächenrisse","alle nicht porösen Werkstoffe"],["Magnetpulverprüfung","MT","Risse an/nahe Oberfläche","nur ferromagnetische Stähle"],["Wirbelstromprüfung","ET","Oberflächenrisse","auch durch Beschichtung"],["Durchstrahlung","RT","Poren, Schlacken, Bindefehler im Volumen","Film oder digital, Strahlenschutz"],["Ultraschall","UT","Bindefehler, Risse im Volumen","Impuls-Echo, TOFD, Phased Array"],["Computertomographie","CT","3D-Bild des Inneren","kleine Bauteile, teuer"]]),
    el("div",{class:"hint"},"Nach EN 1090 und EN 15085: 100 % Sichtprüfung aller Nähte, weitere ZfP nach Ausführungs-/Prüfklasse.")));
  W.push(wisCard("Qualität & Prüfung","Qualitätssicherung und Normen","iso 3834 iso 9606 iso 14731 iwe iwt iws iwp wps wpqr en 1090 exc en 15085 ad 2000 schweissaufsicht schweisserprüfung",
    tbl(["Thema","Norm","Kurz erklärt"],[["Betrieb, Qualitätsanforderungen","ISO 3834-2 / -3 / -4","umfassend / Standard / elementar"],["Schweisserprüfung Stahl","ISO 9606-1","Prüfstück nach Gruppe B, Verlängerung alle 2–3 Jahre"],["Bediener mechanisiert","ISO 14732",""],["Schweissaufsicht","ISO 14731","IWP Praktiker · IWS Fachmann · IWT Techniker · IWE Fachingenieur"],["Schweissanweisung","ISO 15609 (WPS)","Parameter, Nahtvorbereitung, Zusatz"],["Verfahrensprüfung","ISO 15614 (WPQR)","Nachweis, dass die WPS funktioniert"],["Nahtvorbereitung","ISO 9692-1",""],["Stahl- und Alu-Tragwerke","EN 1090","Ausführungsklassen EXC1 – EXC4, WPK, Schweissplan"],["Schienenfahrzeuge","EN 15085","Zertifizierungsstufen CL1 – CL4"],["Druckbehälter","AD 2000 / EN 13445",""]]),
    el("h4",{},"EN 1090 – Ausführungsklassen (vereinfacht)"),tbl(["Klasse","Typisch"],[["EXC1","einfache, ruhend belastete Bauteile bis S275 (z. B. kleine Hallen, Treppen in Wohnhäusern, Geländer, Carports)"],["EXC2","Normalfall im Stahlbau bis S700, auch ermüdungsbeansprucht"],["EXC3","Brücken, Kranbahnen, hohe Türme/Masten, Stadiondächer, Hochhäuser"],["EXC4","EXC3 mit extremen Versagensfolgen (z. B. Brücken über dichter Besiedlung)"]]),
    el("div",{class:"hint"},"Maschinenbau ist meist ungeregelt, Stahlbau, Schienenfahrzeuge und Druckbehälter sind geregelt. Qualität lässt sich nicht hineinprüfen – sie muss in Konstruktion und Fertigung entstehen.")));
  W.push(wisCard("Werkstoff & Wärme","Gefüge, Eigenspannungen und Verzug","wärmeeinflusszone wez martensit aufhärtung grobkorn eigenspannung verzug schrumpfung längsschrumpfung querschrumpfung winkelschrumpfung spannungsarmglühen",ul([
    "Wärmeeinflusszone (WEZ): Grobkorn (spröde), Feinkorn (zäh), bei schneller Abkühlung Martensit (hart, spröde, rissanfällig).","Gegenmassnahmen: schweissgeeignete Werkstoffe, Vorwärmen, passende Streckenenergie, langsame gleichmässige Abkühlung, Spannungsarmglühen.",
    "Schrumpfarten: Längsschrumpfung (ca. 0,1–0,3 mm/m), Querschrumpfung, Winkelschrumpfung; Dickenschrumpfung bis ca. 50 mm ohne Bedeutung.","Verzug und Eigenspannungen hängen zusammen: Wird Verzug verhindert (Einspannen), steigen die Eigenspannungen – und umgekehrt.","Eigenspannungen erreichen schnell die Streckgrenze (≈ 400 MPa) und können die Lebensdauer stark senken.",
    "Strategien: so wenig Nähte wie möglich, Sektionsbauweise, symmetrisch und pendelnd schweissen, Schweissfolgeplan, Vorspannen/Gegenbiegen."])));
  W.push(wisCard("Gestaltung","Konstruktionsregeln für Schweissteile","gestaltung konstruktion fertigungsgerecht beanspruchungsgerecht kraftfluss kerbe steifigkeitssprung wurzel zugbereich behälter stutzen nahtkreuzung",
    el("h4",{},"Fertigungsgerecht"),ul(["Einbrandtiefe nutzen, a-Mass und Öffnungswinkel klein halten","Möglichst in der Werkstatt schweissen – Montagenähte sind teurer und fehleranfälliger","Gute Zugänglichkeit, möglichst Wannenlage PA","Halbzeuge und abgekantete Bleche statt vieler Einzelteile und Nähte"]),
    el("h4",{},"Beanspruchungsgerecht"),ul(["Keine Guss-, Schraub- oder Nietkonstruktion nachahmen","Kerben und Steifigkeitssprünge vermeiden (Enden auslaufen lassen, abrunden)","Ungestörter Kraftfluss: Stumpfnaht vor Kehlnaht","Nähte in gering beanspruchte Zonen legen, keine Quernaht in die höchste Zugzone","Nahtwurzel nicht auf die Zugseite legen – Kehlnähte möglichst doppelseitig","Biegung: Material in Zug- und Druckzone · Torsion: geschlossene Profile"]),
    el("h4",{},"Behälter, Apparate, Rohrleitungen"),ul(["Stumpfnähte vor Kehl- und Überlappnähten","Keine Bohrungen/Stutzen dicht an Längs- und Rundnähten, Längsnähte versetzen (keine Nahtkreuzungen)","Unterschiedliche Wanddicken mit stetigem Übergang (Abschrägung) verbinden","Ecken von Pratzen und Anbauteilen abrunden"]),
    el("div",{class:"hint"},"Die beste Schweisskonstruktion ist die mit den wenigsten Schweissnähten.")));
  W.push(wisCard("Gestaltung","Checkliste Schweisszeichnung","zeichnung angaben checkliste schadensfall iso 2553 iso 9692 iso 9013 iso 5817 iso 13920 zfp",ul([
    "Jede Naht mit Symbol nach ISO 2553: Art, a-Mass, Länge, Seite","Nahtvorbereitung nach ISO 9692 bzw. WPS","Bewertungsgruppe ISO 5817 (meist C)","Allgemeintoleranzen ISO 13920 (meist BF) – Widersprüche zu ISO 2768 vermeiden","Brennschnittqualität ISO 9013 (z. B. 332)","Werkstoff und Schweisszusatz",
    "Prüfumfang ZfP (VT, ggf. MT/PT/UT/RT) und Arbeitsproben","Geregelter Bereich? EN 1090 / EN 15085 / AD 2000 in Bestellung und Zeichnung nennen"]),
    el("div",{class:"hint"},"Häufigste Schadensursachen: Bindefehler und fehlende Nahtvorbereitung, ungenügende Zeichnungsangaben (z. B. nur „alle Kehlnähte a5“), Ermüdungsrisse an Steifigkeitssprüngen und Quernähten in Zugzonen.")));
  W.push(wisCard("Toleranzen","Thermisches Schneiden ISO 9013","iso 9013 brennschneiden laserschneiden plasmaschneiden rechtwinkligkeit rautiefe rz5 toleranzklasse 332",
    tbl(["Angabe","Bedeutung"],[["ISO 9013 – 3 3 2","Beispiel: Rechtwinkligkeitsbereich 3, Rautiefenbereich 3, Toleranzklasse 2"],["1. Ziffer u","Rechtwinkligkeits- bzw. Neigungstoleranz (Bereich 1 = sehr gut … 5)"],["2. Ziffer Rz5","gemittelte Rautiefe der Schnittfläche (Bereich 1 … 4)"],["3. Ziffer","Toleranzklasse der Masse (1 = eng, 2 = weit)"]]),
    el("div",{class:"hint"},"Zusätzlich beschreibbar: Rillennachlauf, Anschmelzen der Oberkante, Bart an der Unterkante. Bei EN 1090 die Aufhärtung an Schnittkanten beachten.")));
  return W}

/* ---------------- Einbau ---------------- */
function stromInit(){
  FSW=fswMake();
  Object.assign(Q,{linen:{n:"Streckenenergie",u:{"kJ/mm":1e6,"kJ/cm":1e5,"J/mm":1e3,"J/m":1}},volt:{n:"Spannung",u:{"V":1,"kV":1e3}},amp:{n:"Stromstärke",u:{"A":1,"kA":1e3}}});
  const FL=["Hydrostatischer Druck","Auftrieb (Archimedes)","Hydraulische Presse"],FD=["Kontinuität (Querschnittsänderung)","Ausfluss aus Behälter (Torricelli)","Bernoulli (Druck ↔ Geschwindigkeit)"],FR=["Strömungsgeschwindigkeit im Rohr","Benötigter Rohr-Innendurchmesser"];
  const isFluid=d=>d.g==="Fluidmechanik";
  FS.push(...F.mech.filter(isFluid).map(d=>Object.assign(d,{g:FL.includes(d.t)?"Hydrostatik":FD.includes(d.t)?"Hydrodynamik":FR.includes(d.t)?"Rohrströmung":"Pneumatik & Hydraulik"})));
  F.mech=F.mech.filter(d=>!isFluid(d));
  const lv=FB.fert.find(d=>d.t.startsWith("Pneumatik: Luftverbrauch"));if(lv){lv.g="Pneumatik & Hydraulik";FS.push(lv)}
  const kn=FB.fert.find(d=>d.t.startsWith("Kehlnaht"));FB.fert=FB.fert.filter(d=>d!==lv&&d!==kn);
  const order=["Grundlagen","Hydrostatik","Hydrodynamik","Rohrströmung","Pumpen","Pneumatik & Hydraulik"];FS.sort((a,b)=>order.indexOf(a.g)-order.indexOf(b.g));
}
function stromBuild(){
  const mk=d=>{const c=card(d);c.dataset.g=d.g;return c};
  const gs=document.getElementById("g-strom");
  LERN.forEach(L=>gs.append(lernCard(L)));
  FS.forEach(d=>gs.append(mk(d)));
  const rc_=reCard();const firstPipe=[...gs.children].find(c=>c.dataset.g==="Rohrströmung");gs.insertBefore(rc_,firstPipe||null);
  // bestehende Rechner aus „Berechnungen“ hierher verschieben
  const gc=document.getElementById("g-calc");
  [...gc.querySelectorAll(":scope > .card")].forEach(c=>{const t=(c.querySelector("h3")||{}).textContent||"";
    if(t.startsWith("Druckverlust")){c.dataset.g="Rohrströmung";gs.insertBefore(c,rc_.nextSibling)}
    else if(t.startsWith("Absaugung")||t.startsWith("Windlast")){c.dataset.g="Lüftung & Wind";gs.append(c)}});
  document.getElementById("p-strom").append(stromTables());
  // Schweisstechnik
  const gw=document.getElementById("g-schw");
  [kehlCard(),...FSW.filter(d=>d.g==="Berechnung").map(mk),iso5817Card(),iso13920Card(),...FSW.filter(d=>d.g!=="Berechnung").map(mk),cevCard(),...schwWissen()].forEach(c=>gw.append(c));
  ["strom","schw"].forEach(id=>buildChips(document.getElementById("g-"+id),document.getElementById("p-"+id)));
  // Schweissnaht-Tabelle aus Fertigung entfernen (jetzt im Reiter Schweisstechnik)
  document.querySelectorAll("#p-fert h2").forEach(h=>{if(h.textContent.startsWith("Schweissnähte")){const n=h.nextElementSibling;h.remove();if(n)n.remove()}});
}
