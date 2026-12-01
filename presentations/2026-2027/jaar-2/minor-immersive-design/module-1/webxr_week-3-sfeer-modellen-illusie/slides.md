<!-- frontmatter
title: "WebXR Week 3 — Sfeer, Modellen & Illusie"
cohort: "2026-2027"
leerjaar: 2
module: 1
periode: 1
auteur: "Docententeam CSD"
tags: ["WebXR","A-Frame","Modellen","Licht","Animatie","Lesplanning"]
-->

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">WebXR · Week 3 · Sfeer, Modellen &amp; Illusie</div>
<h1>Van blokken naar een levende wereld.</h1>
<h2><span class="lp-mark">Modellen, licht en beweging brengen je strand tot leven.</span></h2>
<p class="lp-lead lp-mt-m">Week 1 gaf je de ruimte, week 2 de zintuigen. Deze week halen we de grijze blokken weg en geven we je wereld een <strong>ziel</strong>.</p>

Note: Welkom bij week 3 van de WebXR-module. Jullie hebben al een strandscène gebouwd met primitieven en er interactie en geluid aan gehangen. Maar een wereld van grijze dozen voelt nog niet echt. Vandaag en morgen leren jullie drie technieken om dat te veranderen: echte 3D-modellen inladen, licht en schaduw instellen, en objecten laten bewegen. Dat is het verschil tussen een technische demo en een ervaring die je zintuigen prikkelt. Pak je project erbij, want je gaat het direct toepassen.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Status · Waar staan we?</div>
<h2>De ruimte en de zintuigen staan &mdash; nu komt de sfeer</h2>
<div class="lp-flow lp-mt-m">
<span class="lp-chip">Ruimte &amp; primitieven</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip">Interactie &amp; audio</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip lp-chip--primary">Sfeer &amp; illusie</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip">Deploy &amp; showcase</span>
</div>
<div class="lp-grid-2 lp-mt-m">
<div class="lp-zone">
<div class="lp-zt">Al gedaan</div>
<p class="lp-zb">Een herkenbare scène met <strong>primitieven</strong>, minimaal twee interactieve objecten en ruimtelijk geluid &mdash; alles op GitHub.</p>
</div>
<div class="lp-zone lp-zone--blue">
<div class="lp-zt">Deze week</div>
<p class="lp-zb">Primitieven vervangen door <strong>echte modellen</strong>, <strong>belichting</strong> en <strong>schaduwen</strong>, en beweging toevoegen met animaties.</p>
</div>
</div>

Note: Even de tussenstand. Week 1 heb je de ruimte opgebouwd met primitieven, week 2 heb je er klik-events en geluid aan gekoppeld. Dat staat allemaal op GitHub. Vandaag slaan we de brug naar het echte werk: de tijdelijke blokken gaan eruit en echte modellen komen erin, je zet licht en schaduw neer, en je laat dingen bewegen. Zo wordt het verschil tussen 'een technische demo' en 'een wereld die leeft'. Dat is precies wat de rubric onder '3D & Omgeving' en 'Go Wild' beloont.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Leerdoelen · Aan het einde van deze week</div>
<h2>Wat je na deze week kunt</h2>
<div class="lp-grid-4 lp-mt-m">
<div class="lp-card">
<span class="lp-num-sm">01</span>
<h3 class="lp-card-title">Modellen inladen</h3>
<p class="lp-card-body">Je laadt een extern <strong>GLTF/GLB</strong>-model in je scène en lost schaalproblemen op.</p>
</div>
<div class="lp-card">
<span class="lp-num-sm">02</span>
<h3 class="lp-card-title">Belichting zetten</h3>
<p class="lp-card-body">Je gebruikt <strong>ambient</strong>-, <strong>directional</strong>- en <strong>point</strong>-lights en beheerst schaduwen.</p>
</div>
<div class="lp-card lp-card--blue">
<span class="lp-num-sm lp-num-sm--blue">03</span>
<h3 class="lp-card-title">Animaties maken</h3>
<p class="lp-card-body">Je laat objecten <strong>roteren en zweven</strong> met het animation-component.</p>
</div>
<div class="lp-card lp-card--blue">
<span class="lp-num-sm lp-num-sm--blue">04</span>
<h3 class="lp-card-title">Sfeer neerzetten</h3>
<p class="lp-card-body">Je vertaalt het <strong>gevoel van het strand</strong> naar je eigen wereld.</p>
</div>
</div>

