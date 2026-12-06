import React, { useState } from "react";
import {
  Building2,
  Users,
  Calculator,
  FileText,
  ShieldCheck,
  Video,
  Sparkles,
  Lock,
  Unlock,
  Plus,
  Share2,
  Printer,
  Copy,
  Check,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Eye,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const BRAND = {
  nombre: "VISIÓN Inmobiliaria Tijuana",
  asesora: "Lic. Adriana Arroyo",
  licencia: "TIJ20260041",
  telefono: "664 797 6755",
  correo: "lic.adrianainmobiliaria@gmail.com",
  rfc: "AOAA821018F16",
  domicilio: "Quimbombo N° 24921, Col. El Florido 2, C.P. 22237, Tijuana, B.C.",
  profecoRegistro: "4763-2026",
  profecoOficio: "11444529",
  profecoExpediente: "PFC.B.E.7/005663-2026",
  profecoFecha: "04 de septiembre de 2026",
};

const INITIAL_PROPIEDADES = [
  {
    id: 1,
    titulo: "Casa en Privada — Zona Este / El Florido",
    colonia: "El Florido, Tijuana, B.C.",
    precio: 1850000,
    terrenoM2: 120,
    construccionM2: 135,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    creditos: ["Infonavit", "Bancario", "Contado"],
    mapsUrl: "https://maps.google.com/?q=El+Florido+Tijuana+BC",
    visiblePublico: true,
    ocultarDireccionExacta: true,
    propietarioPrivado: "Propietario Verificado (Expediente Privado)",
    fotos: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    ],
    descripcion:
      "Casa habitación remodelada en privada con acceso controlado, un solo medidor, servicios activos y documentación lista para escriturar.",
  },
  {
    id: 2,
    titulo: "Residencia Moderna — Chapultepec / Hipódromo",
    colonia: "Chapultepec, Tijuana, B.C.",
    precio: 4200000,
    terrenoM2: 200,
    construccionM2: 240,
    recamaras: 3,
    banos: 3,
    estacionamientos: 2,
    creditos: ["Bancario", "Contado", "Cofinavit"],
    mapsUrl: "https://maps.google.com/?q=Chapultepec+Tijuana+BC",
    visiblePublico: true,
    ocultarDireccionExacta: true,
    propietarioPrivado: "Propietario Verificado (Expediente Privado)",
    fotos: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    ],
    descripcion:
      "Amplia propiedad residencial con excelente ubicación, acabados contemporáneos y cercanía a vialidades principales.",
  },
];

const INITIAL_PROSPECTOS = [
  {
    id: 1,
    nombre: "Carlos Mendoza",
    telefono: "6641234567",
    etapa: "Caliente",
    tipoCredito: "Infonavit Individual",
    montoDisponible: 1920000,
    busca: "Casa",
    notas: "Precalificación lista, busca en zona este o Otay.",
  },
  {
    id: 2,
    nombre: "Valeria y Luis Ríos",
    telefono: "6649876543",
    etapa: "Tibio",
    tipoCredito: "Infonavit Conyugal",
    montoDisponible: 2650000,
    busca: "Casa",
    notas: "Revisando saldo de subcuenta y buró.",
  },
];

const INITIAL_VIDEOS = [
  {
    id: 1,
    titulo: "Reglas Infonavit 2026: Puntaje, DTI, MOP y Afore",
    categoria: "Compradores Infonavit",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    publico: true,
    notas: "Explica qué revisar antes de inscribir crédito.",
  },
  {
    id: 2,
    titulo: "Qué NO acepta Infonavit en Tijuana: Tienditas, Gravámenes y Juicios",
    categoria: "Propietarios y Captación",
    url: "https://www.facebook.com",
    publico: true,
    notas: "Guía rápida para filtrar propiedades antes de captar.",
  },
];

const CHECKLIST_13_PASOS = [
  "1. Historial crediticio sano del comprador (Buró / MOP / DTI)",
  "2. Reunir documentación completa del Propietario",
  "3. Reunir documentación completa de la Propiedad (sin errores de nombres o medidas)",
  "4. Reunir documentación completa del Comprador (INE, RFC, CURP, NSS, Afore)",
  "5. Solicitar y validar Avalúo de la propiedad (vida útil ≥ 30 años y dictamen técnico)",
  "6. Enviar expediente a Notaría para revisar libertad de gravamen y Certificado Pre-preventivo",
  "7. Realizar inscripción formal del crédito en Infonavit",
  "8. Revisar dictamen de notaría, impuestos, derechos y gastos de escrituración",
  "9. Emitir y entregar Notificación de Descuentos / Aviso de Retención",
  "10. Llevar a firma de escrituras en Notaría",
  "11. Realizar entrega física de la propiedad y actas",
  "12. Completar proceso de Titulación",
  "13. Autorización final de Infonavit y liberación de pago",
];

