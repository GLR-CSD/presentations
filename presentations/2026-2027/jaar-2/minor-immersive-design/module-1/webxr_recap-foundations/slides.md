<!-- frontmatter
title: "WebXR Recap — Van Zintuiglijk Strand naar 3D-Architectuur"
cohort: "2026-2027"
leerjaar: 2
module: 1
periode: 1
auteur: "Docententeam CSD"
tags: ["WebXR","A-Frame","Recap","3D","Immersive Design"]
-->

<!-- .slide: class="inverted" data-background-color="#111111" -->

<div class="hero">
<div>
<span class="badge">Creative Software Developer // Leerjaar 2</span>
<h1 style="margin-top:40px">Van Zintuiglijk Strand naar <span style="color:var(--glr-lime)">3D&#8209;Architectuur</span></h1>
<p class="sub">Beheers jij de vier pijlers van WebXR om straks in je projectgroep te knallen?</p>
</div>
<div class="hero-visual">
<svg viewBox="0 0 600 430" role="img" aria-label="Wireframe-kubus in een 3D-assenstelsel: X naar rechts, Y omhoog, Z naar de kijker toe.">
<g fill="none" stroke="#FFFFFF" stroke-width="3">
<rect x="190" y="150" width="200" height="200"/>
<rect x="270" y="80" width="200" height="200" stroke-dasharray="10 8"/>
<line x1="190" y1="150" x2="270" y2="80"/>
<line x1="390" y1="150" x2="470" y2="80"/>
<line x1="390" y1="350" x2="470" y2="280"/>
<line x1="190" y1="350" x2="270" y2="280" stroke-dasharray="10 8"/>
</g>
<g stroke="#A6E22E" stroke-width="5" fill="#A6E22E">
<line x1="190" y1="350" x2="560" y2="350"/><polygon points="580,350 556,338 556,362" stroke="none"/>
<line x1="190" y1="350" x2="190" y2="30"/><polygon points="190,10 178,34 202,34" stroke="none"/>
<line x1="190" y1="350" x2="70" y2="410"/><polygon points="52,419 78,418 68,398" stroke="none"/>
</g>
<g fill="#FFFFFF" font-size="30" font-weight="700">
<text x="548" y="392">X</text>
<text x="210" y="40">Y</text>
<text x="96" y="420">+Z</text>
</g>
</svg>
<pre><code class="language-html" data-trim>
&lt;a-scene&gt;
&lt;a-sphere position="0 1.6 -3"&gt;&lt;/a-sphere&gt;
&lt;/a-scene&gt;
</code></pre>
<div class="card card--cobalt" style="padding:22px 26px">
<p style="font-family:var(--font-display);font-weight:700;font-size:30px">Log nu in op menti.com — met je eigen naam.</p>
</div>
</div>
</div>

Note: [00:00 – 01:00] Welkom terug van de vakantie. Vóór de vakantie hebben jullie individueel Het Zintuiglijke Strand gebouwd in WebXR. Vanaf vandaag begint het groepswerk in een nieuwe ontwikkelomgeving. Voordat mijn collega jullie daarin meeneemt, doen we een scherpe terugblik van 25 minuten. Let op: we gebruiken Mentimeter op naam. Iedereen logt nú in op menti.com met voor- en achternaam. We gaan bij elke vraag pas door als de teller op 100% van de aanwezigen staat. Tip: tel de aanwezigen nu even, zodat je straks weet wanneer de teller "vol" is.

---

<div class="grid2" style="grid-template-columns:1fr 1.05fr;gap:72px">
<div class="stack" style="justify-content:center">
<p class="kicker">Feed-up // Geen cijfer, wel een eerlijke spiegel</p>
<h2 style="font-size:62px">Deze sessie laat precies zien welke 3D-concepten jij al beheerst en waar je nog moet bijspijkeren.</h2>
<span class="badge badge--outline" style="margin-top:40px">Formatief — telt niet mee</span>
</div>
<div class="process">
<div class="card fragment">
<span class="num">01</span>
<h3>100% Deelname</h3>
<p>Iedereen beantwoordt individueel 4 vragen: ruimte, modellen, events en zintuigen.</p>
</div>
<div class="card fragment">
<span class="num">02</span>
<h3>Foutenanalyse</h3>
<p>We bespreken vooral <em>waarom</em> een foute optie verleidelijk lijkt (Peer Instruction).</p>
</div>
<div class="card fragment">
<span class="num">03</span>
<h3>Jouw actieplan</h3>
<p>Je vertrekt met één concreet punt dat je vandaag nog opfrist, vóór het groepsproject start.</p>
</div>
</div>
</div>

Note: [01:00 – 02:30] Dit is een formatieve check (feed-up). Niemand krijgt een onvoldoende voor een fout antwoord, maar meeliften of gokken is geen optie: we stemmen op naam en wachten op 100%. Klik de drie stappen één voor één in: 1) Iedereen beantwoordt vier scharniervragen, één per pijler. 2) We kijken niet alleen naar het goede antwoord, maar vooral naar waarom een fout antwoord logisch voelde. Daar zit het leren. 3) Je gaat weg met één concreet actiepunt. Als je nu ontdekt dat je het XYZ-assenstelsel of DOM-events in 3D nog lastig vindt, kun je dat vandaag nog repareren, in plaats van over drie weken in je projectgroep.