Note: Dit zijn de leerdoelen van week 3. Aan het einde van de week kun je: een extern GLTF- of GLB-model inladen en het op de juiste schaal en plek zetten; ambient-, directional- en point-lights toepassen en schaduwen aanzetten; objecten laten roteren en zweven met het animation-component; en het gevoel van de strandexcursie vertalen naar je eigen wereld. Die vier doelen komen allemaal terug in sessie 5 (theorie) en sessie 6 (productie) en in de rubric.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Voorkennis · Denk 30 seconden na</div>
<h2>Wat maakt een 3D-wereld &laquo;echt&raquo;?</h2>
<p class="lp-kicker lp-mt-s">Welk element heeft volgens jou het grootste effect? Kies er één &mdash; straks kom je erop terug.</p>
<div class="lp-grid-2 lp-mt-m">
<div class="lp-zone"><div class="lp-zt">A &middot; Meer objecten</div><p class="lp-zb">Zo veel mogelijk modellen in de scène proppen.</p></div>
<div class="lp-zone lp-zone--blue"><div class="lp-zt">B &middot; Licht &amp; kleur</div><p class="lp-zb">Een warme zon, schaduwen en een kloppend kleurenpalet.</p></div>
<div class="lp-zone lp-zone--blue"><div class="lp-zt">C &middot; Beweging</div><p class="lp-zb">Golven, zwevende objecten en kleine animaties.</p></div>
<div class="lp-zone"><div class="lp-zt">D &middot; Geluid</div><p class="lp-zb">Ruimtelijk geluid dat meebeweegt met je blik.</p></div>
</div>

Note: Voordat we de theorie induiken, een korte denkvraag. Wat maakt nu dat een 3D-wereld echt voelt? Laat studenten kort nadenken en er één kiezen, bespreek het daarna met de buur. De meeste kiezen B of C. De les van vandaag: het is de combinatie. Méér objecten toevoegen helpt bijna nooit. Licht, schaduw en beweging zijn juist de krachtige, goedkope middelen — daar zit het verschil tussen een blokkendoos en een levende wereld. Noteer de antwoorden op het bord; je kunt er aan het einde van de les op terugkomen.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Sessie 5 · Theorie &amp; Techniek · 90 min</div>
<h2>Drie technieken voor sfeer en illusie</h2>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-step">
<div class="lp-snum">25 min</div>
<div class="lp-st">Modellen inladen</div>
<p class="lp-sb">GLTF/GLB-bestanden in je scène zetten (&mdash; en waarom ze soms reusachtig of piepklein zijn).</p>
</div>
<div class="lp-step">
<div class="lp-snum">25 min</div>
<div class="lp-st">Licht &amp; schaduw</div>
<p class="lp-sb">Ambient, directional (de zon) en point lights, plus <strong>castShadow</strong> en <strong>receiveShadow</strong>.</p>
</div>
<div class="lp-step">
<div class="lp-snum">25 min</div>
<div class="lp-st">A-Frame animaties</div>
<p class="lp-sb">Het <strong>animation</strong>-component: roteren, zweven, met loop, alternate en easing.</p>
</div>
</div>
<div class="lp-zone lp-zone--lime lp-mt-m">
<div class="lp-zt">Daarna &middot; 15 min solo oefening</div>
<p class="lp-zb">Je laat een ingeladen model zweven &eacute;n ronddraaien onder een spotlight.</p>
</div>

