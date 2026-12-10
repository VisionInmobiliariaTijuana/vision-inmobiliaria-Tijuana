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
  BookOpen,
  Upload,
  Search,
  Trash2,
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

const ESTATUS_STYLES = {
  Disponible: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Apartada: "bg-amber-100 text-amber-900 border-amber-300",
  "En proceso de venta": "bg-sky-100 text-sky-900 border-sky-300",
  "En proceso de renta": "bg-indigo-100 text-indigo-900 border-indigo-300",
  Vendida: "bg-rose-100 text-rose-900 border-rose-300",
  Rentada: "bg-purple-100 text-purple-900 border-purple-300",
};

const AMENIDADES_OPCIONES = [
  "Clósets en recámaras",
  "Cocina integral",
  "Patio trasero",
  "Cuarto de lavar",
  "Privada / Acceso controlado",
  "Seguridad 24/7",
  "Tinaco / Cisterna",
  "Aire acondicionado / Minisplit",
  "Estacionamiento techado",
  "Acepta mascotas (Renta)",
];

const INITIAL_PROPIEDADES = [
  {
    id: 1,
    operacion: "Venta",
    estatus: "Disponible",
    titulo: "Casa Remodelada en Privada — Zona Este / El Florido",
    colonia: "El Florido, Tijuana, B.C.",
    precio: 1850000,
    terrenoM2: 120,
    construccionM2: 135,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    amenidades: [
      "Clósets en recámaras",
      "Cocina integral",
      "Privada / Acceso controlado",
      "Cuarto de lavar",
    ],
    creditos: ["Infonavit", "Bancario", "Contado"],
    requisitosRenta: "",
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
    operacion: "Renta",
    estatus: "Disponible",
    titulo: "Residencia Ejecutiva en Renta — Chapultepec / Hipódromo",
    colonia: "Chapultepec, Tijuana, B.C.",
    precio: 28000,
    terrenoM2: 200,
    construccionM2: 220,
    recamaras: 3,
    banos: 3,
    estacionamientos: 2,
    amenidades: [
      "Clósets en recámaras",
      "Cocina integral",
      "Patio trasero",
      "Aire acondicionado / Minisplit",
      "Seguridad 24/7",
    ],
    creditos: ["Transferencia", "Contrato Anual"],
    requisitosRenta: "1 mes de renta, 1 mes de depósito, comprobante de ingresos y aval o póliza jurídica.",
    mapsUrl: "https://maps.google.com/?q=Chapultepec+Tijuana+BC",
    visiblePublico: true,
    ocultarDireccionExacta: true,
    propietarioPrivado: "Propietario Verificado (Expediente Privado)",
    fotos: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    ],
    descripcion:
      "Amplia residencia en renta con acabados modernos, cocina equipada, clósets completos y rápida conexión a Zona Río y Garita.",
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
    busca: "Casa en Venta",
    notas: "Precalificación lista, busca en zona este u Otay.",
  },
  {
    id: 2,
    nombre: "Valeria y Luis Ríos",
    telefono: "6649876543",
    etapa: "Tibio",
    tipoCredito: "Arrendamiento / Renta",
    montoDisponible: 28000,
    busca: "Casa en Renta",
    notas: "Buscan casa de 3 recámaras cerca de Zona Río o Chapultepec.",
  },
];

const INITIAL_DIRECTORIO = [
  {
    id: 1,
    categoria: "Notaría Pública",
    registro: "Notaría #1",
    nombre: "Lic. Salvador Eugenio Lemus Quintanilla",
    direccion: "Calle Novena No. 2022-5, Zona Centro, Tijuana, B.C.",
    telefono: "664 685 5013",
    correo: "notaria1tijuana@prodigy.net.mx",
    notas: "Notaría Pública Tijuana",
  },
  {
    id: 2,
    categoria: "Notaría Pública",
    registro: "Notaría #2",
    nombre: "Lic. Gabriel Moreno Mafud",
    direccion: "Netzahualcóyotl No. 1204 Desp. 203, Zona Urbana Río Tijuana",
    telefono: "664 683 5047",
    correo: "",
    notas: "Zona Río Tijuana",
  },
  {
    id: 3,
    categoria: "Notaría Pública",
    registro: "Notaría #6",
    nombre: "Lic. Alma Esthela Andrade Marín",
    direccion: "Blvd. Gral. Rodolfo Sánchez Taboada 9563-Int. 301, Zona Río",
    telefono: "664 684 9259",
    correo: "",
    notas: "Zona Urbana Río Tijuana",
  },
  {
    id: 4,
    categoria: "Notaría Pública",
    registro: "Notaría #10",
    nombre: "Lic. Ingrid Marcela Fernández Valencia",
    direccion: "Blvd. Agua Caliente 4601, Col. Aviación, Tijuana, B.C.",
    telefono: "664 621 0883",
    correo: "",
    notas: "Col. Aviación",
  },
  {
    id: 5,
    categoria: "Notaría Pública",
    registro: "Notaría #11",
    nombre: "Lic. Marco Antonio Mayo Barrón",
    direccion: "Blvd. Gral. Rodolfo Sánchez Taboada 10403 Piso 4 Int. 401, Zona Río",
    telefono: "664 681 8420",
    correo: "",
    notas: "Zona Río Tijuana",
  },
  {
    id: 6,
    categoria: "Notaría Pública",
    registro: "Notaría #12",
    nombre: "Lic. Héctor Manuel López Cisneros",
    direccion: "Plaza Galerías Hipódromo, Blvd. Agua Caliente 11999-Local 107",
    telefono: "664 684 4112",
    correo: "hmlopez@notaria12tijuana.com",
    notas: "Hipódromo Agua Caliente",
  },
  {
    id: 7,
    categoria: "Notaría Pública",
    registro: "Notaría #14",
    nombre: "Lic. Arturo Blas Elizondo Corral",
    direccion: "Paseo del Pedregal No. 707, Fracc. Playas de Tijuana",
    telefono: "664 630 8713",
    correo: "info@notaria14.com",
    notas: "Playas de Tijuana",
  },
  {
    id: 8,
    categoria: "Notaría Pública",
    registro: "Notaría #29",
    nombre: "Lic. Elsa María Novoa Foglio",
    direccion: "Blvd. Agua Caliente 10750-Local #64, Col. Aviación",
    telefono: "664 635 4178",
    correo: "",
    notas: "Aviación / Agua Caliente",
  },
  {
    id: 9,
    categoria: "Notaría Pública",
    registro: "Notaría #36",
    nombre: "Lic. Melanie Aglael Graciano Vejar",
    direccion: "Av. Guanajuato 2437, Col. Madero (Cacho), Tijuana",
    telefono: "664 684 9358",
    correo: "",
    notas: "Col. Cacho",
  },
  {
    id: 10,
    categoria: "Notaría Pública",
    registro: "Notaría #40",
    nombre: "Lic. Brunilda Andrade Marín",
    direccion: "Plaza Financiera Blvd. Sánchez Taboada 9563 Int. 300, Zona Río",
    telefono: "664 684 9849",
    correo: "",
    notas: "Zona Río Tijuana",
  },
  {
    id: 11,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "PV-IMP-0113",
    nombre: "Ing. Mauricio de Jesús Zapata Mata",
    direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)",
    telefono: "664 368 6627",
    correo: "mzapatamata@yahoo.com",
    notas: "Perito Valuador Municipal registrado ante IMPLAN",
  },
  {
    id: 12,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "PV-IMP-0213",
    nombre: "Arq. Lorena Catarina Branks Medina",
    direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)",
    telefono: "664 680 0417",
    correo: "arq.lbranks@gmail.com",
    notas: "Perito Valuador y Desarrollo Urbano IMPLAN",
  },
  {
    id: 13,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "PV-IMP-0114",
    nombre: "Ing. Joel Montoya Méndez",
    direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)",
    telefono: "664 368 5856",
    correo: "movetijuana@hotmail.com",
    notas: "Perito Valuador Municipal",
  },
  {
    id: 14,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "PV-IMP-0118",
    nombre: "Ing. Luis Fernando González Vergara",
    direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)",
    telefono: "664 129 3291",
    correo: "luisfdoglezv@hotmail.com",
    notas: "Perito Valuador Municipal",
  },
  {
    id: 15,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "Reg. Municipal 2003",
    nombre: "Ing. Cecilio Pintado Morales",
    direccion: "Paseo del Centenario No. 10288-C, Zona Río Tijuana",
    telefono: "664 284 2731",
    correo: "",
    notas: "Perito Deslindador y Topografía Catastral Ayuntamiento de Tijuana",
  },
  {
    id: 16,
    categoria: "Perito Municipal (Valuador / Deslindador)",
    registro: "Reg. Municipal 2353",
    nombre: "Ing. Iván García Pedroza",
    direccion: "Calle Manuel Carpio #4372, Col. Los Altos, Tijuana",
    telefono: "664 331 5287",
    correo: "",
    notas: "Perito Deslindador Municipal (Deslindes y levantamientos)",
  },
  {
    id: 17,
    categoria: "Perito / Unidad de Valuación Infonavit",
    registro: "Delegación Tijuana",
    nombre: "Módulo y Padrón de Unidades de Valuación Infonavit Baja California",
    direccion: "Paseo Centenario Edif. 4 Int. 2, Zona Río Tijuana, B.C.",
    telefono: "800 008 3900",
    correo: "https://portalmx.infonavit.org.mx",
    notas: "Consultar unidades de valuación autorizadas vigentes para avalúo electrónico Infonavit",
  },
];

