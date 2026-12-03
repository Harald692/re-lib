"use strict";
/* =====================================================================
   re.lib – AUSBAU „Bibliothek“
   Gliederung angelehnt an Böge (Formeln und Tabellen zur Technischen Mechanik)
   und Tabellenbuch Metall (Europa-Lehrmittel). Inhalte: eigene Formeln und
   Normwerte (ISO/DIN/VDI), keine Übernahme aus den Büchern.
   ===================================================================== */
const D2R=Math.PI/180;
const MU_PRE=[["Stahl/Stahl trocken – Haft",0.15],["Stahl/Stahl trocken – Gleit",0.10],["Stahl/Stahl geschmiert",0.05],["Stahl/Grauguss",0.18],["Stahl/Bronze",0.10],["Stahl/PTFE",0.04],["Stahl/PA",0.30],["Gummi/Asphalt trocken",0.7],["Holz/Holz",0.4],["Bremsbelag/Stahl",0.4]];
const E_PRE=[["Stahl",210e9],["Edelstahl",200e9],["Aluminium",70e9],["Grauguss",110e9],["Kupfer",120e9],["Titan",110e9]];
const G_PRE=[["Stahl",81e9],["Edelstahl",77e9],["Aluminium",26e9],["Federstahl",81.5e9],["Kupfer",45e9]];
const VC_DREH=[["Stahl unleg. – HM",200/60],["Stahl leg./vergütet – HM",150/60],["Edelstahl – HM",140/60],["Grauguss – HM",180/60],["Aluminium – HM",500/60],["Messing – HM",250/60],["Stahl – HSS",30/60]];
const KC_PRE=[["Baustahl S235 (≈ 1800)",1800e6],["Vergütungsstahl C45 (≈ 2100)",2100e6],["Legiert 42CrMo4 (≈ 2400)",2400e6],["Edelstahl 1.4301 (≈ 2500)",2500e6],["Grauguss (≈ 1100)",1100e6],["Aluminium (≈ 800)",800e6],["Messing (≈ 900)",900e6]];
const TAU_B=[["S235 (τ_aB ≈ 0,8·R_m ≈ 340)",340e6],["S355 (≈ 440)",440e6],["DC01 (≈ 260)",260e6],["Edelstahl 1.4301 (≈ 480)",480e6],["Aluminium 5754 (≈ 160)",160e6],["Kupfer (≈ 200)",200e6]];