Note: Sessie 5 is de theorie- en technieksessie. We doen drie blokken van ongeveer 25 minuten, met een live demo en meecodeer-momenten, en sluiten af met 15 minuten waarin je het zelf toepast. Eerst: modellen inladen. Daarna: licht en schaduw. Dan: animaties. De oefening onderaan is de brug naar sessie 6, waarin je dit allemaal op je eigen eindopdracht loslaat.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Sessie 5 · Modellen inladen</div>
<h2>Primitieven zijn leuk &mdash; modellen zijn beter</h2>
<div class="lp-split lp-split--code lp-mt-m">
<div>
<div class="lp-card">
<h3 class="lp-card-title">Zo werkt het</h3>
<p class="lp-card-body">Je laadt het bestand eerst in bij <strong>&lt;a-assets&gt;</strong> met een <strong>id</strong>, en plaats het op je scène met het <strong>gltf-model</strong>-component. Het id is je verwijzing.</p>
</div>
<div class="lp-card lp-card--alert lp-mt-s">
<h3 class="lp-card-title">Pas op: schaal</h3>
<p class="lp-card-body">Modellen komen in hun eigen eenheden. Een vuurtoren kan ineens 40 meter zijn &mdash; stel <strong>scale</strong> bij tot het klopt.</p>
</div>
</div>
<pre class="lp-code lp-code--sm">&lt;<span class="lp-c-tag">a-scene</span>&gt;
  &lt;<span class="lp-c-tag">a-assets</span>&gt;
    &lt;<span class="lp-c-tag">a-asset-item</span> <span class="lp-c-attr">id</span>=<span class="lp-c-str">"schelp"</span>
      <span class="lp-c-attr">src</span>=<span class="lp-c-str">"assets/shell.glb"</span>&gt;&lt;/<span class="lp-c-tag">a-asset-item</span>&gt;
    &lt;<span class="lp-c-tag">a-asset-item</span> <span class="lp-c-attr">id</span>=<span class="lp-c-str">"vuurtoren"</span>
      <span class="lp-c-attr">src</span>=<span class="lp-c-str">"assets/lighthouse.glb"</span>&gt;&lt;/<span class="lp-c-tag">a-asset-item</span>&gt;
  &lt;/<span class="lp-c-tag">a-assets</span>&gt;
<span></span>
  &lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">gltf-model</span>=<span class="lp-c-str">"#schelp"</span>
            <span class="lp-c-attr">position</span>=<span class="lp-c-str">"1 0.2 -3"</span>
            <span class="lp-c-attr">scale</span>=<span class="lp-c-str">"0.5 0.5 0.5"</span>&gt;&lt;/<span class="lp-c-tag">a-entity</span>&gt;
&lt;/<span class="lp-c-tag">a-scene</span>&gt;</pre>
</div>

