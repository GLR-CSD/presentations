<!-- frontmatter
title: "Input velden"
cohort: "2026-2027"
leerjaar: 1
module: 1
periode: 1
auteur: "Docententeam CSD"
tags: ["Interface1", "HTML", "Formulieren", "form", "input", "label", "textarea", "select", "GET en POST", "JavaScript", "Events"]
-->

<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/01-hook-formulier-invullen-telefoon.png" data-background-size="cover" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Interface1 · Hoofdstuk 5 · Creative Software Developer</p>
<h1 class="title title--xl">Input velden</h1>
<p class="lede">Van een leeg formulier naar een pagina die live reageert op wat jij typt.</p>
<div class="footer"><span>Interface1 · Input velden</span><span class="num">01</span></div>

Note: Welkom. Tot nu toe hebben jullie pagina's gebouwd die iets laten zien. Vandaag draaien we het om: de gebruiker geeft óns informatie. Rode draad (ABT): bijna alles wat je op een website invult gaat via een formulier, EN daar zijn kant-en-klare HTML-tags voor, MAAR een slordig formulier frustreert gebruikers en stuurt de verkeerde data door, DAAROM leer je vandaag hoe je een formulier goed opbouwt en hoe je met JavaScript live op invoer reageert. Laat deze slide staan terwijl studenten binnenkomen.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:60px"></div>
<p class="kicker kicker--lime">Even nadenken · Denk – deel · 1 minuut</p>
<p class="big-q">Waar heb jij vandaag al iets ingevuld op een website of app?</p>
<p class="lede" style="font-size:28px;max-width:900px;margin-top:26px">Noem er twee aan je buur. Wat moest je invullen, en hoe zag dat veld eruit?</p>
<div class="footer"><span>Interface1 · Input velden</span><span class="num">02</span></div>

Note: Gagné 1 en 3: aandacht en voorkennis. Eén minuut met je buur, haal daarna 3 à 4 voorbeelden op. Vaak genoemd: inloggen, zoeken op YouTube of Google, een bericht in een chat, adresgegevens bij een webshop, je aanmelden voor een nieuwsbrief. Vraag door op de vorm: was het een klein veld, een groot tekstvak, een lijstje om uit te kiezen, een kalendertje? Die verschillen zijn precies wat we vandaag leren bouwen.

---

<p class="kicker">Lesdoelen</p>

## Aan het einde van deze les kun je …

1. **uitleggen** wat `<form>`, `<input>`, `<label>`, `<textarea>` en `<select>` doen;
2. een formulier **bouwen** met passende input types en attributen zoals `required` en `readonly`;
3. **aantonen** wat het verschil is tussen `method="get"` en `method="post"`;
4. met `addEventListener` en `event.target.value` de invoer **uitlezen** en live op de pagina **tonen**.

<div class="footer"><span>Interface1 · Input velden</span><span class="num">03</span></div>

Note: Gagné 2: doelen. Van begrijpen (doel 1) via toepassen (doel 2 en 4) naar analyseren (doel 3: je toont het verschil zelf aan in opdracht 5.B). Elk doel komt terug in een opdracht: 5.A voor doel 1 en 2, 5.B voor doel 3, 5.C voor doel 4.

---

<p class="kicker">Agenda · Route</p>

## Eerst de bouwstenen, dan zelf bouwen, dan JavaScript

<div class="rows rows--tight">
  <div class="listrow"><span class="n">5.1</span><div><h3>Formulieren: form, input en label</h3><p>Wat doet elke tag, en welke attributen heb je echt nodig?</p></div></div>
  <div class="listrow"><span class="n">5.2</span><div><h3>Opdracht 5.A: je eerste formulier</h3><p>Starten met een stukje code en dat in zes stappen uitbreiden.</p></div></div>
  <div class="listrow"><span class="n">5.3</span><div><h3>Input types</h3><p>Hoe het type bepaalt wat de browser je laat zien.</p></div></div>
  <div class="listrow"><span class="n">5.4</span><div><h3>Speciale velden: textarea en select · opdracht 5.B</h3><p>Lange tekst, vaste keuzes, en verzenden met GET en POST.</p></div></div>
  <div class="listrow"><span class="n">5.5</span><div><h3>Input velden en JavaScript · opdracht 5.C</h3><p>Een kop die live meeverandert met wat je typt.</p></div></div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">04</span></div>

Note: De nummers volgen de paragrafen in de reader (hoofdstuk 5), zodat studenten thuis makkelijk kunnen terugbladeren. Kort doorlopen, niet uitweiden.

---

<!-- .slide: class="slide-hero-scrim scrim-card at-right" data-background-image="assets/05-context-afhaken-checkout-formulier.png" data-background-size="cover" -->

<div class="scrim-card__panel">
  <p class="kicker">Case · Waarom formulieren ertoe doen</p>
  <h2 class="title title--sm">Een slordig formulier frustreert gebruikers en stuurt de verkeerde data door</h2>
  <p class="lede">Eén vergeten label of verkeerd type, en de klant haakt af.</p>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">05</span></div>

Note: Gagné 1 en 3: de MAAR uit de rode draad. Vraag: heb jij weleens een bestelling afgebroken door een lastig formulier? Wat was er mis: te veel velden, een onduidelijke foutmelding, een veld dat niet te vinden was? Verzamel er twee of drie. Dit zijn precies de fouten die we vandaag leren voorkomen, met de juiste tags en attributen.

---

<p class="kicker">5.1 · Formulieren</p>

## Een formulier bestaat uit een form met labels en inputs

<div class="row" style="margin-top:8px">
<div class="col code-sm" style="flex:1 1 62%">

```html [1,7|2,4|3,5|6]
<form>
  <label for="voornaam">Voornaam:</label><br>
  <input type="text" id="voornaam" name="voornaam"><br>
  <label for="achternaam">Achternaam:</label><br>
  <input type="text" id="achternaam" name="achternaam"><br><br>
  <input type="submit" value="Verstuur">
</form>
```

</div>
<div class="col" style="flex:1 1 38%">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">index.html</span></div>
  <div class="browser__body">
    <form data-page="index.html">
      <label for="d51-voornaam">Voornaam:</label><br>
      <input type="text" id="d51-voornaam" name="voornaam"><br>
      <label for="d51-achternaam">Achternaam:</label><br>
      <input type="text" id="d51-achternaam" name="achternaam"><br><br>
      <input type="submit" value="Verstuur">
    </form>
  </div>
</div>
<p class="small" style="margin-top:14px">Dit is een echt formulier. Vul het in en klik op Verstuur.</p>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">06</span></div>

Note: Gagné 4: inhoud. Loop met de pijltjes door de code. Stap 1: het form-element is de ouder (parent) van alle invoervelden. Stap 2: de label-tags, de tekst bij een veld. Stap 3: de input-tags, de velden zelf. Stap 4: een input met type submit is de verstuurknop. De br-tags zijn niet belangrijk voor het formulier: zie ze als de enter in HTML (een nieuwe regel). Vul daarna live je naam in rechts en klik op Verstuur: kijk naar de adresbalk. Daar komen we zo op terug bij method.

---

<p class="kicker">5.1 · De form-tag</p>

## De attributen van `<form>` bepalen wat er gebeurt als je op Verstuur klikt

```html
<form action="betalen.php" method="post" autocomplete="on" novalidate>
```