/* ---------------- Formelkarten (Aufbau wie F.mech) ---------------- */
let FB;function fbMake(){return{
mech:[
 // Statik
 {g:"Statik",t:"Kraftzerlegung",f:"F_x = F·cos α    F_y = F·sin α",in:[["F","Kraft F","force","N",1000],["a","Winkel α zur x-Achse","angle","°",30]],out:[["F_x","force","N",v=>v.F*Math.cos(v.a)],["F_y","force","N",v=>v.F*Math.sin(v.a)]]},
 {g:"Statik",t:"Resultierende zweier Kräfte",f:"F_R = √(F₁² + F₂² + 2·F₁·F₂·cos α)",in:[["F1","Kraft F₁","force","N",500],["F2","Kraft F₂","force","N",800],["a","Winkel α zwischen F₁ und F₂","angle","°",60]],
  out:[["Resultierende F_R","force","N",v=>Math.sqrt(v.F1**2+v.F2**2+2*v.F1*v.F2*Math.cos(v.a))],["Winkel F_R zu F₁","angle","°",v=>Math.atan2(v.F2*Math.sin(v.a),v.F1+v.F2*Math.cos(v.a))]]},
 {g:"Statik",t:"Moment / Hebelgesetz",f:"M = F · l     F₁·l₁ = F₂·l₂",in:[["F1","Kraft F₁","force","N",200],["l1","Hebelarm l₁","len","mm",500],["l2","Hebelarm l₂","len","mm",100]],out:[["Moment M","torque","Nm",v=>v.F1*v.l1],["Gegenkraft F₂","force","N",v=>v.F1*v.l1/v.l2]]},
 {g:"Statik",t:"Lagerkräfte Träger auf 2 Stützen",f:"F_A = F·(l − a)/l     F_B = F·a/l",in:[["F","Kraft F","force","kN",10],["l","Stützweite l","len","mm",2000],["a","Abstand Kraft von A","len","mm",600]],out:[["Lagerkraft F_A","force","kN",v=>v.F*(v.l-v.a)/v.l],["Lagerkraft F_B","force","kN",v=>v.F*v.a/v.l],["Max. Moment (unter F)","torque","Nm",v=>v.F*v.a*(v.l-v.a)/v.l]]},
 {g:"Statik",t:"Schiefe Ebene",f:"F_H = F_G·sin α   F_N = F_G·cos α   F_Zug,auf = F_G·(sin α + μ·cos α)",in:[["m","Masse m","mass","kg",100],["a","Neigungswinkel α","angle","°",20],["mu","Reibungszahl μ","num","–",0.1,MU_PRE]],
  out:[["Hangabtriebskraft F_H","force","N",v=>v.m*9.80665*Math.sin(v.a)],["Normalkraft F_N","force","N",v=>v.m*9.80665*Math.cos(v.a)],["Zugkraft aufwärts","force","N",v=>v.m*9.80665*(Math.sin(v.a)+v.mu*Math.cos(v.a))],["Haltekraft abwärts (≥ 0)","force","N",v=>Math.max(0,v.m*9.80665*(Math.sin(v.a)-v.mu*Math.cos(v.a)))]]},
 // Reibung
 {g:"Reibung",t:"Haft- und Gleitreibung",f:"F_R = μ · F_N",in:[["N","Normalkraft F_N","force","N",1000],["mu","Reibungszahl μ","num","–",0.15,MU_PRE]],out:[["Reibkraft F_R","force","N",v=>v.mu*v.N],["Reibwinkel ρ = arctan μ","angle","°",v=>Math.atan(v.mu)]]},
 {g:"Reibung",t:"Seilreibung (Euler-Eytelwein)",f:"F₁ = F₂ · e^(μ·α)   (F₁ = Zugseite, α im Bogenmass)",in:[["F2","Lastseite F₂","force","N",1000],["mu","Reibungszahl μ","num","–",0.25,MU_PRE],["a","Umschlingungswinkel α","angle","°",180]],out:[["Zugkraft F₁ (Last heben)","force","N",v=>v.F2*Math.exp(v.mu*v.a)],["Haltekraft (Last halten)","force","N",v=>v.F2*Math.exp(-v.mu*v.a)],["Faktor e^(μα)","num","–",v=>Math.exp(v.mu*v.a)]]},
 {g:"Reibung",t:"Rollreibung",f:"F_R = f · F_N / r    (f = Hebelarm der Rollreibung)",in:[["N","Normalkraft F_N","force","N",5000],["f","Hebelarm f (Stahl/Stahl ≈ 0,5 mm)","len","mm",0.5],["r","Radius r","len","mm",100]],out:[["Rollwiderstand F_R","force","N",v=>v.f*v.N/v.r]]},
 {g:"Reibung",t:"Bewegungsgewinde (Spindel)",f:"M = F·d₂/2·tan(φ ± ρ′)   tan φ = P/(π·d₂)   ρ′ = arctan(μ / cos(β/2))",in:[["F","Axialkraft F","force","kN",10],["d2","Flankendurchmesser d₂","len","mm",18],["P","Steigung P (Ph)","len","mm",4],["mu","Reibungszahl μ","num","–",0.1,MU_PRE],["b","Flankenwinkel β (Tr = 30°)","angle","°",30]],
  out:[["Moment Heben","torque","Nm",v=>v.F*v.d2/2*Math.tan(Math.atan(v.P/(Math.PI*v.d2))+Math.atan(v.mu/Math.cos(v.b/2)))],["Moment Senken","torque","Nm",v=>v.F*v.d2/2*Math.tan(Math.atan(v.mu/Math.cos(v.b/2))-Math.atan(v.P/(Math.PI*v.d2)))],
   ["Wirkungsgrad Heben η","pct","%",v=>Math.tan(Math.atan(v.P/(Math.PI*v.d2)))/Math.tan(Math.atan(v.P/(Math.PI*v.d2))+Math.atan(v.mu/Math.cos(v.b/2)))],["Selbsthemmung (φ < ρ′)","num","–",v=>Math.atan(v.P/(Math.PI*v.d2))<Math.atan(v.mu/Math.cos(v.b/2))?1:0]]},
 // Kinematik & Dynamik
 {g:"Kinematik & Dynamik",t:"Gleichmässig beschleunigte Bewegung",f:"v = v₀ + a·t    s = v₀·t + a·t²/2",in:[["v0","Anfangsgeschw. v₀","vel","m/s",0],["a","Beschleunigung a","acc","m/s²",2],["t","Zeit t","time","s",5]],out:[["Endgeschwindigkeit v","vel","m/s",v=>v.v0+v.a*v.t],["Weg s","len","m",v=>v.v0*v.t+v.a*v.t**2/2]]},
 {g:"Kinematik & Dynamik",t:"Bremsweg / Beschleunigungsweg",f:"s = (v² − v₀²) / (2·a)    t = (v − v₀)/a",in:[["v0","Anfangsgeschw. v₀","vel","km/h",50],["v","Endgeschw. v","vel","km/h",0],["a","Verzögerung (Betrag)","acc","m/s²",6]],out:[["Weg s","len","m",v=>Math.abs(v.v0**2-v.v**2)/(2*v.a)],["Zeit t","time","s",v=>Math.abs(v.v0-v.v)/v.a]]},
 {g:"Kinematik & Dynamik",t:"Freier Fall",f:"t = √(2h/g)    v = √(2·g·h)",in:[["h","Fallhöhe h","len","m",5]],out:[["Fallzeit t","time","s",v=>Math.sqrt(2*v.h/9.80665)],["Aufprallgeschw. v","vel","m/s",v=>Math.sqrt(2*9.80665*v.h)]]},
 {g:"Kinematik & Dynamik",t:"Schräger Wurf",f:"w = v₀²·sin 2α / g    h = v₀²·sin²α /(2g)",in:[["v0","Abwurfgeschw. v₀","vel","m/s",20],["a","Abwurfwinkel α","angle","°",45]],out:[["Wurfweite","len","m",v=>v.v0**2*Math.sin(2*v.a)/9.80665],["Wurfhöhe","len","m",v=>v.v0**2*Math.sin(v.a)**2/(2*9.80665)],["Flugzeit","time","s",v=>2*v.v0*Math.sin(v.a)/9.80665]]},
 {g:"Kinematik & Dynamik",t:"Kreisbewegung / Fliehkraft",f:"v = ω·r   ω = 2π·n   F_z = m·ω²·r",in:[["m","Masse m","mass","kg",2],["r","Radius r","len","mm",300],["n","Drehzahl n","rot","1/min",600]],out:[["Umfangsgeschw. v","vel","m/s",v=>2*Math.PI*v.n*v.r],["Winkelgeschw. ω","angv","rad/s",v=>2*Math.PI*v.n],["Fliehkraft F_z","force","N",v=>v.m*(2*Math.PI*v.n)**2*v.r],["Zentripetalbeschl.","acc","m/s²",v=>(2*Math.PI*v.n)**2*v.r]]},
 {g:"Kinematik & Dynamik",t:"Grundgesetz F = m·a",f:"F = m · a",in:[["m","Masse m","mass","kg",500],["a","Beschleunigung a","acc","m/s²",1.5]],out:[["Kraft F","force","N",v=>v.m*v.a]]},
 {g:"Kinematik & Dynamik",t:"Massenträgheitsmoment Zylinder / Hohlzylinder",f:"J = m·(D² + d²)/8    m = ρ·π/4·(D² − d²)·b",in:[["D","Aussen-Ø D","len","mm",300],["d","Innen-Ø d (0 = voll)","len","mm",0],["b","Breite b","len","mm",50],["r","Dichte ρ","dens","kg/m³",7850,MAT_RHO]],
  out:[["Masse m","mass","kg",v=>v.r*Math.PI/4*(v.D**2-v.d**2)*v.b],["Trägheitsmoment J","jmass","kg·m²",v=>v.r*Math.PI/4*(v.D**2-v.d**2)*v.b*(v.D**2+v.d**2)/8]]},
 {g:"Kinematik & Dynamik",t:"Rotationsenergie & Anlaufmoment",f:"E = J·ω²/2     M = J·ω/t_a + M_Last",in:[["J","Trägheitsmoment J","jmass","kg·m²",0.5],["n","Drehzahl n","rot","1/min",1500],["t","Hochlaufzeit t_a","time","s",2],["ML","Lastmoment","torque","Nm",0]],
  out:[["Rotationsenergie E","energy","kJ",v=>v.J*(2*Math.PI*v.n)**2/2],["Beschleunigungsmoment","torque","Nm",v=>v.J*2*Math.PI*v.n/v.t],["Anlaufmoment gesamt","torque","Nm",v=>v.J*2*Math.PI*v.n/v.t+v.ML]]},
 {g:"Kinematik & Dynamik",t:"Impuls / Stosskraft",f:"F = m·Δv / Δt     p = m·v",in:[["m","Masse m","mass","kg",10],["dv","Geschwindigkeitsänderung Δv","vel","m/s",3],["dt","Stossdauer Δt","time","ms",5]],out:[["Impuls p","imp","N·s",v=>v.m*v.dv],["Mittlere Stosskraft F","force","kN",v=>v.m*v.dv/v.dt]]},
 {g:"Kinematik & Dynamik",t:"Feder-Masse-Schwinger",f:"f₀ = 1/(2π)·√(c/m)    T = 1/f₀",in:[["m","Masse m","mass","kg",20],["c","Federrate c","spring","N/mm",50]],out:[["Eigenfrequenz f₀","freq","Hz",v=>Math.sqrt(v.c/v.m)/(2*Math.PI)],["Periodendauer T","time","s",v=>2*Math.PI/Math.sqrt(v.c/v.m)],["Krit. Drehzahl n_krit","rot","1/min",v=>Math.sqrt(v.c/v.m)/(2*Math.PI)]]},
 // Festigkeitslehre
 {g:"Festigkeitslehre",t:"Flächenpressung",f:"p = F / A     Bolzen/Lager: p = F / (d·l)",in:[["F","Kraft F","force","kN",20],["d","Durchmesser bzw. Breite d","len","mm",20],["l","Tragende Länge l","len","mm",30]],out:[["Flächenpressung p","press","N/mm²",v=>v.F/(v.d*v.l)]]},
 {g:"Festigkeitslehre",t:"Abscherung (Bolzen, Niet, Stift)",f:"τ_a = F / (n·A)    A = π·d²/4    n = Anzahl Scherfugen",in:[["F","Kraft F","force","kN",20],["d","Durchmesser d","len","mm",12],["n","Scherfugen n","num","–",2]],out:[["Scherspannung τ_a","press","N/mm²",v=>v.F/(v.n*Math.PI*v.d**2/4)]]},
 {g:"Festigkeitslehre",t:"Kragträger mit Streckenlast",f:"M_max = q·L²/2    f = q·L⁴/(8·E·I)",in:[["q","Gesamtlast q·L","force","N",2000],["L","Länge L","len","mm",800],["E","E-Modul","press","GPa",210,E_PRE],["I","Trägheitsmoment I","inertia","cm⁴",170.7]],out:[["Max. Moment","torque","Nm",v=>v.q*v.L/2],["Durchbiegung f","len","mm",v=>v.q*v.L**3/(8*v.E*v.I)]]},
 {g:"Festigkeitslehre",t:"Torsion: Verdrehwinkel",f:"φ = M_t·l / (G·I_p)    I_p = π·d⁴/32",in:[["M","Torsionsmoment M_t","torque","Nm",200],["l","Länge l","len","mm",1000],["d","Wellen-Ø d","len","mm",30],["G","Schubmodul G","press","GPa",81,G_PRE]],
  out:[["Verdrehwinkel φ","angle","°",v=>v.M*v.l/(v.G*Math.PI*v.d**4/32)],["Torsionsspannung τ_t","press","N/mm²",v=>v.M/(Math.PI*v.d**3/16)]]},
 {g:"Festigkeitslehre",t:"Vergleichsspannung (GEH, von Mises)",f:"σ_v = √(σ² + 3·(α₀·τ)²)    α₀ ≈ 0,7 bei Biegung wechselnd / Torsion ruhend",in:[["s","Normalspannung σ (Zug + Biegung)","press","N/mm²",120],["t","Schubspannung τ","press","N/mm²",60],["a","Anstrengungsverhältnis α₀","num","–",1]],out:[["Vergleichsspannung σ_v","press","N/mm²",v=>Math.sqrt(v.s**2+3*(v.a*v.t)**2)]]},
 {g:"Festigkeitslehre",t:"Kerbwirkung",f:"σ_max = α_k · σ_nenn     β_k ≈ 1 + η_k·(α_k − 1)",in:[["s","Nennspannung σ_n","press","N/mm²",100],["ak","Formzahl α_k","num","–",2.2],["eta","Kerbempfindlichkeit η_k (Stahl ≈ 0,5–0,9)","num","–",0.7]],out:[["Spannungsspitze σ_max","press","N/mm²",v=>v.s*v.ak],["Kerbwirkungszahl β_k","num","–",v=>1+v.eta*(v.ak-1)]]},
 {g:"Festigkeitslehre",t:"Dünnwandiger Behälter / Rohr unter Innendruck",f:"σ_t = p·D/(2·s)    σ_a = p·D/(4·s)",in:[["p","Innendruck p","press","bar",16],["D","Mittlerer Durchmesser D","len","mm",200],["s","Wandstärke s","len","mm",3]],out:[["Tangentialspannung σ_t","press","N/mm²",v=>v.p*v.D/(2*v.s)],["Axialspannung σ_a","press","N/mm²",v=>v.p*v.D/(4*v.s)]]},
 {g:"Festigkeitslehre",t:"Wärmespannung (Dehnung verhindert)",f:"σ = E · α · ΔT",in:[["E","E-Modul","press","GPa",210,E_PRE],["a","Ausdehnungskoeff. α","linexp","10⁻⁶/K",12,MAT_A],["dT","Temperaturdiff. ΔT","dtemp","K",50]],out:[["Wärmespannung σ","press","N/mm²",v=>v.E*v.a*v.dT]]},
 {g:"Festigkeitslehre",t:"Sicherheit / zulässige Spannung",f:"σ_zul = R_e / S    S_vorh = R_e / σ_vorh",in:[["Re","Streckgrenze R_e","press","N/mm²",235],["s","Vorhandene Spannung","press","N/mm²",120],["S","Geforderte Sicherheit S","num","–",1.5]],out:[["Zulässige Spannung","press","N/mm²",v=>v.Re/v.S],["Vorhandene Sicherheit","num","–",v=>v.Re/v.s]]},
 // Fluidmechanik
 {g:"Fluidmechanik",t:"Hydrostatischer Druck",f:"p = ρ · g · h",in:[["r","Dichte ρ","dens","kg/m³",1000],["h","Flüssigkeitshöhe h","len","m",10]],out:[["Druck p","press","bar",v=>v.r*9.80665*v.h]]},
 {g:"Fluidmechanik",t:"Auftrieb (Archimedes)",f:"F_A = ρ_Fl · g · V",in:[["r","Dichte Flüssigkeit","dens","kg/m³",1000],["V","Verdrängtes Volumen V","vol","l",50],["m","Masse Körper (für Resultierende)","mass","kg",30]],out:[["Auftriebskraft F_A","force","N",v=>v.r*9.80665*v.V],["Resultierende (+ = schwimmt)","force","N",v=>v.r*9.80665*v.V-v.m*9.80665]]},
 {g:"Fluidmechanik",t:"Hydraulische Presse",f:"p = F₁/A₁ = F₂/A₂    F₂ = F₁·(d₂/d₁)²",in:[["F1","Kraft F₁","force","N",500],["d1","Kolben-Ø d₁","len","mm",20],["d2","Kolben-Ø d₂","len","mm",100]],out:[["Druck p","press","bar",v=>v.F1/(Math.PI*v.d1**2/4)],["Kraft F₂","force","kN",v=>v.F1*(v.d2/v.d1)**2]]},
 {g:"Fluidmechanik",t:"Kontinuität (Querschnittsänderung)",f:"A₁·v₁ = A₂·v₂    v₂ = v₁·(d₁/d₂)²",in:[["d1","Durchmesser d₁","len","mm",50],["v1","Geschwindigkeit v₁","vel","m/s",1.5],["d2","Durchmesser d₂","len","mm",25]],out:[["Geschwindigkeit v₂","vel","m/s",v=>v.v1*(v.d1/v.d2)**2],["Volumenstrom","vflow","m³/h",v=>v.v1*Math.PI*v.d1**2/4]]},
 {g:"Fluidmechanik",t:"Ausfluss aus Behälter (Torricelli)",f:"v = φ·√(2·g·h)    V̇ = μ·A·√(2·g·h)",in:[["h","Wasserspiegel über Öffnung h","len","m",2],["d","Öffnungs-Ø d","len","mm",20],["mu","Ausflusszahl μ (scharfkantig ≈ 0,62)","num","–",0.62]],out:[["Ausflussgeschw. (ideal)","vel","m/s",v=>Math.sqrt(2*9.80665*v.h)],["Volumenstrom V̇","vflow","l/min",v=>v.mu*Math.PI*v.d**2/4*Math.sqrt(2*9.80665*v.h)]]},
 {g:"Fluidmechanik",t:"Bernoulli (Druck ↔ Geschwindigkeit)",f:"p₁ + ρ·v₁²/2 + ρ·g·h₁ = p₂ + ρ·v₂²/2 + ρ·g·h₂",in:[["p1","Druck p₁","press","bar",3],["v1","Geschwindigkeit v₁","vel","m/s",1],["v2","Geschwindigkeit v₂","vel","m/s",4],["dh","Höhenzunahme h₂ − h₁","len","m",2],["r","Dichte ρ","dens","kg/m³",1000]],out:[["Druck p₂","press","bar",v=>v.p1+v.r*(v.v1**2-v.v2**2)/2-v.r*9.80665*v.dh]]},
 // Geometrie & Mathe
 {g:"Geometrie & Mathe",t:"Rechtwinkliges Dreieck",f:"c = √(a² + b²)    α = arctan(a/b)",in:[["a","Kathete a (gegenüber α)","len","mm",30],["b","Kathete b","len","mm",40]],out:[["Hypotenuse c","len","mm",v=>Math.hypot(v.a,v.b)],["Winkel α","angle","°",v=>Math.atan2(v.a,v.b)],["Winkel β","angle","°",v=>Math.atan2(v.b,v.a)],["Fläche","area","mm²",v=>v.a*v.b/2]]},
 {g:"Geometrie & Mathe",t:"Kreisbogen, Sehne, Segment",f:"b = r·α    s = 2r·sin(α/2)    A_Seg = r²/2·(α − sin α)",in:[["r","Radius r","len","mm",100],["a","Mittelpunktswinkel α","angle","°",90]],out:[["Bogenlänge b","len","mm",v=>v.r*v.a],["Sehne s","len","mm",v=>2*v.r*Math.sin(v.a/2)],["Bogenhöhe h","len","mm",v=>v.r*(1-Math.cos(v.a/2))],["Segmentfläche","area","mm²",v=>v.r**2/2*(v.a-Math.sin(v.a))],["Sektorfläche","area","mm²",v=>v.r**2*v.a/2]]},
 {g:"Geometrie & Mathe",t:"Kegelstumpf",f:"V = π·h/12·(D² + D·d + d²)    Mantellinie m = √(h² + ((D−d)/2)²)",in:[["D","Grosser Ø D","len","mm",200],["d","Kleiner Ø d","len","mm",100],["h","Höhe h","len","mm",150]],
  out:[["Volumen V","vol","l",v=>Math.PI*v.h/12*(v.D**2+v.D*v.d+v.d**2)],["Mantellinie m","len","mm",v=>Math.hypot(v.h,(v.D-v.d)/2)],["Mantelfläche","area","m²",v=>Math.PI*(v.D+v.d)/2*Math.hypot(v.h,(v.D-v.d)/2)],["Kegelwinkel (halb)","angle","°",v=>Math.atan((v.D-v.d)/2/v.h)]]},
 {g:"Geometrie & Mathe",t:"Lochkreis / Teilung",f:"x_i = r·cos(α₀ + i·360°/n)   y_i = r·sin(…)   Teilung s = 2r·sin(180°/n)",in:[["D","Lochkreis-Ø","len","mm",100],["n","Anzahl Bohrungen n","num","–",6],["a0","Startwinkel α₀","angle","°",0]],
  out:[["Sehnenmass Nachbarbohrungen","len","mm",v=>v.D*Math.sin(Math.PI/v.n)],["Winkelteilung","angle","°",v=>2*Math.PI/v.n],["x₁ (1. Bohrung)","len","mm",v=>v.D/2*Math.cos(v.a0)],["y₁","len","mm",v=>v.D/2*Math.sin(v.a0)],["x₂","len","mm",v=>v.D/2*Math.cos(v.a0+2*Math.PI/v.n)],["y₂","len","mm",v=>v.D/2*Math.sin(v.a0+2*Math.PI/v.n)]]},
 {g:"Geometrie & Mathe",t:"Kegelverjüngung",f:"C = (D − d)/L    tan(α/2) = (D − d)/(2·L)",in:[["D","Grosser Ø D","len","mm",30],["d","Kleiner Ø d","len","mm",25],["L","Kegellänge L","len","mm",50]],out:[["Verjüngung 1 : x","num","–",v=>v.L/(v.D-v.d)],["Einstellwinkel α/2","angle","°",v=>Math.atan((v.D-v.d)/(2*v.L))]]}
],
masch:[
 {g:"Wälzlager",t:"Lebensdauer Wälzlager (ISO 281)",f:"L₁₀ = (C/P)^p   p = 3 Kugel, 10/3 Rolle    L₁₀h = L₁₀·10⁶/(60·n)",in:[["C","Dyn. Tragzahl C","force","kN",14.8],["P","Äquiv. Belastung P","force","kN",2],["n","Drehzahl n","rot","1/min",1500],["p","Exponent p (3 = Kugel, 3,333 = Rolle)","num","–",3]],
  out:[["Lebensdauer L₁₀ (Mio. Umdrehungen)","num","–",v=>Math.pow(v.C/v.P,v.p)],["Lebensdauer L₁₀h","time","h",v=>Math.pow(v.C/v.P,v.p)*1e6/v.n]]},
 {g:"Wälzlager",t:"Erforderliche Tragzahl",f:"C_erf = P · (L₁₀h·60·n/10⁶)^(1/p)",in:[["P","Äquiv. Belastung P","force","kN",2],["L","Gewünschte Lebensdauer L₁₀h","time","h",20000],["n","Drehzahl n","rot","1/min",1500],["p","Exponent p","num","–",3]],out:[["Erforderliche Tragzahl C","force","kN",v=>v.P*Math.pow(v.L*v.n/1e6,1/v.p)]]},
 {g:"Wälzlager",t:"Äquivalente Lagerbelastung",f:"P = X·F_r + Y·F_a   (X, Y aus Herstellerkatalog; ohne Axiallast: P = F_r)",in:[["Fr","Radialkraft F_r","force","kN",3],["Fa","Axialkraft F_a","force","kN",1],["X","Faktor X","num","–",0.56],["Y","Faktor Y","num","–",1.5]],out:[["Äquiv. Belastung P","force","kN",v=>Math.max(v.Fr,v.X*v.Fr+v.Y*v.Fa)]]},
 {g:"Welle-Nabe",t:"Passfeder (Flächenpressung)",f:"p = 2·M_t / (d · (h − t₁) · l_tr · i)",in:[["M","Drehmoment M_t","torque","Nm",150],["d","Wellen-Ø d","len","mm",30],["h","Passfederhöhe h","len","mm",7],["t1","Wellennuttiefe t₁","len","mm",4],["l","Tragende Länge l_tr = l − b","len","mm",32],["i","Anzahl Passfedern","num","–",1]],
  out:[["Flächenpressung p","press","N/mm²",v=>2*v.M/(v.d*(v.h-v.t1)*v.l*v.i)],["Erf. tragende Länge bei p = 100 N/mm²","len","mm",v=>2*v.M/(v.d*(v.h-v.t1)*100e6*v.i)]]},
 {g:"Welle-Nabe",t:"Bolzenverbindung (Gabel)",f:"τ = F/(2·π·d²/4)   p_Stange = F/(d·t_S)   p_Gabel = F/(2·d·t_G)   M_b = F·(t_S + 2·t_G)/8",in:[["F","Kraft F","force","kN",20],["d","Bolzen-Ø d","len","mm",16],["tS","Stangendicke t_S","len","mm",20],["tG","Gabelwange t_G","len","mm",12]],
  out:[["Scherspannung τ","press","N/mm²",v=>v.F/(2*Math.PI*v.d**2/4)],["Flächenpressung Stange","press","N/mm²",v=>v.F/(v.d*v.tS)],["Flächenpressung Gabel","press","N/mm²",v=>v.F/(2*v.d*v.tG)],["Biegespannung Bolzen (frei)","press","N/mm²",v=>v.F*(v.tS+2*v.tG)/8/(Math.PI*v.d**3/32)]]},
 {g:"Welle-Nabe",t:"Wellendurchmesser (Überschlag Torsion)",f:"d ≥ ∛(16·M_t / (π·τ_zul))    τ_zul ≈ 20–40 N/mm² (Überschlag inkl. Biegung)",in:[["M","Drehmoment M_t","torque","Nm",300],["t","τ_zul","press","N/mm²",30]],out:[["Mindest-Ø d","len","mm",v=>Math.cbrt(16*v.M/(Math.PI*v.t))]]},
 {g:"Zahnräder",t:"Stirnrad-Geometrie (Geradverzahnung)",f:"d = m·z   d_a = m·(z + 2)   d_f = m·(z − 2,5)   a = m·(z₁ + z₂)/2",in:[["m","Modul m","len","mm",2],["z1","Zähnezahl z₁","num","–",20],["z2","Zähnezahl z₂","num","–",50]],
  out:[["Teilkreis d₁","len","mm",v=>v.m*v.z1],["Teilkreis d₂","len","mm",v=>v.m*v.z2],["Kopfkreis d_a1","len","mm",v=>v.m*(v.z1+2)],["Fusskreis d_f1","len","mm",v=>v.m*(v.z1-2.5)],["Achsabstand a","len","mm",v=>v.m*(v.z1+v.z2)/2],["Übersetzung i","num","–",v=>v.z2/v.z1],["Teilung p","len","mm",v=>Math.PI*v.m]]},
 {g:"Zahnräder",t:"Zahnkräfte (Stirnrad)",f:"F_t = 2·M/d    F_r = F_t·tan α_n / cos β    F_a = F_t·tan β",in:[["M","Drehmoment M","torque","Nm",100],["d","Teilkreis-Ø d","len","mm",80],["an","Eingriffswinkel α_n","angle","°",20],["b","Schrägungswinkel β (0 = gerade)","angle","°",0]],
  out:[["Umfangskraft F_t","force","N",v=>2*v.M/v.d],["Radialkraft F_r","force","N",v=>2*v.M/v.d*Math.tan(v.an)/Math.cos(v.b)],["Axialkraft F_a","force","N",v=>2*v.M/v.d*Math.tan(v.b)]]},
 {g:"Riemen & Ketten",t:"Riementrieb Geometrie",f:"L ≈ 2a + π(d₁+d₂)/2 + (d₂−d₁)²/(4a)    β = 180° − 2·arcsin((d₂−d₁)/(2a))",in:[["d1","Scheibe d₁","len","mm",100],["d2","Scheibe d₂","len","mm",250],["a","Achsabstand a","len","mm",500],["n1","Drehzahl n₁","rot","1/min",1450]],
  out:[["Riemenlänge L","len","mm",v=>2*v.a+Math.PI*(v.d1+v.d2)/2+(v.d2-v.d1)**2/(4*v.a)],["Umschlingung kleine Scheibe","angle","°",v=>Math.PI-2*Math.asin((v.d2-v.d1)/(2*v.a))],["Riemengeschw. v","vel","m/s",v=>Math.PI*v.d1*v.n1],["Drehzahl n₂","rot","1/min",v=>v.n1*v.d1/v.d2]]},
 {g:"Riemen & Ketten",t:"Kettentrieb Gliederzahl",f:"X = 2a/p + (z₁+z₂)/2 + ((z₂−z₁)/(2π))²·p/a",in:[["p","Teilung p","len","mm",12.7],["z1","Zähne z₁","num","–",17],["z2","Zähne z₂","num","–",38],["a","Achsabstand a","len","mm",500],["n1","Drehzahl n₁","rot","1/min",300]],
  out:[["Gliederzahl X (aufrunden, gerade)","num","–",v=>2*v.a/v.p+(v.z1+v.z2)/2+((v.z2-v.z1)/(2*Math.PI))**2*v.p/v.a],["Kettengeschw. v","vel","m/s",v=>v.z1*v.p*v.n1],["Teilkreis d₁","len","mm",v=>v.p/Math.sin(Math.PI/v.z1)]]},
 {g:"Federn",t:"Zylindrische Druckfeder",f:"c = G·d⁴ / (8·D³·n)    τ = 8·F·D·k / (π·d³)   k = (w+0,5)/(w−0,75), w = D/d",in:[["d","Drahtdurchmesser d","len","mm",3],["D","Mittlerer Windungs-Ø D","len","mm",24],["n","Federnde Windungen n","num","–",8],["G","Schubmodul G","press","GPa",81.5,G_PRE],["F","Federkraft F","force","N",200]],
  out:[["Federrate c","spring","N/mm",v=>v.G*v.d**4/(8*v.D**3*v.n)],["Federweg s bei F","len","mm",v=>v.F/(v.G*v.d**4/(8*v.D**3*v.n))],["Schubspannung τ_k","press","N/mm²",v=>{const w=v.D/v.d;return 8*v.F*v.D*((w+0.5)/(w-0.75))/(Math.PI*v.d**3)}],["Wickelverhältnis w","num","–",v=>v.D/v.d]]},
 {g:"Federn",t:"Federschaltung",f:"parallel: c = c₁ + c₂     in Reihe: 1/c = 1/c₁ + 1/c₂",in:[["c1","Federrate c₁","spring","N/mm",20],["c2","Federrate c₂","spring","N/mm",30]],out:[["Parallel","spring","N/mm",v=>v.c1+v.c2],["In Reihe","spring","N/mm",v=>1/(1/v.c1+1/v.c2)]]},
 {g:"Kupplungen & Bremsen",t:"Reibkupplung / Bremse (Scheibe)",f:"M = μ·F_N·r_m·z    r_m = (D_a + D_i)/4",in:[["F","Anpresskraft F_N","force","N",2000],["mu","Reibungszahl μ","num","–",0.3,MU_PRE],["Da","Reibbelag aussen D_a","len","mm",200],["Di","Reibbelag innen D_i","len","mm",120],["z","Reibflächen z","num","–",2]],out:[["Übertragbares Moment","torque","Nm",v=>v.mu*v.F*(v.Da+v.Di)/4*v.z]]}
],
fert:[
 {g:"Spanen",t:"Drehen: Schnittdaten & Leistung",f:"n = v_c/(π·d)   v_f = f·n   Q = a_p·f·v_c   F_c = k_c·a_p·f   P_c = F_c·v_c",in:[["vc","Schnittgeschw. v_c","vel","m/min",200,VC_DREH],["d","Werkstück-Ø d","len","mm",60],["f","Vorschub f","len","mm",0.2],["ap","Schnitttiefe a_p","len","mm",2],["kc","Spez. Schnittkraft k_c","press","N/mm²",1800,KC_PRE],["eta","Wirkungsgrad Maschine","pct","%",80]],
  out:[["Drehzahl n","rot","1/min",v=>v.vc/(Math.PI*v.d)],["Vorschubgeschw. v_f","vel","mm/min",v=>v.f*v.vc/(Math.PI*v.d)],["Zeitspanvolumen Q","vflow","l/h",v=>v.ap*v.f*v.vc],["Schnittkraft F_c","force","N",v=>v.kc*v.ap*v.f],["Schnittleistung P_c","power","kW",v=>v.kc*v.ap*v.f*v.vc],["Antriebsleistung","power","kW",v=>v.kc*v.ap*v.f*v.vc/v.eta]]},
 {g:"Spanen",t:"Fräsen: Schnittdaten & Leistung",f:"n = v_c/(π·D)   v_f = f_z·z·n   Q = a_e·a_p·v_f   P_c = Q·k_c",in:[["vc","Schnittgeschw. v_c","vel","m/min",180,VC_DREH],["D","Fräser-Ø D","len","mm",16],["z","Schneiden z","num","–",4],["fz","Zahnvorschub f_z","len","mm",0.05],["ae","Eingriffsbreite a_e","len","mm",8],["ap","Schnitttiefe a_p","len","mm",10],["kc","Spez. Schnittkraft k_c","press","N/mm²",2100,KC_PRE]],
  out:[["Drehzahl n","rot","1/min",v=>v.vc/(Math.PI*v.D)],["Vorschubgeschw. v_f","vel","mm/min",v=>v.fz*v.z*v.vc/(Math.PI*v.D)],["Zeitspanvolumen Q","vflow","l/h",v=>v.ae*v.ap*v.fz*v.z*v.vc/(Math.PI*v.D)],["Schnittleistung P_c","power","kW",v=>v.ae*v.ap*v.fz*v.z*v.vc/(Math.PI*v.D)*v.kc]]},
 {g:"Spanen",t:"Bohren: Schnittdaten",f:"n = v_c/(π·d)   v_f = f·n   M_c ≈ k_c·f·d²/8   P_c = k_c·f·d·v_c/4",in:[["vc","Schnittgeschw. v_c","vel","m/min",25,VC_DREH],["d","Bohrer-Ø d","len","mm",10],["f","Vorschub je Umdrehung f","len","mm",0.15],["kc","Spez. Schnittkraft k_c","press","N/mm²",2100,KC_PRE],["L","Bohrtiefe inkl. Anlauf","len","mm",30]],
  out:[["Drehzahl n","rot","1/min",v=>v.vc/(Math.PI*v.d)],["Vorschubgeschw. v_f","vel","mm/min",v=>v.f*v.vc/(Math.PI*v.d)],["Schnittmoment M_c","torque","Nm",v=>v.kc*v.f*v.d**2/8],["Schnittleistung P_c","power","kW",v=>v.kc*v.f*v.d*v.vc/4],["Hauptzeit t_h","time","s",v=>v.L/(v.f*v.vc/(Math.PI*v.d))]]},
 {g:"Spanen",t:"Hauptzeit Drehen",f:"t_h = L · i / (f · n)",in:[["L","Vorschubweg L (inkl. An-/Überlauf)","len","mm",120],["i","Anzahl Schnitte i","num","–",2],["f","Vorschub f","len","mm",0.2],["n","Drehzahl n","rot","1/min",1000]],out:[["Hauptzeit t_h","time","min",v=>v.L*v.i/(v.f*v.n)]]},
 {g:"Spanen",t:"Rautiefe beim Drehen",f:"R_th ≈ f² / (8·r_ε)    R_a ≈ R_th / 4",in:[["f","Vorschub f","len","mm",0.15],["r","Eckenradius r_ε","len","mm",0.8]],out:[["Theoret. Rautiefe R_th","um","µm",v=>v.f**2/(8*v.r)],["Mittenrauwert R_a (ca.)","um","µm",v=>v.f**2/(32*v.r)]]},
 {g:"Umformen",t:"Biegen 90°: Zuschnittlänge (DIN 6935)",f:"L = a + b + v    v = π·(r + s/2·k)/2 − 2·(r + s)    k = 0,65 + 0,5·lg(r/s) (≤ 1)",in:[["a","Schenkel a (Aussenmass)","len","mm",50],["b","Schenkel b (Aussenmass)","len","mm",30],["s","Blechdicke s","len","mm",3],["r","Biegeradius innen r","len","mm",4]],
  out:[["Ausgleichswert v","len","mm",v=>{const k=Math.min(1,0.65+0.5*Math.log10(v.r/v.s));return Math.PI*(v.r+v.s/2*k)/2-2*(v.r+v.s)}],["Gestreckte Länge L","len","mm",v=>{const k=Math.min(1,0.65+0.5*Math.log10(v.r/v.s));return v.a+v.b+Math.PI*(v.r+v.s/2*k)/2-2*(v.r+v.s)}],["Korrekturfaktor k","num","–",v=>Math.min(1,0.65+0.5*Math.log10(v.r/v.s))]]},
 {g:"Umformen",t:"Biegen beliebiger Winkel (neutrale Faser)",f:"L = l₁ + l₂ + (r + k·s/2)·π·β/180°   (l₁, l₂ = gerade Schenkel ohne Radius)",in:[["l1","Gerader Schenkel l₁","len","mm",40],["l2","Gerader Schenkel l₂","len","mm",25],["s","Blechdicke s","len","mm",2],["r","Innenradius r","len","mm",3],["b","Biegewinkel β","angle","°",120]],
  out:[["Gestreckte Länge L","len","mm",v=>{const k=Math.min(1,0.65+0.5*Math.log10(v.r/v.s));return v.l1+v.l2+(v.r+k*v.s/2)*v.b}],["Bogenlänge neutrale Faser","len","mm",v=>{const k=Math.min(1,0.65+0.5*Math.log10(v.r/v.s));return (v.r+k*v.s/2)*v.b}]]},
 {g:"Trennen",t:"Schneidkraft Stanzen / Lochen",f:"F = U · s · τ_aB    τ_aB ≈ 0,8 · R_m",in:[["d","Loch-Ø (oder U/π)","len","mm",20],["s","Blechdicke s","len","mm",3],["t","Scherfestigkeit τ_aB","press","N/mm²",340,TAU_B]],out:[["Schnittlinie U","len","mm",v=>Math.PI*v.d],["Schneidkraft F","force","kN",v=>Math.PI*v.d*v.s*v.t],["Pressenkraft mit +30 %","force","kN",v=>1.3*Math.PI*v.d*v.s*v.t]]},
 {g:"Fügen",t:"Kehlnaht: Nahtspannung",f:"τ_w = F / Σ(a·l)    a ≈ 0,7 · t_min   (a ≥ 3 mm)",in:[["F","Kraft F","force","kN",50],["a","Nahtdicke a","len","mm",4],["l","Nahtlänge je Naht l","len","mm",100],["n","Anzahl Nähte","num","–",2],["t","Dünnstes Blech t_min","len","mm",8]],
  out:[["Nahtspannung τ_w","press","N/mm²",v=>v.F/(v.n*v.a*v.l)],["Max. sinnvolles a (0,7·t)","len","mm",v=>0.7*v.t]]},
 {g:"Fügen",t:"Pneumatik: Luftverbrauch Zylinder",f:"Q = π/4·D²·H·n·(p_e + p_amb)/p_amb  (× 2 doppeltwirkend, ohne Stange)",in:[["D","Kolben-Ø D","len","mm",50],["H","Hub H","len","mm",200],["n","Doppelhübe je Minute","num","–",20],["p","Betriebsdruck p_e","press","bar",6],["dw","Doppeltwirkend (1 = ja)","num","–",1]],
  out:[["Luftverbrauch (Normal)","vflow","l/min",v=>Math.PI/4*v.D**2*v.H*v.n/60*(v.p+101325)/101325*(v.dw>=0.5?2:1)]]}
]
}}
// Mindest-Biegeradien und Spaltmasse als Hinweise in den Tabellen
/* ---------------- ISO 286: Grundtoleranzen & Grundabmasse ---------------- */
const ISO_R=[3,6,10,18,30,50,80,120,180,250,315,400,500];
const ISO_IT={1:[0.8,1,1,1.2,1.5,1.5,2,2.5,3.5,4.5,6,7,8],2:[1.2,1.5,1.5,2,2.5,2.5,3,4,5,7,8,9,10],3:[2,2.5,2.5,3,4,4,5,6,8,10,12,13,15],4:[3,4,4,5,6,7,8,10,12,14,16,18,20],
 5:[4,5,6,8,9,11,13,15,18,20,23,25,27],6:[6,8,9,11,13,16,19,22,25,29,32,36,40],7:[10,12,15,18,21,25,30,35,40,46,52,57,63],8:[14,18,22,27,33,39,46,54,63,72,81,89,97],
 9:[25,30,36,43,52,62,74,87,100,115,130,140,155],10:[40,48,58,70,84,100,120,140,160,185,210,230,250],11:[60,75,90,110,130,160,190,220,250,290,320,360,400],
 12:[100,120,150,180,210,250,300,350,400,460,520,570,630],13:[140,180,220,270,330,390,460,540,630,720,810,890,970],14:[250,300,360,430,520,620,740,870,1000,1150,1300,1400,1550],
 15:[400,480,580,700,840,1000,1200,1400,1600,1850,2100,2300,2500],16:[600,750,900,1100,1300,1600,1900,2200,2500,2900,3200,3600,4000]};
