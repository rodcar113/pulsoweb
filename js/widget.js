(function () {
  const CFG = window.ASISTENTE_CFG || {
    negocio: "PulsoWeb",
    whatsapp: "5218110000000",
    color: "#7c3aed",
    saludo: "¡Hola! Soy el asistente de PulsoWeb. Pregúntame por planes, monitoreo o solicita una demo.",
    faqs: [
      {
        claves: ["precio", "plan", "costo", "cuanto", "cuánto", "mensualidad"],
        respuesta: "Tenemos 3 planes: Sitio Activo ($450 MXN/mes), Pro IA + Captación ($890 MXN/mes) y E-Commerce & Sistemas ($2,200 MXN/mes)."
      },
      {
        claves: ["funciona", "monitoreo", "como", "cómo", "caida", "caída"],
        respuesta: "Vigilamos tu sitio o servidor 24/7 con detección predictiva de latencia y errores, avisando por Telegram/WhatsApp antes de que afecte tus ventas."
      },
      {
        claves: ["demo", "prueba", "ejemplo"],
        respuesta: "Podemos armar una demo personalizada con el nombre y WhatsApp de tu negocio en menos de 24 horas."
      }
    ]
  };

  const style = document.createElement("style");
  style.textContent = `
    #etw-btn { position: fixed; right: 20px; bottom: 20px; z-index: 9999; background: linear-gradient(135deg, ${CFG.color}, #06b6d4); color: #fff; border: 1px solid rgba(0,240,255,.45); border-radius: 999px; padding: 13px 18px; font: 700 13px 'Montserrat', system-ui, sans-serif; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,.35); }
    #etw-box { position: fixed; right: 20px; bottom: 78px; z-index: 9999; width: 340px; max-width: calc(100vw - 32px); background: #131726; color: #f8fafc; border-radius: 14px; box-shadow: 0 16px 40px rgba(0,0,0,.5); font-family: 'Noto Sans', system-ui, sans-serif; display: none; flex-direction: column; overflow: hidden; border: 1px solid rgba(0,240,255,.28); }
    #etw-hdr { background: linear-gradient(135deg, #4c1d95, #1e1b4b); color: #fff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 14px; border-bottom: 1px solid rgba(0,240,255,.2); }
    #etw-close { background: none; border: none; color: #fff; font-size: 18px; cursor: pointer; }
    #etw-msgs { height: 250px; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; background: #08090f; font-size: 13px; }
    .etw-m { padding: 9px 12px; border-radius: 10px; max-width: 85%; line-height: 1.45; }
    .etw-bot { background: #131726; border: 1px solid rgba(148,163,184,.18); align-self: flex-start; color: #f8fafc; }
    .etw-usr { background: ${CFG.color}; color: #fff; align-self: flex-end; }
    #etw-quick { display: flex; gap: 6px; flex-wrap: wrap; padding: 8px 12px; background: #0f121d; border-top: 1px solid rgba(148,163,184,.12); }
    .etw-q { font-size: 11px; padding: 5px 9px; border-radius: 999px; border: 1px solid rgba(0,240,255,.3); background: #131726; cursor: pointer; color: #00f0ff; }
    #etw-form { display: flex; border-top: 1px solid rgba(148,163,184,.15); padding: 8px; gap: 6px; background: #0f121d; }
    #etw-in { flex: 1; background: #08090f; color: #f8fafc; border: 1px solid rgba(148,163,184,.22); border-radius: 8px; padding: 8px 10px; font-size: 13px; outline: none; }
    #etw-send { background: #00f0ff; color: #061018; border: none; border-radius: 8px; padding: 0 14px; font-weight: 700; cursor: pointer; }
    .etw-wa { display: inline-block; margin-top: 6px; background: #16a34a; color: #fff !important; text-decoration: none; padding: 7px 12px; border-radius: 8px; font-weight: 600; font-size: 12px; }
  `;
  document.head.appendChild(style);

  const btn = document.createElement("button");
  btn.id = "etw-btn";
  btn.textContent = "💬 Probar Asistente";

  const box = document.createElement("div");
  box.id = "etw-box";
  box.innerHTML = `
    <div id="etw-hdr"><span>${CFG.negocio} // En Línea</span><button id="etw-close">×</button></div>
    <div id="etw-msgs"></div>
    <div id="etw-quick">
      <button class="etw-q" data-q="¿Qué precios manejan?">Planes</button>
      <button class="etw-q" data-q="¿Cómo funciona el monitoreo?">Monitoreo</button>
      <button class="etw-q" data-q="Quiero una demo">Pedir Demo</button>
    </div>
    <form id="etw-form">
      <input id="etw-in" placeholder="Escribe tu duda..." autocomplete="off" />
      <button id="etw-send" type="submit">Enviar</button>
    </form>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(box);

  const msgs = box.querySelector("#etw-msgs");
  const input = box.querySelector("#etw-in");
  let pasoLead = 0;
  const lead = { nombre: "", detalle: "" };

  function addMsg(html, tipo) {
    const d = document.createElement("div");
    d.className = "etw-m " + (tipo === "usr" ? "etw-usr" : "etw-bot");
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  addMsg(CFG.saludo, "bot");

  btn.onclick = () => { box.style.display = box.style.display === "flex" ? "none" : "flex"; };
  box.querySelector("#etw-close").onclick = () => { box.style.display = "none"; };

  function responder(texto) {
    addMsg(texto, "usr");
    const t = texto.toLowerCase();

    if (pasoLead === 1) {
      lead.nombre = texto;
      pasoLead = 2;
      addMsg(`Perfecto, ${lead.nombre}. ¿Qué sitio web o negocio quieres proteger?`, "bot");
      return;
    }
    if (pasoLead === 2) {
      lead.detalle = texto;
      pasoLead = 0;
      const msgWa = encodeURIComponent(`Hola PulsoWeb, soy ${lead.nombre}. Me interesa proteger/activar: ${lead.detalle}`);
      const urlWa = `https://wa.me/${CFG.whatsapp}?text=${msgWa}`;
      addMsg(
        `¡Listo! Haz clic abajo para enviar tu solicitud directo a WhatsApp:<br><a class="etw-wa" target="_blank" href="${urlWa}">Enviar a WhatsApp →</a>`,
        "bot"
      );
      return;
    }

    if (t.includes("demo") || t.includes("contratar") || t.includes("contacto")) {
      pasoLead = 1;
      addMsg("Con gusto preparamos tu demo. ¿Cuál es tu nombre?", "bot");
      return;
    }

    for (const f of CFG.faqs) {
      if (f.claves.some((c) => t.includes(c))) {
        addMsg(f.respuesta + "<br><small>¿Quieres una prueba? Escribe <b>demo</b>.</small>", "bot");
        return;
      }
    }

    pasoLead = 1;
    addMsg("Te canalizo directo con un especialista por WhatsApp. ¿Cuál es tu nombre?", "bot");
  }

  box.querySelectorAll(".etw-q").forEach((b) => {
    b.onclick = () => responder(b.dataset.q);
  });

  box.querySelector("#etw-form").onsubmit = (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    input.value = "";
    responder(val);
  };
})();