const INITIAL_VIDEOS = [
  {
    id: 1,
    titulo: "Reglas Infonavit 2026: Puntaje, DTI, MOP y Afore",
    categoria: "Compradores Infonavit",
    url: "https://www.youtube.com",
    publico: true,
    notas: "Explica qué revisar antes de inscribir crédito en Tijuana.",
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

const FORMATOS_LISTA = [
  "Contrato PROFECO 4763-2026 (Intermediación Compraventa)",
  "Recibo y Convenio de Apartado de Inmueble",
  "Contrato de Promesa de Compraventa",
  "Contrato de Preventa Inmobiliaria",
  "Contrato de Arrendamiento Habitacional (Tijuana, B.C.)",
  "Carta de Intención / Oferta Formal de Compra",
  "Autorización de Promoción (Exclusiva / Abierta)",
  "Hoja de Visita y Registro de Prospecto",
  "Acta de Entrega-Recepción de Inmueble e Inventario",
];

export default function VisionInmobiliariaTijuana() {
  const [tab, setTab] = useState("propiedades");
  const [rolVista, setRolVista] = useState("directora");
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
    colaboradorVeContratos: true,
    colaboradorVeComisiones: false,
  });

  const [canales, setCanales] = useState({
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    facebookWebhookUrl: "",
  });

  const [estadoFbAuto, setEstadoFbAuto] = useState("");
  const [propiedades, setPropiedades] = useState(INITIAL_PROPIEDADES);
  const [filtroOperacion, setFiltroOperacion] = useState("Todas");
  const [filtroEstatus, setFiltroEstatus] = useState("Todos");

  const [nuevaProp, setNuevaProp] = useState({
    operacion: "Venta",
    estatus: "Disponible",
    titulo: "",
    colonia: "Tijuana, B.C.",
    precio: 2100000,
    terrenoM2: 120,
    construccionM2: 110,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    amenidades: ["Clósets en recámaras", "Cocina integral"],
    requisitosRenta: "",
    mapsUrl: "",
    fotoUrl: "",
    fotosSubidas: [],
    descripcion: "",
    visiblePublico: true,
    publicarAutoFb: true,
  });

  const [prospectos, setProspectos] = useState(INITIAL_PROSPECTOS);
  const [nuevoProspecto, setNuevoProspecto] = useState({
    nombre: "",
    telefono: "",
    etapa: "Caliente",
    tipoCredito: "Infonavit Individual",
    montoDisponible: 1800000,
    busca: "Casa en Venta",
    notas: "",
  });

  // Perfilamiento Infonavit 2026
  const [perfil, setPerfil] = useState({
    esquema: "Tradicional (1,080 pts)",
    edad: 34,
    salarioMensual: 22000,
    deudaMensual: 4500,
    mop: "1",
    aforeEstado: "Registrada con biométricos",
    rfcCurpNssCorrectos: true,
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

  // Pre-avalúo ACM con Terreno + Construcción + Comparables en zona
  const [acm, setAcm] = useState({
    m2Terreno: 120,
    valorM2Terreno: 6500,
    m2Construccion: 125,
    valorM2Construccion: 14500,
    factorEstado: 1.0,
  });

  const [comparables, setComparables] = useState([
    {
      id: 1,
      zona: "Misma colonia / privada",
      precio: 2450000,
      terrenoM2: 120,
      construccionM2: 120,
    },
    {
      id: 2,
      zona: "Calle paralela / remodelada",
      precio: 2680000,
      terrenoM2: 130,
      construccionM2: 132,
    },
  ]);
  const [nuevoComp, setNuevoComp] = useState({
    zona: "",
    precio: 2500000,
    terrenoM2: 120,
    construccionM2: 125,
  });

  // Calculadora Gastos Notariales, ISAI y Comprador (Tijuana)
  const [gastosCalc, setGastosCalc] = useState({
    valorOperacion: 2200000,
    isaiPct: 2.0,
    honorariosNotarioPct: 1.2,
    ivaHonorariosPct: 8.0,
    derechosRppc: 18500,
    certificadoLibertadGravamen: 1650,
    avaluoComercial: 6500,
    levantamientoTopografico: 4500,
    deslindeCatastral: 5800,
    gastosAperturaCredito: 0,
    comisionInmobiliariaPct: 5.0,
    gananciaIsr: 350000,
    exentaCasaHabitacion: true,
  });

  // Contratos y Formatos Editables + Subida de PDF oficial
  const [pdfContratoUrl, setPdfContratoUrl] = useState("");
  const [pdfContratoNombre, setPdfContratoNombre] = useState("");
  const [formatoActivo, setFormatoActivo] = useState(FORMATOS_LISTA[0]);
  const [docData, setDocData] = useState({
    fecha: "09 de diciembre de 2026",
    ciudad: "Tijuana, Baja California",
    parte1Nombre: "",
    parte1Rfc: "",
    parte1Curp: "",
    parte1Domicilio: "",
    parte1Telefono: "",
    parte2Nombre: "",
    parte2Rfc: "",
    parte2Curp: "",
    parte2Domicilio: "",
    parte2Telefono: "",
    propiedadId: 1,
    montoOperacion: "1,850,000.00",
    montoApartado: "25,000.00",
    rentaMensual: "28,000.00",
    depositoGarantia: "28,000.00",
    plazoDiasOMeses: "120 días naturales",
    comisionPct: "5%",
    anexoProfeco: "Contrato Principal",
    clausulasAdicionales:
      "Las partes manifiestan su conformidad con las condiciones físicas y documentales del inmueble ubicado en Tijuana, Baja California.",
  });

  // Directorios Tijuana
  const [directorio, setDirectorio] = useState(INITIAL_DIRECTORIO);
  const [filtroDirCat, setFiltroDirCat] = useState("Todas");
  const [busquedaDir, setBusquedaDir] = useState("");
  const [nuevoDir, setNuevoDir] = useState({
    categoria: "Notaría Pública",
    registro: "",
    nombre: "",
    direccion: "",
    telefono: "",
    correo: "",
    notas: "",
  });

  // Videos y Copiloto IA
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [nuevoVideo, setNuevoVideo] = useState({
    titulo: "",
    categoria: "Compradores Infonavit",
    url: "",
    publico: true,
    notas: "",
  });
  const [promptIa, setPromptIa] = useState("");
  const [respuestaIa, setRespuestaIa] = useState(
    "Hola Lic. Adriana, estoy listo para redactar respuestas de WhatsApp, preparar fichas de venta o renta para Facebook, revisar reglas Infonavit 2026 o calcular gastos de escrituración en Tijuana."
  );
  const [copiadoId, setCopiadoId] = useState(null);

  const esDirectora = rolVista === "directora";
  const esColaborador = rolVista === "colaborador";
  const esPublico = rolVista === "publico";

  // Cálculos Infonavit
  const dtiPct =
    perfil.salarioMensual > 0
      ? Math.round((perfil.deudaMensual / perfil.salarioMensual) * 100)
      : 0;

  const alertasPropiedad = [];
  if (!perfil.esCasaHabitacion || !perfil.sinComercioTiendita) {
    alertasPropiedad.push(
      "Bloqueo Infonavit: Debe ser 100% casa habitación, sin uso comercial ni tiendita."
    );
  }
  if (!perfil.sinCasaAdicional) {
    alertasPropiedad.push(
      "Bloqueo Infonavit: No se acepta casa adicional en el mismo inmueble."
    );
  }
  if (!perfil.unSoloMedidor) {
    alertasPropiedad.push(
      "Bloqueo Infonavit: Requiere un solo medidor / servicios independientes."
    );
  }
  if (!perfil.vidaUtil30Anios) {
    alertasPropiedad.push(
      "Alerta técnica: Verificar vida útil remanente mínima de 30 años."
    );
  }
  if (!perfil.sinErroresDocumentos || !perfil.rfcCurpNssCorrectos) {
    alertasPropiedad.push(
      "Alerta documental: Corregir errores en nombres, medidas, RFC, CURP o NSS."
    );
  }
  if (
    [
      "Juicio sucesorio sin adjudicación",
      "Divorcio sin liquidación de sociedad conyugal",
      "Embargo o remate",
      "Gravamen Conyugal o Unamos Créditos",
    ].includes(perfil.estatusJuridico)
  ) {
    alertasPropiedad.push(`Bloqueo jurídico: ${perfil.estatusJuridico}.`);
  }
  if (dtiPct > 70) {
    alertasPropiedad.push(
      `Alerta DTI (${dtiPct}%): Endeudamiento mensual supera el 70% de referencia.`
    );
  }
  if (["7", "8", "9"].includes(perfil.mop)) {
    alertasPropiedad.push(
      `Alerta Buró (MOP ${perfil.mop}): Afectación crediticia alta; revisar antes de inscribir.`
    );
  }

  // Cálculos Pre-Avalúo ACM (Terreno + Construcción + Comparables)
  const valorFisicoBase = Math.round(
    (acm.m2Terreno * acm.valorM2Terreno +
      acm.m2Construccion * acm.valorM2Construccion) *
      acm.factorEstado
  );

  const promedioM2Comparables =
    comparables.length > 0
      ? Math.round(
          comparables.reduce(
            (acc, c) =>
              acc + (c.construccionM2 > 0 ? c.precio / c.construccionM2 : 0),
            0
          ) / comparables.length
        )
      : 0;

  const valorMercadoComparables =
    promedioM2Comparables > 0
      ? Math.round(promedioM2Comparables * acm.m2Construccion * acm.factorEstado)
      : valorFisicoBase;

  const valorSugeridoFinal =
    comparables.length > 0
      ? Math.round((valorFisicoBase + valorMercadoComparables) / 2)
      : valorFisicoBase;

  // Cálculos Gastos Comprador y Notariales
  const montoIsai = Math.round(
    gastosCalc.valorOperacion * (gastosCalc.isaiPct / 100)
  );
  const montoHonorarios = Math.round(
    gastosCalc.valorOperacion * (gastosCalc.honorariosNotarioPct / 100)
  );
  const montoIvaHonorarios = Math.round(
    montoHonorarios * (gastosCalc.ivaHonorariosPct / 100)
  );
  const totalGastosComprador =
    montoIsai +
    montoHonorarios +
    montoIvaHonorarios +
    Number(gastosCalc.derechosRppc || 0) +
    Number(gastosCalc.certificadoLibertadGravamen || 0) +
    Number(gastosCalc.avaluoComercial || 0) +
    Number(gastosCalc.levantamientoTopografico || 0) +
    Number(gastosCalc.deslindeCatastral || 0) +
    Number(gastosCalc.gastosAperturaCredito || 0);

  const pctSobreValor =
    gastosCalc.valorOperacion > 0
      ? ((totalGastosComprador / gastosCalc.valorOperacion) * 100).toFixed(2)
      : "0.00";

  const comisionBruta = Math.round(
    gastosCalc.valorOperacion * (gastosCalc.comisionInmobiliariaPct / 100)
  );
  const ivaComisionFrontera = Math.round(comisionBruta * 0.08);
  const isrVendedorEstimado = gastosCalc.exentaCasaHabitacion
    ? 0
    : Math.round(gastosCalc.gananciaIsr * 0.2);

  const copiarTexto = (texto, id) => {
    navigator.clipboard?.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => setCopiadoId(null), 2000);
  };

  const generarCopyPropiedad = (prop) => {
    const etiquetaPrecio =
      prop.operacion === "Renta"
        ? `💰 Renta mensual: $${Number(prop.precio).toLocaleString("es-MX")} MXN`
        : `💰 Precio de venta: $${Number(prop.precio).toLocaleString("es-MX")} MXN`;
    const ubicacionTxt = prop.ocultarDireccionExacta
      ? prop.colonia
      : `${prop.colonia} (${prop.mapsUrl})`;
    const amenidadesTxt =
      prop.amenidades && prop.amenidades.length > 0
        ? `✨ Amenidades: ${prop.amenidades.join(" • ")}\n`
        : "";
    const extraRenta =
      prop.operacion === "Renta" && prop.requisitosRenta
        ? `📋 Requisitos: ${prop.requisitosRenta}\n`
        : "";

    return `🏛️ *${BRAND.nombre}* — [${prop.operacion.toUpperCase()} • ${prop.estatus.toUpperCase()}]\n🏡 *${
      prop.titulo
    }*\n📍 Zona: ${ubicacionTxt}\n${etiquetaPrecio}\n📐 Terreno: ${
      prop.terrenoM2
    } m² | Construcción: ${prop.construccionM2} m²\n🛏️ ${
      prop.recamaras
    } Recámaras | 🚿 ${prop.banos} Baños | 🚗 ${
      prop.estacionamientos || 1
    } Estac.\n${amenidadesTxt}${extraRenta}\n${
      prop.descripcion
    }\n\nAgenda tu cita con:\n*${BRAND.asesora}* • Licencia Inmobiliaria: ${
      BRAND.licencia
    }\n📞 WhatsApp / Tel: ${BRAND.telefono}\n📘 Facebook: ${canales.facebook}`;
  };

  const manejarSubidaFotos = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const urlsLocales = files.map((file) => URL.createObjectURL(file));
    setNuevaProp((prev) => ({
      ...prev,
      fotosSubidas: [...prev.fotosSubidas, ...urlsLocales],
    }));
  };

  const toggleAmenidad = (amenidad) => {
    setNuevaProp((prev) => {
      const existe = prev.amenidades.includes(amenidad);
      return {
        ...prev,
        amenidades: existe
          ? prev.amenidades.filter((a) => a !== amenidad)
          : [...prev.amenidades, amenidad],
      };
    });
  };

  const enviarWebhookFacebook = async (propiedad) => {
    if (!canales.facebookWebhookUrl.trim()) {
      setEstadoFbAuto(
        "Propiedad guardada. Para publicación 100% automática sin clic, pega tu URL de Webhook (Make.com / Zapier) en 'Visibilidad y Clave'."
      );
      return;
    }
    try {
      await fetch(canales.facebookWebhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pagina: BRAND.nombre,
          asesora: BRAND.asesora,
          licencia: BRAND.licencia,
          operacion: propiedad.operacion,
          estatus: propiedad.estatus,
          titulo: propiedad.titulo,
          colonia: propiedad.colonia,
          precio: propiedad.precio,
          mensaje: generarCopyPropiedad(propiedad),
          imagen: propiedad.fotos[0],
        }),
      });
      setEstadoFbAuto(
        `¡Enviado automáticamente al Webhook de tu Página de Facebook (${propiedad.titulo})!`
      );
    } catch {
      setEstadoFbAuto(
        "Se guardó la propiedad, pero no se pudo contactar el Webhook de Facebook. Revisa el enlace en configuración."
      );
    }
  };

  const agregarPropiedad = async (e) => {
    e.preventDefault();
    if (!nuevaProp.titulo.trim()) return;
    const galeriaFinal = [
      ...nuevaProp.fotosSubidas,
      ...(nuevaProp.fotoUrl.trim() ? [nuevaProp.fotoUrl.trim()] : []),
    ];
    if (galeriaFinal.length === 0) {
      galeriaFinal.push(
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80"
      );
    }

    const item = {
      id: Date.now(),
      operacion: nuevaProp.operacion,
      estatus: nuevaProp.estatus,
      titulo: nuevaProp.titulo,
      colonia: nuevaProp.colonia,
      precio: Number(nuevaProp.precio) || 0,
      terrenoM2: Number(nuevaProp.terrenoM2) || 0,
      construccionM2: Number(nuevaProp.construccionM2) || 0,
      recamaras: Number(nuevaProp.recamaras) || 0,
      banos: Number(nuevaProp.banos) || 0,
      estacionamientos: Number(nuevaProp.estacionamientos) || 0,
      amenidades: nuevaProp.amenidades,
      requisitosRenta: nuevaProp.requisitosRenta,
      creditos:
        nuevaProp.operacion === "Renta"
          ? ["Contrato Arrendamiento", "Póliza / Aval"]
          : ["Infonavit", "Bancario", "Contado"],
      mapsUrl:
        nuevaProp.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(nuevaProp.colonia)}`,
      visiblePublico: nuevaProp.visiblePublico,
      ocultarDireccionExacta: true,
      propietarioPrivado: "Captado por " + BRAND.asesora,
      fotos: galeriaFinal,
      descripcion:
        nuevaProp.descripcion ||
        "Propiedad en Tijuana con acompañamiento profesional y certeza jurídica.",
    };

    setPropiedades([item, ...propiedades]);
    if (nuevaProp.publicarAutoFb) {
      await enviarWebhookFacebook(item);
    }

    setNuevaProp({
      operacion: "Venta",
      estatus: "Disponible",
      titulo: "",
      colonia: "Tijuana, B.C.",
      precio: 2100000,
      terrenoM2: 120,
      construccionM2: 110,
      recamaras: 3,
      banos: 2,
      estacionamientos: 2,
      amenidades: ["Clósets en recámaras", "Cocina integral"],
      requisitosRenta: "",
      mapsUrl: "",
      fotoUrl: "",
      fotosSubidas: [],
      descripcion: "",
      visiblePublico: true,
      publicarAutoFb: true,
    });
  };

  const cambiarEstatusPropiedad = (id, nuevoEstatus) => {
    setPropiedades(
      propiedades.map((p) => (p.id === id ? { ...p, estatus: nuevoEstatus } : p))
    );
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
      busca: "Casa en Venta",
      notas: "",
    });
  };

  const agregarDirectorio = (e) => {
    e.preventDefault();
    if (!nuevoDir.nombre.trim()) return;
    setDirectorio([{ id: Date.now(), ...nuevoDir }, ...directorio]);
    setNuevoDir({
      categoria: "Notaría Pública",
      registro: "",
      nombre: "",
      direccion: "",
      telefono: "",
      correo: "",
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
    if (q.includes("renta") || q.includes("arrendamiento")) {
      r = `Para propiedades en renta en Tijuana: solicita solicitud de arrendamiento, identificación oficial, comprobante de ingresos de los últimos 3 meses (3 a 1 respecto a la renta), buró de crédito y aval con propiedad en Tijuana o póliza jurídica. Respalda siempre con nuestro Contrato de Arrendamiento Habitacional editable.`;
    } else if (q.includes("gasto") || q.includes("isai") || q.includes("notari")) {
      r = `En Tijuana, los gastos de cierre del comprador rondan entre el 4.5% y 6.5% del valor de compra, considerando ISAI municipal (~2%), honorarios notariales + IVA fronterizo (8%), inscripción en RPPC, Certificado de Libertad de Gravámenes, avalúo y deslinde catastral si aplica.`;
    } else {
      r = `Listo, ${BRAND.asesora}. Para "${promptIa}", recuerda validar primero la documentación sin errores en RPPC y respaldar la operación con tu Contrato PROFECO registro ${BRAND.profecoRegistro} o el formato correspondiente de la sección Contratos.`;
    }
    setRespuestaIa(r);
  };

  const propiedadDocumento =
    propiedades.find((p) => p.id === Number(docData.propiedadId)) ||
    propiedades[0];

  const renderTextoFormato = () => {
    const p1 = docData.parte1Nombre || "[NOMBRE COMPLETO PARTE 1]";
    const p2 = docData.parte2Nombre || "[NOMBRE COMPLETO PARTE 2]";
    const propInfo = `${propiedadDocumento?.titulo || "[INMUEBLE]"} ubicado en ${
      propiedadDocumento?.colonia || "[UBICACIÓN EN TIJUANA, B.C.]"
    }`;

    switch (formatoActivo) {
      case "Recibo y Convenio de Apartado de Inmueble":
        return `RECIBO Y CONVENIO DE APARTADO DE INMUEBLE\nEn la ciudad de ${docData.ciudad}, a ${docData.fecha}.\n\nVISIÓN Inmobiliaria Tijuana, representada por ${BRAND.asesora} (Licencia Inmobiliaria ${BRAND.licencia}, RFC ${BRAND.rfc}), recibe de ${p1} (RFC: ${docData.parte1Rfc || "N/A"}, Tel: ${docData.parte1Telefono || "N/A"}) la cantidad de $${docData.montoApartado} MXN por concepto de APARTADO y garantía de seriedad de oferta respecto del inmueble: ${propInfo}.\n\nCONDICIONES DEL APARTADO:\n1. El precio total de operación propuesto es de $${docData.montoOperacion} MXN.\n2. El presente apartado bloquea la promoción del inmueble por un plazo de ${docData.plazoDiasOMeses} para integración de expediente, revisión documental y firma de promesa o contrato definitivo.\n3. En caso de proceder la operación, la cantidad recibida se abonará íntegramente al precio pactado. Si el inmueble presentara vicios jurídicos ocultos imputables al propietario (${p2}), el apartado será reembolsado al 100%.\n4. Observaciones: ${docData.clausulasAdicionales}`;

      case "Contrato de Promesa de Compraventa":
        return `CONTRATO PRIVADO DE PROMESA DE COMPRAVENTA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nCOMPARECEN: Por una parte ${p2} (RFC: ${docData.parte2Rfc || "N/A"}, domicilio en ${docData.parte2Domicilio || "[Domicilio]"}), a quien se denominará "EL PROMITENTE VENDEDOR"; y por otra parte ${p1} (RFC: ${docData.parte1Rfc || "N/A"}, domicilio en ${docData.parte1Domicilio || "[Domicilio]"}), a quien se denominará "EL PROMITENTE COMPRADOR", con la intermediación profesional de ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}).\n\nCLÁUSULAS PRINCIPALES:\nPRIMERA (OBJETO): El Promitente Vendedor promete vender libre de todo gravamen y al corriente en predial y agua (CESPT), y el Promitente Comprador promete adquirir el inmueble: ${propInfo}.\nSEGUNDA (PRECIO Y FORMA DE PAGO): El precio total pactado es de $${docData.montoOperacion} MXN, habiendo entregado en apartado $${docData.montoApartado} MXN y liquidando el saldo a la firma de escritura pública ante Notario Público de Tijuana.\nTERCERA (PLAZO): Ambas partes se obligan a firmar la escritura definitiva dentro de un plazo máximo de ${docData.plazoDiasOMeses}.\nCUARTA (ESPECIALES): ${docData.clausulasAdicionales}`;

      case "Contrato de Preventa Inmobiliaria":
        return `CONTRATO DE PROMESA DE COMPRAVENTA EN PREVENTA INMOBILIARIA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nPARTES: Desarrollador / Vendedor: ${p2} (RFC: ${docData.parte2Rfc || "N/A"}) y Comprador Inversionista: ${p1} (RFC: ${docData.parte1Rfc || "N/A"}). Intermediación: ${BRAND.nombre} (${BRAND.asesora}, Lic. ${BRAND.licencia}).\n\nDECLARACIONES Y CLÁUSULAS:\n1. El inmueble objeto de preventa corresponde a ${propInfo}, conforme a planos arquitectónicos y memoria descriptiva autorizada.\n2. Precio preferencial de preventa: $${docData.montoOperacion} MXN. Enganche / Apartado inicial: $${docData.montoApartado} MXN.\n3. Plazo estimado de terminación, entrega física y escrituración: ${docData.plazoDiasOMeses}.\n4. Garantías y especificaciones: ${docData.clausulasAdicionales}`;

      case "Contrato de Arrendamiento Habitacional (Tijuana, B.C.)":
        return `CONTRATO DE ARRENDAMIENTO DE CASA HABITACIÓN\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nARRENDADOR: ${p2} (RFC: ${docData.parte2Rfc || "N/A"}, domicilio ${docData.parte2Domicilio || "[Domicilio]"}).\nARRENDATARIO: ${p1} (RFC: ${docData.parte1Rfc || "N/A"}, domicilio ${docData.parte1Domicilio || "[Domicilio]"}).\nINMUEBLE ARRENDADO: ${propInfo}.\n\nCLÁUSULAS:\nPRIMERA (RENTA): El Arrendatario pagará puntualmente una renta mensual de $${docData.rentaMensual} MXN dentro de los primeros 5 días de cada mes.\nSEGUNDA (DEPÓSITO EN GARANTÍA): Se entrega la cantidad de $${docData.depositoGarantia} MXN como depósito en garantía, el cual no podrá aplicarse al pago del último mes de renta y se devolverá tras verificar el buen estado y cero adeudos de servicios (CFE, CESPT, gas).\nTERCERA (VIGENCIA Y USO): La vigencia será de ${docData.plazoDiasOMeses}, destinándose exclusivamente a casa habitación.\nCUARTA (ADICIONALES): ${docData.clausulasAdicionales}`;

      case "Carta de Intención / Oferta Formal de Compra":
        return `CARTA DE INTENCIÓN Y OFERTA FORMAL DE COMPRA\n${docData.ciudad}, a ${docData.fecha}.\n\nAt'n: ${p2 || "Propietario del Inmueble"} | Por conducto de ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}).\n\nPor medio de la presente, ${p1} (Tel: ${docData.parte1Telefono || "N/A"}) manifiesta su intención formal de adquirir el inmueble ${propInfo}, bajo las siguientes condiciones:\n• Precio Ofertado: $${docData.montoOperacion} MXN.\n• Apartado de seriedad disponible: $${docData.montoApartado} MXN.\n• Plazo propuesto para cierre y firma: ${docData.plazoDiasOMeses}.\n• Condiciones adicionales: ${docData.clausulasAdicionales}`;

      case "Autorización de Promoción (Exclusiva / Abierta)":
        return `AUTORIZACIÓN DE PROMOCIÓN INMOBILIARIA\n${docData.ciudad}, a ${docData.fecha}.\n\nEl suscrito ${p2} (RFC: ${docData.parte2Rfc || "N/A"}), en calidad de legítimo propietario de ${propInfo}, autoriza a ${BRAND.asesora} (${BRAND.nombre}, Licencia Inmobiliaria Estatal ${BRAND.licencia}) para promover comercialmente el inmueble en portales, redes sociales y bolsa inmobiliaria.\n\n• Precio de promoción autorizado: $${docData.montoOperacion} MXN.\n• Vigencia de la autorización: ${docData.plazoDiasOMeses}.\n• Honorarios profesionales pactados al cierre: ${docData.comisionPct} más IVA sobre el valor real de cierre.\n• Notas: ${docData.clausulasAdicionales}`;

      case "Hoja de Visita y Registro de Prospecto":
        return `CONSTANCIA DE VISITA Y REGISTRO DE PROSPECTO COMPRADOR / ARRENDATARIO\n${docData.ciudad}, a ${docData.fecha}.\n\nSe hace constar que el C. ${p1} (Teléfono: ${docData.parte1Telefono || "N/A"}) realizó recorrido físico y recibió información comercial del inmueble ${propInfo} por conducto exclusivo de ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}).\n\nEl prospecto reconoce la intermediación profesional de ${BRAND.nombre} para cualquier negociación futura sobre dicha propiedad durante los próximos ${docData.plazoDiasOMeses}.\nObservaciones de la visita: ${docData.clausulasAdicionales}`;

      case "Acta de Entrega-Recepción de Inmueble e Inventario":
        return `ACTA DE ENTREGA-RECEPCIÓN FÍSICA DE INMUEBLE E INVENTARIO\n${docData.ciudad}, a ${docData.fecha}.\n\nEn el domicilio correspondiente a ${propInfo}, comparecen ${p2} (Quien Entrega) y ${p1} (Quien Recibe), con la presencia de ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}), para formalizar la entrega física y posesión del inmueble.\n\n1. Se entregan juegos de llaves, controles de acceso y documentación de servicios al corriente (CFE y CESPT).\n2. Estado físico e inventario recibido: ${docData.clausulasAdicionales}\n3. A partir de esta fecha y hora, los servicios, mantenimiento y responsabilidad del inmueble quedan a cargo de quien recibe.`;

      default:
        return `CONTRATO DE PRESTACIÓN DE SERVICIOS DE INTERMEDIACIÓN PARA LA COMPRAVENTA DE INMUEBLE DESTINADO A CASA HABITACIÓN (${docData.anexoProfeco})\nRegistro PROFECO N° ${BRAND.profecoRegistro} • Expediente ${BRAND.profecoExpediente} • Oficio ${BRAND.profecoOficio} • Fecha ${BRAND.profecoFecha}\n\nINTERMEDIARIA: ${BRAND.asesora} (RFC: ${BRAND.rfc}), con domicilio en ${BRAND.domicilio} y Licencia Inmobiliaria ${BRAND.licencia}.\nCLIENTE / PROPIETARIO: ${p2}, RFC: ${docData.parte2Rfc || "[RFC]"}, CURP: ${docData.parte2Curp || "[CURP]"}, domicilio: ${docData.parte2Domicilio || "[Domicilio]"}.\nINMUEBLE OBJETO: ${propInfo}, precio de referencia $${docData.montoOperacion} MXN, vigencia de ${docData.plazoDiasOMeses} y contraprestación pactada de ${docData.comisionPct} más IVA.\n\nCLÁUSULAS Y ANEXOS: ${docData.clausulasAdicionales}\n\nVerificación electrónica PROFECO: https://efirma.profeco.gob.mx/VQR?qr=dJbHOr6LyOMxZcVM9bc88BTwsToqr/WBTUdFXhlLeeA=`;
    }
  };

  if (bloqueado) {
    return (
      <div className="min-h-screen bg-[#0B192C] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-7 shadow-2xl border border-amber-500/30">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 rounded-xl bg-[#0B192C] text-[#D4AF37]">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-bold text-[#0B192C] text-xl tracking-tight">
                {BRAND.nombre}
              </h1>
              <p className="text-xs text-slate-500 font-medium">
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
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              {mensajeSeguridad && (
                <p className="text-xs text-red-600 font-medium">{mensajeSeguridad}</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#0B192C] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800"
              >
                Ingresar a la Plataforma
              </button>
              <div className="flex justify-between items-center pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setRecuperarOpen(true);
                    setCodigoEnviado(false);
                    setMensajeSeguridad("");
                  }}
                  className="text-amber-700 font-semibold hover:underline"
                >
                  Recuperar contraseña ({BRAND.correo})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBloqueado(false);
                    setRolVista("publico");
                  }}
                  className="text-slate-600 font-medium hover:underline"
                >
                  Ver Portal Público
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
                      `Código de verificación enviado a ${BRAND.correo}: 482910`
                    );
                  }}
                  className="w-full bg-amber-600 text-white py-2.5 rounded-lg font-semibold"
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
                    placeholder="Código (482910)"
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
                    className="w-full bg-[#0B192C] text-white py-2.5 rounded-lg font-semibold"
                  >
                    Guardar nueva contraseña
                  </button>
                </form>
              )}
              {mensajeSeguridad && (
                <p className="text-xs text-slate-700 bg-slate-100 p-2.5 rounded">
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
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans antialiased">
      {/* Encabezado Ejecutivo */}
      <header className="bg-[#0B192C] text-white border-b border-amber-500/30 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-600/10 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {BRAND.nombre}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                {BRAND.asesora} • Licencia Inmobiliaria{" "}
                <span className="text-[#D4AF37] font-semibold">{BRAND.licencia}</span>{" "}
                • Tel: {BRAND.telefono}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={rolVista}
              onChange={(e) => setRolVista(e.target.value)}
              className="bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium"
            >
              <option value="directora">Vista: Directora (Acceso Total)</option>
              <option value="colaborador">Vista: Colaborador</option>
              <option value="publico">Vista: Portal Público (Clientes)</option>
            </select>
            <button
              onClick={() => setBloqueado(true)}
              className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#0B192C] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm hover:bg-amber-400 transition"
            >
              <Lock className="w-4 h-4" /> Bloquear
            </button>
          </div>
        </div>

        {/* Barra de Navegación */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 pb-3.5 flex gap-2 overflow-x-auto">
          {(esDirectora ||
            (esColaborador && visibilidad.colaboradorEditaPropiedades) ||
            (esPublico && visibilidad.publicoCatalogo)) && (
            <button
              onClick={() => setTab("propiedades")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "propiedades"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Building2 className="w-4 h-4" /> Propiedades (Venta y Renta)
            </button>
          )}

          {!esPublico && (
            <>
              <button
                onClick={() => setTab("crm")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                  tab === "crm"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <Users className="w-4 h-4" /> CRM & WhatsApp
              </button>
              <button
                onClick={() => setTab("infonavit")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                  tab === "infonavit"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <ShieldCheck className="w-4 h-4" /> Infonavit 2026
              </button>
            </>
          )}

          {(!esPublico || visibilidad.publicoCalculadora) && (
            <button
              onClick={() => setTab("calculadoras")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "calculadoras"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Calculator className="w-4 h-4" /> Pre-Avalúo y Gastos Cierre
            </button>
          )}

          {!esPublico && (esDirectora || visibilidad.colaboradorVeContratos) && (
            <button
              onClick={() => setTab("contratos")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "contratos"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <FileText className="w-4 h-4" /> Contratos y Formatos (9)
            </button>
          )}

          {!esPublico && (
            <button
              onClick={() => setTab("directorios")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "directorios"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Directorios Tijuana
            </button>
          )}

          {(!esPublico || visibilidad.publicoVideos) && (
            <button
              onClick={() => setTab("videos")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "videos"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Video className="w-4 h-4" /> Videos y Redes
            </button>
          )}

          {!esPublico && (
            <button
              onClick={() => setTab("ia")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "ia"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Sparkles className="w-4 h-4" /> Copiloto IA
            </button>
          )}

          {esDirectora && (
            <button
              onClick={() => setTab("visibilidad")}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                tab === "visibilidad"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Eye className="w-4 h-4" /> Visibilidad y Facebook
            </button>
          )}
        </nav>
      </header>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7">
        {/* MÓDULO DE PROPIEDADES (VENTA Y RENTA + ESTATUS + AMENIDADES + FOTOS) */}
        {tab === "propiedades" && (
          <div className="space-y-6">
            {!esPublico && (
              <form
                onSubmit={agregarPropiedad}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="font-bold text-lg text-[#0B192C]">
                    Registrar Propiedad en Venta o Renta
                  </h2>
                  <span className="text-xs text-slate-500">
                    Las fichas incluyen automáticamente tu licencia {BRAND.licencia}
                  </span>
                </div>

                {estadoFbAuto && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    {estadoFbAuto}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Tipo de Operación
                    </label>
                    <select
                      value={nuevaProp.operacion}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, operacion: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 font-medium"
                    >
                      <option value="Venta">Venta</option>
                      <option value="Renta">Renta</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Estatus Actual
                    </label>
                    <select
                      value={nuevaProp.estatus}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, estatus: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 font-medium"
                    >
                      {Object.keys(ESTATUS_STYLES).map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Título de la Propiedad
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Casa en Privada con Clósets — Otay / Zona Este"
                      value={nuevaProp.titulo}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, titulo: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Colonia / Zona en Tijuana
                    </label>
                    <input
                      type="text"
                      value={nuevaProp.colonia}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, colonia: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      {nuevaProp.operacion === "Renta"
                        ? "Renta Mensual (MXN)"
                        : "Precio de Venta (MXN)"}
                    </label>
                    <input
                      type="number"
                      value={nuevaProp.precio}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, precio: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Terreno (m²)
                    </label>
                    <input
                      type="number"
                      value={nuevaProp.terrenoM2}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, terrenoM2: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Construcción (m²)
                    </label>
                    <input
                      type="number"
                      value={nuevaProp.construccionM2}
                      onChange={(e) =>
                        setNuevaProp({
                          ...nuevaProp,
                          construccionM2: e.target.value,
                        })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Recámaras
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={nuevaProp.recamaras}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, recamaras: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Baños
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={nuevaProp.banos}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, banos: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Estacionamientos
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={nuevaProp.estacionamientos}
                      onChange={(e) =>
                        setNuevaProp({
                          ...nuevaProp,
                          estacionamientos: e.target.value,
                        })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Enlace Google Maps
                    </label>
                    <input
                      type="text"
                      placeholder="https://maps.google.com/..."
                      value={nuevaProp.mapsUrl}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, mapsUrl: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                {/* Amenidades y Clósets */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Amenidades y Equipamiento (Selecciona las que incluye)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AMENIDADES_OPCIONES.map((am) => {
                      const activa = nuevaProp.amenidades.includes(am);
                      return (
                        <button
                          key={am}
                          type="button"
                          onClick={() => toggleAmenidad(am)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                            activa
                              ? "bg-[#0B192C] text-white border-[#0B192C]"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {activa ? "✓ " : "+ "}
                          {am}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {nuevaProp.operacion === "Renta" && (
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Requisitos de Arrendamiento (Depósito, aval, póliza, mascotas)
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. 1 mes de renta, 1 mes de depósito, comprobante de ingresos y aval o póliza jurídica."
                      value={nuevaProp.requisitosRenta}
                      onChange={(e) =>
                        setNuevaProp({
                          ...nuevaProp,
                          requisitosRenta: e.target.value,
                        })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm mt-1"
                    />
                  </div>
                )}

                {/* Carga de Fotos desde Dispositivo o URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                  <div className="border border-dashed border-slate-300 rounded-xl p-3.5 bg-slate-50">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subir Fotos desde tu Laptop o Celular
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={manejarSubidaFotos}
                      className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0B192C] file:text-white hover:file:bg-slate-800"
                    />
                    {nuevaProp.fotosSubidas.length > 0 && (
                      <p className="text-xs text-emerald-700 font-medium mt-1.5">
                        {nuevaProp.fotosSubidas.length} foto(s) lista(s) para publicar
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      O pegar URL directa de foto (opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="https://...jpg"
                      value={nuevaProp.fotoUrl}
                      onChange={(e) =>
                        setNuevaProp({ ...nuevaProp, fotoUrl: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Descripción Comercial
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe distribución, acabados, cercanía a vialidades y tipos de crédito aceptados..."
                    value={nuevaProp.descripcion}
                    onChange={(e) =>
                      setNuevaProp({ ...nuevaProp, descripcion: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={nuevaProp.visiblePublico}
                        onChange={(e) =>
                          setNuevaProp({
                            ...nuevaProp,
                            visiblePublico: e.target.checked,
                          })
                        }
                      />
                      Mostrar en Portal Público
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={nuevaProp.publicarAutoFb}
                        onChange={(e) =>
                          setNuevaProp({
                            ...nuevaProp,
                            publicarAutoFb: e.target.checked,
                          })
                        }
                      />
                      Enviar a Página de Facebook al publicar
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="bg-[#0B192C] text-white rounded-xl px-6 py-2.5 text-sm font-bold hover:bg-slate-800 shadow"
                  >
                    + Publicar Propiedad
                  </button>
                </div>
              </form>
            )}

            {/* Filtros del Catálogo */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                {["Todas", "Venta", "Renta"].map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setFiltroOperacion(op)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                      filtroOperacion === op
                        ? "bg-[#0B192C] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {op === "Todas" ? "Todas las operaciones" : `En ${op}`}
                  </button>
                ))}
              </div>
              <select
                value={filtroEstatus}
                onChange={(e) => setFiltroEstatus(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                <option value="Todos">Todos los estatus</option>
                {Object.keys(ESTATUS_STYLES).map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Listado de Propiedades */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {propiedades
                .filter((pr) => (!esPublico ? true : pr.visiblePublico))
                .filter((pr) =>
                  filtroOperacion === "Todas"
                    ? true
                    : pr.operacion === filtroOperacion
                )
                .filter((pr) =>
                  filtroEstatus === "Todos" ? true : pr.estatus === filtroEstatus
                )
                .map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                  >
                    <div className="relative">
                      <img
                        src={prop.fotos[0]}
                        alt={prop.titulo}
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B192C] text-[#D4AF37] shadow">
                          {prop.operacion.toUpperCase()}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border shadow ${
                            ESTATUS_STYLES[prop.estatus] ||
                            "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {prop.estatus}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-lg text-[#0B192C] leading-snug">
                            {prop.titulo}
                          </h3>
                          <div className="text-right shrink-0">
                            <span className="font-extrabold text-amber-700 text-base block">
                              ${Number(prop.precio).toLocaleString("es-MX")} MXN
                            </span>
                            {prop.operacion === "Renta" && (
                              <span className="text-[11px] text-slate-500">
                                por mes
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />{" "}
                          {prop.colonia}
                        </p>

                        <div className="grid grid-cols-4 gap-2 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                          <div>
                            <span className="text-slate-400 block">Terreno</span>
                            <strong>{prop.terrenoM2} m²</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Const.</span>
                            <strong>{prop.construccionM2} m²</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Rec / Baños</span>
                            <strong>
                              {prop.recamaras}R • {prop.banos}B
                            </strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Autos</span>
                            <strong>{prop.estacionamientos || 1}</strong>
                          </div>
                        </div>

                        {prop.amenidades && prop.amenidades.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {prop.amenidades.map((am) => (
                              <span
                                key={am}
                                className="text-[11px] px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200"
                              >
                                {am}
                              </span>
                            ))}
                          </div>
                        )}

                        <p className="text-xs text-slate-700 leading-relaxed">
                          {prop.descripcion}
                        </p>

                        {prop.operacion === "Renta" && prop.requisitosRenta && (
                          <p className="text-xs bg-indigo-50 text-indigo-900 p-2.5 rounded-lg border border-indigo-100">
                            <strong>Requisitos de renta:</strong>{" "}
                            {prop.requisitosRenta}
                          </p>
                        )}

                        {!esPublico && (
                          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="text-slate-500 font-medium">
                                Cambiar estatus:
                              </span>
                              <select
                                value={prop.estatus}
                                onChange={(e) =>
                                  cambiarEstatusPropiedad(prop.id, e.target.value)
                                }
                                className="border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold"
                              >
                                {Object.keys(ESTATUS_STYLES).map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <label className="inline-flex items-center gap-1.5 text-slate-600">
                              <input
                                type="checkbox"
                                checked={prop.visiblePublico}
                                onChange={(e) =>
                                  setPropiedades(
                                    propiedades.map((item) =>
                                      item.id === prop.id
                                        ? {
                                            ...item,
                                            visiblePublico: e.target.checked,
                                          }
                                        : item
                                    )
                                  )
                                }
                              />
                              Visible al público
                            </label>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                        <a
                          href={prop.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Mapa
                        </a>
                        {!esPublico && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                copiarTexto(generarCopyPropiedad(prop), prop.id)
                              }
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs font-bold hover:bg-amber-400"
                            >
                              {copiadoId === prop.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" /> Ficha Copiada
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" /> Copiar para FB / WA
                                </>
                              )}
                            </button>
                            <a
                              href={canales.facebook}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                copiarTexto(generarCopyPropiedad(prop), prop.id)
                              }
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1877F2] text-white text-xs font-semibold hover:bg-blue-700"
                            >
                              <Share2 className="w-3.5 h-3.5" /> Abrir Página FB
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* PRE-AVALÚO ACM (TERRENO + CONSTRUCCIÓN + COMPARABLES) Y CALCULADORA DE GASTOS */}
        {tab === "calculadoras" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pre-avalúo ACM completo */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="font-bold text-lg text-[#0B192C]">
                  Pre-Avalúo y Análisis Comparativo de Mercado (ACM)
                </h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Superficie de Terreno (m²)
                    </label>
                    <input
                      type="number"
                      value={acm.m2Terreno}
                      onChange={(e) =>
                        setAcm({ ...acm, m2Terreno: Number(e.target.value) })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Valor m² Terreno en zona (MXN)
                    </label>
                    <input
                      type="number"
                      value={acm.valorM2Terreno}
                      onChange={(e) =>
                        setAcm({
                          ...acm,
                          valorM2Terreno: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Superficie Construcción (m²)
                    </label>
                    <input
                      type="number"
                      value={acm.m2Construccion}
                      onChange={(e) =>
                        setAcm({
                          ...acm,
                          m2Construccion: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Valor m² Construcción (MXN)
                    </label>
                    <input
                      type="number"
                      value={acm.valorM2Construccion}
                      onChange={(e) =>
                        setAcm({
                          ...acm,
                          valorM2Construccion: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Estado de conservación del inmueble
                  </label>
                  <select
                    value={acm.factorEstado}
                    onChange={(e) =>
                      setAcm({ ...acm, factorEstado: Number(e.target.value) })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                  >
                    <option value={0.85}>Requiere remodelación (0.85)</option>
                    <option value={1}>Buen estado / Estándar (1.00)</option>
                    <option value={1.06}>Remodelada / Acabados recientes (1.06)</option>
                  </select>
                </div>

                {/* Agregar propiedades comparables en la zona */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                    Propiedades Similares en Venta en la Zona ({comparables.length})
                  </h3>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <input
                      type="text"
                      placeholder="Ubicación / Ref."
                      value={nuevoComp.zona}
                      onChange={(e) =>
                        setNuevoComp({ ...nuevoComp, zona: e.target.value })
                      }
                      className="border rounded-lg px-2 py-1.5"
                    />
                    <input
                      type="number"
                      placeholder="Precio MXN"
                      value={nuevoComp.precio}
                      onChange={(e) =>
                        setNuevoComp({
                          ...nuevoComp,
                          precio: Number(e.target.value),
                        })
                      }
                      className="border rounded-lg px-2 py-1.5"
                    />
                    <input
                      type="number"
                      placeholder="Const. m²"
                      value={nuevoComp.construccionM2}
                      onChange={(e) =>
                        setNuevoComp({
                          ...nuevoComp,
                          construccionM2: Number(e.target.value),
                        })
                      }
                      className="border rounded-lg px-2 py-1.5"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!nuevoComp.zona.trim()) return;
                        setComparables([
                          ...comparables,
                          { id: Date.now(), ...nuevoComp },
                        ]);
                        setNuevoComp({
                          zona: "",
                          precio: 2500000,
                          terrenoM2: 120,
                          construccionM2: 125,
                        });
                      }}
                      className="bg-[#0B192C] text-white rounded-lg px-2 py-1.5 font-semibold"
                    >
                      + Agregar
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    {comparables.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg border"
                      >
                        <span>
                          <strong>{c.zona}</strong> • $
                          {Number(c.precio).toLocaleString("es-MX")} MXN (
                          {c.construccionM2} m² const.)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setComparables(
                              comparables.filter((item) => item.id !== c.id)
                            )
                          }
                          className="text-red-600 hover:underline"
                        >
                          Quitar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0B192C] text-white space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Valor físico (Terreno + Construcción):</span>
                    <span>${valorFisicoBase.toLocaleString("es-MX")} MXN</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Valor por comparables en zona:</span>
                    <span>
                      ${valorMercadoComparables.toLocaleString("es-MX")} MXN
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-700">
                    <span className="text-sm font-semibold">
                      Valor Comercial Sugerido:
                    </span>
                    <span className="text-xl font-extrabold text-[#D4AF37]">
                      ${valorSugeridoFinal.toLocaleString("es-MX")} MXN
                    </span>
                  </div>
                </div>
              </div>

              {/* Calculadora de Gastos Notariales, ISAI y Gastos del Comprador */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="font-bold text-lg text-[#0B192C]">
                  Calculadora de Gastos Notariales, ISAI y Comprador (Tijuana)
                </h2>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="col-span-2">
                    <label className="text-xs font-semibold text-slate-600">
                      Valor de Compraventa / Escritura (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.valorOperacion}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          valorOperacion: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      ISAI Municipal Tijuana (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={gastosCalc.isaiPct}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          isaiPct: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Honorarios Notario (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={gastosCalc.honorariosNotarioPct}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          honorariosNotarioPct: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Derechos Registro Público RPPC (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.derechosRppc}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          derechosRppc: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Certificado Libertad Gravamen (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.certificadoLibertadGravamen}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          certificadoLibertadGravamen: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Avalúo Comercial / Bancario (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.avaluoComercial}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          avaluoComercial: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Levantamiento Topográfico (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.levantamientoTopografico}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          levantamientoTopografico: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Deslinde Catastral Municipal (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.deslindeCatastral}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          deslindeCatastral: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Apertura / Investigación Crédito (MXN)
                    </label>
                    <input
                      type="number"
                      value={gastosCalc.gastosAperturaCredito}
                      onChange={(e) =>
                        setGastosCalc({
                          ...gastosCalc,
                          gastosAperturaCredito: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span>ISAI ({gastosCalc.isaiPct}%):</span>
                    <strong>${montoIsai.toLocaleString("es-MX")} MXN</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      Honorarios Notario + IVA ({gastosCalc.ivaHonorariosPct}%):
                    </span>
                    <strong>
                      ${(montoHonorarios + montoIvaHonorarios).toLocaleString("es-MX")}{" "}
                      MXN
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>RPPC + Certificado Libertad de Gravámenes:</span>
                    <strong>
                      $
                      {(
                        Number(gastosCalc.derechosRppc) +
                        Number(gastosCalc.certificadoLibertadGravamen)
                      ).toLocaleString("es-MX")}{" "}
                      MXN
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Avalúo + Levantamiento + Deslinde Catastral:</span>
                    <strong>
                      $
                      {(
                        Number(gastosCalc.avaluoComercial) +
                        Number(gastosCalc.levantamientoTopografico) +
                        Number(gastosCalc.deslindeCatastral)
                      ).toLocaleString("es-MX")}{" "}
                      MXN
                    </strong>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-300">
                    <span className="font-bold text-[#0B192C]">
                      Total Gastos Comprador ({pctSobreValor}%):
                    </span>
                    <span className="font-extrabold text-base text-[#0B192C]">
                      ${totalGastosComprador.toLocaleString("es-MX")} MXN
                    </span>
                  </div>
                </div>

                {!esPublico &&
                  (esDirectora || visibilidad.colaboradorVeComisiones) && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span>Comisión Inmobiliaria (5% + 8% IVA frontera):</span>
                        <strong>
                          ${(comisionBruta + ivaComisionFrontera).toLocaleString("es-MX")}{" "}
                          MXN
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span>ISR Vendedor referencial:</span>
                        <strong>
                          ${isrVendedorEstimado.toLocaleString("es-MX")} MXN
                        </strong>
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}

        {/* CONTRATOS Y 9 FORMATOS EDITABLES + VISOR DE PDF OFICIAL */}
        {tab === "contratos" && !esPublico && (
          <div className="space-y-6">
            {/* Cargar Contrato PROFECO en PDF directamente */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 print:hidden">
              <div>
                <h2 className="font-bold text-base text-[#0B192C] flex items-center gap-2">
                  <Upload className="w-4 h-4 text-amber-600" /> Subir Contrato
                  Oficial PROFECO en PDF (Sin convertir a Word)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Carga aquí tu archivo PDF registrado ante PROFECO (Reg.{" "}
                  {BRAND.profecoRegistro}) para consultarlo, descargarlo o
                  imprimirlo directamente.
                </p>
              </div>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setPdfContratoNombre(file.name);
                  setPdfContratoUrl(URL.createObjectURL(file));
                }}
                className="text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0B192C] file:text-white hover:file:bg-slate-800"
              />
            </div>

            {pdfContratoUrl && (
              <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 print:hidden">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0B192C]">
                    Archivo cargado: {pdfContratoNombre}
                  </span>
                  <a
                    href={pdfContratoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-700 font-semibold hover:underline"
                  >
                    Abrir PDF en pestaña completa
                  </a>
                </div>
                <iframe
                  src={pdfContratoUrl}
                  title="Contrato PDF PROFECO"
                  className="w-full h-96 rounded-xl border"
                />
              </div>
            )}

            {/* Generador de 9 Formatos Inmobiliarios Editables */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-lg text-[#0B192C]">
                  Formatos Inmobiliarios Editables (Listos para Imprimir / PDF)
                </h2>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-[#0B192C] text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-bold hover:bg-slate-800"
                >
                  <Printer className="w-4 h-4" /> Imprimir / Guardar como PDF
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-slate-600">
                    Selecciona el Formato a Generar
                  </label>
                  <select
                    value={formatoActivo}
                    onChange={(e) => setFormatoActivo(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 font-bold text-[#0B192C]"
                  >
                    {FORMATOS_LISTA.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Propiedad Vinculada
                  </label>
                  <select
                    value={docData.propiedadId}
                    onChange={(e) =>
                      setDocData({
                        ...docData,
                        propiedadId: Number(e.target.value),
                      })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1"
                  >
                    {propiedades.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.titulo}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  placeholder="Comprador / Arrendatario / Prospecto (Parte 1)"
                  value={docData.parte1Nombre}
                  onChange={(e) =>
                    setDocData({ ...docData, parte1Nombre: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="RFC Parte 1"
                  value={docData.parte1Rfc}
                  onChange={(e) =>
                    setDocData({ ...docData, parte1Rfc: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Teléfono / Domicilio Parte 1"
                  value={docData.parte1Telefono}
                  onChange={(e) =>
                    setDocData({ ...docData, parte1Telefono: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />

                <input
                  type="text"
                  placeholder="Propietario / Vendedor / Arrendador (Parte 2)"
                  value={docData.parte2Nombre}
                  onChange={(e) =>
                    setDocData({ ...docData, parte2Nombre: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="RFC Parte 2"
                  value={docData.parte2Rfc}
                  onChange={(e) =>
                    setDocData({ ...docData, parte2Rfc: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Domicilio Parte 2"
                  value={docData.parte2Domicilio}
                  onChange={(e) =>
                    setDocData({ ...docData, parte2Domicilio: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />

                <input
                  type="text"
                  placeholder="Precio Venta / Operación (MXN)"
                  value={docData.montoOperacion}
                  onChange={(e) =>
                    setDocData({ ...docData, montoOperacion: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Monto Apartado / Enganche (MXN)"
                  value={docData.montoApartado}
                  onChange={(e) =>
                    setDocData({ ...docData, montoApartado: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Plazo / Vigencia (ej. 120 días o 12 meses)"
                  value={docData.plazoDiasOMeses}
                  onChange={(e) =>
                    setDocData({ ...docData, plazoDiasOMeses: e.target.value })
                  }
                  className="border rounded-lg px-3 py-2"
                />
                <textarea
                  rows={2}
                  placeholder="Cláusulas especiales, inventario o condiciones adicionales..."
                  value={docData.clausulasAdicionales}
                  onChange={(e) =>
                    setDocData({
                      ...docData,
                      clausulasAdicionales: e.target.value,
                    })
                  }
                  className="border rounded-lg px-3 py-2 md:col-span-3"
                />
              </div>
            </div>

            {/* Vista Previa Imprimible del Documento */}
            <div className="bg-white p-8 rounded-2xl border border-slate-300 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between border-b pb-3 gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-[#0B192C]">
                    {BRAND.nombre} — {BRAND.asesora}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Licencia Inmobiliaria {BRAND.licencia} • PROFECO Reg.{" "}
                    {BRAND.profecoRegistro}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copiarTexto(renderTextoFormato(), "formato")}
                  className="print:hidden inline-flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-200"
                >
                  <Copy className="w-3.5 h-3.5" />{" "}
                  {copiadoId === "formato" ? "Texto Copiado" : "Copiar Texto"}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                {renderTextoFormato()}
              </pre>
            </div>
          </div>
        )}

        {/* DIRECTORIOS OFICIALES TIJUANA (NOTARÍAS, PERITOS MUNICIPALES, INFONAVIT) */}
        {tab === "directorios" && !esPublico && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="font-bold text-lg text-[#0B192C]">
                Directorio Oficial Tijuana: Notarías, Peritos Municipales y Peritos Infonavit
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <select
                  value={filtroDirCat}
                  onChange={(e) => setFiltroDirCat(e.target.value)}
                  className="border border-slate-300 rounded-lg px-3 py-2 font-medium"
                >
                  <option value="Todas">Todas las categorías ({directorio.length})</option>
                  <option value="Notaría Pública">Notarías Públicas Tijuana</option>
                  <option value="Perito Municipal (Valuador / Deslindador)">
                    Peritos Municipales (Valuadores / Deslindadores)
                  </option>
                  <option value="Perito / Unidad de Valuación Infonavit">
                    Peritos / Unidades de Valuación Infonavit
                  </option>
                </select>

                <div className="md:col-span-2 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Buscar por número de notaría, nombre, colonia o especialidad..."
                    value={busquedaDir}
                    onChange={(e) => setBusquedaDir(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2"
                  />
                </div>
              </div>

              {/* Formulario para agregar nuevo contacto al directorio */}
              <form
                onSubmit={agregarDirectorio}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-2.5 pt-3 border-t border-slate-100 text-xs"
              >
                <select
                  value={nuevoDir.categoria}
                  onChange={(e) =>
                    setNuevoDir({ ...nuevoDir, categoria: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2"
                >
                  <option>Notaría Pública</option>
                  <option>Perito Municipal (Valuador / Deslindador)</option>
                  <option>Perito / Unidad de Valuación Infonavit</option>
                </select>
                <input
                  type="text"
                  placeholder="No. Notaría / Registro"
                  value={nuevoDir.registro}
                  onChange={(e) =>
                    setNuevoDir({ ...nuevoDir, registro: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Nombre del Titular / Perito"
                  value={nuevoDir.nombre}
                  onChange={(e) =>
                    setNuevoDir({ ...nuevoDir, nombre: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2"
                />
                <input
                  type="text"
                  placeholder="Dirección / Zona"
                  value={nuevoDir.direccion}
                  onChange={(e) =>
                    setNuevoDir({ ...nuevoDir, direccion: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2"
                />
                <input
                  type="text"
                  placeholder="Teléfono / Correo"
                  value={nuevoDir.telefono}
                  onChange={(e) =>
                    setNuevoDir({ ...nuevoDir, telefono: e.target.value })
                  }
                  className="border rounded-lg px-2.5 py-2"
                />
                <button
                  type="submit"
                  className="bg-[#0B192C] text-white rounded-lg px-3 py-2 font-bold hover:bg-slate-800"
                >
                  + Agregar Contacto
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {directorio
                .filter((d) =>
                  filtroDirCat === "Todas" ? true : d.categoria === filtroDirCat
                )
                .filter((d) => {
                  const q = busquedaDir.toLowerCase();
                  return (
                    d.nombre.toLowerCase().includes(q) ||
                    d.registro.toLowerCase().includes(q) ||
                    d.direccion.toLowerCase().includes(q) ||
                    d.notas.toLowerCase().includes(q)
                  );
                })
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          {item.categoria}
                        </span>
                        <span className="text-xs font-extrabold text-[#0B192C]">
                          {item.registro}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-[#0B192C] mt-2">
                        {item.nombre}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        📍 {item.direccion}
                      </p>
                      {item.notas && (
                        <p className="text-xs text-slate-500 mt-1">{item.notas}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                      <span className="font-semibold text-slate-800">
                        📞 {item.telefono}
                      </span>
                      {item.correo && (
                        <span className="text-amber-700 font-medium">
                          {item.correo}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* CRM & WHATSAPP */}
        {tab === "crm" && !esPublico && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={agregarProspecto}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
            >
              <h2 className="font-bold text-base text-[#0B192C] flex items-center gap-2">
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
                  <option>Casa en Venta</option>
                  <option>Casa en Renta</option>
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
                <option>Arrendamiento / Renta</option>
              </select>
              <input
                type="number"
                placeholder="Presupuesto / Monto (MXN)"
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
                className="w-full bg-[#0B192C] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800"
              >
                Guardar Prospecto
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-bold text-base text-[#0B192C]">
                Prospectos Registrados ({prospectos.length})
              </h2>
              {prospectos.map((p) => {
                const msg = encodeURIComponent(
                  `Hola ${p.nombre}, soy ${BRAND.asesora} (Lic. ${BRAND.licencia}) de ${BRAND.nombre}. Te contacto sobre tu búsqueda de ${p.busca} (${p.tipoCredito}).`
                );
                return (
                  <div
                    key={p.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0B192C]">{p.nombre}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
                          {p.etapa}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {p.tipoCredito} • {p.busca}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Presupuesto: ${Number(p.montoDisponible).toLocaleString("es-MX")}{" "}
                        MXN • {p.notas}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/52${p.telefono.replace(/\D/g, "")}?text=${msg}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700"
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
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-bold text-base text-[#0B192C]">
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

              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-bold text-base text-[#0B192C]">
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
                      Perfil físico, documental y jurídico sin alertas críticas.
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base text-[#0B192C]">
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
                    <span
                      className={
                        checklistMarcado[idx] ? "line-through text-slate-400" : ""
                      }
                    >
                      {paso}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIDEOS Y REDES */}
        {tab === "videos" && (
          <div className="space-y-6">
            {!esPublico && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form
                  onSubmit={agregarVideo}
                  className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3"
                >
                  <h2 className="font-bold text-base text-[#0B192C]">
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
                    placeholder="Enlace de YouTube o Facebook"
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
                    className="w-full bg-[#0B192C] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800"
                  >
                    Guardar Video
                  </button>
                </form>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <h2 className="font-bold text-base text-[#0B192C]">
                    Mis Canales Oficiales
                  </h2>
                  {["youtube", "facebook", "instagram", "tiktok"].map((red) => (
                    <div key={red}>
                      <label className="text-xs font-semibold capitalize text-slate-700">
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
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
                      {v.categoria}
                    </span>
                    <h3 className="font-bold text-base text-[#0B192C]">{v.titulo}</h3>
                    <p className="text-xs text-slate-600">{v.notas}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 bg-[#0B192C] text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                      >
                        <Share2 className="w-3.5 h-3.5" /> Abrir Enlace
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          v.url
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 bg-[#1877F2] text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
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
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h2 className="font-bold text-lg text-[#0B192C]">
              Copiloto IA Inmobiliario
            </h2>
            <form onSubmit={ejecutarIa} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={promptIa}
                onChange={(e) => setPromptIa(e.target.value)}
                placeholder="Ej. Redacta requisitos de renta en Tijuana o explica gastos notariales e ISAI..."
                className="flex-1 border rounded-lg px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="bg-[#0B192C] text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800"
              >
                Consultar
              </button>
            </form>
            <div className="p-4 rounded-xl bg-slate-50 border text-sm whitespace-pre-line leading-relaxed">
              {respuestaIa}
            </div>
          </div>
        )}

        {/* VISIBILIDAD, CLAVE Y WEBHOOK FACEBOOK */}
        {tab === "visibilidad" && esDirectora && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <h2 className="font-bold text-base text-[#0B192C]">
                Permisos de Portal Público y Colaboradores
              </h2>
              {[
                ["publicoCatalogo", "Web Pública: Mostrar catálogo Venta y Renta"],
                ["publicoCalculadora", "Web Pública: Mostrar calculadoras"],
                ["publicoVideos", "Web Pública: Mostrar videos educativos"],
                ["publicoLegales", "Web Pública: Mostrar licencia y registro PROFECO"],
                [
                  "colaboradorEditaPropiedades",
                  "Colaborador: Puede agregar y cambiar estatus de propiedades",
                ],
                [
                  "colaboradorVeContratos",
                  "Colaborador: Puede generar formatos y contratos",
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

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="font-bold text-base text-[#0B192C] flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-600" /> Seguridad y
                Publicación Automática en Facebook
              </h2>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  URL de Webhook (Make.com / Zapier) para auto-publicar en Página de Facebook
                </label>
                <input
                  type="url"
                  placeholder="https://hook.us1.make.com/..."
                  value={canales.facebookWebhookUrl}
                  onChange={(e) =>
                    setCanales({
                      ...canales,
                      facebookWebhookUrl: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Conecta tu Página de Facebook en Make.com (plan gratuito) y pega
                  aquí el enlace del Webhook para que cada propiedad publicada aquí
                  se suba sola a Facebook.
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Contraseña de Directora
                </label>
                <input
                  type="text"
                  value={passwordDirectora}
                  onChange={(e) => setPasswordDirectora(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Pie de página */}
      <footer className="bg-[#0B192C] text-slate-300 text-xs py-6 px-4 sm:px-6 mt-12 border-t border-amber-500/30 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong className="text-white">{BRAND.nombre}</strong> •{" "}
            {BRAND.asesora} • Licencia Inmobiliaria{" "}
            <span className="text-[#D4AF37]">{BRAND.licencia}</span> • PROFECO{" "}
            {BRAND.profecoRegistro}
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {BRAND.telefono}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {BRAND.correo}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