// Grundabmasse Wellen (µm): a–h = oberes Abmass es, k–s = unteres Abmass ei
const ISO_SH={d:[-20,-30,-40,-50,-65,-80,-100,-120,-145,-170,-190,-210,-230],e:[-14,-20,-25,-32,-40,-50,-60,-72,-85,-100,-110,-125,-135],f:[-6,-10,-13,-16,-20,-25,-30,-36,-43,-50,-56,-62,-68],
 g:[-2,-4,-5,-6,-7,-9,-10,-12,-14,-15,-17,-18,-20],h:[0,0,0,0,0,0,0,0,0,0,0,0,0],k:[0,1,1,1,2,2,2,3,3,4,4,4,5],m:[2,4,6,7,8,9,11,13,15,17,20,21,23],n:[4,8,10,12,15,17,20,23,27,31,34,37,40],p:[6,12,15,18,22,26,32,37,43,50,56,62,68]};
const ISO_RS=[[3,10,14],[6,15,19],[10,19,23],[18,23,28],[30,28,35],[50,34,43],[65,41,53],[80,43,59],[100,51,71],[120,54,79],[140,63,92],[160,65,100],[180,68,108],[200,77,122],[225,80,130],[250,84,140],[280,94,158],[315,98,170],[355,108,190],[400,114,208],[450,126,232],[500,132,252]];
function isoIdx(N){const i=ISO_R.findIndex(x=>N<=x);return i}
function isoIT(N,g){const i=isoIdx(N);return i<0||!ISO_IT[g]?NaN:ISO_IT[g][i]}
function shaftFD(N,L,g){const i=isoIdx(N);if(i<0)return null;
  if(L==="js")return{js:true};
  if("defgh".includes(L))return{es:ISO_SH[L][i]};
  if(L==="k")return{ei:(g>=4&&g<=7&&N>3)?ISO_SH.k[i]:0};
  if("mnp".includes(L))return{ei:ISO_SH[L][i]};
  if(L==="r"||L==="s"){const r=ISO_RS.find(x=>N<=x[0]);return{ei:L==="r"?r[1]:r[2]}}
  return null}