---

<div class="head">
<p class="kicker">Foundations WebXR // Tier 1</p>
<h2>Elke interactieve 3D-wereld rust op ruimte, componenten, events en zintuiglijke sfeer.</h2>
</div>
<div class="bento">
<div class="card">
<span class="num">01 //</span>
<h3>3D-ruimte &amp; XYZ</h3>
<p>Een scène opbouwen met primitives en ze positioneren op de X-, Y- en Z-as.</p>
<div class="anchors"><span class="c">&lt;a-scene&gt;</span><span class="c">&lt;a-box&gt;</span><span class="c">position="x y z"</span></div>
</div>
<div class="card">
<span class="num">02 //</span>
<h3>Entity-Component-System (ECS)</h3>
<p>Losse bouwstenen koppelen aan een lege <span class="c">&lt;a-entity&gt;</span>.</p>
<div class="anchors"><span class="c">gltf-model</span><span class="c">scale</span><span class="c">animation</span></div>
</div>
<div class="card">
<span class="num">03 //</span>
<h3>Interactie &amp; events</h3>
<p>Input vangen met een cursor (gaze/klik) en eigenschappen aanpassen vanuit JavaScript.</p>
<div class="anchors"><span class="c">&lt;a-cursor&gt;</span><span class="c">querySelector</span><span class="c">setAttribute</span></div>
</div>
<div class="card">
<span class="num">04 //</span>
<h3>Zintuigen: licht &amp; audio</h3>
<p>Sfeer en richting creëren met lichtbronnen, schaduwen en ruimtelijk geluid.</p>
<div class="anchors"><span class="c">ambient</span><span class="c">directional</span><span class="c">shadow</span><span class="c">sound</span></div>
</div>
</div>

Note: [02:30 – 05:00] Loop kort langs de vier weken van Het Zintuiglijke Strand: 01 — de lege scène, primitives en het assenstelsel (week 1); 02 — externe modellen via ECS: een a-entity is een lege huls waar je componenten aan hangt; 03 — de Magische Kubus: klikken met de cursor en met JavaScript eigenschappen veranderen (week 2); 04 — sfeer: licht, schaduw, animatie en geluid (week 3–4). Dit zijn exact de concepten die je straks weer nodig hebt, ook in een andere engine: de namen veranderen, de ideeën niet. Laten we per pijler testen hoe scherp de kennis nog zit na de vakantie.

---

<h2 class="head" style="margin-bottom:28px">Een object verplaatsen in 3D vereist exact inzicht in breedte (X), hoogte (Y) en diepte (Z).</h2>
<div class="menti-split">
<div>
<span class="code-label">Scène — vraag 1 van 4</span>
<pre><code class="language-html" data-trim data-line-numbers="3">
&lt;!-- Camera op het startpunt: 0 1.6 0 --&gt;
&lt;a-sphere id="strandbal"
position="-2 0 -6"
radius="0.5"
color="#FF5500"&gt;
&lt;/a-sphere&gt;
</code></pre>
<div class="ask-row">
<p class="ask">De strandbal moet <strong>2 meter hoger</strong> zweven én <strong>3 meter dichter naar de camera</strong> komen, op dezelfde plek links/rechts. Wat wordt de nieuwe <span class="c">position</span>?</p>
<svg viewBox="0 0 330 210" role="img" aria-label="Geheugensteun: X naar rechts, Y omhoog, plus Z naar de kijker toe.">
<g stroke="#111" stroke-width="5" fill="#111">
<line x1="90" y1="150" x2="290" y2="150"/><polygon points="312,150 288,138 288,162"/>
<line x1="90" y1="150" x2="90" y2="36"/><polygon points="90,14 78,38 102,38"/>
<line x1="90" y1="150" x2="36" y2="186"/><polygon points="20,197 46,196 36,176"/>
</g>
<g font-size="26" font-weight="700" fill="#111">
<text x="292" y="194">X</text><text x="108" y="34">Y</text><text x="54" y="206">+Z</text>
</g>
</svg>
</div>
<ul class="options options--grid options--compact options--short">
<li class="option"><span class="letter">A</span><span><span class="c">position="-2 -3 -4"</span></span></li>
<li class="option"><span class="letter">B</span><span><span class="c">position="-2 2 -3"</span></span></li>
<li class="option"><span class="letter">C</span><span><span class="c">position="-2 2 -9"</span></span></li>
<li class="option"><span class="letter">D</span><span><span class="c">position="0 2 -3"</span></span></li>
</ul>
</div>
<div class="menti-embed-box" data-menti="q1">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — vraag 1: XYZ-positie" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [05:00 – 08:00] Lees de uitdaging hardop voor. Laat iedereen individueel stemmen in Mentimeter (A–D). De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Geef het antwoord nog NIET weg! Zodra de verdeling zichtbaar is: "Overleg 30 seconden met je buur waarom mensen hier vaak twijfelen tussen B en C." Daarna eventueel opnieuw laten stemmen (Peer Instruction, Mazur). ANTWOORD: B — position="-2 2 -3". X blijft -2, Y gaat van 0 naar 2, Z gaat van -6 naar -3. Misconcepties achter de afleiders: A — "-2 -3 -4": Y en Z door elkaar gehaald en de verkeerde richting op (omlaag in plaats van omhoog). C — "-2 2 -9": denkt dat -9 dichterbij is dan -6 ("groter getal = dichterbij"). In werkelijkheid is -9 drie meter verder weg. D — "0 2 -3": past X aan (de bal schuift naar het midden) terwijl links/rechts gelijk moest blijven.

