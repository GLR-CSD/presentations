<!-- frontmatter
title: "WebXR Introductie: De brug naar 3D"
cohort: "2026-2027"
leerjaar: 2
module: 1
periode: 1
auteur: "Docententeam CSD"
tags: ["WebXR", "A-Frame", "3D", "Entity-Component-System", "Greyboxing", "Immersive Design", "Lesplanning"]
-->

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Immersive Design · Les 1 · Fundering WebXR</div>
<h1>WebXR Introductie: de brug naar 3D.</h1>
<h2><span class="lp-mark">Welkom in de 3D-wereld!</span></h2>
<p class="lp-lead lp-mt-m">Tot nu toe bouwde je platte 2D-webapplicaties. Vandaag gaan we letterlijk de <strong>diepte</strong> in.</p>

Note: Welkom bij de eerste les van de module WebXR. Tot nu toe hebben jullie platte 2D-webapplicaties gebouwd, maar vandaag gaan we letterlijk de diepte in. Dit is jullie voorbereiding op het keuzedeel Virtual en augmented reality.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Inspiratie</div>
<h2>Santuario Digital — WebXR Creative Environment Showcase</h2>
<p class="lp-lead lp-mt-s">“Het web zit niet meer vast aan platte schermen.”</p>
<p class="lp-mt-m"><a href="https://www.youtube.com/results?search_query=Santuario+Digital+WebXR+Creative+Environment+Showcase" target="_blank" rel="noopener">Open de video op YouTube &rarr;</a></p>
<p class="lp-kicker">Toon 1 tot 2 minuten.</p>

Note: Toon 1 tot 2 minuten van de video "Santuario Digital - WebXR Creative Environment Showcase". Kijk even goed naar wat hier gebeurt. Het web zit niet meer vast aan platte schermen.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Activeringsvraag · Denk na, overleg met je buur · 30 seconden</div>
<h2>Als je een stoel in een 3D-ruimte wilt plaatsen via code, welke informatie heeft de computer dan extra nodig?</h2>
<p class="lp-lead lp-mt-m">… in vergelijking met een gewone website?</p>

Note: Laat de klas kort nadenken en antwoord geven. Stuur het gesprek richting de komst van de "Z-as" (diepte). In 2D heb je alleen X en Y; bij een gewone website: links/rechts en boven/onder.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Jouw missie vandaag · Mijlpaal 1</div>
<h2>Greyboxing: bouw de statische lay-out van je strand</h2>
<div class="lp-grid-2 lp-mt-m">
<div class="lp-zone">
<div class="lp-zt">Eindproject</div>
<p class="lp-zb"><strong>Immersed</strong> — een interactieve strandervaring: zand, lucht en zee, 5+ objecten, interactie en een ingerichte 3D-ruimte.</p>
</div>
<div class="lp-zone lp-zone--blue">
<div class="lp-zt">Mijlpaal vandaag: Greyboxing</div>
<ul class="lp-checklist">
<li>Lucht</li>
<li>Zand</li>
<li><strong>5+ objecten</strong> (kubussen, cilinders)</li>
</ul>
</div>
</div>

Note: Voordat we gaan ontdekken hóe je in 3D codeert, is dit wat je vandaag gaat opleveren. Jullie bouwen de fundering voor het project 'Immersed'. We noemen dit 'Greyboxing': we gebruiken grijze blokken of simpele vormen zonder complexe textures, puur om de ruimte en schaal logisch in te richten.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">De 3D-ruimte · Fysieke oefening</div>
<h2>Laptops dicht, sta op!</h2>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-card"><span class="lp-num-sm">X</span><h3 class="lp-card-title">Links / rechts</h3><p class="lp-card-body">Armen wijd. Links is negatief, rechts is positief.</p></div>
<div class="lp-card"><span class="lp-num-sm">Y</span><h3 class="lp-card-title">Onder / boven</h3><p class="lp-card-body">De vloer is 0, het plafond is positief.</p></div>
<div class="lp-card"><span class="lp-num-sm">Z</span><h3 class="lp-card-title">Diepte</h3><p class="lp-card-body">Monitor in kijken = negatieve Z. Achter je rug is positief.</p></div>
</div>

Note: Laten we de ruimte om ons heen gebruiken. Armen wijd: dit is de X-as. Links is negatief, rechts is positief. Onder naar boven is de Y-as, waarbij de vloer 0 is en het plafond positief. En dan de belangrijkste, de Z-as: als je je monitor ín kijkt, de diepte in, dan is dat een negatieve Z-waarde. Achter je rug is positief. De docent wijst de muren van het klaslokaal aan.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Live coding · Kijk &amp; leer</div>
<h2>A-Frame &amp; het Entity-Component-System</h2>
<div class="lp-grid-2 lp-mt-m">
<pre class="lp-code lp-code--sm">&lt;<span class="lp-c-tag">!DOCTYPE html</span>&gt;
&lt;<span class="lp-c-tag">html</span>&gt;
  &lt;<span class="lp-c-tag">head</span>&gt;
    &lt;<span class="lp-c-tag">script</span> <span class="lp-c-attr">src</span>=<span class="lp-c-str">"https://aframe.io/releases/1.5.0/aframe.min.js"</span>&gt;&lt;/<span class="lp-c-tag">script</span>&gt;
  &lt;/<span class="lp-c-tag">head</span>&gt;
  &lt;<span class="lp-c-tag">body</span>&gt;
    &lt;<span class="lp-c-tag">a-scene</span>&gt;
      &lt;<span class="lp-c-tag">a-box</span> <span class="lp-c-attr">position</span>=<span class="lp-c-str">"0 1 -3"</span> <span class="lp-c-attr">color</span>=<span class="lp-c-str">"red"</span>&gt;&lt;/<span class="lp-c-tag">a-box</span>&gt;
    &lt;/<span class="lp-c-tag">a-scene</span>&gt;
  &lt;/<span class="lp-c-tag">body</span>&gt;
