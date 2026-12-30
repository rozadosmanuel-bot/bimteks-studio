/* Arma la portada con los datos de apps.js. No hace falta tocarlo para sumar apps. */
{
  const $ = id => document.getElementById(id);
  const txt = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const { apps, grupos, mail, instagram, condiciones, auspiciante } = PORTADA;

  const tarjeta = a => {
    const dentro = `${ICONOS(a.icono, !a.enlace)}<h3>${txt(a.nombre)}</h3>
      <p>${txt(a.frase)}${a.nota ? `<small>${txt(a.nota)}</small>` : ""}</p>
      <span class="estado">${a.enlace ? "Beta gratuita" : "Próximamente"}</span>`;
    return a.enlace ? `<a class="app" href="${txt(a.enlace)}">${dentro}</a>` : `<div class="app">${dentro}</div>`;
  };
  $("grupos").innerHTML = grupos.map(g => {
    const l = apps.filter(a => a.grupo === g);
    return l.length ? `<section class="grupo${l.length <= 2 ? " par" : ""}"><h2>${txt(g)}</h2>${l.map(tarjeta).join("")}</section>` : "";
  }).join("");

  const listas = apps.filter(a => a.enlace).length, faltan = apps.length - listas;
  $("resumen").textContent = `${listas === 1 ? "Ya podés usar una app" : `Ya podés usar ${listas} apps`} desde el navegador.` + (faltan ? ` ${faltan === 1 ? "Falta una" : `Otras ${faltan} están en camino`}.` : "");

  $("escribir").href = `mailto:${mail}?subject=${encodeURIComponent("Consulta desde las apps BIMTEKS")}`;
  $("direccion").textContent = mail;
  $("copiar").onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(mail); b.textContent = "Mail copiado"; }
    catch { getSelection().selectAllChildren($("direccion")); b.textContent = "Mail seleccionado"; }
    setTimeout(() => b.textContent = "Copiar mail", 2500);
  };

  $("enlaces").innerHTML = `<a href="https://www.instagram.com/${txt(instagram)}/">Instagram @${txt(instagram)}</a>` +
    (condiciones ? `<a href="${txt(condiciones)}">Condiciones de uso</a>` : "");
  if (auspiciante) $("auspicio").innerHTML = `<a class="aviso" rel="sponsored" href="${txt(auspiciante.enlace)}"><span>Publicidad</span><b>${txt(auspiciante.nombre)}</b> ${txt(auspiciante.texto)}</a>`;
}