<svg viewBox="0 0 1142 240" role="img" aria-labelledby="fp-t fp-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="fp-t">Vier attributen van form, in de volgorde van het versturen</title>
  <desc id="fp-d">Autocomplete laat de browser eerder ingevulde waarden voorstellen. Novalidate zet de controle uit. Method bepaalt hoe de gegevens worden verstuurd, get of post. Action is de url waarheen ze gaan. De laatste stap, action, is groen.</desc>
  <defs><marker id="fp-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <g>
      <rect x="1" y="40" width="235" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="1" y="40" width="235" height="8"/>
      <text x="24" y="88" style="font-family:var(--font-mono);font-weight:600" font-size="22">AUTOCOMPLETE</text>
      <text x="24" y="130" style="font-family:var(--font-display);font-weight:800" font-size="30">Onthouden?</text>
      <text x="24" y="166" font-size="22">on of off</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M240 115 H 298" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#fp-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <rect x="303" y="40" width="235" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="303" y="40" width="235" height="8"/>
      <text x="326" y="88" style="font-family:var(--font-mono);font-weight:600" font-size="22">NOVALIDATE</text>
      <text x="326" y="130" style="font-family:var(--font-display);font-weight:800" font-size="30">Checken?</text>
      <text x="326" y="166" font-size="22">Uit met dit woord</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M542 115 H 600" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#fp-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <rect x="605" y="40" width="235" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="605" y="40" width="235" height="8"/>
      <text x="628" y="88" style="font-family:var(--font-mono);font-weight:600" font-size="22">METHOD</text>
      <text x="628" y="130" style="font-family:var(--font-display);font-weight:800" font-size="30">Hoe?</text>
      <text x="628" y="166" font-size="22">get of post</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M844 115 H 902" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#fp-pijl)"/>
    <g class="fragment" data-fragment-index="3">
      <rect x="907" y="40" width="234" height="150" style="fill:var(--mark)"/>
      <text x="930" y="88" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">ACTION</text>
      <text x="930" y="130" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="30">Waarheen?</text>
      <text x="930" y="166" style="fill:var(--key)" font-size="22">Naar betalen.php</text>
    </g>
  </g>
</svg>

<p class="small" style="margin-top:14px">Alle attributen uitproberen? <a href="https://www.w3schools.com/tags/tag_form.asp">W3Schools: de form-tag</a></p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">07</span></div>

Note: In het eerste voorbeeld had de form-tag geen attributen, maar in de praktijk heb je ze wel nodig. Klik de pijlen één voor één van links naar rechts: dat is ook de volgorde waarin het gebeurt. Autocomplete (on of off): de browser stelt eerder ingevulde waarden voor, op basis van het name-attribuut; het lijstje dat je browser toont. Novalidate: de browser checkt de required-velden niet meer; geen waarde nodig, alleen het woord is genoeg; handig tijdens het testen. Method (get of post): de manier van versturen, het verschil zie je op de volgende slide. Action: de URL waar de gegevens naartoe gaan; de webshop-analogie: na het opslaan van je adres wil je naar de betaalpagina, niet op dezelfde pagina blijven.

---

<p class="kicker">5.1 · method</p>

## Met GET zie je de gegevens terug in de URL, met POST niet

<div class="grid2" style="margin-top:6px">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">webshop.nl/bestelling</span></div>
  <div class="browser__body">
    <form method="get" data-page="webshop.nl/bestelling">
      <p style="font-weight:700;margin-bottom:6px">method="get"</p>
      <div class="field"><label for="dget-order">Ordernummer</label><input type="text" id="dget-order" name="orderId" value="1234" style="width:140px"></div>
      <div class="field"><label for="dget-klant">Klantnummer</label><input type="text" id="dget-klant" name="clientId" value="2345" style="width:140px"></div>
      <input type="submit" value="Verstuur">
    </form>
  </div>
</div>
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">webshop.nl/bestelling</span></div>
  <div class="browser__body">
    <form method="post" data-page="webshop.nl/bestelling">
      <p style="font-weight:700;margin-bottom:6px">method="post"</p>
      <div class="field"><label for="dpost-order">Ordernummer</label><input type="text" id="dpost-order" name="orderId" value="1234" style="width:140px"></div>
      <div class="field"><label for="dpost-klant">Klantnummer</label><input type="text" id="dpost-klant" name="clientId" value="2345" style="width:140px"></div>
      <input type="submit" value="Verstuur">
    </form>
  </div>
  <div class="browser__post"></div>
</div>
</div>

<div class="defbox defbox--sm">
  <span class="k">Onthoud</span>
  <p><strong>GET</strong> zet de gegevens als <em>query parameters</em> achter de URL. <strong>POST</strong> stuurt ze onzichtbaar mee; die lees je uit met een script op de server. Dat doe je later dit jaar zelf met PHP.</p>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">08</span></div>

Note: Live demo. Klik eerst links op Verstuur: de adresbalk wordt ?orderId=1234&clientId=2345. Dat hebben studenten vast weleens gezien. Klik dan rechts: de URL blijft hetzelfde, en onder het venster zie je wat er onzichtbaar is meegestuurd. Vraag: welke methode zou je gebruiken voor een wachtwoord? (POST, anders staat het in je browsergeschiedenis.) Dit is ook de kern van opdracht 5.B, waar studenten het verschil zelf met een echte server testen.

---

<p class="kicker">5.1 · De input-tag</p>

## `type` is voor de browser, `name` voor de server en `value` is de waarde

<div class="evidence-stage" style="margin-top:24px">
<svg viewBox="0 0 1142 330" role="img" aria-labelledby="ia-t ia-d" style="width:100%;max-height:370px;height:auto;display:block">
  <title id="ia-t">De drie attributen van een input-tag</title>
  <desc id="ia-d">Een input met type email, name email en value jan@voorbeeld.nl. Het type is voor de browser, de name is de naam waaronder de server de waarde ontvangt, de value is de waarde zelf. De name is groen.</desc>
  <defs><marker id="ia-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <text x="49" y="104" textLength="108" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="30">&lt;input</text>
    <text x="1075" y="104" textLength="18" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="30">&gt;</text>
  </g>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1">
      <path d="M283 122 L 182 186" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ia-pijl)"/>
      <rect x="167" y="64" width="232" height="54" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="161" y="58" width="244" height="66"/>
      <text x="175" y="104" textLength="216" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="30">type="email"</text>
      <rect x="7" y="190" width="350" height="130" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="1" y="184" width="362" height="142"/>
      <text x="29" y="234" style="font-family:var(--font-mono);font-weight:600" font-size="22">TYPE</text>
      <text x="29" y="278" style="font-family:var(--font-display);font-weight:800" font-size="30">Voor de browser</text>
      <text x="29" y="308" font-size="22">Kiest het invoerelement</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="2">
      <path d="M517 122 L 571 186" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ia-pijl)"/>
      <rect x="401" y="64" width="232" height="54" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="395" y="58" width="244" height="66"/>
      <text x="409" y="104" textLength="216" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="30">name="email"</text>
      <rect x="396" y="190" width="350" height="130" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="390" y="184" width="362" height="142"/>
      <text x="418" y="234" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">NAME</text>
      <text x="418" y="278" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="30">Voor de server</text>
      <text x="418" y="308" style="fill:var(--key)" font-size="22">De naam van de waarde</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3">
      <path d="M859 122 L 960 186" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ia-pijl)"/>
      <rect x="635" y="64" width="448" height="54" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="629" y="58" width="460" height="66"/>
      <text x="643" y="104" textLength="432" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="30">value="jan@voorbeeld.nl"</text>
      <rect x="785" y="190" width="350" height="130" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="779" y="184" width="362" height="142"/>
      <text x="807" y="234" style="font-family:var(--font-mono);font-weight:600" font-size="22">VALUE</text>
      <text x="807" y="278" style="font-family:var(--font-display);font-weight:800" font-size="30">De waarde</text>
      <text x="807" y="308" font-size="22">Startwaarde, lees met JS</text>
    </g>
  </g>