&lt;/<span class="lp-c-tag">html</span>&gt;</pre>
<div>
<div class="lp-card"><h3 class="lp-card-title">Entity: &lt;a-box&gt;</h3><p class="lp-card-body">Een lege doos in de 3D-wereld, nog zonder eigenschappen.</p></div>
<div class="lp-card lp-mt-s"><h3 class="lp-card-title">Component: position, color</h3><p class="lp-card-body">Een sticker met gedrag: waar? welke kleur?</p></div>
</div>
</div>

Note: Kijk goed mee. We maken een `<a-scene>`, dit is onze wereld. Daarin plaatsen we een `<a-box>` op position='0 1 -3' (dus 1 meter hoog, 3 meter van ons áf) en maken hem rood. Dit werkt via het Entity-Component-System. De box is een Entity (een lege doos) en de kleur rood is een Component, een sticker met gedrag die we erop plakken. Laptops blijven gesloten; de docent codeert live in VS Code via de beamer.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">JavaScript &amp; 3D · De overdracht</div>
<h2>A-Frame entities zijn gewoon HTML-elementen</h2>
<div class="lp-grid-2 lp-mt-m">
<pre class="lp-code lp-code--sm"><span class="lp-c-com">// Genereer objecten met JS</span>
const box = document
  .createElement(<span class="lp-c-str">'a-box'</span>);
box.setAttribute(
  <span class="lp-c-str">'position'</span>, <span class="lp-c-str">'2 1 -4'</span>);
box.setAttribute(
  <span class="lp-c-str">'color'</span>, <span class="lp-c-str">'blue'</span>);
scene.appendChild(box);</pre>
<div>
<p>Standaard JavaScript werkt direct:</p>
<ul class="lp-checklist">
<li><strong>document.createElement()</strong></li>
<li><strong>setAttribute()</strong></li>
<li><strong>appendChild()</strong></li>
</ul>
<p class="lp-kicker">Dit ga je zo meteen zelf doen: dynamisch een 3D-scene bouwen met een array.</p>
</div>
</div>

Note: Omdat A-Frame entities onder de motorkap gewoon HTML-elementen zijn, werkt standaard JavaScript hier direct op. Dat betekent dat je document.createElement('a-box') kunt gebruiken om objecten te genereren. En dat is precies wat jullie nu gaan doen.

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Aan de slag!</div>
<h2>Lab 1, Boss Fights en Mijlpaal 1</h2>
<div class="lp-grid-3 lp-mt-m">
<div class="lp-card"><span class="lp-num-sm">01</span><h3 class="lp-card-title">Lab 1</h3><p class="lp-card-body"><strong>A-Frame Scene Builder.</strong> Bouw met een JavaScript array dynamisch een 3D-scene. ± 45 min.</p></div>
<div class="lp-card"><span class="lp-num-sm">02</span><h3 class="lp-card-title">Boss Fights</h3><p class="lp-card-body">Bonus: wiskunde in 3D, procedural generation, externe assets of animaties. Zelf te kiezen.</p></div>
<div class="lp-card"><span class="lp-num-sm lp-num-sm--blue">03</span><h3 class="lp-card-title">Mijlpaal 1</h3><p class="lp-card-body"><strong>Greyboxing strand.</strong> Map aanmaken en je statische scene bouwen: lucht, zand, 5+ objecten.</p></div>
</div>
<div class="lp-go-banner lp-mt-m">
<span class="lp-go-label">Laptops open!</span>
<span class="lp-go-sub">Lees de Reader · start met Lab 1 · succes!</span>
</div>

Note: Laptops mogen open. Open de Reader bij Lab 1. Je gaat met een JavaScript array dynamisch een 3D-scene bouwen. Ben je daar snel mee klaar? Kies dan direct een Boss Fight uit de reader om jezelf uit te dagen met wiskunde of procedural generation. Ben je klaar met het Lab, dan start je met de Greyboxing voor je eindproject. Succes! Zet een aftellende timer op het scherm (bijv. 2,5 uur).

---

<!-- .slide: class="lp" -->

<div class="lp-eyebrow">Afsluiting</div>
<h2>Wat neem je mee?</h2>
<div class="lp-grid-2 lp-mt-m">
<div class="lp-card"><h3 class="lp-card-title">3D = X + Y + Z</h3><p class="lp-card-body">De Z-as (diepte) is de fundamentele toevoeging aan 2D.</p></div>
<div class="lp-card"><h3 class="lp-card-title">Entity + Component</h3><p class="lp-card-body">Entity = lege doos, Component = sticker met gedrag.</p></div>
<div class="lp-card"><h3 class="lp-card-title">JS = je gereedschap</h3><p class="lp-card-body">A-Frame entities zijn HTML-elementen: al je JS-kennis werkt.</p></div>
<div class="lp-card"><h3 class="lp-card-title">Greyboxing eerst</h3><p class="lp-card-body">Eerst ruimte en schaal, dan pas textures en details.</p></div>
</div>
<p class="lp-kicker lp-mt-s">Volgende les: textures, verlichting &amp; interactie — je strand komt tot leven!</p>

Note: Vandaag heb je de fundering gelegd: Z-as, Entity-Component-System, JavaScript voor 3D, en je bent gestart met Greyboxing. Volgende les: textures, verlichting en interactie — dan komt je strand tot leven.