function shaftDev(N,L,g){const IT=isoIT(N,g),fd=shaftFD(N,L,g);if(!fd||!isFinite(IT))return null;
  if(fd.js)return{up:IT/2,lo:-IT/2,IT};if(fd.es!=null)return{up:fd.es,lo:fd.es-IT,IT};return{lo:fd.ei,up:fd.ei+IT,IT}}
function holeDev(N,L,g){const IT=isoIT(N,g);if(!isFinite(IT))return null;const l=L.toLowerCase();
  if(l==="js")return{up:IT/2,lo:-IT/2,IT};
  if("defgh".includes(l)){const EI=-ISO_SH[l][isoIdx(N)];return{lo:EI,up:EI+IT,IT}}
  const D=(N>3)?(IT-isoIT(N,g-1)):0;
  if(l==="k"){const ei=shaftFD(N,"k",g).ei;const ES=g<=8?-ei+D:0;return{up:ES,lo:ES-IT,IT}}
  if(l==="m"){const ei=shaftFD(N,"m",g).ei;const ES=g<=8?-ei+D:-ei;return{up:ES,lo:ES-IT,IT}}
  if(l==="n"){const ei=shaftFD(N,"n",g).ei;const ES=g<=8?-ei+D:0;return{up:ES,lo:ES-IT,IT}}
  if("prs".includes(l)){const ei=shaftFD(N,l,g).ei;const ES=g<=7?-ei+D:-ei;return{up:ES,lo:ES-IT,IT}}
  return null}