---

<div class="head" style="margin-bottom:28px">
<p class="kicker">Analyse &amp; feedback // vraag 1 — antwoord B</p>
<h2>In WebXR betekent een minder negatieve Z-waarde dat het object dichter naar de kijker beweegt.</h2>
</div>
<div class="axes">
<div class="card">
<p class="svg-title">Vooraanzicht — camerabeeld</p>
<svg viewBox="0 0 520 570" role="img" aria-label="Vooraanzicht: X-as horizontaal van min drie tot drie, Y-as verticaal. De bal staat op X min twee en gaat van hoogte nul naar hoogte twee.">
<!-- 1 m = 70 px; x=0 bij 260, y=0 bij 440 -->
<g stroke="#B4B4BB" stroke-width="2">
<line x1="40" y1="440" x2="480" y2="440"/>
<line x1="260" y1="150" x2="260" y2="440"/>
</g>
<g fill="#111" font-size="20" text-anchor="middle">
<text x="50" y="506">-3</text><text x="120" y="506">-2</text><text x="190" y="506">-1</text><text x="260" y="506">0</text>
<text x="330" y="506">1</text><text x="400" y="506">2</text><text x="470" y="506">3</text>
</g>
<g fill="#111" font-size="20">
<text x="272" y="377">1</text><text x="272" y="307">2</text><text x="272" y="237">3</text>
</g>
<circle cx="120" cy="440" r="35" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="8 6"/>
<g class="fragment" data-fragment-index="1">
<rect x="85" y="170" width="70" height="270" fill="#A6E22E" fill-opacity=".3" stroke="#111" stroke-width="2" stroke-dasharray="6 6"/>
<text x="120" y="156" font-size="22" font-weight="700" fill="#111" text-anchor="middle">X = −2 blijft</text>
<g stroke="#111" stroke-width="5" fill="#111">
<line x1="70" y1="530" x2="450" y2="530"/>
<polygon points="470,530 446,518 446,542"/><polygon points="50,530 74,518 74,542"/>
</g>
<text x="40" y="566" font-size="20" font-weight="700" fill="#111">− links</text>
<text x="480" y="566" font-size="20" font-weight="700" fill="#111" text-anchor="end">+ rechts</text>
</g>
<g class="fragment" data-fragment-index="2">
<circle cx="120" cy="300" r="35" fill="#A6E22E" stroke="#111" stroke-width="4"/>
<g stroke="#111" stroke-width="5" fill="#111">
<line x1="120" y1="402" x2="120" y2="358"/><polygon points="120,340 108,362 132,362"/>
</g>
<text x="164" y="398" font-size="20" font-weight="700" fill="#111">Y: 0 → 2</text>
</g>
</svg>
</div>
<div class="card">
<p class="svg-title">Zijaanzicht — de camera kijkt richting −Z</p>
<svg viewBox="0 0 1000 560" role="img" aria-label="Zijaanzicht: de camera staat links op Z nul en hoogte 1,6 en kijkt naar rechts, richting min Z. De bal gaat van Z min zes op de grond naar Z min drie op twee meter hoogte: drie meter dichterbij.">
<!-- 1 m = 115 px horizontaal (z=0 bij x=90), 1 m = 110 px verticaal (y=0 bij 440) -->
<text x="960" y="40" font-size="22" font-weight="700" fill="#111" text-anchor="end">kijkrichting: −Z, de diepte in →</text>
<line x1="40" y1="440" x2="960" y2="440" stroke="#111" stroke-width="3"/>
<g stroke="#111" stroke-width="2">
<line x1="90" y1="432" x2="90" y2="448"/><line x1="205" y1="432" x2="205" y2="448"/><line x1="320" y1="432" x2="320" y2="448"/>
<line x1="435" y1="432" x2="435" y2="448"/><line x1="550" y1="432" x2="550" y2="448"/><line x1="665" y1="432" x2="665" y2="448"/>
<line x1="780" y1="432" x2="780" y2="448"/><line x1="895" y1="432" x2="895" y2="448"/>
</g>
<g fill="#111" font-size="20" text-anchor="middle" class="t-code">
<text x="90" y="526">0</text><text x="205" y="526">-1</text><text x="320" y="526">-2</text><text x="435" y="526">-3</text>
<text x="550" y="526">-4</text><text x="665" y="526">-5</text><text x="780" y="526">-6</text><text x="895" y="526">-7</text>
</g>
<text x="40" y="554" font-size="18" fill="#111">Z-as (m)</text>
<rect x="50" y="242" width="60" height="44" fill="#111"/>
<polygon points="110,252 134,240 134,288 110,276" fill="#111"/>
<text x="40" y="222" font-size="22" font-weight="700" fill="#111">camera (0 1.6 0)</text>
<circle cx="780" cy="440" r="55" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="8 6"/>
<text x="848" y="400" font-size="19" font-weight="700" fill="#111" class="t-code">oud: -2 0 -6</text>
<g class="fragment" data-fragment-index="2">
<g stroke="#111" stroke-width="5" fill="#111">
<line x1="780" y1="380" x2="780" y2="298"/><polygon points="780,280 768,302 792,302"/>
</g>
<circle cx="780" cy="220" r="55" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="8 6"/>
<text x="800" y="345" font-size="22" font-weight="700" fill="#111">+2 m (Y)</text>
</g>
<g class="fragment" data-fragment-index="3">
<g stroke="#111" stroke-width="5" fill="#111">
<line x1="722" y1="220" x2="514" y2="220"/><polygon points="494,220 518,208 518,232"/>
</g>
<circle cx="435" cy="220" r="55" fill="#A6E22E" stroke="#111" stroke-width="4"/>
<rect x="478" y="128" width="300" height="42" fill="#111"/>
<text x="628" y="157" font-size="22" font-weight="700" fill="#A6E22E" text-anchor="middle">−6 → −3 = 3 m dichterbij</text>
<text x="435" y="312" font-size="20" font-weight="700" fill="#111" text-anchor="middle" class="t-code">nieuw: -2 2 -3</text>
<text x="960" y="76" font-size="20" fill="#111" text-anchor="end">optie C (−9) = 3 m verder weg, buiten dit beeld</text>
</g>
</svg>
</div>
</div>

