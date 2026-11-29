(() => {
  const VALID_LICENSE = "LEGAL2026";
  let isUnlocked = false;
  let activeTab = "aviso";

  const form = document.getElementById("legal-form");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const previewFree = document.getElementById("preview-free");
  const previewLocked = document.getElementById("preview-locked");
  const paywallBanner = document.getElementById("paywall-banner");
  const unlockActions = document.getElementById("unlock-actions");
  const licenseInput = document.getElementById("license-code");
  const unlockBtn = document.getElementById("unlock-btn");
  const licenseStatus = document.getElementById("license-status");

  const copyBtn = document.getElementById("copy-btn");
  const dlHtmlBtn = document.getElementById("dl-html-btn");
  const dlTxtBtn = document.getElementById("dl-txt-btn");
  const dlAllBtn = document.getElementById("dl-all-btn");

  function getData() {
    return {
      nombre: document.getElementById("nombre").value.trim() || "Mi Empresa S.L.",
      nif: document.getElementById("nif").value.trim() || "B12345678",
      domicilio: document.getElementById("domicilio").value.trim() || "Calle Mayor 1, 28001 Madrid, España",
      email: document.getElementById("email").value.trim() || "contacto@miweb.es",
      dominio: document.getElementById("dominio").value.trim() || "https://miweb.es",
      actividad: document.getElementById("actividad").value
    };
  }

  function buildTexts(d) {
    const fecha = "27/11/2026";
    const isEcommerce = d.actividad === "Ecommerce / Tienda Online";

    const aviso = {
      title: "Aviso Legal (LSSI-CE)",
      free: `<h3>1. Datos Identificativos del Titular</h3>
<p>En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:</p>
<ul><li><strong>Titular:</strong> ${d.nombre}</li><li><strong>NIF/CIF:</strong> ${d.nif}</li></ul>`,
      rest: `<ul><li><strong>Domicilio:</strong> ${d.domicilio}</li><li><strong>Correo electrónico:</strong> ${d.email}</li><li><strong>Sitio web:</strong> ${d.dominio}</li><li><strong>Actividad:</strong> ${d.actividad}</li></ul>
<h3>2. Usuarios y Responsabilidades</h3>
<p>El acceso y/o uso de este portal atribuye la condición de USUARIO, que acepta, desde dicho acceso y/o uso, las Condiciones Generales de Uso aquí reflejadas. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos en ${d.dominio}.</p>
<h3>3. Propiedad Intelectual e Industrial</h3>
<p>${d.nombre} es titular de todos los derechos de propiedad intelectual e industrial de su página web, así como de los elementos contenidos en la misma (imágenes, textos, marcas, logotipos, estructura y diseño). Queda prohibida su reproducción sin autorización expresa.</p>
<h3>4. Legislación Aplicable y Jurisdicción</h3>
<p>La relación entre ${d.nombre} y el usuario se regirá por la normativa española vigente y cualquier controversia se someterá a los Juzgados y tribunales competentes conforme a derecho. Última actualización: ${fecha}.</p>`
    };

    const privacidad = {
      title: "Política de Privacidad (RGPD / LOPDGDD)",
      free: `<h3>1. Responsable del Tratamiento</h3>
<p>De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), le informamos que los datos personales recabados a través de ${d.dominio} serán tratados por <strong>${d.nombre}</strong> (NIF/CIF: ${d.nif}).</p>`,
      rest: `<p><strong>Domicilio:</strong> ${d.domicilio} | <strong>Email de contacto:</strong> ${d.email}</p>
<h3>2. Finalidad del Tratamiento</h3>
<p>Tratamos la información que nos facilitan las personas interesadas con el fin de gestionar las consultas enviadas a través del formulario de contacto, prestar los servicios propios de ${d.actividad} y, en su caso, enviar comunicaciones comerciales si existe consentimiento expreso.</p>
<h3>3. Legitimación y Conservación</h3>
<p>La base legal para el tratamiento de sus datos es el consentimiento del interesado (art. 6.1.a RGPD) y/o la ejecución de un contrato o relación precontractual (art. 6.1.b RGPD). Los datos se conservarán mientras se mantenga la relación o durante los años necesarios para cumplir con las obligaciones legales.</p>
<h3>4. Derechos del Interesado</h3>
<p>Cualquier persona tiene derecho a obtener confirmación sobre si en ${d.nombre} estamos tratando datos personales que les conciernan. Puede ejercer sus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición enviando un correo a ${d.email} adjuntando copia de su DNI/NIE. Asimismo, puede presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>`
    };

    const cookies = {
      title: "Política de Cookies",
      free: `<h3>1. ¿Qué son las cookies?</h3>
<p>Una cookie es un pequeño fichero de texto que se almacena en su navegador cuando visita casi cualquier página web, como ${d.dominio}. Su utilidad es que la web sea capaz de recordar su visita cuando vuelva a navegar por esa página.</p>`,
      rest: `<h3>2. Tipos de Cookies Utilizadas</h3>
<ul>
  <li><strong>Cookies técnicas (necesarias):</strong> Permiten la navegación y el uso de las diferentes opciones o servicios de la web.</li>
  <li><strong>Cookies de análisis o medición:</strong> Permiten cuantificar el número de usuarios y realizar la medición y análisis estadístico del uso del servicio.</li>
</ul>
<h3>3. Gestión y Desactivación de Cookies</h3>
<p>Puede usted permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador (Chrome, Firefox, Safari, Edge) o a través del panel de configuración de cookies de ${d.dominio}.</p>
<h3>4. Responsable</h3>
<p>Para cualquier duda sobre esta Política de Cookies, puede contactar con ${d.nombre} en ${d.email}. Última revisión: ${fecha}.</p>`
    };

    const venta = {
      title: isEcommerce ? "Términos y Condiciones de Venta" : "Condiciones Generales de Contratación",
      free: `<h3>1. Objeto y Ámbito de Aplicación</h3>
<p>Las presentes condiciones regulan la contratación de productos o servicios ofrecidos por <strong>${d.nombre}</strong> (NIF/CIF: ${d.nif}) a través de ${d.dominio}, en el marco de su actividad de ${d.actividad}.</p>`,
      rest: `<h3>2. Precios, Impuestos y Formas de Pago</h3>
<p>Todos los precios mostrados en ${d.dominio} incluyen el IVA aplicable en España salvo que se indique lo contrario. El pago se realiza de forma segura mediante los métodos habilitados en la pasarela de pago.</p>
<h3>3. Derecho de Desistimiento (14 días naturales)</h3>
<p>Conforme al Real Decreto Legislativo 1/2007 (TRLGDCU), el consumidor dispone de un plazo de 14 días naturales para desistir del contrato sin necesidad de justificación, salvo las excepciones legales aplicables a contenidos digitales ya ejecutados o bienes personalizados. Para ejercerlo, escriba a ${d.email}.</p>
<h3>4. Garantías y Atención al Cliente</h3>
<p>Todos los productos cuentan con la garantía legal vigente en España. Para incidencias o reclamaciones, contacte con ${d.nombre} en ${d.domicilio} o en ${d.email}.</p>`
    };

    return { aviso, privacidad, cookies, venta };
  }

  function render() {
    const texts = buildTexts(getData());
    const current = texts[activeTab];
    previewFree.innerHTML = `<h3>${current.title}</h3>${current.free}`;
    previewLocked.innerHTML = current.rest;

    if (isUnlocked) {
      previewLocked.classList.remove("blurred-content");
      paywallBanner.classList.add("hidden");
      unlockActions.classList.remove("hidden");
    } else {
      previewLocked.classList.add("blurred-content");
      paywallBanner.classList.remove("hidden");
      unlockActions.classList.add("hidden");
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      render();
    });
  });

  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });

  unlockBtn.addEventListener("click", () => {
    const code = licenseInput.value.trim().toUpperCase();
    if (code === VALID_LICENSE) {
      isUnlocked = true;
      licenseStatus.textContent = "Licencia activada. Textos completos desbloqueados.";
      licenseStatus.className = "status-msg status-ok";
      render();
    } else {
      licenseStatus.textContent = "Código no válido. Verifica tu licencia o adquiérela por 19,99 €.";
      licenseStatus.className = "status-msg status-err";
    }
  });

  function htmlToPlainText(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent.replace(/\n{3,}/g, "\n\n").trim();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  copyBtn.addEventListener("click", async () => {
    if (!isUnlocked) return;
    const texts = buildTexts(getData());
    const cur = texts[activeTab];
    const plain = `${cur.title}\n\n${htmlToPlainText(cur.free + cur.rest)}`;
    await navigator.clipboard.writeText(plain);
    const orig = copyBtn.textContent;
    copyBtn.textContent = "¡Copiado!";
    setTimeout(() => (copyBtn.textContent = orig), 1800);
  });

  dlHtmlBtn.addEventListener("click", () => {
    if (!isUnlocked) return;
    const texts = buildTexts(getData());
    const cur = texts[activeTab];
    const htmlDoc = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>${cur.title}</title></head><body><h1>${cur.title}</h1>${cur.free}${cur.rest}</body></html>`;
    downloadFile(`${activeTab}-legal.html`, htmlDoc, "text/html;charset=utf-8");
  });

  dlTxtBtn.addEventListener("click", () => {
    if (!isUnlocked) return;
    const texts = buildTexts(getData());
    const cur = texts[activeTab];
    const plain = `${cur.title}\n\n${htmlToPlainText(cur.free + cur.rest)}`;
    downloadFile(`${activeTab}-legal.txt`, plain, "text/plain;charset=utf-8");
  });

  dlAllBtn.addEventListener("click", () => {
    if (!isUnlocked) return;
    const texts = buildTexts(getData());
    const allHtml = Object.values(texts)
      .map((t) => `<section><h2>${t.title}</h2>${t.free}${t.rest}</section><hr>`)
      .join("\n");
    const doc = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Pack Textos Legales RGPD LSSI</title></head><body>${allHtml}</body></html>`;
    downloadFile("pack-legal-completo.html", doc, "text/html;charset=utf-8");
  });

  render();
})();
