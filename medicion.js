/* Cuenta visitas y toques con Google Analytics. El ID se cambia en apps.js.
   - Avisa con un cartel y se puede rechazar. Si se rechaza, no se mide y se borran las cookies.
   - A quien entra con hora de Europa no lo mide hasta que acepta.
   - No mide si la página se abre desde la computadora (doble clic en index.html).
   Eventos: abrir_cocinas, abrir_banos, abrir_pdf..., escribir_mail, copiar_mail, abrir_instagram. */
{
  const ID = PORTADA.analytics, CLAVE = "bimteks-cookies";
  if (ID && location.protocol === "https:") {
    const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
    const guardar = v => { try { localStorage.setItem(CLAVE, v); } catch {} };
    let activo = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }

    const medir = () => {
      window["ga-disable-" + ID] = false;
      if (activo) return;
      activo = true;
      gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
      gtag("js", new Date());
      gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
      const s = document.createElement("script");
      s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
      document.head.append(s);
    };
    const cortar = () => {
      window["ga-disable-" + ID] = true;
      for (const c of document.cookie.split(";")) {
        const n = c.split("=")[0].trim();
        if (n.startsWith("_ga")) for (const d of ["", ";domain=" + location.hostname, ";domain=." + location.hostname])
          document.cookie = n + "=;path=/;max-age=0" + d;
      }
    };
    const evento = nombre => { if (activo && !window["ga-disable-" + ID]) gtag("event", nombre); };

    const cartel = document.createElement("section");
    cartel.className = "cookies"; cartel.hidden = true; cartel.setAttribute("aria-label", "Aviso de cookies");
    cartel.innerHTML = `<p>Esta página usa cookies de Google Analytics para contar visitas y saber qué apps se abren. No recibe los datos que cargás en las apps.</p>
      <div><button type="button" value="no">Rechazar</button><button type="button" value="si">Aceptar</button></div>`;
    cartel.onclick = e => {
      const v = e.target.value; if (!v) return;
      guardar(v); cartel.hidden = true; v === "si" ? medir() : cortar();
    };
    document.body.append(cartel);

    const boton = document.createElement("button");
    boton.type = "button"; boton.textContent = "Cookies"; boton.onclick = () => { cartel.hidden = false; cartel.querySelector("button").focus(); };
    document.getElementById("enlaces").append(boton);

    let europa = false;
    try { europa = /^(Europe|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch {}
    const eleccion = leer();
    if (eleccion === "no") cortar();
    else if (eleccion === "si" || !europa) medir();
    if (!eleccion) cartel.hidden = false;

    const listas = PORTADA.apps.filter(a => a.enlace);
    document.addEventListener("click", e => {
      const a = e.target.closest("a.app");
      if (a) { const x = listas.find(l => l.enlace === a.getAttribute("href")); if (x) evento("abrir_" + x.icono); }
      else if (e.target.closest("#escribir")) evento("escribir_mail");
      else if (e.target.closest("#copiar")) evento("copiar_mail");
      else if (e.target.closest("#enlaces a[href*='instagram']")) evento("abrir_instagram");
    });
  }
}