</svg>
<span class="callout-tag fragment callout-pop" data-fragment-index="4" style="--x:36%;--y:1%">Zonder name: niet meegestuurd</span>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">09</span></div>

Note: De input-tag is een van de eerste tags waarmee je in HTML interactiviteit kon maken, en is in de loop der jaren flink uitgebreid. Klik de drie delen af. Type: wat voor informatie het is; de browser toont er een passend element bij, zoals een kleurkiezer bij type="color"; komt terug in 5.3 met een hele rij voorbeelden. Name: de naam waaronder de server de waarde ontvangt; herinner aan de demo met GET: orderId en clientId in de URL zijn precies de name-attributen. Zonder name wordt het veld niet meegestuurd (laatste klik). Value: niet verplicht; handig voor een standaardwaarde, of om de inhoud met JavaScript te lezen en aan te passen, zoals in opdracht 5.C.

---

<p class="kicker">5.1 · De input-tag</p>

## Met `required`, `readonly` en `disabled` bepaal je wat de gebruiker mag

<div class="row" style="margin-top:6px">
<div class="col" style="flex:1 1 52%">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">aanmelden.html</span></div>
  <div class="browser__body">
    <form data-page="aanmelden.html">
      <div class="field"><label for="dreq-email">E-mailadres</label><input type="email" id="dreq-email" name="email" required style="width:240px"></div>
      <div class="field"><label for="dreq-klant">Klantnummer</label><input type="text" id="dreq-klant" name="klantnummer" value="2345" readonly style="width:240px"></div>
      <div class="field"><label for="dreq-code">Kortingscode</label><input type="text" id="dreq-code" name="kortingscode" value="GLR10" disabled style="width:240px"></div>
      <input type="submit" value="Verstuur">
    </form>
  </div>
</div>
</div>
<div class="col" style="flex:1 1 48%">
<div class="rows rows--tight" style="margin-top:20px">
  <div class="listrow"><span class="n">01</span><div><h3>required</h3><p>Verplicht veld. Is het leeg of niet goed ingevuld, dan geeft de browser een foutmelding en wordt het formulier niet verstuurd.</p></div></div>
  <div class="listrow"><span class="n">02</span><div><h3>readonly</h3><p>De gebruiker kan de inhoud niet meer wijzigen.</p></div></div>
  <div class="listrow"><span class="n">03</span><div><h3>disabled</h3><p>Net als readonly, maar het veld wordt ook zichtbaar grijs.</p></div></div>
</div>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">10</span></div>

Note: Live demo. Klik in het klantnummer en probeer te typen: dat lukt niet (readonly). Het kortingscodeveld is grijs en kun je niet eens aanklikken (disabled). Klik op Verstuur met een leeg e-mailadres: de browser geeft een foutmelding (required). Typ "hallo" zonder @: weer een foutmelding, omdat het type email is. Vul nu NIET een geldig e-mailadres in en verstuur nog niet; dat bewaren we voor de check-in hierna.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Check-in · Peer Instruction · Stem met je vingers</p>

## Een veld moet zichtbaar zijn en worden meegestuurd, maar de gebruiker mag het niet aanpassen. Welk attribuut?

<div class="grid2 grid2--pi" style="gap:12px;grid-template-columns:repeat(4,1fr)">
  <div class="glr-card"><span class="k">A</span><p><code>required</code></p></div>
  <div class="glr-card"><span class="k">B</span><p><code>readonly</code></p></div>
  <div class="glr-card"><span class="k">C</span><p><code>disabled</code></p></div>
  <div class="glr-card"><span class="k">D</span><p><code>novalidate</code></p></div>
</div>

<div class="defbox defbox--sm fragment">
  <span class="k">Antwoord · B</span>
  <p><code>readonly</code> blokkeert het wijzigen, maar de waarde gaat gewoon mee. Check het zelf op de vorige slide.</p>
</div>

<p class="lede fragment strike-replace" style="margin-top:14px"><span class="was"><code>disabled</code> is hetzelfde als <code>readonly</code>, maar grijs.</span><span class="now"><code>disabled</code> wordt <strong>niet</strong> meegestuurd.</span></p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">11</span></div>

Note: Peer Instruction (Gagné 6 en 7). Iedereen denkt eerst stil na en stemt tegelijk met de vingers (1 = A t/m 4 = D). Is de klas verdeeld? Laat buren met een ander antwoord elkaar een minuut overtuigen, en stem opnieuw. Onthul dan B; klik daarna nog één keer: de misvatting dat disabled en readonly hetzelfde zijn wordt doorgestreept en vervangen. De twijfel zit meestal tussen B en C: ze zien er bijna hetzelfde uit, maar er is één belangrijk verschil. Ga terug naar de vorige slide (pijltje omhoog), vul een geldig e-mailadres in en klik op Verstuur: in de adresbalk staan email en klantnummer, maar de kortingscode ontbreekt. A en D gaan over de controle bij verzenden, niet over wijzigen. Tijd: ±4 minuten.

---

<!-- .slide: class="slide-split-bleed split-image-right split-60" -->

<div class="split-text">
<p class="kicker">5.1 · Waarom een label</p>
<h2 class="title">Een los vakje is een klein doel; met een label klik je ook op de tekst</h2>
<p class="lede">Op een telefoon mis je een vakje van 20 bij 20 pixels met je vinger.</p>
<div class="footer"><span>Interface1 · Input velden</span><span class="num">12</span></div>
</div>
<div class="split-media"><img src="assets/12-split-klein-vakje-groot-label.png" alt="Een klein zwart vierkantje naast een lange balk; samen vormen ze één groot groen klikvlak." width="768" height="720"></div>

Note: Gagné 3: haak aan bij herkenning. Je moet de algemene voorwaarden accepteren en precies op dat vakje van 20 bij 20 pixels klikken. Vraag wie dat vervelend vindt. Op de volgende slide zien ze de oplossing en kunnen ze zelf klikken.

---

<p class="kicker">5.1 · De label-tag</p>

## Met een label wordt de tekst ook klikbaar: `for` verwijst naar het `id`

<div class="row" style="margin-top:6px">
<div class="col code-sm" style="flex:1 1 55%">

```html [1|2]
<label for="voornaam">Wat is je voornaam?</label>
<input type="text" id="voornaam">
```

<div class="defbox defbox--sm">
  <span class="k">Zo koppel je ze</span>
  <p>De waarde van <code>for</code> is gelijk aan het <code>id</code> van het veld. Dan kun je op het veld én op de tekst klikken.</p>
</div>
<p class="small" style="margin-top:14px">Zelf proberen? <a href="https://www.w3schools.com/tags/tag_label.asp">W3Schools: de label-tag</a></p>
</div>
<div class="col" style="flex:1 1 45%">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">voorwaarden.html</span></div>
  <div class="browser__body">
    <p style="font-weight:700">Zonder label</p>
    <p style="margin:6px 0 18px"><input type="checkbox" id="dlbl-zonder" aria-label="Akkoord zonder label"> <span>Ik ga akkoord met de algemene voorwaarden</span></p>
    <p style="font-weight:700">Met label</p>
    <p style="margin-top:6px"><input type="checkbox" id="dlbl-met"> <label for="dlbl-met">Ik ga akkoord met de algemene voorwaarden</label></p>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">13</span></div>