Note: [08:00 – 10:00] Koppel terug op de Mentimeter-resultaten: "Ik zag dat X% voor C koos. Wie kan uitleggen waarom C logisch voelt?" Klik daarna de drie stappen in: 1) X — links is min, rechts is plus. De bal staat op -2 en moet daar blijven, dus D valt af. 2) Y — in 3D is Y altijd de hoogte. Van 0 naar 2 is twee meter omhoog, dus A (Y = -3) valt af. 3) Z — de camera kijkt standaard de -Z richting in. Hoe negatiever Z, hoe verder weg. Van -6 naar -3 is dus drie meter dichterbij; -9 (optie C) is juist drie meter verder weg. Benadruk het verschil met 2D-web: in CSS heb je alleen X en Y, gerekend vanaf linksboven, en loopt Y naar beneden. In een 3D-ruimte is Y altijd de hoogte (omhoog is plus) en gaat Z de diepte in. Ezelsbruggetje: +Z wijst naar jou toe, uit het scherm.

---

<h2 class="head" style="margin-bottom:28px">Externe 3D-modellen vereisen zowel correcte asset-preloading als schaalbeheersing op de entity.</h2>
<div class="menti-split">
<div>
<span class="code-label">Bug — vraag 2 van 4</span>
<pre><code class="language-html" data-trim data-line-numbers="|7-8">
&lt;a-scene&gt;
&lt;a-assets&gt;
&lt;a-asset-item id="vuurtoren-glb"
src="assets/lighthouse.glb"&gt;
&lt;/a-asset-item&gt;
&lt;/a-assets&gt;
&lt;a-entity src="vuurtoren-glb"
scale="100 100 100"
position="0 0 -10"&gt;&lt;/a-entity&gt;
&lt;/a-scene&gt;
</code></pre>
<p class="ask">De Sketchfab-vuurtoren is onzichtbaar óf vult het hele scherm. Welke <strong>twee fouten</strong> zitten erin?</p>
<div class="options-wrap">
<ul class="options options--grid options--compact">
<li class="option"><span class="letter">A</span><span>Een <span class="c">.glb</span> moet in een <span class="c">&lt;a-box&gt;</span> staan, en <span class="c">position</span> mist de eenheid px.</span></li>
<li class="option"><span class="letter">B</span><span><span class="c">gltf-model="#vuurtoren-glb"</span> (met <span class="c">#</span>) ontbreekt, én <span class="c">scale</span> 100 maakt een extern model vaak gigantisch.</span></li>
<li class="option"><span class="letter">C</span><span><span class="c">&lt;a-assets&gt;</span> moet buiten <span class="c">&lt;a-scene&gt;</span> staan, en <span class="c">scale</span> werkt alleen op primitives.</span></li>
<li class="option"><span class="letter">D</span><span>De camera rendert geen <span class="c">.glb</span> zonder JavaScript click-event.</span></li>
</ul>
<div class="feedback overlay fragment">
<p class="k">Juist: B — zo werkt het wél</p>
<pre><code class="language-html" data-trim>
&lt;a-entity gltf-model="#vuurtoren-glb"
scale="0.5 0.5 0.5"
position="0 0 -10"&gt;&lt;/a-entity&gt;
</code></pre>
<p>Schaal onbekend? <span class="c">Ctrl + Alt + I</span> opent de Inspector: sleep tot het klopt en neem de waarde over in je code.</p>
</div>
</div>
</div>
<div class="menti-embed-box" data-menti="q2">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — vraag 2: ECS en modellen" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [10:00 – 13:00] Laat stemmen tot 100%. De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Bespreek pas daarna; met de pijltoets markeer je eerst regels 7–8 en daarna verschijnt de feedbackkaart over de opties. ANTWOORD: B. Bespreek het Entity-Component-System (ECS): een a-entity is op zichzelf een lege huls. Pas als je er het juiste component aan hangt, krijgt het uiterlijk of gedrag. "src" is geen component op een entity, dus er gebeurt niets. Het component heet gltf-model en verwijst met een # naar het id in a-assets (net als een CSS-selector). Schaal: modellen van Sketchfab hebben elk hun eigen eenheid. Sommige zijn in centimeters gemodelleerd en zijn al reusachtig; met scale 100 vul je dan het hele scherm of sta je erín. Debug-tip: Ctrl + Alt + I opent de A-Frame Inspector. Daar zie je het model en pas je live de schaal aan. Misconcepties: A — denkt in HTML/CSS: een a-box is een primitive, geen container; A-Frame rekent in meters, niet in pixels. C — a-assets moet juist BINNEN a-scene staan; scale werkt op elke entity. D — verwart rendering met interactie: renderen gebeurt altijd, events zijn alleen voor input.

---

<h2 class="head" style="margin-bottom:28px">Zonder raycaster-cursor en het juiste attribuut reageert een 3D&#8209;object niet op JavaScript-events.</h2>
<div class="menti-split">
<div>
<span class="code-label">Bug hunt — vraag 3 van 4</span>
<pre><code class="language-html" data-trim data-line-numbers="|1|8">
&lt;a-camera&gt;&lt;/a-camera&gt;
&lt;a-box id="schelp" position="0 1 -3"
color="#FFFFFF"&gt;&lt;/a-box&gt;
&lt;script&gt;
const schelp = document.querySelector('#schelp');
schelp.addEventListener('click', () =&gt; {
schelp.style.backgroundColor = '#A6E22E';
});
&lt;/script&gt;
</code></pre>
<p class="ask">De student klikt op de schelp, maar er gebeurt niets. Wat zijn de <strong>twee oorzaken</strong>?</p>
<ul class="options options--grid options--compact">
<li class="option"><span class="letter">A</span><span><span class="c">&lt;a-cursor&gt;</span> ontbreekt in <span class="c">&lt;a-camera&gt;</span>, én kleur wijzig je met <span class="c">setAttribute('color', …)</span> i.p.v. <span class="c">style.backgroundColor</span>.</span></li>
<li class="option"><span class="letter">B</span><span><span class="c">querySelector</span> werkt niet op 3D-elementen, en <span class="c">addEventListener</span> kent geen <span class="c">'click'</span>.</span></li>
<li class="option"><span class="letter">C</span><span>Het script moet in <span class="c">&lt;a-assets&gt;</span> staan, en de schelp mist een <span class="c">sound</span>-component.</span></li>
<li class="option"><span class="letter">D</span><span>Een <span class="c">&lt;a-box&gt;</span> verandert pas van kleur als je de pagina herlaadt.</span></li>
</ul>
</div>
<div class="menti-embed-box" data-menti="q3">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — vraag 3: interactie en events" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [13:00 – 16:00] Dit is het belangrijkste scharnierpunt voor programmeurs: hoe praat je code met een 3D-object? Laat iedereen stemmen. De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Kies daarna twee studenten met VERSCHILLENDE antwoorden en laat ze hun redenering uitleggen (Peer Instruction). Eventueel opnieuw stemmen. Daarna met de pijltoets: eerst regel 1 markeren, dan regel 8. ANTWOORD: A. Oorzaak 1 (regel 1): zonder cursor is er geen raycaster, dus de browser weet niet welk 3D-object je aanklikt. Er wordt nooit een click-event op de schelp afgevuurd. Fix: <a-camera><a-cursor></a-cursor></a-camera> (alternatief voor muisbediening: cursor="rayOrigin: mouse" op de scène). Oorzaak 2 (regel 8): een a-box is geen div. Het wordt getekend in WebGL, niet door CSS, dus style.backgroundColor doet niets. In A-Frame verander je componenten: schelp.setAttribute('color', '#A6E22E'); Misconcepties: B — querySelector en addEventListener werken juist prima: A-Frame-elementen zíjn DOM-elementen. C — a-assets is alleen voor het preloaden van bestanden; een sound-component heeft niets met klikken te maken. D — A-Frame past componenten real-time aan; herladen is nooit nodig.

---

<div class="head">
<p class="kicker">Analyse &amp; feedback // vraag 3 — antwoord A</p>
<h2>Elke 3D-interactie doorloopt de keten van raycasting, event-detectie en component-mutatie.</h2>
</div>
<div class="flow">
<div class="card fragment" data-fragment-index="1">
<span class="num">1 // Waarnemen</span>
<h3>Input &amp; raycast</h3>
<p>De cursor schiet een onzichtbare lijn vanuit het midden van het scherm (of de controller) en detecteert waar je naar kijkt of klikt.</p>
<span class="c">&lt;a-cursor&gt;</span>
</div>
<div class="arrow fragment" data-fragment-index="2" aria-hidden="true"><svg viewBox="0 0 56 56"><polygon points="4,18 30,18 30,4 54,28 30,52 30,38 4,38" fill="#111"/></svg></div>
<div class="card fragment" data-fragment-index="2">
<span class="num">2 // Luisteren</span>
<h3>Event listener</h3>
<p>Een listener op de entity vangt de actie op in de DOM: <span class="c" style="font-size:20px">'click'</span>, <span class="c" style="font-size:20px">'mouseenter'</span>.</p>
<span class="c">entity.addEventListener('click', …)</span>
</div>
<div class="arrow fragment" data-fragment-index="3" aria-hidden="true"><svg viewBox="0 0 56 56"><polygon points="4,18 30,18 30,4 54,28 30,52 30,38 4,38" fill="#111"/></svg></div>
<div class="card fragment" data-fragment-index="3" style="background:var(--glr-lime)">
<span class="num" style="background:var(--glr-black);color:var(--glr-lime)">3 // Veranderen</span>
<h3>Component-mutatie</h3>
<p style="color:#000">Je past een component real-time aan: kleur, positie, een animatie of een geluid.</p>
<span class="c">entity.setAttribute('color', …)</span>
</div>
</div>
<div class="chain fragment" data-fragment-index="4">
<span class="badge badge--cobalt">Jouw kettingreactie</span>
<pre><code class="language-javascript" data-trim>
schelp.addEventListener('click', () => {   // 2. luisteren
lucht.setAttribute('color', '#1B1F3B');   // 3. veranderen
onweer.components.sound.playSound();      // 3. veranderen
});
</code></pre>
</div>

Note: [16:00 – 17:30] Klik de keten stap voor stap in. 1) Waarnemen: de cursor is een raycaster. Hij schiet een onzichtbare straal en weet zo welk object je raakt. Zonder deze stap is er geen event (dat was de eerste bug). 2) Luisteren: precies zoals op een gewone webpagina met addEventListener, maar dan op een 3D-entity. 3) Veranderen: niet via CSS, maar door een component te muteren met setAttribute, of door een animatie of geluid te starten (dat was de tweede bug). Verbind dit met hun eigen project: wie had in Het Zintuiglijke Strand een kettingreactie gebouwd, bijvoorbeeld klik op schelp → lucht wordt donker → onweergeluid start? Dat is exact deze drietrapsraket (laatste fragment). Deze keten bestaat in elke engine, ook in Unity: input → event → state change.