Note: Tijd voor het eerste blok: modellen inladen. Primitieven zoals een box of een sphere zijn handig om je scène op te zetten, maar om echt een strand te maken wil je echte modellen: een schelp, een vuurtoren, een strandbal. In A-Frame laad je een .glb- of .gltf-bestand eerst in bij a-assets met een id. Daarna plaats je het met het gltf-model-component en verwijs je naar dat id met een hekje. Let goed op het schaalprobleem: elk model heeft zijn eigen eenheden. Soms is een model ineens veel te groot of juist piepklein. Dat lossen we op met scale. Demonstreer live: laad een model, zet het neer, en pas scale aan tot het klopt. Herinner studenten eraan: niets extra's toevoegen. Het model moet passen bij het thema van je strand.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Sessie 5 · Licht &amp; schaduw</div>
<h2>Licht bepaalt de sfeer &mdash; niet het aantal objecten</h2>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--ambient" role="img" aria-label="Diagram: zachte, gelijkmatige verlichting over de hele scène."></div>
<h3 class="lp-lc-t">Ambient</h3>
<p class="lp-lc-b">Zachte basisverlichting overal. Voorkomt pikzwarte schaduw, maar is vlak &mdash; laag houden.</p>
</div>
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--directional" role="img" aria-label="Diagram: een heldere lichtbron die evenwijdige stralen stuurt, zoals de zon."><span class="lp-disc"></span></div>
<h3 class="lp-lc-t">Directional</h3>
<p class="lp-lc-b">De zon: evenwijdige stralen uit &eacute;&eacute;n richting. Geeft richting &eacute;n schaduw op je hele scène.</p>
</div>
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--point" role="img" aria-label="Diagram: een puntbron die in alle richtingen straalt, zoals een lamp of spotlight."><span class="lp-disc"></span></div>
<h3 class="lp-lc-t">Point</h3>
<p class="lp-lc-b">Straalt in alle richtingen, zoals een lamp. Perfect om een detail of spotlight te benadrukken.</p>
</div>
</div>
<pre class="lp-code lp-code--sm lp-mt-m">&lt;<span class="lp-c-tag">a-scene</span> <span class="lp-c-attr">shadow</span>=<span class="lp-c-str">"type: pcfsoft"</span>&gt;
  &lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">light</span>=<span class="lp-c-str">"type: ambient; intensity: 0.6"</span>&gt;&lt;/<span class="lp-c-tag">a-entity</span>&gt;
  &lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">light</span>=<span class="lp-c-str">"type: directional; intensity: 0.8"</span> <span class="lp-c-attr">position</span>=<span class="lp-c-str">"2 4 1"</span>&gt;&lt;/<span class="lp-c-tag">a-entity</span>&gt;
  &lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">light</span>=<span class="lp-c-str">"type: point; intensity: 0.7"</span> <span class="lp-c-attr">position</span>=<span class="lp-c-str">"0 3 -2"</span>&gt;&lt;/<span class="lp-c-tag">a-entity</span>&gt;
<span></span>
  <span class="lp-c-com">&lt;!-- schaduw: scène aan + per object cast/receive --&gt;</span>
  &lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">geometry</span>=<span class="lp-c-str">"primitive: box"</span>
            <span class="lp-c-attr">material</span>=<span class="lp-c-str">"color: #c2a878"</span>
            <span class="lp-c-attr">shadow</span>=<span class="lp-c-str">"cast: true; receive: true"</span>&gt;&lt;/<span class="lp-c-tag">a-entity</span>&gt;
&lt;/<span class="lp-c-tag">a-scene</span>&gt;</pre>

Note: Nu het tweede blok: licht en schaduw. Veel studenten denken dat ze meer objecten nodig hebben, maar licht is de echte sfeermaker. Er zijn drie soorten. Ambient licht geeft een zachte basisverlichting overal — houd die laag, anders wordt je scène vlak. Directional licht is de zon: evenwijdige stralen die overal schaduw maken. Point licht straalt in alle richtingen, zoals een lamp of strandvuur, ideaal om een detail te benadrukken. Om schaduw te krijgen zet je op de scene het shadow-component (type: pcfsoft) én op elk object dat schaduw werpt of ontvangt shadow met cast en receive op true. Demonstreer: zet de schaduw uit en weer aan, laat de klas het verschil zien. Belangrijk: schaduwen kosten rekenkracht, dus gebruik ze gericht.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Sessie 5 · A-Frame animaties</div>
<h2>Beweging maakt je wereld levend</h2>
<div class="lp-split lp-split--code lp-mt-m">
<div>
<div class="lp-card">
<h3 class="lp-card-title">Het animation-component</h3>
<p class="lp-card-body">Je laat een eigenschap &mdash; zoals <strong>rotation</strong> of <strong>position</strong> &mdash; in de tijd veranderen.</p>
</div>
<div class="lp-card lp-card--blue lp-mt-s">
<h3 class="lp-card-title">loop &middot; alternate &middot; easing</h3>
<p class="lp-card-body"><strong>loop</strong> herhaalt oneindig, <strong>alternate</strong> gaat heen en weer (zweven) en <strong>easing</strong> maakt beweging vloeiend.</p>
</div>
<p class="lp-kicker lp-mt-s">Meerdere animaties op &eacute;&eacute;n object? Geef ze een eigen naam: <strong>animation__float</strong>.</p>
</div>
<pre class="lp-code lp-code--sm">&lt;<span class="lp-c-tag">a-entity</span> <span class="lp-c-attr">gltf-model</span>=<span class="lp-c-str">"#schelp"</span>
          <span class="lp-c-attr">position</span>=<span class="lp-c-str">"0 0.6 -3"</span>
