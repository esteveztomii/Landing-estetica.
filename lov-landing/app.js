const WA_NUMBER = "5492213525150";
const ADDRESS = "Calle 50 entre 4 y 5 N° 463, B1900ASS La Plata, Provincia de Buenos Aires";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Lov+Espacio+Integral,+C.+50+entre+4+y+5+n463,+La+Plata";

const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hola LOV, " + msg)}`;

const TREATMENTS = [
  {
    slug: "estetica-facial-y-corporal",
    num: "01",
    name: "Estética facial y corporal",
    short: "Tratamientos personalizados de medicina estética y cosmiatría para revitalizar rostro y cuerpo.",
    overview: "En LOV abordamos la estética facial y corporal de manera integral, combinando evaluación médica y cosmiátrica para diseñar un plan acorde a las necesidades reales de tu piel y tus objetivos.",
    practices: ["Botox", "Bioestimuladores", "Skinbooster", "Armonización facial", "Peeling", "Dermapen", "Luz pulsada", "Endolift", "Cosmetología y cosmiatría"],
    forWho: "Personas que buscan mejorar calidad de piel, luminosidad, firmeza o realizar procedimientos estéticos con acompañamiento profesional.",
    care: "Antes de iniciar cualquier protocolo se realiza una evaluación previa para definir sesiones, preparación de la piel y cuidados posteriores.",
    professionals: ["julieta-lazcano", "betiana-lopez"],
    note: ""
  },
  {
    slug: "mesoterapia-y-plasma",
    num: "02",
    name: "Mesoterapia y plasma",
    short: "Protocolos faciales y corporales orientados a bioestimulación, hidratación profunda y regeneración.",
    overview: "La mesoterapia facial y corporal junto con el plasma rico en plaquetas (PRP) se indican para acompañar la regeneración tisular, mejorar textura y aportar frescura de forma progresiva.",
    practices: ["Mesoterapia facial", "Mesoterapia corporal", "Plasma rico en plaquetas (PRP)"],
    forWho: "Indicado previa consulta médica para quienes desean mejorar hidratación, elasticidad y apariencia general de la piel.",
    care: "La médica indica si es necesario suspender ciertos activos o cuidados específicos antes y después de la sesión.",
    professionals: ["julieta-lazcano"],
    note: ""
  },
  {
    slug: "sueroterapia",
    num: "03",
    name: "Sueroterapia",
    short: "Protocolos endovenosos y exosomas bajo indicación y seguimiento profesional.",
    overview: "Espacio dedicado a sueroterapia y exosomas, orientado a acompañar el bienestar integral mediante fórmulas evaluadas de forma personalizada.",
    practices: ["Sueroterapia", "Exosomas"],
    forWho: "Pacientes que buscan complementar su cuidado integral luego de una entrevista y evaluación previa.",
    care: "Se coordina con evaluación profesional para definir compatibilidad, frecuencia y objetivos del protocolo.",
    professionals: ["marina-tancibok"],
    note: ""
  },
  {
    slug: "nutricion",
    num: "04",
    name: "Nutrición",
    short: "Dos enfoques diferenciados: deporte/plant-based y acompañamiento nutricional especializado en obesidad.",
    overview: "Contamos con dos profesionales en nutrición con miradas complementarias, para acompañar tanto objetivos de rendimiento y alimentación basada en plantas como procesos especializados en obesidad.",
    practices: ["Nutrición deportiva y suplementación", "Alimentación basada en plantas", "Acompañamiento nutricional especializado en obesidad"],
    forWho: "Personas que desean ordenar su alimentación, optimizar rendimiento deportivo o iniciar un seguimiento clínico sostenido.",
    care: "En la primera consulta se revisan hábitos, objetivos y estudios disponibles para armar un plan realista.",
    professionals: ["gisela-holgado", "evelin-ormanato"],
    note: "Nota del brief a validar antes de publicar: el servicio de camuflaje de estrías figura junto al perfil de nutrición; recomendamos presentarlo como prestación complementaria independiente."
  },
  {
    slug: "masajes",
    num: "05",
    name: "Masajes",
    short: "Sesiones corporales pensadas para el descanso, la relajación y el bienestar integral.",
    overview: "Un momento de pausa para aliviar tensiones, acompañar el cuidado corporal y complementar otros tratamientos del espacio.",
    practices: ["Masajes relajantes y descontracturantes (confirmar carta exacta con el espacio)"],
    forWho: "Quienes buscan bienestar corporal y alivio de la tensión cotidiana.",
    care: "Consultar disponibilidad horaria y tipo de sesión por WhatsApp antes de asistir.",
    professionals: [],
    note: "Pendiente del brief: confirmar profesional asignada y días/horarios de atención."
  },
  {
    slug: "cejas-y-pestanas",
    num: "06",
    name: "Cejas y pestañas",
    short: "Diseño, tratamientos de cejas, micropigmentación de labios y cejas y peinados.",
    overview: "Área enfocada en realzar los rasgos naturales con técnicas de belleza y micropigmentación cuidadas al detalle.",
    practices: ["Tratamientos de cejas", "Micropigmentación de cejas", "Micropigmentación de labios", "Peinados"],
    forWho: "Personas que buscan definir su mirada o simplificar su rutina diaria con resultados armónicos.",
    care: "Antes de micropigmentación se brinda asesoramiento previo sobre forma, tono y cuidados posteriores.",
    professionals: ["delfina"],
    note: ""
  },
  {
    slug: "manicuria-y-pedicuria",
    num: "07",
    name: "Manicuría y pedicuría",
    short: "Cuidado estético integral de manos y pies en un entorno tranquilo y profesional.",
    overview: "Servicio dedicado a la higiene, estética y mantenimiento de manos y pies como parte de la experiencia integral de LOV.",
    practices: ["Manicuría", "Pedicuría (confirmar técnicas y esmaltados exactos con el espacio)"],
    forWho: "Quienes desean cuidar sus manos y pies con atención personalizada.",
    care: "Consultar disponibilidad y duración estimada por WhatsApp.",
    professionals: [],
    note: "Pendiente del brief: confirmar profesional asignada y días/horarios de atención."
  }
];

