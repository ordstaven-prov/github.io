import{c as e,h as t}from"./framskrivning-DS4MclMh.js";import{n,r,t as i}from"./upplasning-D1U9G8gT.js";var a=new URLSearchParams(location.search).has(`snabb`),o=`1.1.0-steg.3`,s={b:1280,h:768},c=t({tyst:()=>a}),l=i({rost:c}),u=e=>[e.prolog?`Prologen ${e.prolog}`:``,e.kap1?`Kapitel 1: ${e.kap1}`:``].filter(Boolean).join(` · `),d=e=>[e.ny===`ja`?`<span class="tagg ny">Ny i kapitel 1</span>`:e.ny===`delvis`?`<span class="tagg ny">Delvis ny</span>`:``,e.skiss?`<span class="tagg skiss" title="Finns inte i spelet än. Ritad med spelets stil där det går.">Skiss</span>`:``,e.exempel?`<span class="tagg exempel" title="Datan har inget fält för den här texten än">Exempeltext</span>`:``].join(``);document.title=`ORDSTAVEN – textens former`,document.body.innerHTML=`
<header class="huvud">
  <h1>Textens former <small>ORDSTAVEN ${e(o)} · provsida</small></h1>
  <p>Alla textformer i prologen och kapitel 1, så som gråboxen visar dem i dag, i spelets eget textlager och typsnitt.
  Texterna hämtas ur innehållet. <b>Skiss</b> betyder att formen inte finns i spelet än. Tryck <b>▶</b> på en form för att höra
  och se framskrivningen, eller <b>Förstora</b> för att se den i hela fönstret.</p>
  <details class="grundregel" open><summary>Grundregeln (beslut 13.3)</summary><ul>
    <li>En form, en plats, en ram, ett ljud.</li>
    <li>Den som pratar syns som ett ansikte, aldrig som ett namn.</li>
    <li>Berättaren har en egen ram utan figur.</li>
    <li>En uppgift visas med en bild av handlingen.</li>
    <li>Lappar och skyltar är saker i världen och läses aldrig upp.</li>
    <li>Ingen text skrivs fram bokstav för bokstav.</li></ul></details>
</header>
<form class="reglage" aria-label="Inställningar">
  <fieldset><legend>Framskrivning</legend>
    <label><input type="radio" name="lage" value="ord" checked> Ord för ord</label>
    <label><input type="radio" name="lage" value="allt"> Allt på en gång</label></fieldset>
  <label><input type="checkbox" name="markera" checked> Markera ordet som läses</label>
  <label><input type="checkbox" name="rost" checked> Röst</label>
  <fieldset><legend>Visa</legend>
    <label><input type="radio" name="filter" value="alla" checked> Alla</label>
    <label><input type="radio" name="filter" value="prolog"> Prologen</label>
    <label><input type="radio" name="filter" value="kap1"> Kapitel 1</label>
    <label><input type="radio" name="filter" value="ny"> Bara nya</label></fieldset>
  <span class="takt" aria-live="polite"></span>
</form>
<main>${r.map(t=>`
  <section class="grupp" data-grupp="${t.id}"><h2>${e(t.rubrik)}</h2><p class="grupptext">${e(t.text)}</p>
  <div class="kortlista">${n.filter(e=>e.grupp===t.id).map(t=>`
    <article class="form" data-form="${t.id}" data-prolog="${+!!t.prolog}" data-kap1="${+!!t.kap1}" data-ny="${+!!t.ny}">
      <div class="ramyta"><iframe title="${e(t.namn)}" src="./textprov.html?form=${t.id}&inbaddad${a?`&snabb`:``}" width="${s.b}" height="${s.h}" tabindex="-1"></iframe></div>
      <div class="om">
        <h3>${e(t.namn)}</h3>
        <div class="nr">${e(u(t))} ${d(t)}</div>
        <dl><dt>Plats</dt><dd>${e(t.plats)}</dd><dt>Läses upp</dt><dd>${e(t.upplast)}</dd></dl>
        ${t.not?`<p class="not">${e(t.not)}</p>`:``}
        <div class="knappar"><button type="button" class="spela" hidden>▶ Spela</button><a class="forstora" href="./textprov.html?form=${t.id}${a?`&snabb`:``}">Förstora</a><span class="status"></span></div>
      </div>
    </article>`).join(``)}</div></section>`).join(``)}
  <section class="grupp"><h2>Alla former</h2>
    <table class="tabell"><thead><tr><th>Form</th><th>Prologen</th><th>Kapitel 1</th><th>Plats i dag</th><th>Läses upp</th><th>Ny</th></tr></thead><tbody>
    ${n.map(t=>`<tr><td>${e(t.namn)}</td><td>${t.prolog??``}</td><td>${t.kap1??``}</td><td>${e(t.plats)}</td><td>${e(t.upplast)}</td><td>${t.ny===`ja`?`ja`:t.ny===`delvis`?`delvis`:``}</td></tr>`).join(``)}
    </tbody></table>
    <p class="not">Numren är radnumren i teknikens lista över prologens former (rapport 2026-10-28 13:50) och i tabellen "Textformer i kapitel 1" i 15 v0.8.</p>
  </section>
</main>`;var f=document.querySelector(`.reglage`),p=()=>{let e=new FormData(f);return{lage:e.get(`lage`),markera:e.has(`markera`),rost:e.has(`rost`)}};f.addEventListener(`change`,()=>{let e=String(new FormData(f).get(`filter`));for(let t of document.querySelectorAll(`.form`))t.hidden=!(e===`alla`||e===`prolog`&&t.dataset.prolog===`1`||e===`kap1`&&t.dataset.kap1===`1`||e===`ny`&&t.dataset.ny===`1`)});var m=new ResizeObserver(e=>{for(let t of e)t.target.style.setProperty(`--k`,String(t.contentRect.width/s.b))});document.querySelectorAll(`.ramyta`).forEach(e=>m.observe(e));var h=new Map,g=e=>document.querySelector(`[data-form="${e}"] iframe`)?.contentWindow?.__ram;function _(){l.stopp();for(let e of h.keys())try{g(e)?.stopp(!1)}catch{}document.querySelectorAll(`.form.spelar`).forEach(e=>e.classList.remove(`spelar`))}function v(e){let t=g(e),n=document.querySelector(`[data-form="${e}"]`);if(!t||!n)return;h.set(e,t);let r=n.querySelector(`.status`);if(t.fel){n.classList.add(`fel`),r.textContent=t.fel;return}let i=n.querySelector(`.spela`);i.hidden=!t.harUppspelning,i.onclick=async()=>{_(),n.classList.add(`spelar`),r.textContent=``;let e=await t.spela(l,p());n.classList.remove(`spelar`),e&&e.hur!==`avbruten`&&(r.textContent=e.takt===`signal`?`Takt: röstens ordsignal`:`Takt: uppskattad`)}}window.__textprov={spelare:l,inst:p,klar:v,status:()=>({antal:n.length,klara:h.size,fel:[...h.entries()].filter(([,e])=>e.fel).map(([e,t])=>`${e}: ${t.fel}`)})},document.querySelectorAll(`.form`).forEach(e=>{let t=e.dataset.form||``;g(t)&&v(t)});