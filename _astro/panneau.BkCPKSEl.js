var e=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function t(t,n,r){let i=[...new Set([t.ecriture,t.origine!==t.titre&&!t.titre.includes(t.origine)?t.origine:``].filter(Boolean))].join(` · `),a=r.map(r=>{let i=r===`iceberg`?n.iceberg:r===`reseau`?n.reseau:n.carte,a=r===`iceberg`?n.voirIceberg:r===`reseau`?n.voirReseau:n.voirCarte;return`<a class="bouton petit" href="${i}?fiche=${t.id}" data-lien-vue>${e(a)}</a>`}).join(``);return`
    <div style="display:flex;gap:.35rem;flex-wrap:wrap;padding-inline-end:2.2rem">
      <span class="pastille" data-statut="${t.statut}">${e(n.statuts[t.statut]??t.statut)}</span>
      ${t.categories.map(t=>`<span class="pastille sans-point theme" data-categorie="${t}">${e(n.categories[t]??t)}</span>`).join(``)}
    </div>
    <h3>${e(t.titre)}</h3>
    ${i?`<div class="origine-panneau">${e(i)}</div>`:``}
    <p class="resume-panneau">${e(t.resume)}</p>
    ${t.lieuTexte?`<div class="lieu-panneau"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>${e(t.lieuTexte)}${t.approx?` <span class="pale">(${e(n.approx)})</span>`:``}</div>`:``}
    <div class="meta-panneau">
      <span>${e(n.profondeur)} <span class="profondeur" data-niveau="${t.iceberg}"><i></i><i></i><i></i><i></i><i></i></span> ${e(n.niveaux[t.iceberg])}</span>
      <span>${e(n.solidite)} <span class="jauge" data-solidite="${t.solidite}"><span class="segments"><i></i><i></i><i></i></span></span> ${e(n.solidites[t.solidite]??``)}</span>
      <span>${t.nbSources} ${e(n.sources.toLowerCase())}</span>
    </div>
    <div class="actions-panneau">
      <a class="bouton principal petit" href="${t.url}">${e(n.lire)} <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      ${a}
    </div>`}function n(){let e=getComputedStyle(document.documentElement),t={};for(let n of[`fait-documente`,`temoignage`,`folklore`,`hypothese`,`croyance-religieuse`,`canular`])t[`s:`+n]=e.getPropertyValue(`--s-`+n).trim();for(let n of[`ufologie`,`paranormal`,`folklore`,`mysteres`,`religieux`])t[`c:`+n]=e.getPropertyValue(`--c-`+n).trim();return t}function r(e,t){if(e.startsWith(`#`)){let n=e.length===4?e.slice(1).split(``).map(e=>e+e).join(``):e.slice(1,7),r=parseInt(n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${t})`}return e}export{t as n,n as r,r as t};