<span></span>
          <span class="lp-c-com">&lt;!-- 1 · ronddraaien --&gt;</span>
          <span class="lp-c-attr">animation</span>=<span class="lp-c-str">"property: rotation;
                     to: 0 360 0; loop: true;
                     dur: 8000; easing: linear"</span>
<span></span>
          <span class="lp-c-com">&lt;!-- 2 · heen en weer zweven --&gt;</span>
          <span class="lp-c-attr">animation__float</span>=<span class="lp-c-str">"property: position;
                     dir: alternate; to: 0 1.2 -3;
                     loop: true; dur: 2000;
                     easing: easeInOutSine"</span>&gt;
&lt;/<span class="lp-c-tag">a-entity</span>&gt;</pre>
</div>

Note: Derde blok: animaties. Met het animation-component laat je een eigenschap in de tijd veranderen — bijvoorbeeld de rotatie of de positie. In het voorbeeld draait de schelp in acht seconden rond (property rotation, to 0 360 0) en zweeft hij tegelijk op en neer. Dat zweven doen we met dir: alternate — dan gaat de animatie heen en weer in plaats van te resetten. Met loop: true blijft hij oneindig doorgaan, en met easing kun je de beweging vloeiender maken (easeInOutSine laat het zachtjes versnellen en afremmen). Wil je twee animaties op één object? Geef ze een eigen naam, zoals animation en animation__float. Tip: houd bewegingen subtiel. Te veel tegelijk wordt druk en kost performance.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Solo oefening · 15 minuten</div>
<h2>Laat je model zweven en draaien onder een spotlight</h2>
<ul class="lp-checklist lp-mt-m">
<li>Laad een <strong>.glb-model</strong> uit je assets-map en zet het op een logische plek.</li>
<li>Plaats een <strong>point-light</strong> als spotlight boven je model.</li>
<li>Voeg een <strong>animation</strong> toe: laat het model ronddraaien om zijn as.</li>
<li>Voeg een tweede animation toe die het laat <strong>zweven</strong> (position + alternate).</li>
<li>Test in de browser en stel bij tot het er &laquo;echt&raquo; uitziet.</li>
</ul>
<div class="lp-go-banner lp-mt-m">
<span class="lp-go-label">Aan de slag!</span>
<span class="lp-go-sub">Lukt het niet? Vraag je buur of de docent &mdash; niet blijven hangen.</span>
</div>