const STAFF = [
  {
    id: "julieta-lazcano",
    name: "Dra. Julieta Lazcano",
    role: "Médica estética",
    bio: "Botox, bioestimuladores, skinbooster, armonización facial, peeling, mesoterapia facial y corporal, Dermapen, plasma rico en plaquetas, luz pulsada y endolift.",
    hours: ["Horarios a confirmar por WhatsApp"]
  },
  {
    id: "betiana-lopez",
    name: "Betiana López",
    role: "Cosmetóloga y cosmiatra",
    bio: "Cuidado de la piel, protocolos faciales y acompañamiento cosmiátrico.",
    hours: ["Lunes: 9 a 16 hs", "Martes: 9 a 16 hs", "Miércoles: 15 a 19 hs", "Jueves: 9 a 16 hs", "Viernes: 15 a 19 hs", "Sábado: 12 a 19 hs"]
  },
  {
    id: "gisela-holgado",
    name: "Gisela Holgado",
    role: "Nutrición deportiva y plant-based",
    bio: "Especializada en alimentación basada en plantas, deporte y suplementación.",
    hours: ["Martes: 11:30 a 15:30 hs"]
  },
  {
    id: "evelin-ormanato",
    name: "Evelin Ormanato",
    role: "Nutrición especializada en obesidad",
    bio: "Acompañamiento nutricional clínico especializado en obesidad.",
    hours: ["Miércoles: 9 a 16 hs", "Sábado: 9 a 16 hs"]
  },
  {
    id: "marina-tancibok",
    name: "Marina Tancibok",
    role: "Sueroterapia y exosomas",
    bio: "Atención orientada a sueroterapia y exosomas.",
    hours: ["Miércoles: 14 a 18 hs"]
  },
  {
    id: "delfina",
    name: "Delfina",
    role: "Belleza y estética",
    bio: "Micropigmentación de labios y cejas, tratamientos de cejas y peinados.",
    hours: ["Martes: 9:30 a 15 hs", "Jueves: 9:30 a 15 hs"]
  }
];

const TECHNOLOGIES = [
  { name: "Dermapen", desc: "Microneedling orientado a estimular la renovación cutánea y mejorar textura facial." },
  { name: "Luz pulsada", desc: "Tecnología lumínica aplicada a protocolos de cuidado y uniformidad de la piel." },
  { name: "Endolift", desc: "Procedimiento médico estético orientado a firmeza y redefinición, previa evaluación." },
  { name: "Exosomas", desc: "Complemento de última generación en protocolos de regeneración y cuidado integral." }
];