Note: Herkenbaar voorbeeld: je moet de algemene voorwaarden accepteren en precies op dat vakje van 20 bij 20 pixels klikken. Laat een student naar voren komen en eerst op de tekst bij "Zonder label" klikken: er gebeurt niets. Dan op de tekst bij "Met label": het vakje wordt aangevinkt. Het label heeft eigenlijk maar één belangrijk attribuut: for. Bonus om te noemen: een schermlezer leest het label voor als het veld focus krijgt, dus labels maken je formulier ook toegankelijker.

---

<!-- .slide: class="slide-invert" data-auto-animate -->

<p class="kicker">Misvatting → correctie</p>

## Een placeholder is geen label <!-- .element: data-id="title" -->

<div class="row">
  <div class="morph-card is-wrong" data-id="wrong"><span class="k">Misvatting</span><h3>Alleen een placeholder</h3><input type="text" placeholder="E-mailadres" style="width:100%;box-sizing:border-box;font:inherit;font-size:20px;padding:8px"></div>
  <div class="morph-card" data-id="right"><span class="k">Correctie</span><h3>Met label en type</h3><label for="dmm-mail" style="display:block;font-size:20px;margin-bottom:6px">E-mailadres</label><input type="email" id="dmm-mail" name="email" autocomplete="email" required style="width:100%;box-sizing:border-box;font:inherit;font-size:20px;padding:8px"></div>
</div>

<div class="footer" data-id="footer"><span>Interface1 · Input velden</span><span class="num">14</span></div>

Note: Morph, deel 1. Laat de studenten kiezen welke kaart klopt, en typ dan in allebei de velden. Links verdwijnt de enige aanwijzing (de placeholder) zodra je begint met typen; rechts blijft het label staan. Een schermlezer leest een placeholder bovendien niet betrouwbaar voor, en het veld heeft geen type: op een telefoon krijg je geen toetsenbord met apenstaartje. Klik door voor de code.

---

<!-- .slide: class="slide-invert" data-auto-animate -->

<p class="kicker">Misvatting → correctie</p>

## Een placeholder is geen label <!-- .element: data-id="title" -->

<div class="row">
  <div class="morph-card is-wrong" data-id="wrong" style="flex:0 0 26%"><span class="k">Misvatting</span><h3>Alleen een placeholder</h3></div>
  <div class="morph-card morph-focus" data-id="right"><span class="k">Correctie</span><h3>Met label en type</h3>
<div class="code-lg">

```html [1-2|3|4]
<label for="email">E-mailadres</label>
<input type="email" id="email" name="email"
       autocomplete="email" required
       placeholder="naam@voorbeeld.nl">
```

</div>
</div>
</div>

<div class="footer" data-id="footer"><span>Interface1 · Input velden</span><span class="num">15</span></div>

Note: Morph, deel 2: de misvatting krimpt weg en de correctie krijgt de ruimte. Loop met de pijltjes door de code. Regel 1 en 2: het label en het veld horen bij elkaar via for en id; het type email geeft op een telefoon het juiste toetsenbord. Regel 3: autocomplete laat de browser het adres invullen en required maakt het veld verplicht. Regel 4: een placeholder mag nog wel, maar alleen als voorbeeld naast een label, nooit ter vervanging ervan.

---

<p class="kicker">5.2 · Formulier maken · <span class="pill pill--ai">AI niet toegestaan</span></p>

## Opdracht 5.A · Begin met deze code en kijk naar de adresbalk

<div class="row" style="margin-top:4px">
<div class="col code-sm" style="flex:1 1 60%">

```html [8,13|9-10|12]
<html>
  <head>
    <title>HTML formulier</title>
  </head>

  <body>
    <h1>Welkom op mijn pagina</h1>
    <form method="get">
      <label for="voornaam">Voornaam:</label>
      <input type="text" id="voornaam" name="voornaam"><br>
      <br>
      <input type="submit" value="Verstuur formulier">
    </form>
  </body>
</html>
```

</div>
<div class="col" style="flex:1 1 40%">
<ul class="check">
  <li>Kopieer de code naar een eigen HTML-bestand in je projectmap.</li>
  <li>Open het bestand in de browser.</li>
  <li>Klik op de <strong>tekst</strong> Voornaam: wat gebeurt er?</li>
  <li>Vul je naam in en klik op Verstuur formulier.</li>
  <li>Kijk naar de adresbalk. Zie je <code>?voornaam=jouw-naam</code>?</li>
</ul>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">16</span></div>

Note: Gagné 6: oefening. AI is bij deze opdracht niet toegestaan: het gaat erom dat je de tags zelf leert typen en herkennen. Loop kort met de pijltjes door de code: het formulier met method get, het label met het veld, de verstuurknop. Laat studenten eerst deze vijf stappen doen voordat ze aan de uitbreiding beginnen (volgende slide, pijltje omlaag).

---

<p class="kicker">5.2 · Opdracht 5.A · Test na elke stap · <span class="pill pill--ai">AI niet toegestaan</span></p>

## Breid je formulier uit in zes stappen

<div class="grid2">
  <div class="opcard">
    <span class="k">Stap 1–3 · Tekstvelden</span>
    <div class="rows rows--tight" style="margin-top:6px">
      <div class="listrow"><span class="n">01</span><div><h3>Achternaam</h3><p>Maak een tweede invoerveld voor je achternaam.</p></div></div>
      <div class="listrow"><span class="n">02</span><div><h3>E-mailadres</h3><p>Een derde veld, met <code>type="email"</code>.</p></div></div>
      <div class="listrow"><span class="n">03</span><div><h3>Voornaam verplicht</h3><p>Voeg <code>required</code> toe en test: verstuur het formulier met een leeg voornaamveld.</p></div></div>
    </div>
  </div>
  <div class="opcard">
    <span class="k">Stap 4–6 · Andere types</span>
    <div class="rows rows--tight" style="margin-top:6px">
      <div class="listrow"><span class="n">04</span><div><h3>Leeftijd</h3><p>Een vierde veld met de naam leeftijd en <code>type="number"</code>.</p></div></div>
      <div class="listrow"><span class="n">05</span><div><h3>Lievelingskleur</h3><p>Een vijfde veld met de naam kleur en <code>type="color"</code>; het label wordt "Lievelingskleur".</p></div></div>
      <div class="listrow"><span class="n">06</span><div><h3>Favoriete voetbalclub</h3><p>Een zesde veld met de naam voetbalclub. Bonus: geef het <code>readonly</code> en <code>value="feyenoord"</code>.</p></div></div>
    </div>
  </div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">17</span></div>

Note: Test na elke stap twee dingen: werkt het klikken op het label nog (is het juiste veld geselecteerd?), en komt het nieuwe veld mee in de adresbalk na het versturen? Een veld dat niet in de URL verschijnt mist meestal een name-attribuut. Snelle studenten: vergelijk wat je ziet bij number en color in Chrome en op je telefoon. Loop rond en kijk vooral naar for en id.

---

<p class="kicker">5.3 · Input types</p>

## Het type bepaalt welk invoerelement de browser laat zien