---

<h2 class="head" style="margin-bottom:28px">Ruimtelijke geloofwaardigheid ontstaat pas wanneer lichtrichting, schaduw en geluidsafstand samenwerken.</h2>
<div class="menti-split">
<div>
<p class="ask" style="margin-top:0">Kampvuur op <span class="c">position="4 0 -8"</span>. Het knetteren moet <strong>alleen dichtbij hoorbaar</strong> zijn, én de vuurtoren moet <strong>een schaduw werpen</strong> door de ondergaande zon. Welke combinatie klopt?</p>
<div class="compare">
<div class="card">
<p class="lbl">Platte scène</p>
<svg viewBox="0 0 400 230" role="img" aria-label="Platte scène: vuurtoren gelijkmatig belicht, geen schaduw, geluid overal even luid.">
<rect x="0" y="170" width="400" height="60" fill="#E4E4E7"/>
<polygon points="170,170 190,50 210,50 230,170" fill="#C9C9CF" stroke="#111" stroke-width="3"/>
<rect x="182" y="30" width="36" height="22" fill="#C9C9CF" stroke="#111" stroke-width="3"/>
<g stroke="#111" stroke-width="3" fill="none">
<path d="M300 60 q12 14 0 28"/><path d="M314 50 q22 24 0 48"/>
</g>
<text x="320" y="128" font-size="18" font-weight="700" fill="#111" text-anchor="middle">overal even luid</text>
</svg>
<p class="note">ambient · <span class="c" style="font-size:18px">&lt;audio&gt;</span> in je hoofd</p>
</div>
<div class="card">
<p class="lbl">Zintuiglijke scène</p>
<svg viewBox="0 0 400 230" role="img" aria-label="Zintuiglijke scène: zon schijnt schuin, de vuurtoren werpt een lange schaduw, het kampvuur heeft geluidscirkels die afnemen met afstand.">
<rect x="0" y="170" width="400" height="60" fill="#E4E4E7"/>
<polygon points="230,170 380,170 380,190 210,190" fill="#111" fill-opacity=".55"/>
<polygon points="110,170 130,50 150,50 170,170" fill="#FFFFFF" stroke="#111" stroke-width="3"/>
<rect x="122" y="30" width="36" height="22" fill="#FFFFFF" stroke="#111" stroke-width="3"/>
<circle cx="40" cy="40" r="22" fill="#A6E22E" stroke="#111" stroke-width="3"/>
<g stroke="#111" stroke-width="3"><line x1="66" y1="54" x2="104" y2="76"/><line x1="64" y1="68" x2="98" y2="92"/></g>
<polygon points="300,170 312,140 324,170" fill="#111"/>
<g fill="none" stroke="#111" stroke-width="2">
<circle cx="312" cy="160" r="30"/><circle cx="312" cy="160" r="52" stroke-dasharray="6 6"/><circle cx="312" cy="160" r="74" stroke-dasharray="2 8"/>
</g>
</svg>
<p class="note">directional + schaduw · <span class="c" style="font-size:18px">sound</span> op de entity</p>
</div>
</div>
<ul class="options options--grid options--compact">
<li class="option"><span class="letter">A</span><span>Een <span class="c">ambient</span> light voor de schaduw, plus een <span class="c">&lt;audio autoplay&gt;</span>-tag onderin je HTML.</span></li>
<li class="option"><span class="letter">B</span><span><span class="c">sound</span> op de kampvuur-entity, plus een <span class="c">directional</span> light met <span class="c">castShadow: true</span> en <span class="c">shadow</span> op de objecten.</span></li>
<li class="option"><span class="letter">C</span><span>Mp3-volume op 10%, en de grond donkergrijs kleuren waar de schaduw hoort.</span></li>
<li class="option"><span class="letter">D</span><span>Schaduw en ruimtelijk geluid werken automatisch zodra je een <span class="c">.glb</span> inlaadt.</span></li>
</ul>
</div>
<div class="menti-embed-box" data-menti="q4">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — vraag 4: licht, schaduw en audio" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [17:30 – 20:00] Laat stemmen tot 100%. De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Bespreek daarna direct (deze vraag combineert analyse en feedback). ANTWOORD: B (een point light met castShadow werkt ook). In A-Frame-code: <a-entity light="type: directional; castShadow: true" position="-5 4 2"></a-entity> <a-entity gltf-model="#vuurtoren-glb" shadow="cast: true"></a-entity> <a-plane ... shadow="receive: true"></a-plane> <a-entity position="4 0 -8" sound="src: #knetter; autoplay: true; refDistance: 2; rolloffFactor: 3"></a-entity> (castShadow/receiveShadow zijn de namen in Three.js. In A-Frame heet het op objecten het shadow-component, met cast en receive. Het sound-component is standaard positioneel: positional: true.) Waarom ambient light nooit een schaduw kan werpen: het komt van alle kanten tegelijk, dus er is geen richting en daardoor geen "achterkant" waar een schaduw kan vallen (optie A). Audio in 3D hangt aan een plek in de ruimte: hoe verder je wegloopt, hoe zachter het klinkt. Een gewone <audio>-tag klinkt "in je hoofd", als achtergrondmuziek. Volume op 10% (C) is overal even zacht, en een grijze vlek is nep-schaduw die niet meebeweegt met licht of objecten. D: niets gaat automatisch, schaduw moet je expliciet aanzetten op licht én objecten. Let ook op de autoplay-restrictie van browsers: geluid start pas na de eerste gebruikersinteractie (klik/tik). Start geluid daarom bijvoorbeeld in een click-handler met el.components.sound.playSound().