const pic = (path, fallback, alt) => `<img class="ph-img" src="assets/${path}.jpg" alt="${alt}" onerror="this.onerror=null;this.src='assets/art/${fallback}.svg'">`;

const app = document.getElementById("app");
const dropdownMenu = document.getElementById("dropdownMenu");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

dropdownMenu.innerHTML = TREATMENTS.map(
  t => `<a href="#/tratamientos/${t.slug}" role="menuitem">${t.num}. ${t.name}</a>`
).join("");

navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

function closeMobileNav() {
  mainNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

function setupObserver() {
  const els = document.querySelectorAll(".reveal, .reveal-curtain, .divider-line");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        entry.target.querySelectorAll(":scope > .reveal-curtain").forEach(c => c.classList.add("in"));
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  els.forEach(el => io.observe(el.classList.contains("reveal-curtain") ? el.parentElement : el));
}

function setActiveNav(routeKey) {
  document.querySelectorAll("[data-nav]").forEach(a => {
    a.classList.toggle("active", a.dataset.nav === routeKey);
  });
}

function renderHome() {
  setActiveNav("inicio");
  return `
  <section class="hero view-enter">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow">La Plata · Estética &amp; Bienestar</p>
        <h1>Tu espacio de cuidado estético e integral</h1>
        <p class="lead">En LOV reunimos medicina estética, cosmiatría, sueroterapia, nutrición y belleza en un mismo lugar, con acompañamiento profesional cercano.</p>
        <div class="btn-row">
          <a href="${waUrl("quiero solicitar un turno.")}" target="_blank" rel="noopener" class="btn btn-primary">Solicitar turno por WhatsApp</a>
          <a href="#/tratamientos" class="btn btn-ghost">Explorar tratamientos</a>
        </div>
        <div class="hero-meta">
          <span><strong>Sede:</strong> ${ADDRESS}</span>
          <span><strong>Tel:</strong> 0221 352-5150</span>
        </div>
      </div>
      <div class="hero-arch reveal-curtain">
        ${pic("fotos/portada","a0","LOV Espacio Integral")}
      </div>
    </div>
  </section>

  <section class="section section-cream">
    <div class="container split">
      <div class="reveal">
        <p class="eyebrow">Nuestro espacio</p>
        <h2>Atención personalizada en el centro de La Plata</h2>
        <p class="lead">Cada protocolo parte de una escucha real y una evaluación profesional, para acompañarte de manera armónica y cuidada.</p>
        <p><strong>Dirección:</strong> ${ADDRESS}</p>
        <div class="btn-row" style="margin-top:20px">
          <a href="${MAPS_LINK}" target="_blank" rel="noopener" class="btn btn-ghost">Cómo llegar</a>
          <a href="#/staff" class="btn btn-caramel">Conocer al staff</a>
        </div>
      </div>
      <div class="editorial-frame arch reveal-curtain">
        ${pic("fotos/espacio","a1","Interior de LOV")}
      </div>
    </div>
  </section>

  <section class="section section-dark">
    <div class="container split">
      <div class="reveal">
        <p class="eyebrow">Medicina Estética</p>
        <h2>Dra. Julieta Lazcano</h2>
        <p class="lead">Botox, bioestimuladores, skinbooster, armonización facial, peeling, mesoterapia facial y corporal, Dermapen, PRP, luz pulsada y endolift.</p>
        <div class="divider-line" style="margin:24px 0;background:rgba(241,230,210,0.28)"></div>
        <a href="${waUrl("quiero consultar por un turno con la Dra. Julieta Lazcano.")}" target="_blank" rel="noopener" class="btn btn-caramel">Consultar por WhatsApp</a>
      </div>
      <div class="reveal" style="background:rgba(250,245,234,0.06);border:1px solid rgba(241,230,210,0.18);border-radius:12px;padding:32px">
        <p class="eyebrow">También en LOV</p>
        <h3>Enfoque interdisciplinario</h3>
        <p style="color:rgba(241,230,210,0.82);margin:0">Integración entre medicina estética, cosmiatría, sueroterapia, dos áreas especializadas de nutrición y estética de la mirada.</p>
      </div>
    </div>
  </section>

  <section class="section" id="tratamientos">
    <div class="container">
      <p class="eyebrow reveal">Áreas de atención</p>
      <h2 class="reveal">Tratamientos</h2>
      <div class="services-grid">
        ${TREATMENTS.map(t => `
          <a id="t-${t.slug}" href="${waUrl("quiero consultar por " + t.name + ".")}" target="_blank" rel="noopener" class="service-card reveal">
            <div>
              <span class="service-num">${t.num}</span>
              <h3>${t.name}</h3>
              <p>${t.short}</p>
            </div>
            <span class="service-link">Consultar por WhatsApp</span>
          </a>
        `).join("")}
      </div>
    </div>
  </section>
  `;
}

function renderTreatments() {
  setActiveNav("tratamientos");
  return `
  <section class="section view-enter">
    <div class="container">
      <p class="eyebrow">LOV — Espacio Integral</p>
      <h1>Tratamientos</h1>
      <p class="lead">Entrá a cada categoría para ver en qué consiste, qué prácticas incluye y qué profesional la acompaña.</p>
      <div class="services-grid">
        ${TREATMENTS.map(t => `
          <a href="#/tratamientos/${t.slug}" class="service-card reveal">
            <div>
              <span class="service-num">${t.num}</span>
              <h3>${t.name}</h3>
              <p>${t.short}</p>
            </div>
            <span class="service-link">Entrar a la ficha →</span>
          </a>
        `).join("")}
      </div>
    </div>
  </section>
  `;
}

function renderTreatmentDetail(slug) {
  setActiveNav("tratamientos");
  const idx = TREATMENTS.findIndex(t => t.slug === slug);
  if (idx === -1) return renderTreatments();
  const t = TREATMENTS[idx];
  const next = TREATMENTS[(idx + 1) % TREATMENTS.length];
  const linkedStaff = t.professionals.map(id => STAFF.find(s => s.id === id)).filter(Boolean);

  return `
  <section class="section view-enter">
    <div class="container">
      <nav class="breadcrumb" aria-label="Ruta de navegación">
        <a href="#/inicio">Inicio</a><span>/</span>
        <a href="#/tratamientos">Tratamientos</a><span>/</span>
        <span>${t.name}</span>
      </nav>

      <div class="detail-grid">
        <div>
          <p class="eyebrow">Tratamiento ${t.num}</p>
          <h1>${t.name}</h1>
          <p class="lead">${t.overview}</p>

          <div class="detail-box reveal">
            <h3>Prácticas incluidas</h3>
            <ul class="pill-list">${t.practices.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>

          <div class="detail-box reveal">
            <h3>¿Para quién es?</h3>
            <p style="margin:0;color:var(--ink-soft)">${t.forWho}</p>
          </div>

          <div class="detail-box reveal">
            <h3>Evaluación y cuidados previos</h3>
            <p style="margin:0;color:var(--ink-soft)">${t.care}</p>
          </div>

          ${t.note ? `<div class="note-box">${t.note}</div>` : ""}

          <div class="btn-row" style="margin-top:28px">
            <a href="#/tratamientos" class="btn btn-ghost">← Volver a tratamientos</a>
            <a href="#/tratamientos/${next.slug}" class="btn btn-caramel">Siguiente: ${next.name} →</a>
          </div>
        </div>

        <aside>
          <div class="editorial-frame reveal-curtain" style="margin-bottom:20px">
            ${pic("fotos/" + t.slug, "a" + (idx % 3), t.name)}
          </div>
          <div class="detail-box">
            <p class="eyebrow">Consultas y turnos</p>
            ${linkedStaff.length ? linkedStaff.map(p => `
              <div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--line)">
                <strong style="display:block">${p.name}</strong>
                <span style="font-size:13px;color:var(--mocha-deep)">${p.role}</span>
                <ul class="hours-list">${p.hours.map(h => `<li>${h}</li>`).join("")}</ul>
              </div>
            `).join("") : `<p style="font-size:14px;color:var(--ink-soft);margin-top:0">Profesional y horarios a confirmar por WhatsApp.</p>`}
            <a href="${waUrl("quiero consultar por " + t.name + ".")}" target="_blank" rel="noopener" class="btn btn-primary" style="width:100%">Consultar por WhatsApp</a>
          </div>
        </aside>
      </div>
    </div>
  </section>
  `;
}