<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">input-types.html</span></div>
  <div class="browser__body">
    <div class="typegrid">
      <div class="tcell"><code>type="text"</code><input type="text" aria-label="Voorbeeld type text" placeholder="Tekst"></div>
      <div class="tcell"><code>type="email"</code><input type="email" aria-label="Voorbeeld type email" placeholder="naam@mail.nl"></div>
      <div class="tcell"><code>type="password"</code><input type="password" aria-label="Voorbeeld type password" value="geheim"></div>
      <div class="tcell"><code>type="number"</code><input type="number" aria-label="Voorbeeld type number" value="16"></div>
      <div class="tcell"><code>type="color"</code><input type="color" aria-label="Voorbeeld type color" value="#a6e22e"></div>
      <div class="tcell"><code>type="date"</code><input type="date" aria-label="Voorbeeld type date"></div>
      <div class="tcell"><code>type="range"</code><input type="range" aria-label="Voorbeeld type range"></div>
      <div class="tcell"><code>type="checkbox"</code><span class="opt"><input type="checkbox" id="dtype-cb"><label for="dtype-cb">Nieuwsbrief</label></span></div>
      <div class="tcell"><code>type="radio"</code><span class="opt"><input type="radio" name="dtype-r" id="dtype-r1"><label for="dtype-r1">Ja</label> <input type="radio" name="dtype-r" id="dtype-r2"><label for="dtype-r2">Nee</label></span></div>
      <div class="tcell"><code>type="file"</code><input type="file" aria-label="Voorbeeld type file"></div>
    </div>
  </div>
</div>

<p class="small" style="margin-top:16px">Op je telefoon krijg je bij <code>email</code> of <code>number</code> zelfs een ander toetsenbord. Alle types: <a href="https://www.w3schools.com/html/html_form_input_types.asp">W3Schools: HTML input types</a></p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">18</span></div>

Note: Live demo: alles hierboven is echt, klik ze aan. Number geeft pijltjes om te verhogen en verlagen, color een kleurkiezer, date een kalender, password verbergt wat je typt. Het type is informatie voor de browser: die maakt er een passend element van. Er zijn er te veel om allemaal te behandelen; de rest staat op W3Schools. Vraag: welk type zou je gebruiken voor een geboortedatum? En voor een volume-schuif?

---

<p class="kicker">5.3 · Input types</p>

## Kies het `type` bij je vraag en de browser levert het juiste invoerelement

<svg viewBox="0 0 1142 346" role="img" aria-labelledby="tm-t tm-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="tm-t">Welk type hoort bij welke vraag</title>
  <desc id="tm-d">Vier vragen met het type dat erbij past. Een e-mailadres krijgt type email en op een telefoon een toetsenbord met apenstaartje. Een leeftijd krijgt type number met pijltjes. Een geboortedatum krijgt type date met een kalender. Een volume krijgt type range met een schuifbalk.</desc>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1">
      <rect x="7" y="10" width="556" height="150" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="1" y="4" width="568" height="162"/>
      <text x="33" y="54" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">EEN E-MAILADRES</text>
      <text x="33" y="102" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="34">type="email"</text>
      <text x="33" y="140" style="fill:var(--key)" font-size="22">Telefoon: toetsenbord met @</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="2">
      <rect x="579" y="10" width="556" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="573" y="4" width="568" height="162"/>
      <text x="605" y="54" style="font-family:var(--font-mono);font-weight:600" font-size="22">EEN LEEFTIJD</text>
      <text x="605" y="102" style="font-family:var(--font-mono);font-weight:600" font-size="34">type="number"</text>
      <text x="605" y="140" font-size="22">Pijltjes voor meer en minder</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3">
      <rect x="7" y="180" width="556" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="1" y="174" width="568" height="162"/>
      <text x="33" y="224" style="font-family:var(--font-mono);font-weight:600" font-size="22">EEN GEBOORTEDATUM</text>
      <text x="33" y="272" style="font-family:var(--font-mono);font-weight:600" font-size="34">type="date"</text>
      <text x="33" y="310" font-size="22">Een kalender om uit te kiezen</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="4">
      <rect x="579" y="180" width="556" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="573" y="174" width="568" height="162"/>
      <text x="605" y="224" style="font-family:var(--font-mono);font-weight:600" font-size="22">EEN VOLUME</text>
      <text x="605" y="272" style="font-family:var(--font-mono);font-weight:600" font-size="34">type="range"</text>
      <text x="605" y="310" font-size="22">Een schuifbalk</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">19</span></div>

Note: Denk – deel: laat de studenten bij elk kwadrant eerst zelf voorspellen welk type erbij hoort, en klik dan. Email: op een telefoon krijg je een toetsenbord met apenstaartje. Number: pijltjes om te verhogen en verlagen, en een cijfertoetsenbord op een telefoon. Date: een kalender. Range: een schuifbalk, het antwoord op de vraag naar een volume-schuif. De demo op de vorige slide laat alle types echt zien.

---

<p class="kicker">5.4 · Speciale invoervelden</p>

## Een `<textarea>` gebruik je voor tekst over meerdere regels

<div class="row" style="margin-top:6px">
<div class="col code-sm" style="flex:1 1 55%">

```html
<textarea name="opmerking" rows="4" cols="50"></textarea>
```

<div class="cards" style="margin-top:20px">
  <div class="glr-card"><span class="k">rows</span><p>Hoeveel regels hoog het veld is.</p></div>
  <div class="glr-card"><span class="k">cols</span><p>Hoe breed het veld is, in tekens. In de praktijk gebruik je hier liever CSS <code>width</code> voor.</p></div>
</div>
</div>
<div class="col" style="flex:1 1 45%">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">contact.html</span></div>
  <div class="browser__body">
    <label for="dta-opm">Opmerking:</label><br>
    <textarea id="dta-opm" name="opmerking" rows="4" style="width:100%;box-sizing:border-box">Hier mag je
best een paar
regels typen.</textarea>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">20</span></div>

Note: Tot nu toe ging het over de input-tag. Twee andere tags zijn ook belangrijk in formulieren; dit is de eerste. Let op: textarea heeft, anders dan input, wél een sluit-tag. Wat tussen de tags staat is de begintekst. Live: typ in het vak, met enter krijg je een nieuwe regel. Dat kan in een gewoon input-veld niet.

---

<p class="kicker">5.4 · Speciale invoervelden</p>

## Met `<select>` en `<option>` laat je kiezen uit vaste opties

<div class="row" style="margin-top:6px">
<div class="col code-sm" style="flex:1 1 55%">

```html [1,8|2-7]
<select name="vervoersmiddel">
  <option value="lopen">Benenwagen</option>
  <option value="fiets">Fiets</option>
  <option value="scooter">Scooter</option>
  <option value="ov">Openbaar vervoer</option>
  <option value="motor">Motor</option>
  <option value="auto">Auto</option>
</select>
```

</div>
<div class="col" style="flex:1 1 45%">
<div class="browser">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">reis.html</span></div>
  <div class="browser__body">
    <form data-page="reis.html">
      <label for="dsel-vervoer">Hoe kom je naar school?</label><br>
      <select id="dsel-vervoer" name="vervoersmiddel" style="margin:8px 0 6px">
        <option value="lopen">Benenwagen</option>
        <option value="fiets">Fiets</option>
        <option value="scooter">Scooter</option>
        <option value="ov">Openbaar vervoer</option>
        <option value="motor">Motor</option>
        <option value="auto">Auto</option>
      </select><br>
      <input type="submit" value="Verstuur">
    </form>
  </div>
</div>
<div class="defbox defbox--sm">
  <span class="k">Let op</span>
  <p>De gebruiker ziet de tekst tussen de tags, de server krijgt de <code>value</code>.</p>
</div>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">21</span></div>