const FIT_PRE=["H7/g6","H7/h6","H7/js6","H7/k6","H7/m6","H7/n6","H7/p6","H7/r6","H7/s6","H8/f7","H8/h9","H8/e8","H9/d9","H11/h11","G7/h6","F8/h7","K7/h6","N7/h6","P7/h6"];

/* ---------------- Sonderkarten ---------------- */
function bxRow(lab,ctl,span){const r=el("div",{class:"row"},el("label",{},lab),ctl);if(span)ctl.style.gridColumn="2 / 4";return r}
function bxOut(par){const o={};return{add:(k,lab,u)=>{const v=el("div",{class:"v"},"–");const r=el("div",{class:"row out"},el("label",{},lab),v,el("span",{},u||""));par.append(r);o[k]=v;return r},o}}
function passCard(){
  const c=el("div",{class:"card"});c.dataset.s="toleranz passung iso 286 bohrung welle h7 g6 spiel übermass übergang abmass";c.dataset.g="ISO-Passungen";
  c.append(el("div",{class:"grp"},"ISO-Passungen"),el("h3",{},"ISO-Passung Bohrung / Welle (ISO 286)"));
  const fig=el("div",{class:"fig"});c.append(fig);c.append(el("div",{class:"f"},"Spiel = Grösstmass Bohrung − Kleinstmass Welle (positiv) · Übermass = negatives Spiel"));
  const N=el("input",{inputmode:"decimal",value:"25"});c.append(el("div",{class:"row"},el("label",{},"Nennmass (bis 500 mm)"),N,el("span",{},"mm")));
  const pre=el("select");pre.append(el("option",{value:""},"Gängige Passung wählen …"));FIT_PRE.forEach(f=>pre.append(el("option",{value:f},f)));c.append(el("div",{class:"preset"},el("span"),pre));
  const mk=(L,arr,def)=>{const s=el("select");arr.forEach(x=>s.append(el("option",{value:x},x)));s.value=def;return s};
  const HL=["D","E","F","G","H","JS","K","M","N","P","R","S"],SL=["d","e","f","g","h","js","k","m","n","p","r","s"],GR=[4,5,6,7,8,9,10,11,12,13,14,15,16];
  const hL=mk(0,HL,"H"),hG=mk(0,GR,"7"),sL=mk(0,SL,"g"),sG=mk(0,GR,"6");
  const wrap=(a,b)=>{const d=el("div",{style:"display:flex;gap:6px"});a.style.flex="1";b.style.flex="1";d.append(a,b);return d};
  c.append(bxRow("Bohrung (Toleranzfeld)",wrap(hL,hG),1),bxRow("Welle (Toleranzfeld)",wrap(sL,sG),1));
  const O=bxOut(c);O.add("hb","Bohrung Abmasse ES / EI","µm");O.add("hm","Bohrung Höchst-/Mindestmass","mm");O.add("sb","Welle Abmasse es / ei","µm");O.add("sm","Welle Höchst-/Mindestmass","mm");
  O.add("smax","Höchstspiel (+) / Höchstübermass (−)","µm");O.add("smin","Mindestspiel (+) / Mindestübermass (−)","µm");O.add("art","Passungsart","");O.add("it","Toleranz IT Bohrung / Welle","µm");
  const note=el("div",{class:"hint"});c.append(note);
  pre.addEventListener("change",()=>{if(!pre.value)return;const[h,s]=pre.value.split("/");const mh=h.match(/^([A-Z]+)(\d+)$/),ms=s.match(/^([a-z]+)(\d+)$/);hL.value=mh[1];hG.value=mh[2];sL.value=ms[1];sG.value=ms[2];calc()});
  function calc(){const n=parse(N.value);const o=O.o;Object.values(o).forEach(x=>x.textContent="–");note.textContent="";
    if(!(n>0&&n<=500)){note.textContent="Nennmass 0 … 500 mm eingeben.";return}
    const H=holeDev(n,hL.value,+hG.value),S=shaftDev(n,sL.value,+sG.value);
    if(!H||!S){note.textContent="Kombination nicht in der Tabelle (z. B. Grundtoleranz oder Abmass für diesen Bereich fehlt).";return}
    const f=x=>{const r=Math.round(x*10)/10+0;return (r>0?"+":"")+fmt(r)};
    o.hb.textContent=f(H.up)+" / "+f(H.lo);o.hm.textContent=fmt(Math.round((n+H.up/1000)*1e4)/1e4)+" / "+fmt(Math.round((n+H.lo/1000)*1e4)/1e4);
    o.sb.textContent=f(S.up)+" / "+f(S.lo);o.sm.textContent=fmt(Math.round((n+S.up/1000)*1e4)/1e4)+" / "+fmt(Math.round((n+S.lo/1000)*1e4)/1e4);
    const smax=H.up-S.lo,smin=H.lo-S.up;o.smax.textContent=f(smax);o.smin.textContent=f(smin);
    o.art.textContent=smin>=0?"Spielpassung":smax<=0?"Übermasspassung (Presssitz)":"Übergangspassung";o.it.textContent=fmt(H.IT)+" / "+fmt(S.IT);
    const W=260,y0=58,sc=Math.min(1.1,38/Math.max(1,...[H.up,H.lo,S.up,S.lo].map(Math.abs)));const bar=(x,a,b,cl,t)=>`<rect x="${x}" y="${y0-Math.max(a,b)*sc}" width="56" height="${Math.max(2,Math.abs(a-b)*sc)}" class="${cl}"/>`+tx(x+28,Math.max(a,b)>0?y0-Math.max(a,b)*sc-4:y0-Math.min(a,b)*sc+13,t);
    fig.innerHTML=sv(ln(10,y0,250,y0)+tx(40,y0+14,"Nulllinie Ø "+fmt(n))+bar(70,H.up,H.lo,"lf",hL.value+hG.value)+bar(160,S.up,S.lo,"ac",sL.value+sG.value));
    note.textContent="Grundtoleranzen und Grundabmasse nach ISO 286-1/-2 für Nennmasse bis 500 mm. Für H-Bohrungen (Einheitsbohrung) sind alle Kombinationen genormt; Sonderfelder bitte in der Norm prüfen."}
  [N,hL,hG,sL,sG].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}