---

<!-- .slide: class="inverted" data-background-color="#111111" -->

<h2 class="head" style="margin-bottom:28px">Beoordeel op basis van de vier scharniervragen eerlijk je eigen startniveau per pijler.</h2>
<div class="menti-split menti-split--wide">
<div class="brief">
<p class="brief-lead">Schuif per pijler één slider, <span class="mark">op naam</span>:</p>
<ol class="pillars">
<li><span class="num">01</span>3D-ruimte &amp; XYZ</li>
<li><span class="num">02</span>ECS &amp; externe assets</li>
<li><span class="num">03</span>Interactie &amp; scripting</li>
<li><span class="num">04</span>Sfeer &amp; zintuigen</li>
</ol>
<ol class="scale-legend" aria-label="Betekenis van de schaal">
<li><span class="n">1</span><span>Hulp nodig</span></li>
<li><span class="n">2</span><span>Herken het, maar kan het nog niet</span></li>
<li><span class="n">3</span><span>Lukt met een voorbeeld erbij</span></li>
<li><span class="n">4</span><span>Lukt zelfstandig</span></li>
<li><span class="n">5</span><span>Kan het uitleggen aan een klasgenoot</span></li>
</ol>
</div>
<div class="menti-embed-box" data-menti="scales">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — zelfdiagnose per pijler" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [20:00 – 21:30] Mentimeter-vraagtype: "Scales" met vier stellingen, schaal 1–5 (1 = hulp nodig, 5 = kan dit uitleggen aan een klasgenoot). Links staat de betekenis van elke score. Nu ze de vier inhoudelijke vragen hebben gemaakt, kunnen ze zichzelf niet meer voor de gek houden: de vragen dienen als ijkpunt tegen overschatting (Dunning-Kruger). Vraag expliciet: "Baseer je score op hoe je vraag 1 tot 4 maakte, niet op hoe je je voelt." De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Het groepsoverzicht laat direct zien hoe de vlag erbij hangt: welke pijler is als groep het zwakst? Benoem dat hardop.