Note: De tweede speciale tag. Loop door de code: select is de buitenkant met de name, elke option is één keuze. Live: kies "Openbaar vervoer" en klik op Verstuur. In de adresbalk staat vervoersmiddel=ov, niet "Openbaar vervoer". De tekst is voor de gebruiker, de value voor de server.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Check-in · Bug hunt · Met je buur · 2 minuten</p>

## In dit formulier zitten drie fouten. Welke?

<div class="code-sm">

```html [|2-5]
<form action="https://sd-lab.nl/INTERFACE1/index.php" method="get">
  <label for="mail">E-mailadres</label>
  <input type="email" id="email" name="email">
  <textarea name="bericht" rows="4">
  <select>
    <option value="fiets">Fiets</option>
    <option value="ov">Openbaar vervoer</option>
  </select>
  <input type="submit" value="Verstuur">
</form>
```

</div>

<div class="cards" style="margin-top:16px">
  <div class="glr-card fragment"><span class="k">Regel 2–3</span><p><code>for="mail"</code> en <code>id="email"</code> zijn niet gelijk: klikken op het label doet niets.</p></div>
  <div class="glr-card fragment"><span class="k">Regel 4</span><p><code>&lt;/textarea&gt;</code> ontbreekt: de rest van het formulier verschijnt als tekst ín het tekstvak.</p></div>
  <div class="glr-card fragment"><span class="k">Regel 5</span><p>De <code>select</code> heeft geen <code>name</code>: de keuze wordt niet meegestuurd.</p></div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">22</span></div>

Note: Retrieval practice (Gagné 6 en 7) en voorbereiding op opdracht 5.B. Tweetallen zoeken twee minuten, zonder iets op te zoeken. Eerste klik: de verdachte regels lichten op. Daarna de drie fouten één voor één. Fout 2 verrast vaak: zonder sluit-tag ziet de browser alles na textarea als begintekst, dus ook de select en de knop. Fout 3 is dezelfde les als bij name op de input-slide: zonder name stuurt de browser het veld niet mee.

---

<p class="kicker">5.4 · Opdracht 5.B</p>

## Opdracht 5.B · Verstuur je formulier naar een echte server

```html
<form action="https://sd-lab.nl/INTERFACE1/index.php" method="get">
```

<div class="grid2">
  <div class="opcard">
    <span class="k">Bouwen</span>
    <ul class="check" style="margin-top:4px">
      <li>Een nieuw HTML-bestand met een formulier.</li>
      <li>4 velden: 1 <code>textarea</code>, 1 <code>select</code>, 1 verstuurknop en 1 veld naar keuze.</li>
      <li>Het <code>action</code>-attribuut wijst naar de server hierboven.</li>
    </ul>
  </div>
  <div class="opcard">
    <span class="k">Onderzoeken · eerst voorspellen, dan testen</span>
    <ul class="check" style="margin-top:4px">
      <li class="fragment">Wat gebeurt er als je het formulier verstuurt?</li>
      <li class="fragment">Verandert de URL met <code>method="get"</code>?</li>
      <li class="fragment">En wat gebeurt er met de URL bij <code>method="post"</code>?</li>
    </ul>
  </div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">23</span></div>

Note: Gagné 6: oefening, en lesdoel 3: studenten tonen het verschil tussen GET en POST zelf aan. Laat ze vóór het testen per vraag een voorspelling opschrijven; daarna testen ze het. De server op sd-lab.nl ontvangt het formulier echt. Bespreek klassikaal na: bij GET zie je alle names en waarden in de URL, bij POST niet. Vraag terug: welke van je vier velden zie je níet in de URL? (De verstuurknop, want die heeft geen name; of een veld waarbij ze de name vergeten zijn.)

---

<!-- .slide: class="slide-hero-scrim scrim-card at-right" data-background-image="assets/24-context-zoekbalk-live-suggesties.png" data-background-size="cover" -->

<div class="scrim-card__panel">
  <p class="kicker">Context · Van formulier naar JavaScript</p>
  <h2 class="title title--sm">Een zoekbalk die suggesties geeft terwijl je typt, reageert op elke toets</h2>
  <p class="lede">Dat bouwen we nu zelf, in klein: een kop die meeverandert met je invoer.</p>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">24</span></div>

Note: Gagné 3: schakel van HTML naar JavaScript. Vraag: hoe weet een zoekbalk wat je typt, voordat je op Enter drukt? Laat ze raden; het antwoord (een event dat bij elke toets afgaat) is de rest van de les.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:20px"></div>
<p class="kicker kicker--lime">5.5 · Input velden en JavaScript · Weet je het nog?</p>

## Met `querySelector` pak je een element via een CSS-selector

```javascript
document.querySelector("#id")
document.querySelector(".classnaam")
document.querySelector("#id").style.fontSize = "24px"
```

<p class="lede" style="margin-top:22px">Uit het vorige hoofdstuk: zo krijg je een <strong style="color:#fff">domElement</strong> terug. Nu koppelen we dat aan de invoer van de gebruiker.</p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">25</span></div>

Note: Gagné 3: voorkennis activeren. Vraag eerst zonder de code te bespreken: wat doet het hekje, wat doet de punt? (Id en class, net als in CSS.) Regel 3: een domElement heeft een style-attribuut waarmee je de CSS aanpast. Vandaag voeg je daar twee dingen aan toe: innerText om tekst te veranderen, en addEventListener om code uit te voeren zodra de gebruiker iets doet.

---

<!-- .slide: data-auto-animate -->

<p class="kicker">5.5 · Opdracht 5.C · Het doel</p>

## Opdracht 5.C · We bouwen een kop die live meeverandert met wat je typt <!-- .element: data-id="title" -->

<div class="row" style="margin-top:6px">
<div class="col" style="flex:1 1 46%">
<div class="step-map" style="flex-direction:column;gap:10px;margin-top:22px">
  <div class="step" data-id="c1" style="min-height:0;padding:14px 20px;align-items:center;text-transform:none">1 · HTML</div>
  <div class="step" data-id="c2" style="min-height:0;padding:14px 20px;align-items:center;text-transform:none">2 · innerText</div>
  <div class="step" data-id="c3" style="min-height:0;padding:14px 20px;align-items:center;text-transform:none">3 · addEventListener</div>
  <div class="step" data-id="c4" style="min-height:0;padding:14px 20px;align-items:center;text-transform:none">4 · event.target.value</div>
  <div class="step" data-id="c5" style="min-height:0;padding:14px 20px;align-items:center;text-transform:none">5 · Alles samen</div>
</div>
</div>
<div class="col" style="flex:1 1 54%">
<div class="browser" data-demo="live-h1">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">opdracht-5c.html</span></div>
  <div class="browser__body">
    <h1 id="dlive-kop"></h1>
    <input type="text" value="Hallo wereld" aria-label="Typ hier je kop">
  </div>
</div>
<p class="small" style="margin-top:14px">Typ in het veld en kijk naar de kop.</p>
</div>
</div>

<div class="footer" data-id="footer"><span>Interface1 · Input velden</span><span class="num">26</span></div>