function renderStaff() {
  setActiveNav("staff");
  return `
  <section class="section view-enter">
    <div class="container">
      <p class="eyebrow">Equipo profesional</p>
      <h1>Staff</h1>
      <p class="lead">Profesionales de medicina estética, cosmiatría, sueroterapia, nutrición y belleza.</p>
      <div class="staff-grid">
        ${STAFF.map(p => `
          <article class="staff-card reveal">
            <div class="portrait">${pic("staff/" + p.id, p.id, p.name)}</div>
            <span class="staff-role">${p.role}</span>
            <h3>${p.name}</h3>
            <p style="margin:0;color:var(--ink-soft);font-size:15px">${p.bio}</p>
            <details>
              <summary>Ver días y horarios</summary>
              <ul class="hours-list">${p.hours.map(h => `<li>${h}</li>`).join("")}</ul>
            </details>
            <a href="${waUrl("quiero consultar por un turno con " + p.name + ".")}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="align-self:flex-start;margin-top:auto">Turno por WhatsApp</a>
          </article>
        `).join("")}
      </div>
    </div>
  </section>
  `;
}

const needles = [0,1,2,3,4,5,6].map(i => `<path d="M${240 + i * 20} 62V172"/>`).join("");
const dots = Array.from({ length: 24 }, (_, i) => `<circle cx="${110 + (i * 67) % 390}" cy="${62 + (i * 13) % 30}" r="${3 + i % 3}" style="animation-delay:-${(i % 8) * .4}s"/>`).join("");
const SKIN = `<svg id="skin" data-on="0" viewBox="0 0 600 340" role="img" aria-label="Esquema orientativo de las capas de la piel">
<rect y="90" width="600" height="42" fill="#D9B08C"/><rect y="132" width="600" height="108" fill="#C99C7C"/><rect y="240" width="600" height="100" fill="#E7D3B0"/>
${Array.from({ length: 16 }, (_, i) => `<circle cx="${20 + i * 38}" cy="${i % 2 ? 312 : 278}" r="19" fill="#F1E0BC"/>`).join("")}
<g fill="#2E2017" font-size="13"><text x="10" y="116">Epidermis</text><text x="10" y="160">Dermis</text><text x="10" y="260">Hipodermis</text></g>
<g class="fx f0"><g class="pen" stroke="#2E2017" stroke-width="2"><rect x="225" y="18" width="150" height="44" rx="10" fill="#6B4F3B"/>${needles}</g></g>
<g class="fx f1"><rect x="200" y="14" width="200" height="34" rx="8" fill="#6B4F3B"/><g class="beam" fill="#FFF3C4" opacity=".75"><path d="M215 48h170l45 130H170z"/></g><g fill="#7A4A2E"><ellipse cx="260" cy="125" rx="14" ry="6"/><ellipse cx="340" cy="140" rx="10" ry="5"/></g></g>
<g class="fx f2"><path d="M90 40 180 92C230 180 250 258 330 262H500" fill="none" stroke="#2E2017" stroke-width="3"/><circle class="tip" cx="340" cy="262" r="11" fill="#FF8A4C"/></g>
<g class="fx f3" fill="#FAF5EA" stroke="#6B4F3B">${dots}</g></svg>`;
const techInfo = i => { const g = TECH_INFO[i]; return `<h3>${g[0]}</h3><p>${g[2]}</p><ul class="pill-list">${g[3].map(x => `<li>${x}</li>`).join("")}</ul><a class="btn btn-caramel" style="margin-top:18px" href="${waUrl("quiero consultar por " + g[0] + ".")}" target="_blank" rel="noopener">Consultar por WhatsApp</a><p class="ex-note">Esquema orientativo, no a escala.</p>`; };
app.addEventListener("click", e => {
  const b = e.target.closest("[data-tech]");
  if (!b) return;
  app.querySelectorAll("[data-tech]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  document.getElementById("skin").dataset.on = b.dataset.tech;
  document.getElementById("exInfo").innerHTML = techInfo(+b.dataset.tech);
});

function renderTech() {
  setActiveNav("tecnologias");
  return `
  <section class="section view-enter">
    <div class="container">
      <p class="eyebrow">Prácticas destacadas</p>
      <h1>Tecnologías</h1>
      <p class="lead">Recursos y tecnologías mencionados en la carta de medicina estética y sueroterapia de LOV.</p>
      <div class="explorer">
        <div class="ex-tabs">${TECH_INFO.map((g, i) => `<button type="button" data-tech="${i}" aria-pressed="${i === 0}">${g[0]}</button>`).join("")}</div>
        <div class="ex-body">${SKIN}<div id="exInfo" aria-live="polite">${techInfo(0)}</div></div>
      </div>
      <div class="tech-grid">
        ${TECHNOLOGIES.map(t => `
          <a href="#/tecnologias/${t.name.toLowerCase().replace(" ","-")}" class="tech-card service-card reveal">
            <p class="eyebrow">LOV</p>
            <h3>${t.name}</h3>
            <p style="margin:0;color:var(--ink-soft);font-size:15px">${t.desc}</p>
            <span class="service-link" style="margin-top:18px">Ver información →</span>
          </a>
        `).join("")}
      </div>
      <div class="btn-row" style="margin-top:32px">
        <a href="${waUrl("quiero asesoramiento sobre tecnologías y tratamientos.")}" target="_blank" rel="noopener" class="btn btn-primary">Consultar por WhatsApp</a>
      </div>
    </div>
  </section>
  `;
}

const TECH_INFO=[
["Dermapen","Microagujas para renovar la piel.","Un dispositivo con agujas muy finas genera microcanales controlados en la piel, lo que estimula la producción de colágeno.",["Textura y poros","Marcas de acné","Líneas finas","Estrías"],"Puede dejar enrojecimiento durante uno a tres días. Usá protector solar y evitá maquillaje y exfoliantes hasta que te lo indiquen.","Se evalúa o posterga con acné activo, herpes, infecciones, mala cicatrización o tratamiento anticoagulante.",0],
["Luz pulsada","Pulsos de luz para manchas y rojeces.","La luz pulsada intensa (IPL) emite destellos que absorben los pigmentos de la piel y los pequeños vasos. No es un láser.",["Manchas solares","Rojeces y capilares visibles","Tono desparejo"],"Las manchas pueden oscurecerse unos días antes de aclararse. Es clave usar protector solar.","Avisá si estás bronceado, embarazada, tenés melasma o tomás medicación que sensibiliza a la luz.",0],
["Endolift","Láser con una fibra muy fina bajo la piel.","Procedimiento médico mínimamente invasivo: una microfibra óptica entrega energía láser debajo de la piel para trabajar firmeza y contorno.",["Flacidez leve a moderada","Contorno facial y papada","Zonas corporales localizadas"],"Puede haber inflamación, sensibilidad o moretones por algunos días. El médico indica los cuidados.","Requiere evaluación médica. Informá embarazo, infecciones, problemas de coagulación y enfermedades previas.",0],
["Exosomas","Una técnica reciente, con indicación profesional.","Los exosomas son vesículas diminutas que las células usan para enviarse señales. En estética se estudian para acompañar la recuperación y la calidad de la piel; la evidencia todavía es limitada.",["Calidad de la piel","Complemento de otros procedimientos"],"La vía de aplicación y los cuidados dependen del producto y de la evaluación.","Preguntá qué producto se usa y su autorización de ANMAT. No se deben inyectar productos sin autorización.",4]];
function renderTechDetail(i) {
  setActiveNav("tecnologias");
  const g = TECH_INFO[i], p = STAFF.find(s => s.id === (i === 3 ? "marina-tancibok" : "julieta-lazcano"));
  const next = TECH_INFO[(i + 1) % TECH_INFO.length][0];
  const box = (h, body) => `<div class="detail-box reveal"><h3>${h}</h3>${body}</div>`;
  return `<section class="section view-enter"><div class="container">
  <nav class="breadcrumb"><a href="#/inicio">Inicio</a><span>/</span><a href="#/tecnologias">Tecnologías</a><span>/</span><span>${g[0]}</span></nav>
  <div class="detail-grid"><div><p class="eyebrow">Tecnología</p><h1>${g[0]}</h1><p class="lead">${g[1]}</p>
  ${box("¿Qué es?", `<p>${g[2]}</p>`)}
  ${box("¿Para qué se consulta?", `<ul class="pill-list">${g[3].map(x => `<li>${x}</li>`).join("")}</ul>`)}
  ${box("Sesión y cuidados", `<p>${g[4]}</p>`)}
  ${box("Precauciones", `<p>${g[5]} La indicación y los resultados dependen de cada persona.</p>`)}
  <div class="btn-row"><a href="#/tecnologias" class="btn btn-ghost">← Volver a tecnologías</a><a href="#/tecnologias/${next.toLowerCase().replace(" ","-")}" class="btn btn-caramel">Siguiente: ${next} →</a></div></div>
  <aside><div class="editorial-frame reveal-curtain" style="margin-bottom:20px">${pic("fotos/tec-" + (i + 1), "a" + (i % 3), g[0])}</div>
  <div class="detail-box"><p class="eyebrow">Quién te atiende</p><strong>${p.name}</strong><ul class="hours-list">${p.hours.map(h => `<li>${h}</li>`).join("")}</ul>
  <a href="${waUrl("quiero consultar por " + g[0] + ".")}" target="_blank" rel="noopener" class="btn btn-primary" style="width:100%;margin-top:16px">Consultar por WhatsApp</a></div></aside></div></div></section>`;
}

function renderContact() {
  setActiveNav("contacto");
  return `
  <section class="section view-enter">
    <div class="container contact-grid">
      <div>
        <p class="eyebrow">Encontranos</p>
        <h1>Contacto</h1>
        <p class="lead">Escribinos para coordinar tu consulta o visitanos en el centro de La Plata.</p>
        <p><strong>Dirección:</strong><br>${ADDRESS}</p>
        <p><strong>WhatsApp / Teléfono:</strong><br><a href="${waUrl("quiero hacer una consulta.")}" target="_blank" rel="noopener">0221 352-5150</a></p>
        <a href="${MAPS_LINK}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Abrir en Google Maps →</a>
        <iframe
          class="map-frame"
          title="Mapa de LOV Espacio Integral"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=Lov%20Espacio%20Integral,%20C.%2050%20entre%204%20y%205%20n463,%20La%20Plata&t=&z=16&ie=UTF8&iwloc=&output=embed">
        </iframe>
      </div>

      <div class="detail-box">
        <p class="eyebrow">Mensaje directo</p>
        <h3>Escribinos por WhatsApp</h3>
        <div class="form-field">
          <label for="cName">Nombre</label>
          <input id="cName" type="text" placeholder="Tu nombre">
        </div>
        <div class="form-field">
          <label for="cService">Tratamiento de interés</label>
          <select id="cService">
            <option value="una consulta general">Consulta general</option>
            ${TREATMENTS.map(t => `<option value="${t.name}">${t.name}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="cMsg">Mensaje</label>
          <textarea id="cMsg" rows="4" placeholder="Contanos qué día u horario te queda cómodo..."></textarea>
        </div>
        <a id="cSend" href="${waUrl("quiero hacer una consulta.")}" target="_blank" rel="noopener" class="btn btn-primary" style="width:100%">Enviar consulta por WhatsApp</a>
        <p class="note-box" style="font-size:13px">Etapa futura opcional: integración de turnero online por profesional mediante Google Calendar (sin página extra).</p>
      </div>
    </div>
  </section>
  `;
}

function wireContactForm() {
  const name = document.getElementById("cName");
  const service = document.getElementById("cService");
  const msg = document.getElementById("cMsg");
  const send = document.getElementById("cSend");
  if (!send) return;
  const update = () => {
    const parts = [];
    if (name.value.trim()) parts.push("soy " + name.value.trim() + ".");
    parts.push("Quiero consultar por " + service.value + ".");
    if (msg.value.trim()) parts.push(msg.value.trim());
    send.href = waUrl(parts.join(" "));
  };
  [name, service, msg].forEach(el => el.addEventListener("input", update));
  service.addEventListener("change", update);
  update();
}

const part = (id, html) => `<div id="${id}" class="block">${html.replace(/<h1/g, "<h2").replace(/<\/h1>/g, "</h2>")}</div>`;
app.innerHTML = `<div id="inicio" class="block">${renderHome()}</div>` + part("staff", renderStaff()) + part("tecnologias", renderTech()) + part("contacto", renderContact());
wireContactForm();
setupObserver();
setActiveNav("inicio");

function goTo(hash) {
  const [section, slug] = hash.replace(/^#\/?/, "").split("/");
  const el = document.getElementById(slug ? "t-" + slug : section || "inicio");
  if (el) el.scrollIntoView({ block: "start" });
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#/"]');
  if (!a) return;
  e.preventDefault();
  closeMobileNav();
  goTo(a.getAttribute("href"));
});
window.addEventListener("scroll", () => {
  let current = "inicio";
  ["tratamientos", "staff", "tecnologias", "contacto"].forEach(id => {
    if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4) current = id;
  });
  setActiveNav(current);
}, { passive: true });
if (location.hash) goTo(location.hash);