function iso2768Card(){
  const c=el("div",{class:"card"});c.dataset.s="allgemeintoleranz iso 2768 freimass f m c v längenmass winkel radius fase";c.dataset.g="Allgemeintoleranzen";
  c.append(el("div",{class:"grp"},"Allgemeintoleranzen"),el("h3",{},"Allgemeintoleranzen ISO 2768-1 (Freimasse)"),el("div",{class:"f"},"Zeichnungseintrag z. B. „ISO 2768-mK“ – Klasse f (fein), m (mittel), c (grob), v (sehr grob)"));
  const N=el("input",{inputmode:"decimal",value:"80"}),K=el("select");[["f","f – fein"],["m","m – mittel"],["c","c – grob"],["v","v – sehr grob"]].forEach(([a,b])=>K.append(el("option",{value:a},b)));K.value="m";
  c.append(el("div",{class:"row"},el("label",{},"Nennmass"),N,el("span",{},"mm")),bxRow("Toleranzklasse",K,1));
  const O=bxOut(c);O.add("l","Längenmass","mm");O.add("r","Radius / Fase","mm");O.add("w","Winkel (kürzerer Schenkel = Mass)","");
  const LR=[[0.5,3,[0.05,0.1,0.2,null]],[3,6,[0.05,0.1,0.3,0.5]],[6,30,[0.1,0.2,0.5,1]],[30,120,[0.15,0.3,0.8,1.5]],[120,400,[0.2,0.5,1.2,2.5]],[400,1000,[0.3,0.8,2,4]],[1000,2000,[0.5,1.2,3,6]],[2000,4000,[null,2,4,8]]];
  const RR=[[0.5,3,[0.2,0.2,0.4,0.4]],[3,6,[0.5,0.5,1,1]],[6,1e9,[1,1,2,2]]];
  const WR=[[0,10,["±1°","±1°","±1°30′","±3°"]],[10,50,["±0°30′","±0°30′","±1°","±2°"]],[50,120,["±0°20′","±0°20′","±0°30′","±1°"]],[120,400,["±0°10′","±0°10′","±0°15′","±0°30′"]],[400,1e9,["±0°5′","±0°5′","±0°10′","±0°20′"]]];
  function calc(){const n=parse(N.value),k="fmcv".indexOf(K.value);const fnd=(T)=>{const r=T.find(r=>n>r[0]-1e-9&&n<=r[1]);return r?r[2][k]:undefined};
    const l=fnd(LR),r=fnd(RR),w=(WR.find(r=>n>r[0]&&n<=r[1])||WR[0])[2][k];
    O.o.l.textContent=l==null?"–":"± "+fmt(l);O.o.r.textContent=r==null?"–":"± "+fmt(r);O.o.w.textContent=w}
  [N,K].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}

function knickCard(){
  const c=el("div",{class:"card"});c.dataset.s="knickung euler tetmajer stab druck schlankheitsgrad knickkraft eulerfall";c.dataset.g="Festigkeitslehre";
  c.append(el("div",{class:"grp"},"Festigkeitslehre"),el("h3",{},"Knickung nach Euler / Tetmajer"));
  const fg=el("div",{class:"fig"});fg.innerHTML=sv(ln(40,8,40,102,"cl")+pa("M40,14 Q70,57 40,100","dl")+rc(36,14,8,86,"lf")+pa("M32,104 l8,-8 l8,8z")+fa(40,2,40,12,"F",54,10)+tx(92,60,"l_k = β·l")+
    tx(185,24,"Fall 1: β = 2")+tx(185,44,"Fall 2: β = 1")+tx(185,64,"Fall 3: β = 0,7")+tx(185,84,"Fall 4: β = 0,5"));c.append(fg);
  c.append(el("div",{class:"f"},"λ = l_k / i   i = √(I/A)   Euler (λ ≥ λ₀): F_K = π²·E·I / l_k²   Tetmajer (λ < λ₀): σ_K = a − b·λ"));
  const MAT=[["S235 (E 210 GPa, λ₀ 104, σ_K = 310 − 1,14·λ)",{E:210e9,l0:104,a:310e6,b:1.14e6}],["E295 / E335 (λ₀ 89, σ_K = 335 − 0,62·λ)",{E:210e9,l0:89,a:335e6,b:0.62e6}],["S355 (λ₀ 89, wie E335, Richtwert)",{E:210e9,l0:89,a:335e6,b:0.62e6}],
    ["Grauguss (E 100 GPa, λ₀ 80)",{E:100e9,l0:80,gg:true}],["Nadelholz (E 10 GPa, λ₀ 100, σ_K = 29,3 − 0,194·λ)",{E:10e9,l0:100,a:29.3e6,b:0.194e6}],["Aluminium (E 70 GPa, nur Euler)",{E:70e9,l0:0}]];
  const QS=[["Rundstab Ø d",d=>({A:Math.PI*d.d**2/4,I:Math.PI*d.d**4/64})],["Rohr Ø D × s",d=>({A:Math.PI/4*(d.d**2-(d.d-2*d.s)**2),I:Math.PI/64*(d.d**4-(d.d-2*d.s)**4)})],["Rechteck b × h (h ≥ b, Knicken um schwache Achse)",d=>({A:d.d*d.s,I:Math.max(d.d,d.s)*Math.min(d.d,d.s)**3/12})],["Quadratrohr a × s",d=>({A:d.d**2-(d.d-2*d.s)**2,I:(d.d**4-(d.d-2*d.s)**4)/12})]];
  const sel=(arr)=>{const s=el("select");arr.forEach((x,i)=>s.append(el("option",{value:i},x[0])));return s};
  const ms=sel(MAT),qs=sel(QS),fs=sel([["Fall 1: eingespannt – frei (β = 2)"],["Fall 2: gelenkig – gelenkig (β = 1)"],["Fall 3: eingespannt – gelenkig (β = 0,7)"],["Fall 4: eingespannt – eingespannt (β = 0,5)"]]);fs.value="1";
  const num=(lab,v,u)=>{const i=el("input",{inputmode:"decimal",value:v});c.append(el("div",{class:"row"},el("label",{},lab),i,el("span",{},u)));return i};
  c.append(bxRow("Werkstoff",ms,1),bxRow("Querschnitt",qs,1),bxRow("Eulerfall",fs,1));
  const L=num("Stablänge l","1000","mm"),Dd=num("Abmessung d / D / b / a","20","mm"),Ss=num("Wandstärke s bzw. Höhe h","2","mm"),F=num("Vorhandene Druckkraft F","2","kN"),Sk=num("Geforderte Knicksicherheit ν","3","–");
  const O=bxOut(c);O.add("i","Trägheitsradius i","mm");O.add("lam","Schlankheitsgrad λ / Grenze λ₀","");O.add("ber","Bereich","");O.add("FK","Knickkraft F_K","kN");O.add("sk","Knickspannung σ_K","N/mm²");O.add("nu","Vorhandene Sicherheit F_K / F","");O.add("Fz","Zulässige Kraft F_K / ν","kN");
  const note=el("div",{class:"hint"});c.append(note);
  function calc(){const m=MAT[+ms.value][1],beta=[2,1,0.7,0.5][+fs.value],l=parse(L.value)/1000,d={d:parse(Dd.value)/1000,s:parse(Ss.value)/1000};const q=QS[+qs.value][1](d);
    const i=Math.sqrt(q.I/q.A),lk=beta*l,lam=lk/i;let sK,mode;
    if(lam>=m.l0||m.l0===0){sK=Math.PI**2*m.E/lam**2;mode="elastisch – Euler"}
    else if(m.gg){sK=(776-12*lam+0.053*lam**2)*1e6;mode="unelastisch – Tetmajer"}else{sK=m.a-m.b*lam;mode="unelastisch – Tetmajer"}
    const FK=sK*q.A,Fv=parse(F.value)*1000;O.o.i.textContent=fmt(Math.round(i*1e4)/10);O.o.lam.textContent=fmt(Math.round(lam))+" / "+(m.l0||"–");O.o.ber.textContent=mode;
    O.o.FK.textContent=fmt(Math.round(FK/10)/100);O.o.sk.textContent=fmt(Math.round(sK/1e5)/10);O.o.nu.textContent=Fv>0?fmt(Math.round(FK/Fv*100)/100):"–";O.o.Fz.textContent=fmt(Math.round(FK/parse(Sk.value)/10)/100);
    note.textContent=(Fv>0&&FK/Fv<parse(Sk.value)?"⚠ Geforderte Knicksicherheit nicht erreicht. ":"")+"Übliche Knicksicherheit: Euler ν = 3 … 6, Tetmajer ν = 2 … 4 (Maschinenbau). Bei sehr kleinem λ (< ca. 20) gilt die Druckfestigkeit."}
  [ms,qs,fs,L,Dd,Ss,F,Sk].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}