Note: Laat eerst het eindresultaat zien: typ iets in het veld, de kop verandert bij elke letter mee. We bouwen dit samen in vijf stappen (de stappen links, klik door voor de volgende dia): 1 HTML, een lege kop en een invoerveld; 2 innerText, de tekst van de kop aanpassen; 3 addEventListener, code uitvoeren bij elke toetsaanslag; 4 event.target.value, lezen wat er in het veld staat; 5 alles samen. studenten typen mee in hun eigen HTML-bestand in hun projectmap. Verwachting: ze weten dat een HTML-document html-, head- en body-tags heeft, en dat code tussen script-tags als JavaScript wordt gelezen. In de snippets laten we die tags weg, maar in hun bestand moeten ze er wel staan.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step is-active" data-id="c1" style="text-transform:none">1 · HTML</div>
  <div class="step is-active" data-id="c2" style="text-transform:none">2 · innerText</div>
  <div class="step" data-id="c3" style="text-transform:none">3 · addEventListener</div>
  <div class="step" data-id="c4" style="text-transform:none">4 · event.target.value</div>
  <div class="step" data-id="c5" style="text-transform:none">5 · Alles samen</div>
</div>

## Met `innerText` verander je de tekst in een element <!-- .element: data-id="title" -->

```html
<h1 id="headerTekst"></h1>
<input type="text" value="Hallo wereld" />
```

```javascript
document.querySelector("#headerTekst").innerText = "Dit is een test"
```

<div class="cards" style="margin-top:20px">
  <div class="glr-card"><span class="k">Werkt het?</span><p>Dan staat er "Dit is een test" in je kop. Plak de regel in de console, of zet hem onderaan de pagina in een <code>&lt;script&gt;</code>.</p></div>
  <div class="glr-card"><span class="k">Zie je niets?</span><p>Open de console (F12). Daar staat een foutmelding die zegt wat er misgaat.</p></div>
  <div class="glr-card glr-card--accent"><span class="k">Tip · foutmelding snappen</span><p>Vraag een LLM om de fout in het Nederlands uit te leggen. Kopieer de oplossing niet klakkeloos: stel minstens één vervolgvraag.</p></div>
</div>

<div class="footer" data-id="footer"><span>Interface1 · Input velden</span><span class="num">27</span></div>

Note: Stap 1 is de HTML: een lege h1 met een id, en een input met een startwaarde. Stap 2: innerText is, net als style, een attribuut van het domElement. Laat studenten de regel eerst in de console proberen. De meest voorkomende fout: het script staat boven de h1, dus het element bestaat nog niet. Over de LLM-tip: bij deze stap mag je een LLM gebruiken om een foutmelding te begrijpen, maar het doel is dat je dezelfde fout een volgende keer niet meer maakt.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="c1" style="text-transform:none">1 · HTML</div>
  <div class="step" data-id="c2" style="text-transform:none">2 · innerText</div>
  <div class="step is-active" data-id="c3" style="text-transform:none">3 · addEventListener</div>
  <div class="step" data-id="c4" style="text-transform:none">4 · event.target.value</div>
  <div class="step" data-id="c5" style="text-transform:none">5 · Alles samen</div>
</div>

## Met `addEventListener` voer je code uit zodra de gebruiker iets doet <!-- .element: data-id="title" -->

```javascript [1|2|3]
// We beginnen weer met het laden van het input veld als domElement
document.querySelector("input").addEventListener("keyup", event => {
  console.log(event)
})
```
<!-- .element: class="code-lg" -->

<div class="defbox defbox--sm">
  <span class="k">Event</span>
  <p>Een actie van de gebruiker, zoals een toets loslaten (<code>keyup</code>) of klikken. JavaScript "gooit" een event, en jij koppelt er een functie aan.</p>
</div>

<div class="footer" data-id="footer"><span>Interface1 · Input velden</span><span class="num">28</span></div>

Note: Er gebeurt hier veel tegelijk; we ontleden het stap voor stap (pijltje omlaag voor de uitsplitsing). Laat studenten dit eerst overnemen en in de console kijken: bij elke toets die ze loslaten in het invoerveld verschijnt er een event-object. Laat ze er één openklappen: wat zien ze allemaal?

---

<p class="kicker">5.5 · Opdracht 5.C · Stap 3 ontleed</p>

## Element, event en functie: de regel bestaat uit drie stukken

<div class="evidence-stage" style="margin-top:24px">
<svg viewBox="0 0 1142 280" role="img" aria-labelledby="ev-t ev-d" style="width:100%;max-height:370px;height:auto;display:block">
  <title id="ev-t">De drie stukken van addEventListener</title>
  <desc id="ev-d">De regel document.querySelector("input").addEventListener("keyup", event => { … }) bestaat uit drie stukken: het element dat je pakt, het event waarnaar je luistert en de functie die dan draait. De functie is groen.</desc>
  <defs><marker id="ev-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
  </g>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1">
      <path d="M268.2 74 L 182 136" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ev-pijl)"/>
      <rect x="37" y="20" width="462.4" height="50" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="31" y="14" width="474.4" height="62"/>
      <text x="45" y="56" textLength="446.4" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="24">document.querySelector("input")</text>
      <rect x="7" y="140" width="350" height="130" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="1" y="134" width="362" height="142"/>
      <text x="29" y="184" style="font-family:var(--font-mono);font-weight:600" font-size="22">01 · HET ELEMENT</text>
      <text x="29" y="228" style="font-family:var(--font-display);font-weight:800" font-size="30">Het eerste input</text>
      <text x="29" y="258" font-size="22">CSS-selector, zonder # of .</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="2">
      <path d="M693 74 L 571 136" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ev-pijl)"/>
      <rect x="497.8" y="20" width="390.4" height="50" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="491.8" y="14" width="402.4" height="62"/>
      <text x="505.8" y="56" textLength="374.4" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600" font-size="24">.addEventListener("keyup",</text>
      <rect x="396" y="140" width="350" height="130" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="390" y="134" width="362" height="142"/>
      <text x="418" y="184" style="font-family:var(--font-mono);font-weight:600" font-size="22">02 · HET LUISTEREN</text>
      <text x="418" y="228" style="font-family:var(--font-display);font-weight:800" font-size="30">Event: keyup</text>
      <text x="418" y="258" font-size="22">Daarna volgt een functie</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3">
      <path d="M995.4 74 L 960 136" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#ev-pijl)"/>
      <rect x="886.6" y="20" width="217.6" height="50" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="880.6" y="14" width="229.6" height="62"/>
      <text x="894.6" y="56" textLength="201.6" lengthAdjust="spacingAndGlyphs" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="24">event =&gt; { … }</text>
      <rect x="785" y="140" width="350" height="130" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="779" y="134" width="362" height="142"/>
      <text x="807" y="184" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">03 · DE FUNCTIE</text>
      <text x="807" y="228" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="30">Jouw code</text>
      <text x="807" y="258" style="fill:var(--key)" font-size="22">Draait bij elk keyup-event</text>
    </g>
  </g>
</svg>
</div>

<p class="small" style="margin-top:16px">Benieuwd welke events er nog meer zijn? <a href="https://www.w3schools.com/jsref/dom_obj_event.asp">W3Schools: HTML DOM events</a>. Schrik niet, het zijn er veel.</p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">29</span></div>

Note: Klik de drie stukken af. Eén: querySelector kennen ze al; een CSS-selector, nu zonder # of punt: je krijgt het eerste input-element van de pagina. Twee: addEventListener is, net als style en innerText, een attribuut van het domElement. Luister naar het event keyup; het tweede deel is een functie, een stukje code dat op commando wordt uitgevoerd. Later besteden we meer aandacht aan het zelf schrijven van functies. Drie: de functie wordt uitgevoerd bij elk keyup-event; event is een object met informatie over wat er gebeurde, iets wat JavaScript je als developer geeft, net als het domElement met allerlei attributen. console.log(event) logt dat object, zodat je het in de developer tools kunt bekijken.

---