Note: Nu mogen de laptops open. Je past in vijftien minuten toe wat je net hebt gezien. Laad een model, zet er een spotlight in de vorm van een point-light boven, en laat het ronddraaien én zweven met twee animaties. Loop rond en help studenten die vastlopen — vooral bij het schaalprobleem (model te groot/te klein) en bij de animatie-syntax (puntkomma's en aanhalingstekens). Dit is de opwarmer; in sessie 6 doe je hetzelfde op je eigen eindopdracht.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Sessie 6 · Productie · 90 min</div>
<h2>Wereld verrijken: van blokken naar realisme</h2>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-step">
<div class="lp-snum">10 min</div>
<div class="lp-st">Inspiratiecheck</div>
<p class="lp-sb">Hoe was het weer op het strand? Je bepaalt je lichtplan v&oacute;&oacute;r je begint.</p>
</div>
<div class="lp-step">
<div class="lp-snum">70 min</div>
<div class="lp-st">Bouwen</div>
<p class="lp-sb">Modellen, belichting, animaties en sfeer &mdash; de focus ligt op <strong>Go Wild</strong>.</p>
</div>
<div class="lp-step">
<div class="lp-snum">10 min</div>
<div class="lp-st">Commit &amp; push</div>
<p class="lp-sb">Je zet je voortgang vast op GitHub. De docent checkt of je op schema ligt.</p>
</div>
</div>
<div class="lp-zone lp-zone--blue lp-mt-m">
<div class="lp-zt">Doel van deze sessie</div>
<p class="lp-zb">Je vervangt de tijdelijke primitieven in je eindopdracht door <strong>echte modellen</strong> en zet de juiste <strong>sfeer</strong> neer met licht.</p>
</div>

Note: Dit is sessie 6, de productiesessie. We beginnen met een korte inspiratiecheck, dan heb je zeventig minuten om echt te bouwen aan je eindopdracht, en we sluiten af met committen en pushen. Het doel: de tijdelijke primitieven vervangen door echte modellen en de sfeer neerzetten met licht. Ik loop rond om te helpen en te checken dat je op schema ligt voor de oplevering in week 4.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Inspiratiecheck · 10 minuten</div>
<h2>Hoe was het weer op het strand?</h2>
<p class="lp-kicker lp-mt-s">Denk terug aan de excursie en kies je <strong>lichtplan</strong> v&oacute;&oacute;r je begint te bouwen.</p>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--directional" role="img" aria-label="Diagram: harde zon met scherpe schaduwen."><span class="lp-disc"></span></div>
<h3 class="lp-lc-t">Zonnig</h3>
<p class="lp-lc-b">Heldere directional-zon, scherpe schaduwen, hoge intensiteit en een lichtblauwe lucht.</p>
</div>
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--ambient" role="img" aria-label="Diagram: zachte, diffuse verlichting zonder harde schaduwen."></div>
<h3 class="lp-lc-t">Bewolkt</h3>
<p class="lp-lc-b">Zachte, diffuse ambient-verlichting, weinig schaduw, een gedempte en rustige sfeer.</p>
</div>
<div class="lp-light-card">
<div class="lp-light-viz lp-light-viz--point" role="img" aria-label="Diagram: warme, laag hangende puntbron zoals bij zonsondergang."><span class="lp-disc"></span></div>
<h3 class="lp-lc-t">Zonsondergang</h3>
<p class="lp-lc-b">Een warme point-light laag aan de horizon, lange schaduwen en oranje-roze tinten.</p>
</div>
</div>

Note: Voordat je gaat bouwen, denk je terug aan de excursie naar het strand. Hoe was het weer? Zonnig, bewolkt, of waren jullie er bij zonsondergang? Dat bepaalt je lichtplan. Een zonnige dag vraagt om een heldere directional-zon met scherpe schaduwen. Een bewolkte dag om zachte, diffuse ambient-verlichting. Een zonsondergang om een warme puntbron laag aan de horizon. Laat studenten in één minuut hun plan opschrijven: welk licht, welke kleur, welke sfeer. Zo bouwen ze met een doel voor ogen in plaats van wat aan te klooien.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Bouwen · 70 minuten</div>
<h2>Vervang je blokken en geef je wereld een ziel</h2>
<ul class="lp-checklist lp-mt-m">
<li>Vervang je primitieven door <strong>eigen modellen</strong> (bijv. gedownload via Sketchfab).</li>
<li>Stel de <strong>belichting</strong> in volgens je lichtplan &mdash; en zet schaduwen aan.</li>
<li>Maak animaties: laat water, objecten of details <strong>bewegen</strong>.</li>
<li>Verfijn de sfeer &mdash; kleur, mist of licht. Het moet voelen als een <strong>levende wereld</strong>.</li>
</ul>
<div class="lp-go-banner lp-mt-m">
<span class="lp-go-label">Go Wild</span>
<span class="lp-go-sub">Zonsondergang, mist, particle systems of een kettingreactie? Laat jezelf zien.</span>
</div>

Note: Nu bouw je zeventig minuten aan je eigen eindopdracht. De opdracht is helder: haal je primitieven weg en zet er echte modellen voor in de plaats. Zet de belichting volgens je plan en denk aan schaduwen. Voeg animaties toe, en verfijn de sfeer tot het aanvoelt als een levende wereld. Voor de 'Go Wild'-beoordeling mag je groots denken: zonsondergang, mist of regen met particle systems, objecten die reageren op elkaar in een kettingreactie. Loop rond, help waar nodig, en moedig studenten aan om net dat beetje verder te gaan dan het minimum.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Rubric · 3D &amp; Omgeving</div>
<h2>Wat telt mee voor &laquo;Voldoende&raquo; &mdash; en voor &laquo;Goed&raquo;?</h2>
<div class="lp-grid-2 lp-mt-m">
<div class="lp-card">
<h3 class="lp-card-title">Voldoende &middot; de minimum-eisen</h3>
<p class="lp-card-body">Minimaal <strong>3 modellen</strong>, logisch gepositioneerd in XYZ, met basis-belichting. Plus minimaal 2 interactieve objecten en achtergrond- &amp; trigger-geluid.</p>
</div>
<div class="lp-card lp-card--blue">
<h3 class="lp-card-title">Goed &middot; Go Wild</h3>
<p class="lp-card-body"><strong>Geavanceerde belichting</strong> (schaduwen, zonsondergang, point lights), <strong>complexe modellen</strong> en bijvoorbeeld particle systems &mdash; een wereld die echt leeft.</p>
</div>
</div>
<div class="lp-zone lp-mt-m">
<div class="lp-zt">Onthoud</div>
<p class="lp-zb">Meer objecten is niet het doel. <strong>Licht, schaduw, beweging en sfeer</strong> maken het verschil tussen &laquo;voldoende&raquo; en &laquo;goed&raquo;.</p>
</div>

Note: Even de rubric erbij. Voor een voldoende heb je minimaal drie modellen nodig die logisch in de ruimte staan, plus basis-belichting. Denk ook aan de interactie en het geluid uit week 2 — minimaal twee objecten die reageren op input, en achtergrond- én trigger-geluid. Voor 'Goed', oftewel Go Wild, kijkt de docent naar geavanceerde belichting met schaduwen, complexere modellen en extra's zoals particle systems. De belangrijkste boodschap: het gaat niet om méér objecten, maar om licht, schaduw, beweging en sfeer. Dat is precies wat je deze week leert.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Commit &amp; push · Afsluiting</div>
<h2>Zet je voortgang vast &mdash; volgende week deployen we</h2>
<div class="lp-flow lp-mt-m">
<span class="lp-chip">git add</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip">git commit -m &laquo;modellen + licht&raquo;</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip">git push</span>
<span class="lp-arrow" aria-hidden="true">&rarr;</span>
<span class="lp-chip lp-chip--primary">Docent-check</span>
</div>
<div class="lp-zone lp-zone--blue lp-mt-m">
<div class="lp-zt">Volgende week &middot; Week 4</div>
<p class="lp-zb">Opschonen (refactoring), live zetten via <strong>GitHub Pages</strong>, een nette <strong>README</strong> schrijven en je werk presenteren in de einddemo.</p>
</div>
<div class="lp-go-banner lp-mt-m">
<span class="lp-go-label">Einde week 3</span>
<span class="lp-go-sub">Commit je werk &mdash; en neem je mooiste wereld mee naar de showcase.</span>
</div>

Note: We sluiten week 3 af. Commit en push je werk met een duidelijke boodschap, bijvoorbeeld 'modellen en belichting toegevoegd'. Ik loop langs om te controleren of iedereen op schema ligt voor de oplevering. Volgende week, in week 4, gaan we opschonen, je project live zetten via GitHub Pages, een nette README schrijven en je werk presenteren in de einddemo. Zorg dat je vandaag een flinke stap hebt gezet, want volgende week ronden we af.