function schraubeCard(){
  const c=el("div",{class:"card"});c.dataset.s="schraube vorspannkraft anzugsmoment vdi 2230 festigkeitsklasse 8.8 10.9 12.9 reibung montage";c.dataset.g="Schrauben";
  c.append(el("div",{class:"grp"},"Schrauben"),el("h3",{},"Schraube: Montagevorspannkraft & Anzugsmoment (VDI 2230)"));
  const fg=el("div",{class:"fig"});fg.innerHTML=sv(rc(60,40,140,14,"lf")+rc(60,60,140,14,"lf")+rc(118,22,24,72,"ln")+rc(106,10,48,12,"lf")+rc(106,94,48,12,"lf")+marc(130,16,20,200,330)+tx(185,14,"M_A",1)+fa(220,47,220,30,"F_M",236,40)+fa(220,67,220,84,"",0,0));c.append(fg);
  c.append(el("div",{class:"f"},"F_M = ν·R_p0,2·A₀ / √(1 + 3·[3/2·d₂/d₀·(P/(π·d₂) + 1,155·μ_G)]²)   M_A = F_M·(0,16·P + 0,58·d₂·μ_G + D_Km/2·μ_K)"));
  const ss=el("select");GW_M.filter(a=>a[0]>=3&&a[0]<=36&&a[2]).forEach(a=>ss.append(el("option",{value:a[0]},"M"+String(a[0]).replace(".",","))));ss.value="10";
  const ks=el("select");[["8.8",640e6],["10.9",940e6],["12.9",1100e6],["A2-70 / A4-70",450e6],["A4-80",600e6],["5.6",300e6]].forEach(([n,v])=>ks.append(el("option",{value:v},n)));
  const num=(lab,v,u)=>{const i=el("input",{inputmode:"decimal",value:v});c.append(el("div",{class:"row"},el("label",{},lab),i,el("span",{},u)));return i};
  c.append(bxRow("Gewinde (Regelgewinde)",ss,1),bxRow("Festigkeitsklasse",ks,1));
  const mg=num("Reibungszahl Gewinde μ_G","0,12","–"),mk=num("Reibungszahl Kopfauflage μ_K","0,12","–"),nu=num("Ausnutzung Streckgrenze ν","0,9","–");
  const O=bxOut(c);O.add("FM","Montagevorspannkraft F_M","kN");O.add("MA","Anzugsmoment M_A","Nm");O.add("As","Spannungsquerschnitt A_s","mm²");
  c.append(el("div",{class:"hint"},"Richtwerte nach dem vereinfachten Verfahren VDI 2230 (Schaftschraube, Sechskant/ISK-Kopf, mittlere Durchgangsbohrung). μ = 0,12 entspricht leicht geölten, phosphatierten Schrauben; bei Edelstahl ohne Schmierung μ ≈ 0,2–0,3. Bei Rp0,2 der 8.8 ist für d ≤ 16 mm 640 N/mm², darüber 660 N/mm² (hier konservativ 640)."));
  function calc(){const d=+ss.value,m=GW_M.find(a=>a[0]===d),P=m[1],g=gwISO(d,P),d0=(g.d2+g.d3)/2,A0=Math.PI/4*d0**2,Rp=+ks.value/1e6,mG=parse(mg.value),mK=parse(mk.value),n=parse(nu.value);
    const FM=n*Rp*A0/Math.sqrt(1+3*(1.5*g.d2/d0*(P/(Math.PI*g.d2)+1.155*mG))**2);const DKm=(m[2]+m[5])/2;
    const MA=FM*(0.16*P+0.58*g.d2*mG+DKm/2*mK)/1000;O.o.FM.textContent=fmt(Math.round(FM/100)/10);O.o.MA.textContent=fmt(Math.round(MA*10)/10);O.o.As.textContent=fmt(Math.round(A0*10)/10)}
  [ss,ks,mg,mk,nu].forEach(e=>{e.addEventListener("input",calc);e.addEventListener("change",calc)});calc();return c}

/* ---------------- Tabellen je Reiter ---------------- */
function tolTables(){const b=el("div");
  b.append(el("h2",{},"ISO-Grundtoleranzen IT (µm) – ISO 286-1"),tbl(["Nennmass über … bis",..."5 6 7 8 9 10 11 12 13 14".split(" ").map(x=>"IT"+x)],ISO_R.map((r,i)=>[(i?ISO_R[i-1]:0)+" … "+r,...[5,6,7,8,9,10,11,12,13,14].map(g=>ISO_IT[g][i])])));
  b.append(el("h2",{},"Grundabmasse Wellen (µm)"),tbl(["über … bis","d (es)","e (es)","f (es)","g (es)","h","k (ei, IT4–7)","m (ei)","n (ei)","p (ei)"],ISO_R.map((r,i)=>[(i?ISO_R[i-1]:0)+" … "+r,...["d","e","f","g","h","k","m","n","p"].map(k=>ISO_SH[k][i])])),
    el("div",{class:"hint"},"Bohrungen A–H: EI = −es. K, M, N (bis IT8) und P–S (bis IT7): ES = −ei + Δ mit Δ = IT_n − IT_(n−1). r und s siehe Passungsrechner (feinere Stufung über 50 mm)."));
  b.append(el("h2",{},"Gängige Passungen (Einheitsbohrung)"),tbl(["Passung","Art","Anwendung (Beispiele)"],[["H7/g6","Spiel, eng","Gleitlager, Schieberäder, Führungen"],["H7/h6","Spiel, sehr eng","Zentrierungen, Wechselräder"],["H7/js6","Übergang","Riemenscheiben, Kupplungen (mit Passfeder)"],["H7/k6","Übergang","Zahnräder, Riemenscheiben auf Wellen"],["H7/n6","Übergang/Übermass","Lagerbuchsen, Zahnkränze"],["H7/p6","Übermass","Presssitz Buchsen, Kupplungsnaben"],["H7/s6","Übermass, fest","Schrumpfsitz Naben, Lagerbuchsen"],["H8/f7","Spiel","Gleitlager allgemein, Kolben"],["H8/e8","Spiel, weit","Lager mit grossem Spiel, Hebelbolzen"],["H11/h11","Spiel, grob","Landmaschinen, Scharniere"]]));
  b.append(el("h2",{},"Oberflächen: Rauheit"),tbl(["Rauheitsklasse","R_a (µm)","R_z ca. (µm)","Erreichbar z. B. durch"],[["N4",0.2,"1","Läppen, Feinschleifen, Polieren"],["N5",0.4,"1,6–2,5","Schleifen, Honen"],["N6",0.8,"4","Schleifen, Feindrehen"],["N7",1.6,"6,3–10","Feindrehen, Fräsen fein, Reiben"],["N8",3.2,"16","Drehen, Fräsen, Bohren"],["N9",6.3,"25","Drehen, Fräsen schruppen"],["N10",12.5,"50","Schruppen, Sägen"],["N11",25,"100","Brennschneiden, Sägen grob"]]),
    el("div",{class:"hint"},"Umrechnung R_z ≈ 4 … 7 × R_a ist nur ein Richtwert – auf Zeichnungen die geforderte Kenngrösse direkt angeben (ISO 21920)."));
  b.append(el("h2",{},"Form- und Lagetoleranzen – Symbole (ISO 1101)"),tbl(["Symbol","Eigenschaft","Art","Bezug nötig"],[["⏤","Geradheit","Form","nein"],["⏥","Ebenheit","Form","nein"],["○","Rundheit","Form","nein"],["⌭","Zylinderform","Form","nein"],["⌒","Linienform","Form","optional"],["⌓","Flächenform","Form","optional"],["∥","Parallelität","Richtung","ja"],["⟂","Rechtwinkligkeit","Richtung","ja"],["∠","Neigung","Richtung","ja"],["⌖","Position","Ort","meist"],["◎","Koaxialität / Konzentrizität","Ort","ja"],["⌯","Symmetrie","Ort","ja"],["↗","Lauf (Rund-/Planlauf)","Lauf","ja"],["⌰","Gesamtlauf","Lauf","ja"]]));
  return b}
function maschTables(){const b=el("div");
  b.append(el("h2",{},"Passfedern DIN 6885-1 (Form A) – Zuordnung"),tbl(["Wellen-Ø über … bis (mm)","b × h (mm)","Wellennut t₁ (mm)","Nabennut t₂ (mm)"],[["6 … 8","2 × 2",1.2,1],["8 … 10","3 × 3",1.8,1.4],["10 … 12","4 × 4",2.5,1.8],["12 … 17","5 × 5",3,2.3],["17 … 22","6 × 6",3.5,2.8],["22 … 30","8 × 7",4,3.3],["30 … 38","10 × 8",5,3.3],["38 … 44","12 × 8",5,3.3],["44 … 50","14 × 9",5.5,3.8],["50 … 58","16 × 10",6,4.3],["58 … 65","18 × 11",7,4.4],["65 … 75","20 × 12",7.5,4.9],["75 … 85","22 × 14",9,5.4],["85 … 95","25 × 14",9,5.4],["95 … 110","28 × 16",10,6.4]]),
    el("div",{class:"hint"},"Zulässige Flächenpressung (Richtwerte, ruhende Last): Nabe Stahl ≈ 100–150 N/mm², Nabe Grauguss ≈ 50–80 N/mm²."));
  b.append(el("h2",{},"Zahnräder – Normmodule DIN 780 (Reihe 1)"),tbl(["Modul m (mm)"],[["0,5 · 0,6 · 0,8 · 1 · 1,25 · 1,5 · 2 · 2,5 · 3 · 4 · 5 · 6 · 8 · 10 · 12 · 16 · 20 · 25"]]));
  b.append(el("h2",{},"Rollenketten DIN 8187 (Auswahl)"),tbl(["Kette","Teilung p (mm)","Rollen-Ø (mm)","Innere Breite (mm)","Bruchkraft ca. (kN)"],[["06 B-1",9.525,6.35,5.72,9],["08 B-1",12.7,8.51,7.75,18],["10 B-1",15.875,10.16,9.65,22.4],["12 B-1",19.05,12.07,11.68,29],["16 B-1",25.4,15.88,17.02,60]]));
  return b}