export default function VisionInmobiliariaTijuana() {
  const [tab, setTab] = useState("crm");
  const [rolVista, setRolVista] = useState("directora"); // 'directora' | 'colaborador' | 'publico'
  const [bloqueado, setBloqueado] = useState(false);
  const [passwordDirectora, setPasswordDirectora] = useState("Vision2026#");
  const [inputPass, setInputPass] = useState("");
  const [recuperarOpen, setRecuperarOpen] = useState(false);
  const [codigoEnviado, setCodigoEnviado] = useState(false);
  const [codigoInput, setCodigoInput] = useState("");
  const [nuevaPass, setNuevaPass] = useState("");
  const [mensajeSeguridad, setMensajeSeguridad] = useState("");

  const [visibilidad, setVisibilidad] = useState({
    publicoCatalogo: true,
    publicoCalculadora: true,
    publicoVideos: true,
    publicoLegales: true,
    colaboradorEditaPropiedades: true,
    colaboradorVeContratos: false,
    colaboradorVeComisiones: false,
  });

  const [canales, setCanales] = useState({
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
  });

  const [propiedades, setPropiedades] = useState(INITIAL_PROPIEDADES);
  const [nuevaProp, setNuevaProp] = useState({
    titulo: "",
    colonia: "Tijuana, B.C.",
    precio: 2100000,
    terrenoM2: 120,
    construccionM2: 110,
    recamaras: 3,
    banos: 2,
    mapsUrl: "",
    fotoUrl: "",
    descripcion: "",
    visiblePublico: true,
  });

  const [prospectos, setProspectos] = useState(INITIAL_PROSPECTOS);
  const [nuevoProspecto, setNuevoProspecto] = useState({
    nombre: "",
    telefono: "",
    etapa: "Caliente",
    tipoCredito: "Infonavit Individual",
    montoDisponible: 1800000,
    busca: "Casa",
    notas: "",
  });

  // Perfilamiento Infonavit 2026
  const [perfil, setPerfil] = useState({
    esquema: "Tradicional (1,080 pts)",
    edad: 34,
    salarioMensual: 22000,
    deudaMensual: 4500,
    mop: "1",
    bimestresContinuos: 6,
    tipoContrato: "Permanente / Indeterminado",
    cambioReciente: "No",
    aforeEstado: "Registrada con biométricos",
    rfcCurpNssCorrectos: true,
    // Reglas propiedad
    esCasaHabitacion: true,
    sinComercioTiendita: true,
    sinCasaAdicional: true,
    unSoloMedidor: true,
    vidaUtil30Anios: true,
    remodelada: true,
    sinErroresDocumentos: true,
    estatusJuridico: "Libre de gravamen / Pago de pasivo individual",
  });

  const [checklistMarcado, setChecklistMarcado] = useState({});

  // Pre-avalúo ACM & Calculadoras
  const [acm, setAcm] = useState({
    m2Construccion: 125,
    valorM2Zona: 16500,
    factorEstado: 1.05, // 0.85 remodelar, 1.00 regular, 1.05 remodelada/bueno
    comisionPct: 5,
    ivaFronterizoPct: 8,
    valorVentaEstimado: 2200000,
    gananciaEstimada: 400000,
    exentaCasaHabitacion: true,
  });

  // Contrato PROFECO 4763-2026
  const [contratoData, setContratoData] = useState({
    clienteNombre: "",
    clienteEstadoCivil: "Soltero(a)",
    clienteDomicilio: "",
    clienteRfc: "",
    propiedadId: 1,
    vigenciaDias: 120,
    exclusividad: "Sí (Exclusiva)",
    comisionPorcentaje: "5%",
    anexoSeleccionado: "Contrato Principal",
  });

  // Videos propios
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [nuevoVideo, setNuevoVideo] = useState({
    titulo: "",
    categoria: "Compradores Infonavit",
    url: "",
    publico: true,
    notas: "",
  });

  // Copiloto IA
  const [promptIa, setPromptIa] = useState("");
  const [respuestaIa, setRespuestaIa] = useState(
    "Hola Lic. Adriana, estoy listo para redactar respuestas de WhatsApp, filtrar prospectos Infonavit, revisar reglas de vivienda usada en Tijuana o preparar copies de tus propiedades."
  );
  const [copiadoId, setCopiadoId] = useState(null);

  const esDirectora = rolVista === "directora";
  const esColaborador = rolVista === "colaborador";
  const esPublico = rolVista === "publico";

  const dtiPct =
    perfil.salarioMensual > 0
      ? Math.round((perfil.deudaMensual / perfil.salarioMensual) * 100)
      : 0;

  const alertasPropiedad = [];
  if (!perfil.esCasaHabitacion || !perfil.sinComercioTiendita) {
    alertasPropiedad.push("Bloqueo Infonavit: Debe ser 100% casa habitación, sin uso comercial ni tiendita.");
  }
  if (!perfil.sinCasaAdicional) {
    alertasPropiedad.push("Bloqueo Infonavit: No se acepta casa adicional en el mismo inmueble.");
  }
  if (!perfil.unSoloMedidor) {
    alertasPropiedad.push("Bloqueo Infonavit: Requiere un solo medidor / servicios independientes.");
  }
  if (!perfil.vidaUtil30Anios) {
    alertasPropiedad.push("Alerta técnica: Verificar vida útil remanente mínima de 30 años.");
  }
  if (!perfil.sinErroresDocumentos || !perfil.rfcCurpNssCorrectos) {
    alertasPropiedad.push("Alerta documental: Corregir errores en nombres, medidas, RFC, CURP o NSS antes de inscribir.");
  }
  if (
    ["Juicio sucesorio sin adjudicación", "Divorcio sin liquidación de sociedad conyugal", "Embargo o remate", "Gravamen Conyugal o Unamos Créditos"].includes(
      perfil.estatusJuridico
    )
  ) {
    alertasPropiedad.push(`Bloqueo jurídico: ${perfil.estatusJuridico}.`);
  }
  if (dtiPct > 70) {
    alertasPropiedad.push(`Alerta DTI (${dtiPct}%): Endeudamiento mensual supera el 70% de referencia.`);
  }
  if (["7", "8", "9"].includes(perfil.mop)) {
    alertasPropiedad.push(`Alerta Buró (MOP ${perfil.mop}): Afectación crediticia alta; revisar antes de inscribir.`);
  }
  if (perfil.aforeEstado === "Solo asignada") {
    alertasPropiedad.push("Alerta AFORE: Cuenta solo asignada; validar registro y expediente antes del trámite.");
  }

  const preAvaluoTotal = Math.round(
    acm.m2Construccion * acm.valorM2Zona * acm.factorEstado
  );
  const comisionBruta = Math.round(
    acm.valorVentaEstimado * (acm.comisionPct / 100)
  );
  const ivaComision = Math.round(comisionBruta * (acm.ivaFronterizoPct / 100));
  const comisionTotalConIva = comisionBruta + ivaComision;
  const isrEstimado = acm.exentaCasaHabitacion
    ? 0
    : Math.round(acm.gananciaEstimada * 0.2);

  const copiarTexto = (texto, id) => {
    navigator.clipboard?.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => setCopiadoId(null), 2000);
  };

  const generarCopyPropiedad = (prop) => {
    const creditosTxt = prop.creditos.join(" • ");
    const ubicacionTxt = prop.ocultarDireccionExacta
      ? prop.colonia
      : `${prop.colonia} (${prop.mapsUrl})`;
    return `🏡 *${prop.titulo}*\n📍 Ubicación: ${ubicacionTxt}\n💰 Precio: $${Number(
      prop.precio
    ).toLocaleString("es-MX")} MXN\n📐 Terreno: ${prop.terrenoM2} m² | Construcción: ${
      prop.construccionM2
    } m²\n🛏️ ${prop.recamaras} Recámaras | 🚿 ${prop.banos} Baños\n💳 Acepta: ${creditosTxt}\n\n${
      prop.descripcion
    }\n\nAsesoría profesional:\n*${BRAND.asesora}*\nLicencia Inmobiliaria: ${
      BRAND.licencia
    }\n📞 WhatsApp / Tel: ${BRAND.telefono}\n▶️ YouTube: ${canales.youtube}\n📘 Facebook: ${
      canales.facebook
    }`;
  };

  const agregarPropiedad = (e) => {
    e.preventDefault();
    if (!nuevaProp.titulo.trim()) return;
    const item = {
      id: Date.now(),
      titulo: nuevaProp.titulo,
      colonia: nuevaProp.colonia,
      precio: Number(nuevaProp.precio) || 0,
      terrenoM2: Number(nuevaProp.terrenoM2) || 0,
      construccionM2: Number(nuevaProp.construccionM2) || 0,
      recamaras: Number(nuevaProp.recamaras) || 1,
      banos: Number(nuevaProp.banos) || 1,
      estacionamientos: 1,
      creditos: ["Infonavit", "Bancario", "Contado"],
      mapsUrl:
        nuevaProp.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(nuevaProp.colonia)}`,
      visiblePublico: nuevaProp.visiblePublico,
      ocultarDireccionExacta: true,
      propietarioPrivado: "Captado por " + BRAND.asesora,
      fotos: [
        nuevaProp.fotoUrl ||
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
      ],
      descripcion:
        nuevaProp.descripcion ||
        "Propiedad disponible en Tijuana con acompañamiento profesional.",
    };
    setPropiedades([item, ...propiedades]);
    setNuevaProp({
      titulo: "",
      colonia: "Tijuana, B.C.",
      precio: 2100000,
      terrenoM2: 120,
      construccionM2: 110,
      recamaras: 3,
      banos: 2,
      mapsUrl: "",
      fotoUrl: "",
      descripcion: "",
      visiblePublico: true,
    });
  };

  const agregarProspecto = (e) => {
    e.preventDefault();
    if (!nuevoProspecto.nombre.trim()) return;
    setProspectos([
      {
        id: Date.now(),
        ...nuevoProspecto,
        montoDisponible: Number(nuevoProspecto.montoDisponible) || 0,
      },
      ...prospectos,
    ]);
    setNuevoProspecto({
      nombre: "",
      telefono: "",
      etapa: "Caliente",
      tipoCredito: "Infonavit Individual",
      montoDisponible: 1800000,
      busca: "Casa",
      notas: "",
    });
  };

  const agregarVideo = (e) => {
    e.preventDefault();
    if (!nuevoVideo.titulo.trim() || !nuevoVideo.url.trim()) return;
    setVideos([{ id: Date.now(), ...nuevoVideo }, ...videos]);
    setNuevoVideo({
      titulo: "",
      categoria: "Compradores Infonavit",
      url: "",
      publico: true,
      notas: "",
    });
  };

  const ejecutarIa = (e) => {
    e.preventDefault();
    if (!promptIa.trim()) return;
    const q = promptIa.toLowerCase();
    let r = "";
    if (q.includes("infonavit") || q.includes("dti") || q.includes("mop")) {
      r = `Para calificar un prospecto Infonavit en Tijuana: revisa que su deuda mensual (DTI) no supere el 70% de su ingreso, que su MOP en Buró esté sano, que su RFC/CURP/NSS coincidan y que su Afore esté registrada. Además, la vivienda debe ser casa habitación sin tiendita ni casa adicional, con un solo medidor y vida útil mínima de 30 años.`;
    } else if (q.includes("whatsapp") || q.includes("prospecto") || q.includes("mensaje")) {
      r = `Mensaje sugerido para WhatsApp:\n"Hola 👋 soy ${BRAND.asesora} (Lic. ${BRAND.licencia}) de ${BRAND.nombre}. Vi tu interés en nuestras opciones en Tijuana. ¿Ya cuentas con tu precalificación Infonavit o crédito autorizado y qué zona o presupuesto tienes en mente para mostrarte lo que sí aplica?"`;
    } else {
      r = `Listo, ${BRAND.asesora}. Para "${promptIa}", te recomiendo validar primero la documentación sin errores del propietario y comprador, confirmar la situación registral en RPPC y respaldar el acuerdo con tu Contrato PROFECO registro ${BRAND.profecoRegistro}.`;
    }
    setRespuestaIa(r);
  };

  const propiedadContrato =
    propiedades.find((p) => p.id === Number(contratoData.propiedadId)) ||
    propiedades[0];

  if (bloqueado) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-slate-900 text-amber-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-lg">{BRAND.nombre}</h1>
              <p className="text-xs text-slate-500">
                {BRAND.asesora} • Lic. {BRAND.licencia}
              </p>
            </div>
          </div>

          {!recuperarOpen ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (inputPass === passwordDirectora) {
                  setBloqueado(false);
                  setRolVista("directora");
                  setInputPass("");
                  setMensajeSeguridad("");
                } else {
                  setMensajeSeguridad("Contraseña incorrecta.");
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contraseña de Directora
                </label>
                <input
                  type="password"
                  value={inputPass}
                  onChange={(e) => setInputPass(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              {mensajeSeguridad && (
                <p className="text-xs text-red-600">{mensajeSeguridad}</p>
              )}
              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800"
              >
                Entrar al Sistema
              </button>
              <div className="flex justify-between items-center pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setRecuperarOpen(true);
                    setCodigoEnviado(false);
                    setMensajeSeguridad("");
                  }}
                  className="text-amber-700 font-medium hover:underline"
                >
                  Recuperar contraseña ({BRAND.correo})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBloqueado(false);
                    setRolVista("publico");
                  }}
                  className="text-slate-600 hover:underline"
                >
                  Ver Web Pública
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3 text-sm">
              <p className="text-slate-600 text-xs">
                Recuperación vinculada a <strong>{BRAND.correo}</strong>.
              </p>
              {!codigoEnviado ? (
                <button
                  type="button"
                  onClick={() => {
                    setCodigoEnviado(true);
                    setMensajeSeguridad(
                      `Código de verificación de prueba generado para ${BRAND.correo}: 482910`
                    );
                  }}
                  className="w-full bg-amber-600 text-white py-2 rounded-lg font-semibold"
                >
                  Enviar código a {BRAND.correo}
                </button>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (codigoInput.trim() && nuevaPass.trim()) {
                      setPasswordDirectora(nuevaPass.trim());
                      setRecuperarOpen(false);
                      setBloqueado(false);
                      setRolVista("directora");
                      setCodigoInput("");
                      setNuevaPass("");
                    }
                  }}
                  className="space-y-3"
                >
                  <input
                    type="text"
                    value={codigoInput}
                    onChange={(e) => setCodigoInput(e.target.value)}
                    placeholder="Código de verificación (ej. 482910)"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="password"
                    value={nuevaPass}
                    onChange={(e) => setNuevaPass(e.target.value)}
                    placeholder="Nueva contraseña"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full bg-slate-900 text-white py-2 rounded-lg font-semibold"
                  >
                    Guardar nueva contraseña
                  </button>
                </form>
              )}
              {mensajeSeguridad && (
                <p className="text-xs text-slate-700 bg-slate-100 p-2 rounded">
                  {mensajeSeguridad}
                </p>
              )}
              <button
                type="button"
                onClick={() => setRecuperarOpen(false)}
                className="text-xs text-slate-500 hover:underline"
              >
                Volver al acceso
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Encabezado */}
      <header className="bg-slate-900 text-white border-b border-slate-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide text-white">
                {BRAND.nombre}
              </h1>
              <p className="text-xs text-slate-300">
                {BRAND.asesora} • Lic. {BRAND.licencia} • Tel: {BRAND.telefono}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={rolVista}
              onChange={(e) => setRolVista(e.target.value)}
              className="bg-slate-800 text-white border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium"
            >
              <option value="directora">Vista: Directora (Acceso Total)</option>
              <option value="colaborador">Vista: Colaborador</option>
              <option value="publico">Vista: Portal Público (Clientes)</option>
            </select>
            <button
              onClick={() => setBloqueado(true)}
              className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 font-semibold px-3 py-1.5 rounded-lg text-xs hover:bg-amber-400"
            >
              <Lock className="w-3.5 h-3.5" /> Bloquear / Clave
            </button>
          </div>
        </div>

        {/* Navegación */}
        <nav className="max-w-7xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {!esPublico && (
            <>
              <button
                onClick={() => setTab("crm")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                  tab === "crm"
                    ? "bg-amber-500 text-slate-950 font-semibold"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <Users className="w-3.5 h-3.5" /> CRM & WhatsApp
              </button>
              <button
                onClick={() => setTab("infonavit")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                  tab === "infonavit"
                    ? "bg-amber-500 text-slate-950 font-semibold"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Perfilamiento Infonavit 2026
              </button>
            </>
          )}

          {(esDirectora ||
            (esColaborador && visibilidad.colaboradorEditaPropiedades) ||
            (esPublico && visibilidad.publicoCatalogo)) && (
            <button
              onClick={() => setTab("propiedades")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "propiedades"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Propiedades
            </button>
          )}

          {(!esPublico || visibilidad.publicoCalculadora) && (
            <button
              onClick={() => setTab("calculadoras")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "calculadoras"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Calculator className="w-3.5 h-3.5" /> Pre-Avalúo & Calculadoras
            </button>
          )}

          {!esPublico && (esDirectora || visibilidad.colaboradorVeContratos) && (
            <button
              onClick={() => setTab("contratos")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "contratos"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Contrato PROFECO 4763-2026
            </button>
          )}

          {(!esPublico || visibilidad.publicoVideos) && (
            <button
              onClick={() => setTab("videos")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "videos"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Video className="w-3.5 h-3.5" /> Videos y Canales
            </button>
          )}

          {!esPublico && (
            <button
              onClick={() => setTab("ia")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "ia"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Copiloto IA
            </button>
          )}

          {esDirectora && (
            <button
              onClick={() => setTab("visibilidad")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap ${
                tab === "visibilidad"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Visibilidad y Clave
            </button>
          )}
        </nav>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* CRM & WHATSAPP */}
        {tab === "crm" && !esPublico && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={agregarProspecto}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
            >
              <h2 className="font-bold text-base flex items-center gap-2">
                <Plus className="w-4 h-4 text-amber-600" /> Nuevo Prospecto
              </h2>
              <input
                type="text"
                required
                placeholder="Nombre completo"
                value={nuevoProspecto.nombre}
                onChange={(e) =>
                  setNuevoProspecto({ ...nuevoProspecto, nombre: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="WhatsApp (ej. 6641234567)"
                value={nuevoProspecto.telefono}
                onChange={(e) =>
                  setNuevoProspecto({
                    ...nuevoProspecto,
                    telefono: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={nuevoProspecto.etapa}
                  onChange={(e) =>
                    setNuevoProspecto({ ...nuevoProspecto, etapa: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2 text-sm"
                >
                  <option>Caliente</option>
                  <option>Tibio</option>
                  <option>Frío</option>
                </select>
                <select
                  value={nuevoProspecto.busca}
                  onChange={(e) =>
                    setNuevoProspecto({ ...nuevoProspecto, busca: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2 text-sm"
                >
                  <option>Casa</option>
                  <option>Terreno</option>
                </select>
              </div>
              <select
                value={nuevoProspecto.tipoCredito}
                onChange={(e) =>
                  setNuevoProspecto({
                    ...nuevoProspecto,
                    tipoCredito: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option>Infonavit Individual</option>
                <option>Infonavit Conyugal</option>
                <option>Unamos Créditos</option>
                <option>Cofinavit</option>
                <option>Bancario</option>
                <option>Contado</option>
              </select>
              <input
                type="number"
                placeholder="Monto disponible (MXN)"
                value={nuevoProspecto.montoDisponible}
                onChange={(e) =>
                  setNuevoProspecto({
                    ...nuevoProspecto,
                    montoDisponible: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Notas de seguimiento..."
                value={nuevoProspecto.notas}
                onChange={(e) =>
                  setNuevoProspecto({ ...nuevoProspecto, notas: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800"
              >
                Guardar Prospecto
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-bold text-base">
                Prospectos Registrados ({prospectos.length})
              </h2>
              {prospectos.map((p) => {
                const msg = encodeURIComponent(
                  `Hola ${p.nombre}, soy ${BRAND.asesora} (Lic. ${BRAND.licencia}) de ${BRAND.nombre}. Te contacto sobre tu búsqueda de ${p.busca.toLowerCase()} (${p.tipoCredito}).`
                );
                return (
                  <div
                    key={p.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{p.nombre}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-medium">
                          {p.etapa}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {p.tipoCredito} • {p.busca}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Monto estimado: ${Number(p.montoDisponible).toLocaleString("es-MX")} MXN •{" "}
                        {p.notas}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/52${p.telefono.replace(/\D/g, "")}?text=${msg}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-emerald-700"
                    >
                      <Phone className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PERFILAMIENTO INFONAVIT 2026 */}
        {tab === "infonavit" && !esPublico && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Comprador MUO */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-bold text-base">
                  Perfilamiento del Comprador (MUO / Buró / DTI / AFORE)
                </h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs text-slate-600">Esquema / Puntaje</label>
                    <select
                      value={perfil.esquema}
                      onChange={(e) =>
                        setPerfil({ ...perfil, esquema: e.target.value })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    >
                      <option>Tradicional (1,080 pts)</option>
                      <option>Crediterreno (980 pts)</option>
                      <option>Vivienda Bienestar / T100</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Edad</label>
                    <input
                      type="number"
                      value={perfil.edad}
                      onChange={(e) =>
                        setPerfil({ ...perfil, edad: Number(e.target.value) })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Salario mensual (MXN)</label>
                    <input
                      type="number"
                      value={perfil.salarioMensual}
                      onChange={(e) =>
                        setPerfil({
                          ...perfil,
                          salarioMensual: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Deuda mensual actual (MXN)</label>
                    <input
                      type="number"
                      value={perfil.deudaMensual}
                      onChange={(e) =>
                        setPerfil({
                          ...perfil,
                          deudaMensual: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">MOP en Buró (1 a 9)</label>
                    <select
                      value={perfil.mop}
                      onChange={(e) =>
                        setPerfil({ ...perfil, mop: e.target.value })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    >
                      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((m) => (
                        <option key={m} value={m}>
                          MOP {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Estatus AFORE</label>
                    <select
                      value={perfil.aforeEstado}
                      onChange={(e) =>
                        setPerfil({ ...perfil, aforeEstado: e.target.value })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    >
                      <option>Registrada con biométricos</option>
                      <option>Registrada sin biométricos</option>
                      <option>Solo asignada</option>
                    </select>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border text-xs flex justify-between">
                  <span>DTI calculado (Deuda / Ingreso):</span>
                  <strong className={dtiPct > 70 ? "text-red-600" : "text-emerald-700"}>
                    {dtiPct}% {dtiPct > 70 ? "(Excede 70%)" : "(Dentro de rango)"}
                  </strong>
                </div>
              </div>

              {/* Propiedad y Reglas Jurídicas */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-bold text-base">
                  Reglas Físicas y Jurídicas de la Propiedad (Tijuana)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    ["esCasaHabitacion", "Es casa habitación (no comercial)"],
                    ["sinComercioTiendita", "Sin tiendita ni uso comercial"],
                    ["sinCasaAdicional", "Sin casa adicional en el predio"],
                    ["unSoloMedidor", "Un solo medidor / servicios activos"],
                    ["vidaUtil30Anios", "Vida útil remanente ≥ 30 años"],
                    ["remodelada", "Buen estado / remodelada"],
                    ["sinErroresDocumentos", "Sin errores en documentos de propiedad"],
                    ["rfcCurpNssCorrectos", "RFC, CURP y NSS sin errores"],
                  ].map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={perfil[key]}
                        onChange={(e) =>
                          setPerfil({ ...perfil, [key]: e.target.checked })
                        }
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <label className="text-xs text-slate-600">
                    Situación jurídica / gravamen
                  </label>
                  <select
                    value={perfil.estatusJuridico}
                    onChange={(e) =>
                      setPerfil({ ...perfil, estatusJuridico: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                  >
                    <option>Libre de gravamen / Pago de pasivo individual</option>
                    <option>Juicio sucesorio sin adjudicación</option>
                    <option>Divorcio sin liquidación de sociedad conyugal</option>
                    <option>Embargo o remate</option>
                    <option>Gravamen Conyugal o Unamos Créditos</option>
                  </select>
                </div>

                {alertasPropiedad.length > 0 ? (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 space-y-1 text-xs text-red-800">
                    {alertasPropiedad.map((al, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{al}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Perfil físico, documental y jurídico sin alertas críticas detectadas.
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Checklist 13 pasos */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base">
                Checklist Paso a Paso Compraventa Infonavit 2026 (13 Etapas)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {CHECKLIST_13_PASOS.map((paso, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={!!checklistMarcado[idx]}
                      onChange={(e) =>
                        setChecklistMarcado({
                          ...checklistMarcado,
                          [idx]: e.target.checked,
                        })
                      }
                    />
                    <span className={checklistMarcado[idx] ? "line-through text-slate-400" : ""}>
                      {paso}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROPIEDADES */}
        {tab === "propiedades" && (
          <div className="space-y-6">
            {!esPublico && (
              <form
                onSubmit={agregarPropiedad}
                className="bg-white p-5 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-3"
              >
                <h2 className="md:col-span-4 font-bold text-base">
                  Agregar Nueva Propiedad y Ficha para Publicar
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Título de la propiedad"
                  value={nuevaProp.titulo}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, titulo: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm md:col-span-2"
                />
                <input
                  type="text"
                  placeholder="Colonia / Zona en Tijuana"
                  value={nuevaProp.colonia}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, colonia: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Precio MXN"
                  value={nuevaProp.precio}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, precio: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Terreno m²"
                  value={nuevaProp.terrenoM2}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, terrenoM2: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Construcción m²"
                  value={nuevaProp.construccionM2}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, construccionM2: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Link de Google Maps"
                  value={nuevaProp.mapsUrl}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, mapsUrl: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="URL de foto de la propiedad"
                  value={nuevaProp.fotoUrl}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, fotoUrl: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Características / descripción"
                  value={nuevaProp.descripcion}
                  onChange={(e) =>
                    setNuevaProp({ ...nuevaProp, descripcion: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2 text-sm md:col-span-3"
                />
                <button
                  type="submit"
                  className="bg-slate-900 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-slate-800"
                >
                  Publicar Propiedad
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {propiedades
                .filter((pr) => (!esPublico ? true : pr.visiblePublico))
                .map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                  >
                    <img
                      src={prop.fotos[0]}
                      alt={prop.titulo}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-base text-slate-900">
                            {prop.titulo}
                          </h3>
                          <span className="font-bold text-amber-700 text-sm whitespace-nowrap">
                            ${Number(prop.precio).toLocaleString("es-MX")} MXN
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3.5 h-3.5" /> {prop.colonia} •{" "}
                          {prop.terrenoM2} m² terreno / {prop.construccionM2} m² const.
                        </p>
                        <p className="text-xs text-slate-700 mt-2">{prop.descripcion}</p>
                        {!esPublico && (
                          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                            <span>{prop.propietarioPrivado}</span>
                            <label className="inline-flex items-center gap-1">
                              <input
                                type="checkbox"
                                checked={prop.visiblePublico}
                                onChange={(e) =>
                                  setPropiedades(
                                    propiedades.map((item) =>
                                      item.id === prop.id
                                        ? { ...item, visiblePublico: e.target.checked }
                                        : item
                                    )
                                  )
                                }
                              />
                              Visible en Web Pública
                            </label>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                        <a
                          href={prop.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium hover:bg-slate-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Ubicación
                        </a>
                        {!esPublico && (
                          <button
                            type="button"
                            onClick={() =>
                              copiarTexto(generarCopyPropiedad(prop), prop.id)
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400"
                          >
                            {copiadoId === prop.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copy Listo
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copiar para Redes/WA
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* PRE-AVALÚO & CALCULADORAS */}
        {tab === "calculadoras" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base">
                Pre-Avalúo / Análisis Comparativo de Mercado (ACM)
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <label className="text-xs text-slate-600">Construcción (m²)</label>
                  <input
                    type="number"
                    value={acm.m2Construccion}
                    onChange={(e) =>
                      setAcm({ ...acm, m2Construccion: Number(e.target.value) })
                    }
                    className="w-full border rounded-lg px-2.5 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">Valor m² en zona (MXN)</label>
                  <input
                    type="number"
                    value={acm.valorM2Zona}
                    onChange={(e) =>
                      setAcm({ ...acm, valorM2Zona: Number(e.target.value) })
                    }
                    className="w-full border rounded-lg px-2.5 py-2 mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-600">Estado de conservación</label>
                <select
                  value={acm.factorEstado}
                  onChange={(e) =>
                    setAcm({ ...acm, factorEstado: Number(e.target.value) })
                  }
                  className="w-full border rounded-lg px-2.5 py-2 text-sm mt-1"
                >
                  <option value={0.85}>Para remodelar (factor 0.85)</option>
                  <option value={1}>Regular / Estándar (factor 1.00)</option>
                  <option value={1.05}>Remodelada / Excelente estado (factor 1.05)</option>
                </select>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 text-white">
                <p className="text-xs text-slate-300">Valor de Pre-Avalúo Estimado</p>
                <p className="text-xl font-bold text-amber-400">
                  ${preAvaluoTotal.toLocaleString("es-MX")} MXN
                </p>
              </div>
            </div>

            {!esPublico && (esDirectora || visibilidad.colaboradorVeComisiones) && (
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-bold text-base">
                  Comisiones, IVA Fronterizo e ISR Estimado
                </h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs text-slate-600">Precio de venta (MXN)</label>
                    <input
                      type="number"
                      value={acm.valorVentaEstimado}
                      onChange={(e) =>
                        setAcm({
                          ...acm,
                          valorVentaEstimado: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Comisión (%)</label>
                    <input
                      type="number"
                      value={acm.comisionPct}
                      onChange={(e) =>
                        setAcm({ ...acm, comisionPct: Number(e.target.value) })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">IVA Fronterizo (%)</label>
                    <input
                      type="number"
                      value={acm.ivaFronterizoPct}
                      onChange={(e) =>
                        setAcm({ ...acm, ivaFronterizoPct: Number(e.target.value) })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Ganancia estimada ISR (MXN)</label>
                    <input
                      type="number"
                      value={acm.gananciaEstimada}
                      onChange={(e) =>
                        setAcm({
                          ...acm,
                          gananciaEstimada: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-2.5 py-2 mt-1"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={acm.exentaCasaHabitacion}
                    onChange={(e) =>
                      setAcm({ ...acm, exentaCasaHabitacion: e.target.checked })
                    }
                  />
                  <span>Evaluar posible exención por Casa Habitación en ISR</span>
                </label>
                <div className="p-4 rounded-xl bg-slate-50 border space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Comisión base:</span>
                    <strong>${comisionBruta.toLocaleString("es-MX")} MXN</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>IVA ({acm.ivaFronterizoPct}%):</span>
                    <strong>${ivaComision.toLocaleString("es-MX")} MXN</strong>
                  </div>
                  <div className="flex justify-between text-sm pt-1 border-t">
                    <span>Total comisión + IVA:</span>
                    <strong className="text-slate-900">
                      ${comisionTotalConIva.toLocaleString("es-MX")} MXN
                    </strong>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>ISR referencial:</span>
                    <strong>${isrEstimado.toLocaleString("es-MX")} MXN</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CONTRATO PROFECO 4763-2026 */}
        {tab === "contratos" && !esPublico && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-3 print:hidden">
              <h2 className="md:col-span-4 font-bold text-base">
                Llenado Automático — Contrato PROFECO Registro {BRAND.profecoRegistro}
              </h2>
              <input
                type="text"
                placeholder="Nombre del cliente / propietario"
                value={contratoData.clienteNombre}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    clienteNombre: e.target.value,
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="RFC del cliente"
                value={contratoData.clienteRfc}
                onChange={(e) =>
                  setContratoData({ ...contratoData, clienteRfc: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Domicilio del cliente"
                value={contratoData.clienteDomicilio}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    clienteDomicilio: e.target.value,
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <select
                value={contratoData.propiedadId}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    propiedadId: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              >
                {propiedades.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.titulo}
                  </option>
                ))}
              </select>
              <select
                value={contratoData.anexoSeleccionado}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    anexoSeleccionado: e.target.value,
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              >
                <option>Contrato Principal</option>
                <option>Anexo A - Especificaciones del Inmueble</option>
                <option>Anexo B - Documentación a Disposición</option>
                <option>Anexo C - Carta de Derechos del Cliente</option>
                <option>Anexo D - Servicios Adicionales</option>
                <option>Anexo E - Aviso de Privacidad</option>
              </select>
              <input
                type="number"
                placeholder="Vigencia (días)"
                value={contratoData.vigenciaDias}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    vigenciaDias: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Comisión (ej. 5%)"
                value={contratoData.comisionPorcentaje}
                onChange={(e) =>
                  setContratoData({
                    ...contratoData,
                    comisionPorcentaje: e.target.value,
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 bg-slate-900 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-slate-800"
              >
                <Printer className="w-4 h-4" /> Imprimir / Guardar PDF
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 space-y-4 text-sm leading-relaxed">
              <div className="border-b pb-3">
                <p className="text-xs font-semibold text-amber-700 uppercase">
                  Registro PROFECO N° {BRAND.profecoRegistro} • Expediente{" "}
                  {BRAND.profecoExpediente} • Oficio {BRAND.profecoOficio} • Fecha{" "}
                  {BRAND.profecoFecha}
                </p>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Contrato de Prestación de Servicios de Intermediación para la
                  Compraventa de Inmueble Destinado a Casa Habitación —{" "}
                  {contratoData.anexoSeleccionado}
                </h3>
              </div>

              <p>
                <strong>Intermediaria:</strong> {BRAND.asesora} (RFC:{" "}
                {BRAND.rfc}), con domicilio en {BRAND.domicilio} y Licencia
                Inmobiliaria {BRAND.licencia}.
              </p>
              <p>
                <strong>Cliente / Propietario:</strong>{" "}
                {contratoData.clienteNombre || "[Nombre del cliente / propietario]"},
                RFC: {contratoData.clienteRfc || "[RFC del cliente]"}, domicilio:{" "}
                {contratoData.clienteDomicilio || "[Domicilio del cliente]"}.
              </p>
              <p>
                <strong>Inmueble:</strong> {propiedadContrato?.titulo} ubicado en{" "}
                {propiedadContrato?.colonia}, precio de referencia $
                {Number(propiedadContrato?.precio || 0).toLocaleString("es-MX")}{" "}
                MXN, vigencia de {contratoData.vigenciaDias} días naturales y
                contraprestación pactada de {contratoData.comisionPorcentaje}{" "}
                más IVA.
              </p>
              <p className="text-xs text-slate-500 pt-4 border-t">
                Verificación electrónica PROFECO:
                https://efirma.profeco.gob.mx/VQR?qr=dJbHOr6LyOMxZcVM9bc88BTwsToqr/WBTUdFXhlLeeA=
              </p>
            </div>
          </div>
        )}

        {/* VIDEOS Y CANALES */}
        {tab === "videos" && (
          <div className="space-y-6">
            {!esPublico && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form
                  onSubmit={agregarVideo}
                  className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3"
                >
                  <h2 className="font-bold text-base">
                    Agregar Video Propio de Capacitación o Recorrido
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder="Título del video"
                    value={nuevoVideo.titulo}
                    onChange={(e) =>
                      setNuevoVideo({ ...nuevoVideo, titulo: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <select
                    value={nuevoVideo.categoria}
                    onChange={(e) =>
                      setNuevoVideo({ ...nuevoVideo, categoria: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  >
                    <option>Compradores Infonavit</option>
                    <option>Propietarios y Captación</option>
                    <option>Recorrido de Propiedad</option>
                    <option>NOM-247 y Legal</option>
                  </select>
                  <input
                    type="url"
                    required
                    placeholder="Enlace de YouTube (youtu.be...), Facebook o red social"
                    value={nuevoVideo.url}
                    onChange={(e) =>
                      setNuevoVideo({ ...nuevoVideo, url: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Notas o guion breve"
                    value={nuevoVideo.notas}
                    onChange={(e) =>
                      setNuevoVideo({ ...nuevoVideo, notas: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={nuevoVideo.publico}
                      onChange={(e) =>
                        setNuevoVideo({ ...nuevoVideo, publico: e.target.checked })
                      }
                    />
                    <span>Visible en Portal Público</span>
                  </label>
                  <button
                    type="submit"
                    className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800"
                  >
                    Guardar Video
                  </button>
                </form>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <h2 className="font-bold text-base">
                    Mis Canales y Plataformas Conectadas
                  </h2>
                  {["youtube", "facebook", "instagram", "tiktok"].map((red) => (
                    <div key={red}>
                      <label className="text-xs font-medium capitalize text-slate-700">
                        {red}
                      </label>
                      <input
                        type="url"
                        value={canales[red]}
                        onChange={(e) =>
                          setCanales({ ...canales, [red]: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-1.5 text-sm mt-1"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos
                .filter((v) => (!esPublico ? true : v.publico))
                .map((v) => (
                  <div
                    key={v.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3"
                  >
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-medium">
                      {v.categoria}
                    </span>
                    <h3 className="font-bold text-base">{v.titulo}</h3>
                    <p className="text-xs text-slate-600">{v.notas}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                      >
                        <Share2 className="w-3.5 h-3.5" /> Abrir Enlace
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          v.url
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                      >
                        Compartir en Facebook
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* COPILOTO IA */}
        {tab === "ia" && !esPublico && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <h2 className="font-bold text-base">Copiloto IA Inmobiliario</h2>
            <form onSubmit={ejecutarIa} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={promptIa}
                onChange={(e) => setPromptIa(e.target.value)}
                placeholder="Ej. Redacta un mensaje de WhatsApp para prospecto Infonavit o revisa reglas de vivienda usada..."
                className="flex-1 border rounded-lg px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800"
              >
                Consultar
              </button>
            </form>
            <div className="p-4 rounded-xl bg-slate-50 border text-sm whitespace-pre-line">
              {respuestaIa}
            </div>
          </div>
        )}

        {/* VISIBILIDAD Y CLAVE */}
        {tab === "visibilidad" && esDirectora && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base">
                Qué ve el Público en la Web y qué ven tus Colaboradores
              </h2>
              {[
                ["publicoCatalogo", "Web Pública: Mostrar propiedades habilitadas"],
                ["publicoCalculadora", "Web Pública: Mostrar calculadora de pre-avalúo"],
                ["publicoVideos", "Web Pública: Mostrar videos públicos"],
                ["publicoLegales", "Web Pública: Mostrar aviso y datos de licencia"],
                [
                  "colaboradorEditaPropiedades",
                  "Colaborador: Puede ver y agregar propiedades",
                ],
                [
                  "colaboradorVeContratos",
                  "Colaborador: Puede ver Contrato PROFECO 4763-2026",
                ],
                [
                  "colaboradorVeComisiones",
                  "Colaborador: Puede ver comisiones e ISR",
                ],
              ].map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50 text-xs"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={visibilidad[key]}
                    onChange={(e) =>
                      setVisibilidad({ ...visibilidad, [key]: e.target.checked })
                    }
                  />
                </label>
              ))}
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-600" /> Seguridad y Recuperación
              </h2>
              <p className="text-xs text-slate-600">
                Correo de recuperación registrado: <strong>{BRAND.correo}</strong>
              </p>
              <div>
                <label className="text-xs text-slate-600">
                  Contraseña actual de Directora
                </label>
                <input
                  type="text"
                  value={passwordDirectora}
                  onChange={(e) => setPasswordDirectora(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                />
              </div>
              <p className="text-xs text-slate-500">
                Tip: Usa el selector superior de <strong>Vista</strong> para probar cómo
                se ve la plataforma para el público o para un colaborador en cualquier
                momento.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Pie de página */}
      <footer className="bg-slate-900 text-slate-300 text-xs py-5 px-4 mt-10 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong className="text-white">{BRAND.nombre}</strong> • {BRAND.asesora} •
            Lic. {BRAND.licencia}
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> {BRAND.telefono}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> {BRAND.correo}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}