<div class="context-strip">
  <div class="step" style="text-transform:none">1 · HTML</div>
  <div class="step" style="text-transform:none">2 · innerText</div>
  <div class="step" style="text-transform:none">3 · addEventListener</div>
  <div class="step is-active" style="text-transform:none">4 · event.target.value</div>
  <div class="step" style="text-transform:none">5 · Alles samen</div>
</div>

## `event.target` is het veld waar je in typt, `.value` is wat erin staat

```javascript [2]
document.querySelector("input").addEventListener("keyup", event => {
  console.log(event.target.value)
})
```
<!-- .element: class="code-lg" -->

<div class="cards">
  <div class="glr-card"><span class="k">event.target</span><p>Het element dat het event "afvuurde". Ook een domElement, dus het heeft attributen.</p></div>
  <div class="glr-card"><span class="k">.value</span><p>De waarde van het input-veld: precies wat er nu in staat.</p></div>
  <div class="glr-card"><span class="k">Vergeten welke attributen er zijn?</span><p>Log het object in de console, of kijk bij W3Schools: <a href="https://www.w3schools.com/jsref/dom_obj_event.asp">het event-object</a>.</p></div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">30</span></div>

Note: Wie het event-object heeft opengeklapt, heeft misschien het attribuut target al gezien. Dat is handig: daarmee lees je de waarde van het veld uit. We herschrijven de console.log zodat we niet meer het hele event loggen, maar alleen wat er in het veld staat. Laat het nog niet live zien; eerst de voorspelling op de volgende slide.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Check-in · Voorspel · Stem met je vingers</p>

## Je typt `hoi` in het veld. Wat verschijnt er in de console?

<div class="row" style="margin-top:4px">
<div class="col" style="flex:1 1 50%">
<div class="grid2 grid2--pi" style="gap:12px;grid-template-columns:1fr">
  <div class="glr-card"><span class="k">A</span><p>Eén keer: <code>"hoi"</code></p></div>
  <div class="glr-card"><span class="k">B</span><p>Drie keer: <code>"h"</code>, <code>"o"</code>, <code>"i"</code></p></div>
  <div class="glr-card"><span class="k">C</span><p>Drie keer: <code>"h"</code>, <code>"ho"</code>, <code>"hoi"</code></p></div>
  <div class="glr-card"><span class="k">D</span><p>Niets, want je hebt nog niet op Enter gedrukt</p></div>
</div>
</div>
<div class="col fragment" style="flex:1 1 50%">
<div class="browser" data-demo="console">
  <div class="browser__bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="browser__url">opdracht-5c.html</span></div>
  <div class="browser__body"><input type="text" aria-label="Typ hier om te testen" placeholder="Typ hier: hoi"></div>
  <div class="devconsole" aria-live="polite">
    <div class="devconsole__head"><span>Console</span><button type="button">wis</button></div>
    <ol></ol>
  </div>
</div>
<div class="defbox defbox--sm"><span class="k">Antwoord · C</span><p>Na elke toets wordt de functie uitgevoerd, en <code>value</code> is steeds de hele inhoud van het veld.</p></div>
</div>
</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">31</span></div>

Note: Voorspellen voordat je kijkt (Gagné 6 en 7). Iedereen stemt tegelijk met de vingers. B is de typische misvatting: dan denk je dat value de laatste toets is in plaats van de hele inhoud. D is de verwarring met submit: keyup reageert op élke toets. Onthul daarna de demo en typ langzaam h, o, i: de console toont "h", "ho", "hoi". Typ je met de Shift-toets, dan zie je een extra regel, want ook het loslaten van Shift is een keyup.

---

<p class="kicker">5.5 · Opdracht 5.C · Stap 5</p>

## Alles samen: bij elke toets zet je de waarde van het veld in de kop

<div class="code-sm">

```html [6|8-9|12]
<h1 id="headerTekst"></h1>
<input type="text" value="Hallo wereld" />

<script>
  // Eerst voegen we de eventListener toe
  document.querySelector("input").addEventListener("keyup", event => {
    // Laten we even twee variabelen aanmaken voor de leesbaarheid
    const headerTekst = document.querySelector("#headerTekst")
    const nieuweTekst = event.target.value

    // Update de headerTekst met de nieuwe tekst
    headerTekst.innerText = nieuweTekst
  })
</script>
```

</div>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">32</span></div>

Note: Stap voor stap met de pijltjes. Regel 6: de eventListener uit stap 3. Regel 8 en 9: twee variabelen, alleen voor de leesbaarheid: de kop (stap 2) en de nieuwe tekst (stap 4). Regel 12: de innerText van de kop wordt de nieuwe tekst. Laat studenten het in hun eigen bestand afmaken en testen; het resultaat moet werken zoals de demo bij het begin van opdracht 5.C.

--

<p class="kicker">Verdieping · 5.5 · Opdracht 5.C · Korte versie</p>

## Zonder variabelen doet de code precies hetzelfde

```html [3]
<script>
  document.querySelector("input").addEventListener("keyup", event => {
    document.querySelector("#headerTekst").innerText = event.target.value
  })
</script>
```

<p class="lede">Vind je de versie met <code>headerTekst</code> en <code>nieuweTekst</code> verwarrend? Vergelijk ze regel voor regel: het is dezelfde code, in één regel geschreven.</p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">33</span></div>

Note: Voor wie de variabelen verwarrend vindt. Laat zien dat regel 3 hier precies regel 8, 9 en 12 van de vorige slide is, maar dan in één keer. Welke versie je kiest is een kwestie van leesbaarheid; voor beginners is de lange versie vaak duidelijker.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Afronding · Terugblik · 5.6 Samenvatting</p>

## Je kunt nu een gebruiker om informatie vragen, met de juiste interface

- `<form>` verpakt je velden: `action` is waarheen, `method` is hoe (GET in de URL, POST onzichtbaar). <!-- .element: class="fragment" -->
- `<input>` met een `type` geeft het juiste invoerelement; `name` bepaalt wat de server ontvangt. <!-- .element: class="fragment" -->
- `<label for>` koppelt tekst aan het `id` van een veld. <!-- .element: class="fragment" -->
- `<textarea>` voor lange tekst, `<select>` met `<option>` voor vaste keuzes. <!-- .element: class="fragment" -->
- `addEventListener("keyup", …)` met `event.target.value`: live reageren op invoer. <!-- .element: class="fragment" -->

<div class="footer"><span>Interface1 · Input velden</span><span class="num">34</span></div>

Note: Gagné 8 en 9: samenvatten en vooruitblikken. Loop de vijf punten kort langs en vraag bij elk punt één student om er een voorbeeld uit de les bij te noemen. Klik de punten één voor één open. JavaScript kan dus veel meer dan alleen styling wijzigen. Daarna door naar de laatste slide met de transfervraag.

---

<!-- .slide: class="slide-hero-scrim scrim-bottom" data-background-image="assets/35-transfer-eigen-project-formulier.png" data-background-size="cover" -->

<p class="kicker">Transfervraag</p>

## Welk formulier heeft jouw eigen project nodig, en welke input types horen daarbij?

<p class="lede"><strong>Vervolgstap:</strong> maak opdracht 5.A, 5.B en 5.C af in je projectmap.</p>

<div class="footer"><span>Interface1 · Input velden</span><span class="num">35</span></div>

Note: Gagné 9: transfer. Laat de studenten één minuut nadenken over hun eigen project en bespreek er twee of drie klassikaal: welke velden, welke types, en wat moet verplicht zijn? Sluit af met de vervolgstap.