function werkTables(){const b=el("div");
  b.append(el("h2",{},"Stähle – Kurzname, Werkstoffnummer, Festigkeit (Richtwerte)"),tbl(["Kurzname","Werkstoff-Nr.","R_m (N/mm²)","R_e / R_p0,2 (N/mm²)","Hinweis"],[
    ["S235JR","1.0038","360–510",235,"Baustahl, schweissbar"],["S275JR","1.0044","410–560",275,"Baustahl"],["S355J2","1.0577","470–630",355,"Baustahl, schweissbar, zäh"],["E295","1.0050","470–610",295,"Maschinenbaustahl"],["E335","1.0060","570–710",335,"Maschinenbaustahl"],
    ["C45E","1.1191","650–800 (+N)",340,"Vergütungsstahl, +QT bis ≈ 800"],["42CrMo4","1.7225","900–1100 (+QT)",650,"Vergütungsstahl hochfest"],["34CrNiMo6","1.6582","1000–1200 (+QT)",800,"hochfest, zäh"],["16MnCr5","1.7131","–",null,"Einsatzstahl"],["11SMnPb30","1.0718","360–570",null,"Automatenstahl"],
    ["100Cr6","1.3505","–",null,"Wälzlagerstahl"],["X5CrNi18-10","1.4301","500–700",190,"Edelstahl V2A, austenitisch"],["X2CrNiMo17-12-2","1.4404","500–700",200,"Edelstahl V4A, 316L"],["X6CrNiMoTi17-12-2","1.4571","500–700",200,"V4A Ti-stabilisiert"],["X8CrNiS18-9","1.4305","500–700",190,"Edelstahl, gut zerspanbar"],["X20Cr13","1.4021","650–800 (+QT)",450,"Edelstahl martensitisch, härtbar"]].map(r=>r.map(x=>x==null?"–":x))));
  b.append(el("h2",{},"Aluminium-Knetlegierungen (Richtwerte)"),tbl(["Bezeichnung","Zustand","R_m (N/mm²)","R_p0,2 (N/mm²)","Hinweis"],[["EN AW-6060","T66",215,160,"Strangpressprofile"],["EN AW-6082","T6",310,260,"Konstruktion, gut schweissbar"],["EN AW-5754","H111",190,80,"Bleche, seewasserbeständig"],["EN AW-5083","H111",275,125,"Bleche, Schiffbau"],["EN AW-7075","T6",540,470,"hochfest, nicht schweissbar"],["EN AW-2007","T4",370,240,"Automatenlegierung"]]));
  b.append(el("h2",{},"Kunststoffe (Richtwerte)"),tbl(["Kunststoff","Dichte (g/cm³)","E-Modul (GPa)","R_m (N/mm²)","Dauertemp. max. (°C)","α (10⁻⁶/K)"],[["PA6",1.13,2.8,75,"80–100",80],["PA66",1.14,3.0,80,"80–120",80],["POM",1.41,2.8,65,100,110],["PE-HD",0.95,1.0,25,80,200],["PP",0.91,1.4,30,100,150],["PVC-U",1.4,3.0,55,60,80],["PTFE",2.17,0.5,25,260,120],["PEEK",1.32,3.7,100,250,47],["PC",1.2,2.4,65,125,65],["PMMA",1.19,3.3,70,80,70]]));
  b.append(el("h2",{},"Härtevergleich (Richtwerte nach ISO 18265, Stahl)"),tbl(["HV","HB","HRC","R_m ca. (N/mm²)"],[[100,95,"–",320],[150,143,"–",480],[200,190,"–",640],[250,238,22,800],[300,285,30,965],[350,333,36,1125],[400,380,41,1290],[450,428,45,1450],[500,475,49,1600],[550,"–",52,"–"],[600,"–",55,"–"],[650,"–",58,"–"],[700,"–",60,"–"],[750,"–",62,"–"],[800,"–",64,"–"]]),
    el("div",{class:"hint"},"Umrechnungen zwischen Härteskalen sind nur Näherungen und gelten für unlegierte/niedriglegierte Stähle."));
  return b}
function fertTables(){const b=el("div");
  b.append(el("h2",{},"Schnittgeschwindigkeiten (Richtwerte, Hartmetall beschichtet)"),tbl(["Werkstoff","Drehen v_c (m/min)","Fräsen v_c (m/min)","Bohren HM v_c (m/min)","Bohren HSS v_c (m/min)"],[["Baustahl S235","180–280","150–250","80–120","25–35"],["Vergütungsstahl C45/42CrMo4","150–220","120–200","70–100","15–25"],["Edelstahl 1.4301/1.4404","120–180","100–160","50–80","10–15"],["Grauguss","150–250","120–200","80–120","20–30"],["Aluminium","300–1000","300–1000","150–300","60–100"],["Messing","200–400","200–350","100–200","40–60"]]));
  b.append(el("h2",{},"Mindest-Biegeradien Blech (Richtwerte, quer zur Walzrichtung)"),tbl(["Werkstoff","r_min bei s ≤ 3 mm","r_min bei s = 3 … 6 mm"],[["DC01 / DC04","≈ 0,5·s – 1·s","≈ 1·s"],["S235JR","≈ 1·s","≈ 1,5·s"],["S355","≈ 1,5·s","≈ 2·s"],["Edelstahl 1.4301","≈ 1·s","≈ 1,5·s"],["Aluminium 5754 H111","≈ 0,5·s – 1·s","≈ 1·s"],["Aluminium 6082 T6","≈ 2·s – 3·s","≈ 3·s – 4·s"]]));
  b.append(el("h2",{},"Schweissnähte – Richtwerte"),tbl(["Grösse","Wert"],[["Kehlnaht a-Mass","a ≈ 0,7 · t_min, mindestens 3 mm"],["Zul. Nahtspannung S235 (Überschlag, statisch)","≈ 0,7 × 160 N/mm² ≈ 110 N/mm²"],["Zul. Nahtspannung S355 (Überschlag, statisch)","≈ 0,7 × 240 N/mm² ≈ 170 N/mm²"],["Nahtlänge rechnerisch","l_w = l − 2·a (Endkrater)"]]));
  return b}

/* ---------------- Aufbau: Reiter, Chips, globale Suche ---------------- */
function buildChips(grid,box){const groups=[...new Set([...grid.querySelectorAll(".card")].map(c=>c.dataset.g).filter(Boolean))];if(groups.length<2)return;
  const ch=el("div",{class:"chips"});const all=el("button",{type:"button",class:"chip on"},"Alle");ch.append(all);
  groups.forEach(g=>ch.append(el("button",{type:"button",class:"chip"},g)));
  ch.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;ch.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b));
    const g=b===all?null:b.textContent;grid.querySelectorAll(".card").forEach(c=>c.classList.toggle("chiphide",!!g&&c.dataset.g!==g))});
  box.insertBefore(ch,grid)}
function buchInit(){
  FB=fbMake();
  Object.assign(Q,{freq:{n:"Frequenz",u:{"Hz":1,"1/min":1/60,"kHz":1e3}},jmass:{n:"Massenträgheitsmoment",u:{"kg·m²":1,"kg·cm²":1e-4,"g·cm²":1e-7}},imp:{n:"Impuls",u:{"N·s":1,"kg·m/s":1}},
    spring:{n:"Federrate",u:{"N/mm":1e3,"N/m":1,"kN/m":1e3}},angv:{n:"Winkelgeschwindigkeit",u:{"rad/s":1,"1/min":2*Math.PI/60,"°/s":Math.PI/180}},um:{n:"Länge klein",u:{"µm":1e-6,"mm":1e-3}}});
  Q.vel.u["mm/min"]=1/60000;
  // Gruppen der bestehenden Mechanik-Karten den Kapiteln zuordnen
  const MAP={"Geometrie":"Geometrie & Mathe","Masse":"Geometrie & Mathe","Antrieb":"Kinematik & Dynamik","Pneumatik / Hydraulik":"Fluidmechanik","Querschnittswerte":"Querschnittswerte","Festigkeit":"Festigkeitslehre","Thermik":"Festigkeitslehre"};
  const fertOld=F.mech.filter(d=>d.g==="Fertigung");F.mech=F.mech.filter(d=>d.g!=="Fertigung");F.mech.forEach(d=>{d.g=MAP[d.g]||d.g});fertOld.forEach(d=>d.g="Spanen");
  const order=["Statik","Reibung","Kinematik & Dynamik","Festigkeitslehre","Fluidmechanik","Geometrie & Mathe","Querschnittswerte"];
  F.mech=[...F.mech,...FB.mech].sort((a,b)=>order.indexOf(a.g)-order.indexOf(b.g));
  FB.fert=[...FB.fert,...fertOld];
}
function buchBuild(){
  const mk=d=>{const c=card(d);c.dataset.g=d.g;return c};
  const gm=document.getElementById("g-mech");gm.querySelectorAll(".card").forEach(c=>{if(!c.dataset.g){const g=c.querySelector(".grp");if(g)c.dataset.g=g.textContent}});
  gm.insertBefore(knickCard(),[...gm.children].find(c=>c.dataset.g==="Festigkeitslehre")||null);
  const gw=gm.querySelector(".card");if(gw&&!gw.dataset.g)gw.dataset.g="Gewinde";
  // neue Reiter
  const add=(id,cards,tables)=>{const g=document.getElementById("g-"+id);cards.forEach(c=>g.append(c));if(tables)document.getElementById("p-"+id).append(tables)};
  add("masch",[schraubeCard(),...FB.masch.map(mk)],maschTables());
  add("tol",[passCard(),iso2768Card()],tolTables());
  add("werk",[],werkTables());
  add("fert",FB.fert.map(mk),fertTables());
  // Gewinde-Karte auch unter Maschinenelemente erreichbar machen (Verweis)
  ["mech","masch","fert"].forEach(id=>{const sec=document.getElementById("p-"+id),grid=document.getElementById("g-"+id);buildChips(grid,sec)});
  // globale Suche
  const gs=document.getElementById("gsearch");
  gs.addEventListener("input",()=>{const q=gs.value.toLowerCase().trim();document.body.classList.toggle("gsmode",!!q);
    document.querySelectorAll("section .grid .card").forEach(c=>{const s=(c.dataset.s||"")+" "+c.textContent.toLowerCase().slice(0,300);c.classList.toggle("gshide",!!q&&!q.split(/\s+/).every(w=>s.includes(w)))});
    document.querySelectorAll("section[data-title]").forEach(s=>{const vis=[...s.querySelectorAll(".grid .card")].some(c=>!c.classList.contains("gshide"));s.classList.toggle("gsempty",!!q&&!vis)})});
}