---

<div class="head">
<p class="kicker">Feed-forward // kies je vervolgstap</p>
<h2>Gebruik de uitkomst van je zelfdiagnose om vandaag gericht één kennishiaat te dichten.</h2>
</div>
<div class="routes">
<div class="card route">
<span class="cond" style="background:var(--glr-black);color:var(--glr-lime)">Route A // Op één pijler ≤ 3? → Repareren</span>
<div class="step">
<h3>Moeite met XYZ of modellen</h3>
<p>Open je eigen <em>Zintuiglijke Strand</em> in de Inspector (<span class="c">Ctrl + Alt + I</span>) en oefen 15 minuten met <span class="c">position</span>, <span class="c">rotation</span> en <span class="c">scale</span>.</p>
</div>
<div class="step">
<h3>Moeite met events of code</h3>
<p>Pak <span class="c">js-cheatsheet.pdf</span> en de oefening <em>Magische Kubus</em> (week 2) erbij en schrijf zelf één werkende click-trigger met <span class="c">setAttribute</span>.</p>
</div>
</div>
<div class="card route" style="background:var(--glr-lime)">
<span class="cond" style="background:var(--glr-white)">Route B // Overal 4 of 5? → Verbinden</span>
<div class="step">
<h3>Jij wordt de 3D-gids van je groep</h3>
<p style="color:#000">In je projectgroep ben jij de aangewezen persoon om teamgenoten mee te nemen in 3D-logica en event-structuren.</p>
</div>
<div class="step">
<h3>Uitdaging</h3>
<p style="color:#000">Leg de keten waarnemen → luisteren → veranderen in twee minuten uit aan iemand uit route A.</p>
</div>
</div>
</div>
<p class="handoff">Jouw gekozen route schrijf je zo in het exit-ticket →</p>

Note: [21:30 – 24:00] Volgens Baartman & Gulikers heeft peilen alleen zin als je er direct een concrete vervolgactie (feed-forward) aan koppelt. Laat iedereen nu een route kiezen: Route A (score 3 of lager op een pijler): kies het reparatiepunt dat bij je laagste pijler past. Route B (overal 4 of 5): jij bent in je groep de 3D-gids. Koppel ze eventueel direct aan iemand uit route A (peer tutoring). Laat ze hun keuze straks in het exit-ticket opschrijven. Dat maakt het commitment concreet.

---

<!-- .slide: class="inverted" data-background-color="#111111" -->

<h2 class="head" style="margin-bottom:28px">Formuleer jouw persoonlijke kracht en je concrete focuspunt vóór de start van het groepsproject.</h2>
<div class="menti-split menti-split--wide">
<div class="brief">
<p class="brief-lead">Verplicht exit-ticket. Typ in Mentimeter, <span class="mark">met je naam</span>:</p>
<div class="prompt">
<span class="num">1</span>
<div>
<h3>Kracht</h3>
<p>Mijn sterkste 3D-skill die ik meeneem naar mijn groep</p>
<p class="eg">bijv. 3D-belichting · JS click-events · ruimtelijke opbouw</p>
</div>
</div>
<div class="prompt">
<span class="num">2</span>
<div>
<h3>Reparatie-actie</h3>
<p>Het enige punt dat ik vandaag nog opzoek of oefen</p>
<p class="eg">bijv. Y vs. Z · <span class="c">setAttribute</span>-syntax · schaduwen aanzetten</p>
</div>
</div>
<p class="format">Schrijf het zo: <span class="c">Kracht: … / Oefenen: …</span></p>
</div>
<div class="menti-embed-box menti-embed-box--exit" data-menti="exit">
<div class="menti-status"><span>📱 menti.com</span><span>//</span><span>Code: [ <span class="code" data-menti-code>0000 0000</span> ]</span><span>//</span><span>Wacht op 100%</span></div>
<div class="menti-frame">
<iframe title="Mentimeter live — exit-ticket" allowfullscreen></iframe>
<div class="menti-empty"><h3>Mentimeter nog niet gekoppeld</h3><p>Vul <span class="c">MENTI.embedUrl</span> in bovenaan het script. Zie <span class="c">MENTIMETER_SETUP.md</span>.</p></div>
<div class="menti-veil"><strong>Grafiek verborgen</strong><span>Eerst stemt iedereen: wacht op 100%.</span></div>
</div>
<div class="menti-foot">
<span class="menti-state" aria-live="polite">Grafiek verborgen</span>
<button type="button" class="menti-toggle" aria-pressed="false">[ Verberg / Toon grafiek ]</button>
</div>
</div>
</div>

Note: [24:00 – 28:00] Mentimeter-vraagtype: "Open Ended", deelnemers op naam. Geef 2–3 minuten. De grafiek rechts staat afgedekt zodat niemand meeloopt met de eerste stemmers. Klik [ Verberg / Toon grafiek ] of druk M zodra de teller op 100% staat. Controleer of alle namen binnen zijn op het scherm; spreek ontbrekende namen persoonlijk aan. Dit overzicht wordt geëxporteerd (resultaten downloaden in Mentimeter), zodat zowel ik als mijn collega die het stokje overneemt precies weten wie waar sterk in is, en wie extra begeleiding nodig heeft bij het programmeren of het ruimtelijk inzicht. Bedank de studenten en geef het woord aan je collega!
